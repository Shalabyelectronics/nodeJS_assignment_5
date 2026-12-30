import { Router } from "express";
import {
  createPost,
  deletePost,
  getPostCommentCount,
  getPosts,
} from "./post.service.js";

const postRouter = Router();

postRouter.post("/", async (req, res, next) => {
  const { userId, title, content } = req?.body ?? {};
  if (req?.body) {
    const result = await createPost({
      userId,
      title,
      content,
    });
    if (result) {
      res.json(result);
      return;
    }
    res.status(404).json({ message: "user id not found" });
    return;
  }
  res.status(400).json({ message: "no data was sent in body" });
});

postRouter.delete("/:postId", async (req, res, next) => {
  const result = await deletePost({
    postId: req?.params?.postId,
    userId: req?.body?.userId,
  });

  if (result.isPostExist && result.canDelete && result.deleteCount) {
    res.status(200).json({ message: "Post deleted." });
    return;
  }

  if (result.isPostExist && !result.canDelete) {
    res
      .status(403)
      .json({ message: "You are not authorized to delete this post." });
    return;
  }

  if (!result.isPostExist) {
    res.status(404).json({ message: "Post not found." });
  }
});

postRouter.get("/details", async (req, res, next) => {
  const result = await getPosts();
  res.status(200).json(result);
});
postRouter.get("/comment-count", async (req, res, next) => {
  const result = await getPostCommentCount();
  res.status(200).json(result);
});

export default postRouter;
