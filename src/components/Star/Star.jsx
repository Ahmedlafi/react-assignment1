import React from "react";
import { FaStar } from "react-icons/fa6";

const Star = ({ bgColor, color }) => {
  return (
    <>
      <div className="d-flex justify-contant-center align-items-center gap-3">
        <div
          style={{ backgroundColor: bgColor, height: "2px", width: "100px" }}
        ></div>
        <span>
          <FaStar color={color} fontSize={"25px"} />
        </span>
        <div
          style={{ backgroundColor: bgColor, height: "2px", width: "100px" }}
        ></div>
      </div>
    </>
  );
};

export default Star;
