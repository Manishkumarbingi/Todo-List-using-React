import React from "react";

function Fottor({ completed, uncompleted, display, setdisplay }) {
  const toogle = () => {
    setdisplay(!display);
  };
  return (
    <div className="bg-blue-400 flex flex-row justify-around h-15 items-center text-3xl">
      <p>
        {uncompleted.length}/{completed.length + uncompleted.length}
      </p>
      <p onClick={toogle} className="cursor-pointer">
        {display ? "Uncompleted Tasks" : "completed Tasks"}
      </p>
    </div>
  );
}

export default Fottor;
