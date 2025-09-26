import { useEffect, useState } from "react";
import Header from "./components/Header";
import UrlForm from "./components/UrlForm";
import UrlTable from "./components/urlTable";

function App() {
  const [urls, setUrls] = useState([]);  //hold an array of url object from backend

  // Fetch URLs from backend
  useEffect(() => {  //runs function inside only once after the components mounts
    fetch("http://localhost:5001/api/shortUrl")
      .then((res) => res.json())  //convert the response into json format
      .then((data) => setUrls(data))  // take json data and seturl(data) replaces your current url and display the url in UrlTable.
      .catch((err) => console.error(err));
  }, []);  //[] this empty dependency array means it will not rerun on updates.

  // Add new URL
  const addUrl = async (fullUrl) => {
    const res = await fetch("http://localhost:5001/api/shortUrl", {
      method: "POST",  //create operation in backend
      headers: { "Content-Type": "application/json" },  //says content type is json
      body: JSON.stringify({ fullUrl }),  //convert fullurl into json
    });
    if (res.ok) {  //if server send ok 200-299 signal
      const newUrl = await res.json();  //convert response into json format
      setUrls((prev) => [...prev, newUrl]);  //update react state with new url
    }  // prev is current url and it will be replaced by new one
  };

  // Delete URL
  const deleteUrl = async (id) => {
    await fetch(`http://localhost:5001/api/shortUrl/${id}`, {
      method: "DELETE",
    });
    setUrls((prev) => prev.filter((url) => url._id !== id));  //filter the url with id
  };

  // Copy short URL
  const copyUrl = (shortUrl) => {
    navigator.clipboard.writeText(  //copy the url into clipboard
      `http://localhost:5001/api/shortUrl/${shortUrl}`
    );
    
    alert("Short URL copied!");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="container mx-auto px-6">
        <UrlForm onAddUrl={addUrl} />
        <UrlTable urls={urls} onDelete={deleteUrl} onCopy={copyUrl} />
      </main>
    </div>
  );
}

export default App;
