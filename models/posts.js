import fs from 'fs/promises';
import path from 'path';
import { v7 as uuidv7 } from "uuid";

const dataDir = path.join(process.cwd(), "data");
const postsFile = path.join(dataDir, "posts.json");

export async function initializeDataFile () {
    try {
        await fs.access(postsFile);
    } catch {
        await fs.writeFile(postsFile, JSON.stringify([], null, 2));
    }
}

async function readPosts() {
    const data = await fs.readFile(postsFile, "utf-8");
    return JSON.parse(data || "[]");
}

async function writePosts(posts) {
    await fs.writeFile(postsFile, JSON.stringify(posts, null, 2));
}

export async function getAllPosts(filters = {}) {
    const posts = await readPosts();
    return filters.id ? posts.filter(p => p.id === filters.id) : posts;
}

export async function getPostById(postId) {
    const posts = await readPosts();
    return posts.find(p => p.id === postId) || null;
}

export async function getPostsByUserId(userId) {
    const posts = await readPosts();
    return posts.filter(p => p.userId === userId);
}

export async function createPost({ title, content, userId }) {
    const posts = await readPosts();
    const newPost = {
        id: uuidv7(),
        title,
        content,
        userId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    posts.push(newPost);
    await writePosts(posts);
    return newPost;
}

export async function updatePost(postId, updates) {
    const posts = await readPosts();
    const index = posts.findIndex(p => p.id === postId);
    if (index === -1) return null;

    posts[index] = { ...posts[index], ...updates, updatedAt: new Date().toISOString() };
    await writePosts(posts);
    return posts[index];
}

export async function deletePost(postId) {
    const posts = await readPosts();
    const index = posts.findIndex(p => p.id === postId);
    if (index === -1) return false;

    posts.splice(index, 1);
    await writePosts(posts);
    return true;
}