import {useState} from "react";

function App() {
    const todo= useState(""); // 상태(state)를 관리하는 함수

    return <div>
        <h1>My Todo</h1>
        <form>
            <input placeholder={"Write your to do ..."}/>
            <button>Add To Do</button>
        </form>
    </div>
}

export default App
