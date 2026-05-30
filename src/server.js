import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./infrastructure/database/db.js";

dotenv.config({ path: "./src/.env" });

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});