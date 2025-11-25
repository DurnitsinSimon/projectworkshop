import { Request, Response } from "express";
import * as AuthService from "./auth.service";

export const registerController = async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body;

    const user = await AuthService.register(username, email, password);

    res.json({ message: "ok", user });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
