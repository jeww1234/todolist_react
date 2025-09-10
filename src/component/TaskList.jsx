import React from "react";

const TaskList = ({ taskList, setTaskList }) => {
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
    <div>
      {taskList.map((task) => (
        <div
          key={task.id}
          className="flex p-[0.5vw] justify-between items-center border-b"
        >
          <span className={task.isComplete ? "line-through text-[gray]" : ""}>
            {task.text}
          </span>
          <div className="flex items-center">
            <button className="m-[0.1vw]" onClick={() => toggleComplete(task)}>
              Check
            </button>
            <button className="m-[0.1vw]" onClick={() => deleteTask(task)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
