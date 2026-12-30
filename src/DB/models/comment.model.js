import { sequelize } from "../connection.js";
import { DataTypes, Model } from "sequelize";
import user from "./user.model.js";
import Post from "./post.model.js";

class Comment extends Model {}

Comment.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Comment",
  },
);

Comment.belongsTo(user, {
  foreignKey: {
    name: "userId",
    allowNull: false,
  },
  as: "user",
});
Comment.belongsTo(Post, {
  foreignKey: {
    name: "postId",
    allowNull: false,
  },
  as: "post",
});
Post.hasMany(Comment, {
  foreignKey: {
    name: "postId",
    allowNull: false,
  },
  as: "comments",
});
export default Comment;
