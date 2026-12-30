import express from "express";
import cookieParser from "cookie-parser";
import userRouter from "./routes/userRouter.js";
import taskRouter from "./routes/taskRouter.js";
import { globalErrorController } from "./controllers/errorController.js";
import AppError from "./utils/appError.js";
import cors from "cors";
import connectDB from "./db.js";

const app = express();

// CORS SETTINGS
app.use(
  cors({
    origin:
      process.env.NODE_ENV === "production"
        ? process.env.CLIENT_URL
        : "http://localhost:5173",
    credentials: true,
  }),
);

// DB Connection
app.use(async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

// Body parser
app.use(express.json());

// Cookie parser
app.use(cookieParser());

app.use("/api/v1/users", userRouter);
app.use("/api/v1/tasks", taskRouter);

app.use("/{*splate}", (req, _res, next) => {
  next(
    new AppError(`Route ${req.params.splate?.join("/")} is not exist!`, 404),
  );
});
app.use(globalErrorController);

export default app;
