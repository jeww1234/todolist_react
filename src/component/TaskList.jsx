import React from "react";

const TaskList = ({ taskList, toggleComplete, deleteTask}) => {
  

  return (
    <div className="flex flex-col items-center">
      {taskList.map((task) => (
        <div
          key={task.id}
          className={`${task.isComplete ? "bg-[green]" : ""} flex justify-between items-center border border-t-[0px] task-box w-[95%]`}
        >
          <span className={`task-text ${task.isComplete ? "line-through text-[lightgray]" : ""} flex items-center`}>
            <span className="text-[gray] text-[0.8rem] me-[1vw] flex items-center">
              {task.importLevel === "high" && "🔥🔥🔥"}
              {task.importLevel === "medium" && "🔥🔥"}
              {task.importLevel === "low" && "🔥"}
            </span>
            {task.text}
          </span>
          <div className="flex items-center">
            <button className="max-w-[30px] m-[0.1vw] cursor-pointer flex" onClick={() => toggleComplete(task)}>
              <img className={`${task.isComplete ? "hidden" : ""} max-w-[15px]`} src="/check.png" alt="" />
              <img className={`${task.isComplete ? "" : "hidden"} max-w-[15px]`} src="/turn.png" alt="" />
            </button>
            <button className="max-w-[30px] m-[0.1vw] cursor-pointer flex" onClick={() => deleteTask(task)}>
              <img className={`max-w-[15px]`} src="/휴지통.png" alt="" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
