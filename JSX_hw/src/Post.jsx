import React, { useState } from "react";

const Post = (props) => {
    const [isLiked, setLike] = useState(false)
    return (
        <div>
            <h3>{props.date}</h3>
            <p>{props.content}</p>
            <button onClick={() => setLike(!isLiked)}>
                {isLiked ? "Liked" : "Like"}
            </button>
        </div>
    )
}

export default Post