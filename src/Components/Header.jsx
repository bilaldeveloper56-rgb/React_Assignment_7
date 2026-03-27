import React from "react";
import mainimg from "../../public/Bilal.jpeg";
const Header = () => {
  return (
    <header className="flex justify-between py-3 md:gap-10 gap-3 md:px-10 px-3">
      <button className="font-bold text-3xl hover:cursor-pointer flex lg:hidden">
        ≡
      </button>
      <div className="bg-gray-200 flex lg:flex-0 flex-1 rounded py-2 px-2 xl:pr-10">
        <button className="font-extralight hover:cursor-pointer">🔍</button>
        <input
          className="outline-none "
          placeholder="Search..."
          type="search"
        />
      </div>
      <div className="flex gap-3 xl:w-[5%] w-[10%]">
        <button className="hover:cursor-pointer">🔔</button>
        <img
          className="md:w-[70%] w-[50%] rounded-full hover:cursor-pointer"
          src={mainimg}
          alt=""
        />
      </div>
    </header>
  );
};

export default Header;
