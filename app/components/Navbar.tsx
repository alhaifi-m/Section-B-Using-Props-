import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
   <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-gray-900">Student Roster</h1>
          <p className="text-xs text-gray-400">CPRG 306. Props Demo</p>
        </div>
        <span className="text-xs bg-blue-700 font-semibold px-3 py-1 rounded-full">
          Week 4
        </span>
      </div>
      <Link href="/about">About us</Link>
    </header>
  );
};

export default Navbar;
