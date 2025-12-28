import React from "react";

const Footer = () => {
  return (
    <div className="w-full bg-[#1c1c1c] py-10">
      <div className="max-w-screen-lg mx-auto flex gap-30">
        <div className="besis-1/2 ">
         <h1 className="text-[10vw] font-medium tracking-tight leading-none">refokus.</h1> 
        </div>
        <div className="besis-1/2 flex gap-10">
          <div className="besis 1/3">
            <h3 className="mb-5 text-zinc-500">Socials</h3>
            {["Instagram", "Twitter(X?)", "LinkedIn"].map((item, index) => (
              <a key={index} className=" block text-zinc-500 text-sm mt-2">{item}</a>
            ))}
          </div>
          <div className="besis 1/3">
            <h3 className="mb-5 text-zinc-500">Sitemap</h3>
            {["Home", "Work", "Careers", "Contact"].map((item, index) => (
              <a key={index} className=" block text-white text-sm mt-2">{item}</a>
            ))}
          </div>

          <div className="ml-5 flex flex-col items-end">
            <p className="text-right text-sm mb-8">Refokus is pioneering digital agency driven by design and empowered by technology</p>
            <img className="w-30" src="https://assets-global.website-files.com/5df3de8e749203dc3167a479/65369e818884afbae46a35fc_Webflow-badge.svg" alt="" />
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Footer;
