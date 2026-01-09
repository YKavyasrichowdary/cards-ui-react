import React from 'react'
import { MdArrowOutward } from "react-icons/md";

const LeftContent = () => {
  return (
      <div className="h-full flex flex-col justify-around w-1/3">
          <div>
              
      <h1 className="text-6xl tracking-wider font-bold mb-13">
        Prospective customer Segmentation
      </h1>

      <h3>
        Depending on customer satisification and access to banking products,
        potential target audience can be divided into three gorups
      </h3>
          </div>
      <MdArrowOutward size={60}/>
    </div>
  );
}

export default LeftContent
