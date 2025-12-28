import React from "react";
import Button from "./Button";

const Navbar = () => {
  return (
    <div className="max-w-screen-lg mx-auto py-4 flex items-center justify-between border-b border-b-zinc-600">
      <div className="left flex items-center">
        <img className="h-16" src="./src/assets/logo.jpg" alt="" />
        <div className="links flex items-center gap-20 ml-35">
          {["Home", "Work", "Culture", "", "News"].map((elem, index) =>
            elem.length === 0 ? (
              <span key={index} className="h-5 w-[1px] bg-zinc-600"></span>
            ) : (
              <a key={index} className="text-xs flex items-center gap-1" href="#">
                {index === 1 && (
                  <span
                    style={{ boxShadow: "0 0 0.25em #00FF19" }}
                    className="inline-block h-1 w-1 bg-green-500 rounded-full "
                  ></span>
                )}
                {elem}
              </a>
            )
          )}
        </div>
      </div>
      <Button />
    </div>
  );
};

export default Navbar;
