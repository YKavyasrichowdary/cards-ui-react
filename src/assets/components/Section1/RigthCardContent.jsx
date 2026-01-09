import React from 'react'
import { FaArrowRight } from "react-icons/fa6";

const RigthCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
      <h2 className="w-12 h-12 bg-white text-2xl rounded-full flex justify-center items-center font-semibold">
        {props.id + 1}
      </h2>
      <div>
        <p className="text-white mb-14 text-shadow-2xs leading-relaxed">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Suscipit
          labore accusamus harum.
        </p>
        <div className="flex justify-between">
          <button className="text-white bg-blue-600 px-4 py-2 rounded-full text-medium leading-normal">
            {props.tag}
          </button>
          <button className="text-white bg-blue-600 px-4 py-2 rounded-full text-medium leading-normal">
            <FaArrowRight style={{ color: "white" }} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default RigthCardContent
