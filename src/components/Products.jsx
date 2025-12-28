import React, { useState } from "react";
import Product from "./Product";
import { motion } from "motion/react";

const Products = () => {
  let products = [
    {
      title: "Arqitel",
      description:
        "With a continuous 3D animation, we showcase Arqitel approach and show how migration data translates into real estate.",
      live: true,
      case: false,
    },
    {
      title: "TTR",
      description:
        "We've created an interactive site using generative AI to allow users to engage with our thinking about Ai, industry trends and design.",
      live: true,
      case: false,
    },
    {
      title: "YIR 2022",
      description:
        "Our second year was filled with great events, exciting projects, awards and amazing people - so we made another showcase to celebrate.",
      live: true,
      case: false,
    },
    {
      title: "Yahoo!",
      description:
        "We enhanced the New York Fashion Week, by creating a fully digital AR fashion experience for Yahoo and Maisie Wilen, featuring holographic 3D models and an integrated web shop.",
      live: true,
      case: true,
    },
    {
      title: "Rainfall",
      description:
        "We crafted a website for Rainfall Ventures, developing prototypes and custom code that ultimately allows their team to update content regularly and with ease.",
      live: true,
      case: true,
    },
  ];

  const [pos, setPos] = useState(0);

  const mover = (val) => {
    setPos(val * 23);
  };

  return (
    <div className="mt-30  relative">
      {products.map((item, index) => (
        <Product key={index} item={item} mover={mover} count={index} />
      ))}
      <div className="h-full w-full  absolute top-0 pointer-events-none">
        <motion.div
          initial={{ y: pos, x: "-50%" }}
          animate={{ y: pos + `rem` }}
          transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.6 }}
          className=" window h-[23rem] w-[26rem]  absolute rounded-2xl  left-[45%] overflow-hidden "
        >
          <motion.div
            animate={{ y: -pos + `rem` }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="  h-full w-full   "
          >
            <video
              className="absolute object-cover bg-sky-100 rounded-2xl"
              autoPlay
              muted
              loop
              src="./src/assets/arqitel.mp4"
            ></video>
          </motion.div>
          <motion.div
            animate={{ y: -pos + `rem` }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="  h-full w-full   "
          >
            <video
              className="absolute object-cover bg-sky-200 rounded-2xl"
              autoPlay
              muted
              loop
              src="./src/assets/ttr.mp4"
            ></video>
          </motion.div>
          <motion.div
            animate={{ y: -pos + `rem` }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="  h-full w-full   "
          >
            <video
              className="absolute object-cover bg-sky-300 rounded-2xl"
              autoPlay
              muted
              loop
              src="./src/assets/yir.mp4"
            ></video>
          </motion.div>
          <motion.div
            animate={{ y: -pos + `rem` }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="  h-full w-full   "
          >
            <video
              className="absolute object-cover bg-sky-400 rounded-2xl"
              autoPlay
              muted
              loop
              src="./src/assets/yahoo.mp4"
            ></video>
          </motion.div>
          <motion.div
            animate={{ y: -pos + `rem` }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="  h-full w-full  "
          >
            <video
              className="absolute object-cover bg-sky-500 rounded-2xl"
              autoPlay
              muted
              loop
              src="./src/assets/rainfall.mp4"
            ></video>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Products;

// pointer event none  se ham absolute k niche click krpayenge

// motion import krke us div par lagado

// movement k liye easing.net se qaordinate laye
