import React, { useState } from "react";

function Counting() {
  const [count, setCount] = useState(0);
  console.log("👉 Component re-render");
  let message = "Normal";
  let textColor = "text-green-500";

  if (count > 5) {
    message = "Too many!";
    textColor = "text-red-500";
  } else if (count > 3) {
    message = "Getting high...";
    textColor = "text-orange-500";
  }
  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="bg-white p-6 rounded-xl shadow-md text-center w-64">
        <p className="text-lg font-semibold mb-4">
          Đã bấm: <span className="text-blue-500">{count}</span>
        </p>

        <p className={`mb-4 font-medium ${textColor}`}>{message}</p>
        <button
          onClick={() => setCount(count + 1)}
          className="w-full py-2 bg-blue-500 text-white rounded-lg
                     hover:bg-blue-600 transition"
        >
          Bấm vào đây
        </button>
      </div>
    </div>
  );
}

export default Counting;
