# Assignment 5: Sequelize

A REST API for a small blog, built with Express and Sequelize. It has users, posts and comments, with model validation, a hook and soft delete.

Part of the **Route Academy Node JS BootCamp**.

## Tech stack

- Node.js and Express
- Sequelize
- MySQL (MariaDB through XAMPP)

## Getting started

1. Install the packages:

   ```bash
   npm install
   ```

2. Start MySQL and create an empty database:

   ```sql
   CREATE DATABASE blog_app;
   ```

   The app connects to `localhost` as `root` with no password (the XAMPP defaults). To change this, edit `src/DB/connection.js`.

3. Start the server:

   ```bash
   npm run start:dev
   ```

The API runs on `http://localhost:3000`, and the tables are created on the first start.

## API

### Users

| Method | URL | What it does |
|---|---|---|
| POST | `/users/signup` | Create a user, if the email is new |
| PUT | `/users/:id` | Create or update a user by id, with validation skipped |
| GET | `/users/by-email?email=` | Find a user by email |
| GET | `/users/:id` | Get a user by id, without the role |

### Posts

| Method | URL | What it does |
|---|---|---|
| POST | `/posts` | Create a post |
| DELETE | `/posts/:postId` | Soft-delete a post, by its owner only |
| GET | `/posts/details` | All posts with their user and comments |
| GET | `/posts/comment-count` | All posts with their number of comments |

### Comments

| Method | URL | What it does |
|---|---|---|
| POST | `/comments` | Create many comments at once |
| PATCH | `/comments/:commentId` | Update a comment, by its owner only |
| POST | `/comments/find-or-create` | Return the comment if it exists, or create it |
| GET | `/comments/search?word=` | Comments that contain a word, with their count |
| GET | `/comments/newest/:postId` | The 3 newest comments of a post |
| GET | `/comments/details/:id` | A comment with its user and post |

## Notes

- The brief uses both `/user` and `/users`. All user routes here start with `/users`.
- To delete a post, send the id of the user who asks in the body: `{ "userId": 1 }`.

## Postman

Import `blog-api.postman_collection.json` into Postman. On an empty database, send **Create Post** twice, because **Delete Post** deletes post 2.

## Bonus

`bonus.js` has my solution to [Remove Element](https://leetcode.com/problems/remove-element/) on LeetCode.
