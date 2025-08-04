import { useState, useEffect } from "react";
import Fottor from "./Components/Fottor";
import "./App.css";
import Header from "./Components/Header";

function App() {
  const [completed, setCompleted] = useState([]);
  const [uncompleted, setUncompleted] = useState([]);
  const [display, setdisplay] = useState(true);
  const [showOptions, setShowOptions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const newtask = () => {
    const todo = prompt("Enter Your new task")?.trim();
    if (todo) {
      const updated = [todo, ...uncompleted];
      setUncompleted(updated);
      localStorage.setItem("uncompleted", JSON.stringify(updated));
    }
  };

  const handleCheckboxToggle = (todo) => {
    const task = todo;
    const index = uncompleted.findIndex((t) => t === todo);

    // Remove from uncompleted
    const updatedUncompleted = [...uncompleted];
    updatedUncompleted.splice(index, 1);
    setUncompleted(updatedUncompleted);
    localStorage.setItem("uncompleted", JSON.stringify(updatedUncompleted));

    // Add to completed
    const updatedCompleted = [task, ...completed];
    setCompleted(updatedCompleted);
    localStorage.setItem("completed", JSON.stringify(updatedCompleted));
    window.location.reload();
  };

  const handleoptions = (index) => {
    setSelectedIndex(index);
    setShowOptions(!showOptions);
  };

  const handleUpdate = () => {
    const updatedTask = prompt(
      "Update your task",
      uncompleted[selectedIndex]
    )?.trim();
    if (updatedTask) {
      const updatedList = [...uncompleted];
      updatedList[selectedIndex] = updatedTask;
      setUncompleted(updatedList);
      localStorage.setItem("uncompleted", JSON.stringify(updatedList));
    }
    setShowOptions(false);
  };

  const handleDelete = () => {
    const updatedList = [...uncompleted];
    updatedList.splice(selectedIndex, 1);
    setUncompleted(updatedList);
    localStorage.setItem("uncompleted", JSON.stringify(updatedList));
    setShowOptions(false);
  };

  // Sync from localStorage once on mount
  useEffect(() => {
    const uncompletedData = localStorage.getItem("uncompleted");
    const completedData = localStorage.getItem("completed");

    if (uncompletedData) {
      setUncompleted(JSON.parse(uncompletedData));
    } else {
      localStorage.setItem("uncompleted", JSON.stringify([]));
    }

    if (completedData) {
      setCompleted(JSON.parse(completedData));
    } else {
      localStorage.setItem("completed", JSON.stringify([]));
    }
  }, []);

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-black text-white">
      <div className="app h-[80vh] w-1/3 flex flex-col bg-white rounded-4xl overflow-hidden">
        <Header />
        <div className="content flex-1 overflow-y-auto text-black scrollbar hide-scrollbar">
          {display
            ? uncompleted.map((todo, index) => (
                <div
                  key={index}
                  className="m-2 h-10 w-auto border-2 border-black flex items-center p-2 rounded-2xl"
                >
                  <input
                    type="checkbox"
                    className="mr-2 cursor-pointer"
                    onChange={() => handleCheckboxToggle(todo)}
                  />

                  <p className="truncate max-w-full overflow-hidden whitespace-nowrap flex-grow">
                    {todo}
                  </p>

                  <p
                    className="ml-2 font-bold cursor-pointer"
                    onClick={() => handleoptions(index)}
                  >
                    &#8942;
                  </p>
                </div>
              ))
            : completed.map((todo, index) => (
                <div
                  key={index}
                  className="m-2 h-10 w-auto border-2 border-black flex items-center p-2 rounded-2xl"
                >
                  <p className="truncate max-w-full overflow-hidden whitespace-nowrap flex-grow">
                    {todo}
                  </p>
                </div>
              ))}
          <button
            className="sticky bottom-4 ml-90 right-4 bg-red-400 h-10 w-32 text-white font-medium rounded-2xl z-10"
            onClick={newtask}
          >
            New Task
          </button>
        </div>
        <Fottor
          completed={completed}
          uncompleted={uncompleted}
          display={display}
          setdisplay={setdisplay}
        />
      </div>

      {showOptions && (
        <ul className="flex w-60 h-20 border-2 rounded-2xl text-black fixed top-1/2 bg-white items-center justify-around z-50">
          <li>
            <button
              className="bg-pink-400 p-2 px-4 rounded-2xl"
              onClick={handleUpdate}
            >
              Update
            </button>
          </li>
          <li>
            <button
              className="bg-blue-400 p-2 px-4 rounded-2xl"
              onClick={handleDelete}
            >
              Delete
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}

export default App;
