import {
    getAllPosts,
    getPostById,
    getPostsByUserId,
    createPost,
    updatePost,
    deletePost,
} from "../models/posts.js";

import { findUserByID as getUserById } from "../models/users.js";

export async function getAllPostsController(req, res, next) {
    try {
        const { id } = req.query;
        const posts = await getAllPosts(id ? { id } : {});

        const postsWithUsers = await Promise.all(
            posts.map(async (post) => {
                const user = await getUserById(post.userId);
                return { ...post, user };
            })
        );

        return res.json({ status: "ok", posts: postsWithUsers });
    } catch (err) {
        next(err);
    }
}

export async function getPostByIdController(req, res, next) {
    try {
        const { id } = req.params;

        const post = await getPostById(id);
        if (!post) {
            return res.status(404).json({ status: "error", message: "Post not found" });
        }

        const user = await getUserById(post.userId);
        return res.json({ status: "ok", post: { ...post, user } });
    } catch (err) {
        next(err);
    }
}

export async function getPostsByUserController(req, res, next) {
    try {
        const { userId } = req.params;
        const posts = await getPostsByUserId(userId);
        return res.json({ status: "ok", posts });
    } catch (err) {
        next(err);
    }
}

export async function createPostController(req, res, next) {
    try {
        const { title, content } = req.body;

        const newPost = await createPost({
            title,
            content,
            userId: req.userId,
        });

        return res.status(201).json({ status: "ok", post: newPost });
    } catch (err) {
        next(err);
    }
}

export async function updatePostController(req, res, next) {
    try {
        const { id } = req.params;
        const { title, content } = req.body;

        const existing = await getPostById(id);
        if (!existing) return res.status(404).json({ status: "error", message: "Post not found" });

        if (existing.userId !== req.userId)
            return res.status(403).json({ status: "error", message: "Not allowed" });

        const updated = await updatePost(id, { title, content });
        return res.json({ status: "ok", post: updated });
    } catch (err) {
        next(err);
    }
}

export async function deletePostController(req, res, next) {
    try {
        const { id } = req.params;

        const existing = await getPostById(id);
        if (!existing) return res.status(404).json({ status: "error", message: "Post not found" });

        if (existing.userId !== req.userId)
            return res.status(403).json({ status: "error", message: "Not allowed" });

        await deletePost(id);
        return res.json({ status: "ok", message: "Post deleted" });
    } catch (err) {
        next(err);
    }
}