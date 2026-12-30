import { fn, col } from "sequelize";
import Comment from "../../DB/models/comment.model.js";
import Post from "../../DB/models/post.model.js";
import user from "../../DB/models/user.model.js";

// Post Services
export async function createPost({ userId, title, content }) {
  const userRecord = await user.findByPk(userId, {
    attributes: { include: ["id"], exclude: ["password", "role"] },
  });
  if (userRecord) {
    const postRecord = new Post({
      userId,
      title,
      content,
    });
    try {
      await postRecord.save();
    } catch (err) {
      console.log("-----Post created Error------");
      if (err.name === "SequelizeValidationError") {
        console.log(err.name, err.message.split(" ")[2].split(".")[1]);
        const fieldMissing = err.message.split(" ")[2].split(".")[1];
        throw new Error(`Post body missing ${fieldMissing}`, {
          cause: { status: 400 },
        });
      }
      throw err;
    }
    return { message: "Post created successfully." };
  }
  return null;
}
export async function deletePost({ postId, userId }) {
  const postRecord = await Post.findByPk(postId);
  if (postRecord) {
    let deleteCount = 0;
    if (postRecord.userId === Number(userId)) {
      deleteCount = await Post.destroy({ where: { id: postId } });
    }
    return {
      isPostExist: true,
      canDelete: postRecord.userId === Number(userId),
      deleteCount,
    };
  }
  return { isPostExist: false, canDelete: false };
}
export async function getPosts() {
  const posts = await Post.findAll({
    include: [
      { model: user, as: "user", attributes: ["id", "name"] },
      { model: Comment, as: "comments", attributes: ["id", "content"] },
    ],
    attributes: ["id", "title"],
  });
  return posts;
}
export async function getPostCommentCount() {
  const posts = await Post.findAll({
    attributes: [
      "id",
      "title",
      "id",
      [fn("COUNT", col("comments.id")), "commentCount"],
    ],
    include: [
      {
        model: Comment,
        as: "comments",
        attributes: [],
      },
    ],
    group: ["Post.id"],
  });
  return posts;
}
