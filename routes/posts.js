import express from "express";
import {
    getAllPostsController,
    getPostByIdController,
    getPostsByUserController,
    createPostController,
    updatePostController,
    deletePostController,
} from "../controllers/posts.js";
import authorize from "../middlewares/authorize.js";
import Joi from "joi";

const router = express.Router();

const postSchema = Joi.object({
    title: Joi.string().required(),
    content: Joi.string().required(),
});

function validatePost(req, res, next) {
    const { error, value } = postSchema.validate(req.body);
    if (error) return res.status(422).json({ status: 'error', message: error.details[0].message });
    req.body = value;
    next();
}

router.get("/", getAllPostsController);
router.get("/user/:userId", getPostsByUserController);
router.get("/:id", getPostByIdController);

router.post("/", authorize, validatePost, createPostController);
router.put("/:id", authorize, validatePost, updatePostController);
router.delete("/:id", authorize, deletePostController);

export default router;
//get/posts
//get/posts/user/USER_ID

