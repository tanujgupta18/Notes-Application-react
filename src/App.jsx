import React, { useState } from "react";

const App = () => {
  const [title, seTitle] = useState("");
  const [details, setDetails] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(title, details);

    seTitle("");
    setDetails("");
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
          placeholder="Write Details"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />
        <button className="py-2 px-5 w-full bg-white text-black rounded outline-none font-medium cursor-pointer">
          Add Note
        </button>
      </form>
      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap gap-5 mt-5 h-full overflow-auto">
          <div className="card h-52 w-40 rounded-2xl bg-white"></div>
          <div className="card h-52 w-40 rounded-2xl bg-white"></div>
        </div>
      </div>
    </div>
  );
};

export default App;
