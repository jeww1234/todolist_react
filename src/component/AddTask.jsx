import React, { use, useEffect, useState } from "react";
import TaskList from "./TaskList";
import Tabs from "./Tabs";

const AddTask = () => {
  const [taskList, setTaskList] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const userInput = (e) => {
    setInputValue(e.target.value);
    console.log(inputValue);
  };

  const addtask = () => {
    console.log("add");
    if (inputValue.trim() === "") return;
  
  const randomId = () =>{
    return Math.random().toString(36).substr(2, 16)
  }

    const newTask = {
      id: randomId(),
      text: inputValue,
      isComplete: false,
    };
    setTaskList([...taskList, newTask]);
    setInputValue("");
  };
  console.log("task", taskList);
  return (
    <div className="main-container h-[90vh] mx-[auto] max-w-[600px] mt-[40px] p-[1vw]">
      <h1 className="m-[0px] text-[#CD853F]">햄찌 List</h1>
      <section className="input-area my-[1vh]">
        <input type="text" onChange={userInput} />
        <button className="ms-[0.2vw]" onClick={addtask}>
          +
        </button>
      </section>

      <section className="task-area border">
        <Tabs />
        <div>
          <TaskList taskList={taskList} setTaskList={setTaskList}/>
        </div>
      </section>
    </div>
  );
};

export default AddTask;
