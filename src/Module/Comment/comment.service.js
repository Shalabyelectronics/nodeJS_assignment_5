import { Op } from "sequelize";
import Comment from "../../DB/models/comment.model.js";
import Post from "../../DB/models/post.model.js";
import user from "../../DB/models/user.model.js";

export async function createPostComments(comments) {
  try {
    const created = await Comment.bulkCreate(comments, {
      fields: ["content", "postId", "userId"],
    });
    return created;
  } catch (err) {
    if (err.name === "SequelizeForeignKeyConstraintError") {
      console.log(err.message);
      throw new Error(`post or user not found`, { cause: { status: 404 } });
    }
    throw err;
  }
}
export async function updateComment({ commentId, userId, content }) {
  const commentRecord = await Comment.findByPk(commentId);
  let isAuthorized = false;
  if (commentRecord) {
    if (commentRecord.userId === Number(userId)) {
      isAuthorized = true;
      await Comment.update(
        { userId, content },
        { fields: ["userId", "content"], where: { id: commentId } },
      );
      return { isExisted: true, isUpdated: true, isAuthorized };
    }
    return { isExisted: true, isUpdated: false, isAuthorized };
  }
  return { isExisted: false, isUpdated: false, isAuthorized };
}
export async function findOrCreateComment({ postId, userId, content }) {
  try {
    const [comment, isNew] = await Comment.findOrCreate({
      where: { postId, userId, content },
    });
    return { comment, created: isNew };
  } catch (err) {
    if (err.name === "SequelizeForeignKeyConstraintError") {
      throw new Error("post or user not found", { cause: { status: 404 } });
    }
    throw err;
  }
}
export async function searchForCommentByword(word) {
  const result = await Comment.findAndCountAll({
    where: { content: { [Op.like]: `%${word}%` } },
  });
  return result;
}
export async function getNewestComments(postId) {
  const result = await Comment.findAll({
    where: { postId: postId },
    attributes: ["id", "content", "createdAt"],
    order: [["createdAt", "DESC"]],
    limit: 3,
  });
  return result;
}
export async function getCommentDetails(commentId) {
  const result = await Comment.findByPk(commentId, {
    attributes: ["id", "content"],
    include: [
      { model: user, as: "user", attributes: ["id", "name", "email"] },
      { model: Post, as: "post", attributes: ["id", "title", "content"] },
    ],
  });
  return result;
}
