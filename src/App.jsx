import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  function counting(e) {
    let words = e.target.value;

    setText(words);
  }
  function clear() {
    setText("");
  }
  return (
      <>
    {/* Main Div */}
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">

      {/* Inner Div */}
      <div className="w-full max-w-xl bg-white shadow-xl rounded-2xl p-6">

        <h1 className="rounded-lg mb-6 w-full bg-blue-600 text-white p-4 text-2xl font-bold text-center">
          Word & Characters Counter
        </h1>

        <textarea
          className="w-full h-48 border-2 border-gray-300 rounded-xl p-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 resize-none"
          value={text}
          onChange={counting}
          placeholder="Enter your text here..."
        />

        {/* Word & Character Count */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mt-5">

          <p className="bg-blue-100 text-blue-700 rounded-lg p-3 w-full text-center font-semibold">
            Words: {text.trim() === "" ? 0 : text.trim().split(/\s+/).length}
          </p>

          <p className="bg-green-100 text-green-700 rounded-lg p-3 w-full text-center font-semibold">
            Characters: {text.length}
          </p>

        </div>

        {/* Clear Button */}
        <button
          className="mt-6 bg-red-500 hover:bg-red-600 active:scale-95 transition text-white rounded-lg w-full p-3 font-bold"
          onClick={clear}
        >
          Clear
        </button>

      </div>
    </div>
  </>
  );
}

export default App;
