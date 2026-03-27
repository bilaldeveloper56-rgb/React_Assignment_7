import React from "react";

const Sidebar = () => {
  return (
    <div className="w-65 lg:flex flex-col justify-between text-white px-10 py-10 bg-black/85 h-[100vh] hidden">
      <div className="flex flex-col gap-3">
        <div className="flex gap-2 font-light hover:bg-gray-500 py-2 px-4 rounded">
          <button className="">🪟</button>
          <a href="">Dashboard</a>
        </div>
        <div className="flex gap-2 font-light hover:bg-gray-500 py-2 px-4 rounded">
          <button>📁</button>
          <a href="">Projects</a>
        </div>
        <div className="flex gap-2 font-light hover:bg-gray-500 py-2 px-4 rounded">
          <button>📶</button>
          <a href="">Analytics</a>
        </div>
        <div className="flex gap-2 font-light hover:bg-gray-500 py-2 px-4 rounded">
          <button>⚙️</button>
          <a href="">Setting</a>
        </div>
        <div className="flex gap-2 font-light hover:bg-gray-500 py-2 px-4 rounded">
          <button>👤</button>
          <a href="">Profile</a>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <button className="bg-blue-600 rounded px-5 m-auto py-1 hover:cursor-pointer hover:bg-blue-800">
          Upgrade Plan
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
