import React, { useState } from "react";

const Tabs = ({ setFilterMode }) => {
  const [active, setActive] = useState("All");

  const checkMode = (mode) => {    
    setFilterMode(mode);
    setActive(mode);
  };

  return (
    <div>
      <div className="task-tabs flex border-[1.5px] relative p-[5px]">        
        <div onClick={()=>checkMode("All")} className={`tab ${active === "All" ? "active font-bold" : ""} px-[1vw]`}>
          All
        </div>
        <div onClick={()=>checkMode("DONE")} className={`tab ${active === "DONE" ? "active font-bold" : ""} px-[1vw]`}>
          DONE
        </div>
        <div onClick={()=>checkMode("NDONE")} className={`tab ${active === "NDONE" ? "active font-bold" : ""} px-[1vw]`}>
          NDONE
        </div>
      </div>
    </div>
  );
};

export default Tabs;
