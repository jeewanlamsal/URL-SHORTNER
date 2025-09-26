import { useState } from "react";

export default function UrlForm({ onAddUrl }) {  //define a function UrlForm which receives props. it is passed to app.js
  const [url, setUrl] = useState("");  //set url update state when user typed url

  const handleSubmit = async (e) => {  //it runs when form is submitted
    e.preventDefault();  //prevent page from refreshing
    if (!url) return;  //if input is empty exit early and do nothing

    await onAddUrl(url);  //call onAddUrl from App.js and pass url to backend
    setUrl("");  //reset the input field to empty
  };

  return (
    <div className="bg-gray-800 rounded-2xl shadow-lg p-6 text-center mt-6">
      <h2 className="text-2xl font-semibold mb-2">URL Shortner</h2>
      <p className="text-gray-400 mb-6">paste your untidy link to shorten it</p>

      <form
        onSubmit={handleSubmit}
        className="flex items-center justify-center gap-2"
      >
        <span className="bg-gray-700 px-4 py-3 rounded-l-lg">
          untidy link
        </span>
        <input
          type="text"
          placeholder="add your link"
          className="flex-1 px-4 py-3 rounded-r-lg text-white bg-gray-700 focus:outline-none"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          type="submit"
          className="ml-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          Shorten URL
        </button>
      </form>
    </div>
  );
}
