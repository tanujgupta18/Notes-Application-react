import React, { useState } from "react";

const App = () => {
  const [title, seTitle] = useState("");
  const [details, setDetails] = useState("");

  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);
    console.log(copyTask);

    seTitle("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex flex-col lg:w-1/2 items-start gap-4 p-10"
      >
        <h1 className="text-4xl font-bold">Add Notes</h1>
        <input
          className="px-5 py-2 w-full border-2 outline-none rounded font-medium"
          type="text"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => {
            seTitle(e.target.value);
          }}
        />
        <textarea
          className="px-5 py-2 h-32 w-full border-2 rounded outline-none font-medium"
          type="text"
          placeholder="Write Details here"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />
        <button className="py-2 px-5 w-full active:scale-95 bg-white text-black rounded outline-none font-medium cursor-pointer">
          Add Note
        </button>
      </form>
      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="card flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl pt-9 pb-4 px-4 text-black bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]"
              >
                <div>
                  <h3 className="leading-tight text-lgl font-bold">
                    {elem.title}
                  </h3>
                  <p className="mt-2 leading-tight text-xs font-semibold text-gray-600">
                    {elem.details}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
