import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import TextInput from "../ui/TextInput";
import Button from "../ui/Button";
import { usePosts } from "../../posts/PostsProvider";

const Wrapper = styled.div`
    padding: 16px; width: calc(100% - 32px);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
`;
const Container = styled.div`
    width: 100%; max-width: 720px;
    & > * { :not(:last-child) { margin-bottom: 16px; } }
`;

function PostWritePage({ mode = "create" }) {
    const navigate = useNavigate();
    const { postId } = useParams();
    const { posts, createPost, updatePost } = usePosts();

    const editing = mode === "edit";
    const target = editing ? posts.find(p => p.id === postId) : null;

    const [title, setTitle] = useState(editing ? target?.title ?? "" : "");
    const [content, setContent] = useState(editing ? target?.content ?? "" : "");

    useEffect(() => {
        if (editing && !target) {
            // 잘못된 URL일 때 목록으로
            navigate("/");
        }
    }, [editing, target, navigate]);

    const handleSubmit = () => {
        const t = title.trim();
        const c = content.trim();
        if (!t || !c) return;

        if (editing) {
            updatePost(postId, { title: t, content: c });
            navigate(`/post/${postId}`);
        } else {
            const newId = createPost({ title: t, content: c });
            navigate(`/post/${newId}`);
        }
    };

    return (
        <Wrapper>
            <Container>
                <TextInput height={20} value={title} onChange={(e) => setTitle(e.target.value)} />
                <TextInput height={480} value={content} onChange={(e) => setContent(e.target.value)} />
                <Button title={editing ? "글 수정하기" : "글 작성하기"} onClick={handleSubmit} />
            </Container>
        </Wrapper>
    );
}
export default PostWritePage;
