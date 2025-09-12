import React, { use, useEffect, useState } from "react";
import TaskList from "./TaskList";
import Tabs from "./Tabs";

const AddTask = () => {
  const [taskList, setTaskList] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [filterMode, setFilterMode] = useState("All");
  const [importLevel, setImportLevel] = useState("");

  const userInput = (e) => {
    setInputValue(e.target.value);
    console.log(inputValue);
  };

  const addtask = () => {
    console.log("add");
    if (inputValue.trim() === "" || importLevel === "") {
      alert("할 일과 중요도를 모두 입력해주세요!");
      return;
    }

    const randomId = () => {
      return Math.random().toString(36).substr(2, 16);
    };

    const newTask = {
      id: randomId(),
      text: inputValue,
      isComplete: false,
      importLevel: importLevel,
    };
    setTaskList([...taskList, newTask]);
    setInputValue("");
  };
  console.log("task", taskList);

  const keyEnter = (e) => {
    if (e.key === "Enter") {
      addtask();
    }
  };

  const getFilteredTasks = () => {
    if (filterMode === "DONE")
      return taskList.filter((task) => task.isComplete);
    if (filterMode === "NDONE")
      return taskList.filter((task) => !task.isComplete);
    return taskList;
  };

  const toggleComplete = (item) => {
    const updateList = taskList.map((task) =>
      task.id == item.id ? { ...task, isComplete: !task.isComplete } : task
    );
    setTaskList(updateList);
  };
  const deleteTask = (item) => {
    const updateList = taskList.filter((task) => task.id !== item.id);
    setTaskList(updateList);
  };

  return (
    <div className="main-container h-[90vh] mx-[auto] max-w-[550px] p-[1vw]">
      <h1 className="m-[0px] text-[black] title">햄찌 List</h1>
      <section className="input-area my-[1vh]">
        <select
          type="text"
          value={importLevel}
          onChange={(e) => setImportLevel(e.target.value)}
          className="me-[0.5vw] p-[0.3vw] rounded-[5px]"
        >
          <option value="">중요도</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <input
          placeholder="오늘 햄찌가 할 일은 뭐야?"
          type="text"
          onChange={userInput}
          value={inputValue}
          onKeyDown={(e) => keyEnter(e)}
          className="p-[0.3vw] rounded-[5px] border-[1px] w-[60%]"
        />

        <button
          className="ms-[0.1vw] px-[0.8vw] py-[0.3vw] rounded-[5px]"
          onClick={addtask}
        >
          +
        </button>
      </section>

      <section className="task-area">
        <Tabs
          setFilterMode={setFilterMode}
          taskList={taskList}
          setTaskList={setTaskList}
        />
        <div>
          <TaskList
            taskList={getFilteredTasks()}
            setTaskList={setTaskList}
            toggleComplete={toggleComplete}
            deleteTask={deleteTask}
          />
        </div>
      </section>
    </div>
  );
};

export default AddTask;
