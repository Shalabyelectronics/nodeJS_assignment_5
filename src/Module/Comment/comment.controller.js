import { Router } from "express";
import {
  createPostComments,
  updateComment,
  findOrCreateComment,
  searchForCommentByword,
  getNewestComments,
  getCommentDetails,
} from "./comment.service.js";

const commentRouter = Router();

commentRouter.post("/", async (req, res, next) => {
  const { comments } = req?.body ?? {};
  if (Array.isArray(comments)) {
    if (comments.length) {
      const isIncludesContent = comments.every((comment) =>
        comment["content"] ? true : false,
      );
      if (isIncludesContent) {
        await createPostComments(comments);
        res.status(201).json({ message: "comments created." });
        return;
      }
      res
        .status(400)
        .json({ message: "comments contents must not be missing." });
      return;
    }
    res.status(400).json({ message: "comments must be a non-empty array" });
    return;
  }
  res.status(400).json({ message: "comments must be a non-empty array" });
});

commentRouter.patch("/:commentId", async (req, res, next) => {
  const commentId = req?.params?.commentId;
  const { userId, content } = req?.body ?? {};
  if (commentId) {
    if (!content)
      return res.status(400).json({ message: "please add your content." });
    if (content.trim().length) {
      const result = await updateComment({ commentId, userId, content });
      if (result.isExisted && result.isAuthorized && result.isUpdated) {
        res.status(200).json({ message: "Comment updated." });
        return;
      }
      if (result.isExisted && !result.isAuthorized) {
        res
          .status(403)
          .json({ message: "You are not authorized to update this comment." });
        return;
      }
      res.status(404).json({ message: "comment not found." });
      return;
    }
    res.status(400).json({ message: "comment content must not be empty." });
    return;
  }
  res.status(400).json({ message: "please add the comment id in your params" });
});

commentRouter.post("/find-or-create", async (req, res, next) => {
  const { postId, userId, content } = req?.body ?? {};
  const isAllExisted = [postId, userId, content].every(
    (field) => typeof field !== "undefined",
  );

  if (isAllExisted) {
    if (content.trim().length) {
      const result = await findOrCreateComment({ postId, userId, content });
      res.status(200).json(result);
      return;
    }
    res.status(400).json({ message: "content must be not empty" });
    return;
  }
  res.status(400).json({
    message:
      "please be sure you add postId, userId, content to your request body.",
  });
});
commentRouter.get("/search", async (req, res, next) => {
  const { word } = req?.query;
  if (word) {
    const result = await searchForCommentByword(word);
    if (result.count) {
      res.status(200).json({ count: result.count, comments: result.rows });
      return;
    }
    res.status(404).json({ message: "no comments found." });
    return;
  }
  res.status(400).json({ message: "please add your search query" });
  return;
});
commentRouter.get("/newest/:postId", async (req, res, next) => {
  const postId = req?.params?.postId;
  if (postId) {
    const result = await getNewestComments(postId);
    res.status(200).json(result);
    return;
  }
  res.status(400).json({ message: "please add your post id parameter" });
  return;
});
commentRouter.get("/details/:commentId", async (req, res, next) => {
  const commentId = req?.params?.commentId;
  if (commentId) {
    const result = await getCommentDetails(commentId);
    if (result) {
      res.status(200).json(result);
      return;
    }
    res.status(404).json({ message: "no comment found" });
    return;
  }
  res.status(400).json({ message: "please add your comment id parameter" });
  return;
});

export default commentRouter;
