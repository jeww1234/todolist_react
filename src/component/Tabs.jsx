import React, { useState } from "react";
import TaskList from "./TaskList";

const Tabs = ({ setFilterMode, setTaskList, taskList }) => {
  const [active, setActive] = useState("All");
  const priority = { high: 3, medium: 2, low: 1 };

  const checkMode = (mode) => {
    setFilterMode(mode);
    setActive(mode);
  };

  const sortLevel = (order) => {
    const sorted = [...taskList].sort((a, b) => {
      return order === "asc"
        ? priority[a.importLevel] - priority[b.importLevel]
        : priority[b.importLevel] - priority[a.importLevel];
    });
    setTaskList(sorted)
  };

  return (
    <div>
      <div className="task-tabs flex border-[2px] relative p-[5px] justify-between rounded-[8px]">
        <div className="flex items-center" style={{fontWeight:"bolder"}}>
          <div
            onClick={() => checkMode("All")}
            className={`tab ${
              active === "All" ? "active font-bold" : ""
            } px-[1vw]`}
          >
            All
          </div>
          <span className="p-[5px]">|</span>
          <div
            onClick={() => checkMode("DONE")}
            className={`tab ${
              active === "DONE" ? "active font-bold" : ""
            } px-[1vw]`}
          >
            DONE
          </div>
          <span className="p-[5px]">|</span>
          <div
            onClick={() => checkMode("NDONE")}
            className={`tab ${
              active === "NDONE" ? "active font-bold" : ""
            } px-[1vw]`}
          >
            NDONE
          </div>
        </div>
        <select onChange={(e)=>sortLevel(e.target.value)} className="rounded-[8px]">
          <option value="">정렬</option>
          <option value="asc">오름</option>
          <option value="desc">내림</option>
        </select>
      </div>
    </div>
  );
};

export default Tabs;
