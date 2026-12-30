import { checkConnection } from "./DB/connection.js";
import user from "./DB/models/user.model.js";
import express from "express";
import Post from "./DB/models/post.model.js";
import Comment from "./DB/models/comment.model.js";
import userRouter from "./Module/User/user.controller.js";
import postRouter from "./Module/Post/post.controller.js";
import commentRouter from "./Module/Comment/comment.controller.js";
const PORT = 3000;

async function bootstrap() {
  const app = express();
  app.use(express.json());
  app.use("/users", userRouter);
  app.use("/posts", postRouter);
  app.use("/comments", commentRouter);

  app.use((req, res) => {
    return res.status(404).json({ message: "page not found" });
  });
  app.use((err, req, res, next) => {
    if (err) {
      return res
        .status(err.status || err?.cause?.status || 500)
        .json({ message: err.message });
    }
  });

  app.listen(PORT, (err) => {
    if (err) {
      console.error("Failed to start server:", err);
      return;
    }
    console.log(`Server connected and listening on port ${PORT}`);
  });
  await checkConnection();
  await user.sync();
  await Post.sync();
  await Comment.sync();
}

bootstrap();
