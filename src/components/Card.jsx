import React from "react";
import { HiArrowLongRight } from "react-icons/hi2";

const Card = ({ width, startProj, para }) => {
  return (
    <div
      className={`p-5 bg-zinc-700 rounded-xl ${width} min-h-[25rem] hover:bg-violet-600 " flex flex-col justify-between `}
    >
      <div className="w-full">
        <div className="flex justify-between items-center w-full">
          <h3>Up Next: Culture</h3>
          <HiArrowLongRight />
        </div>
        <h1 className="text-3xl font-medium mt-5">Who we are </h1>
      </div>
      <div className="down w-full ">
        {startProj && (
          <>
            <h1 className="text-6xl leading-none tracking-tight font-semibold ">
              Start a Project
            </h1>
            <button className="px-4 py-1  rounded-full  text-white border border-zinc-100 mt-5">
              Contact us
            </button>
          </>
        )}

        {para && (
          <p className="text-xs text-zinc-400 mt-3">
            Explore what drives our team.
          </p>
        )}
      </div>
    </div>
  );
};

export default Card;
