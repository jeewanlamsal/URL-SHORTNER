export default function UrlTable({ urls, onDelete, onCopy }) {
  return (
    <div className="mt-8 overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-700 text-sm">
            <th className="p-3">FULLURL</th>
            <th className="p-3">SHORTURL</th>
            <th className="p-3">CLICKS</th>
            <th className="p-3">ACTION</th>
          </tr>
        </thead>
        <tbody>
          {urls.map((url) => (  //maps/give full url 
            <tr key={url._id} className="border-b border-gray-700"> 
            {/* url._id is an unique id for each row */}
              <td className="p-3 text-blue-400">{url.fullUrl}</td>
              <td className="p-3">{url.shortUrl}</td>
              <td className="p-3">{url.clicks}</td>
              <td className="p-3 flex gap-3">
                <button
                  onClick={() => onCopy(url.shortUrl)}
                  className="text-blue-400 hover:text-blue-600"
                >
                  📋
                </button>
                <button
                  onClick={() => onDelete(url._id)}
                  className="text-red-400 hover:text-red-600"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="text-center text-gray-500 mt-4 text-sm">
        Copyright © URLShortner | Jeewan Lamsal
      </p>
    </div>
  );
}
