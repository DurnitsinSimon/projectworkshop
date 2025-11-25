import User from "./user.model";
import bcrypt from "bcrypt";

export const register = async (username: string, email: string, password: string) => {
  const exists = await User.findOne({ email });
  if (exists) throw new Error("User exists");

  const hash = await bcrypt.hash(password, 10);

  const user = await User.create({
    username,
    email,
    password: hash
  });

  return user;
};
