"use client";
import React from "react";
import Navbar from "./custom-ui/Navbar";

const NotFound = () => {
  return (
    <>
      <Navbar />
      <div className="h-screen bg-[#12071F] text-white flex justify-center items-center">
        <div className="flex flex-col items-center justify-center">
          <span className="text-4xl font-bold">404</span>
          <span className="tracking-widest uppercase text-xs">
            Page not found
          </span>
        </div>
      </div>
    </>
  );
};

export default NotFound;
