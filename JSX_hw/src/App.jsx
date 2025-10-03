import React from "react";
import Intro from "./Intro.jsx";
import Navbar from "./Navbar.jsx";
import Post from "./Post.jsx";

const App = () => {
    return (
        <div>
            <Intro name="Akuya" school="MIT" city="Boston" />
            <Navbar />
            <Post date="2025-10-9" content="Welcome to Huaxiaoke Offical😊" />
        </div>
    )
}

export default App