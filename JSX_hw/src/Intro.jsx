import React from "react";

const Intro = (props) => {
    return (
        <div>
            <h1>Hello, {props.name}!</h1>
            <p>You are a student at {props.school} in {props.city}.</p>
        </div>
    )
}

export default Intro