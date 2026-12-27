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
    name: "Comment",
  },
);

Comment.belongsTo(user, {
  foreignKey: {
    name: "userId",
    allowNull: false,
  },
});
Comment.belongsTo(Post, {
  foreignKey: {
    name: "postId",
    allowNull: false,
  },
});

export default Comment;
