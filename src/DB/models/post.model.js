import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connection.js";
import user from "./user.model.js";

class Post extends Model {}

Post.init(
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Post",
    paranoid: true,
  },
);
Post.belongsTo(user, {
  foreignKey: {
    name: "userId",
    allowNull: false,
  },
  as: "user",
});
export default Post;
