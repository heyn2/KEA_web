import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import seed from "../data.json";

const PostsContext = createContext(null);
export const usePosts = () => useContext(PostsContext);

const STORAGE_KEY = "app_posts_v1";

export default function PostsProvider({ children }) {
    const [posts, setPosts] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : seed;
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    }, [posts]);

    const createPost = ({ title, content }) => {
        const id = String(Date.now());
        setPosts(prev => [{ id, title, content, comments: [] }, ...prev]);
        return id;
    };

    const updatePost = (id, { title, content }) => {
        setPosts(prev => prev.map(p => (p.id === id ? { ...p, title, content } : p)));
    };

    const addComment = (postId, content) => {
        setPosts(prev =>
            prev.map(p =>
                p.id === postId ? { ...p, comments: [...p.comments, { id: String(Date.now()), content }] } : p
            )
        );
    };

    const value = useMemo(() => ({ posts, createPost, updatePost, addComment }), [posts]);
    return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>;
}
