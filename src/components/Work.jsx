import React, { useState } from "react";
import { useScroll } from "motion/react";

const Work = () => {
  const [images, setImages] = useState([
    { url: "./src/assets/1.png", top: "50%", left: "50%", isActive: false },
    { url: "./src/assets/2.png", top: "55%", left: "47%", isActive: false },
    { url: "./src/assets/3.png", top: "45%", left: "56%", isActive: false },
    { url: "./src/assets/4.png", top: "60%", left: "53%", isActive: false },
    { url: "./src/assets/5.png", top: "43%", left: "40%", isActive: false },
    { url: "./src/assets/6.png", top: "65%", left: "55%", isActive: false },
  ]);

  const { scrollYProgress } = useScroll();

  scrollYProgress.on("change", (data) => {

   function imageShow(arr) {
    setImages(prev=>(
       prev.map((item,index)=>(
        arr.indexOf(index) === -1 ? {...item,isActive:false} : {...item,isActive:true}
       ))
    ))
   } 
      


    switch (Math.floor(data * 100)) {
      case 0:
     imageShow([0])
        break;
      case 1:
     imageShow([1])
        break;
      case 2:
       imageShow([0,1])
        break;
      case 3:
         imageShow([0,1,2])
        break;
      case 4:
       imageShow([0,1,2,3])
        break;
      case 6:
       imageShow([0,1,2,3,4])
        break;
      case 8:
       imageShow([0,1,2,3,4,5])
        break;
      
      
    }
  });

  return (
    <div className="w-full mt-15 ">
      <div className="relative max-w-screen-xl mx-auto text-center ">
        <h1 className="text-[26vw] text-white leading-none font-medium select-none">
          work
        </h1>
        <div className="absolute top-0 w-full h-full ">
          {images.map(
            (elem, index) =>
              elem.isActive && (
                <img
                  key={index}
                  src={elem.url}
                  style={{ top: elem.top, left: elem.left }}
                  alt=""
                  className="absolute rounded-md w-60 -translate-x-[50%] -translate-y-[50%]"
                />
              )
          )}
        </div>
      </div>
    </div>
  );
};

export default Work;

// images ko scroll par change krne k liye useState lagayenge
