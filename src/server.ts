import app from "./app";
import { connectDB } from "./config/db";
import authRoutes from "./modules/auth/auth.routes";

connectDB();

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
app.use("/auth", authRoutes);
