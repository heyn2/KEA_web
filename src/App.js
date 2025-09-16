import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import styled from "styled-components";
import MainPage from "./component/page/MainPage";
import PostWritePage from "./component/page/PostWritePage";
import PostViewPage from "./component/page/PostViewPage";
import PostsProvider from "./posts/PostsProvider";

const MainTitleText = styled.p`
    font-size: 24px;
    font-weight: bold;
    text-align: center;
`;

function App() {
    return (
        <PostsProvider>
            <BrowserRouter>
                <MainTitleText>KaKao Academy of Gachon Univ. </MainTitleText>
                <Routes>
                    <Route index element={<MainPage />} />
                    <Route path="post-write" element={<PostWritePage mode="create" />} />
                    <Route path="post/:postId" element={<PostViewPage />} />
                    <Route path="post-edit/:postId" element={<PostWritePage mode="edit" />} />
                </Routes>
            </BrowserRouter>
        </PostsProvider>
    );
}
export default App;
