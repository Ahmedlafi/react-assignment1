import React, { useState } from "react";
import Star from "../../components/Star/Star";
import styles from "./Portoflio.module.css";
import { FaPlus } from "react-icons/fa";
const Portoflio = () => {
  const [openImage, setopenImage] = useState(false);
  const [showImage, setshowImage] = useState(null);
  const images = Object.values(
    import.meta.glob("../../assets/images/portimages/*.jpg", {
      as: "url",
      eager: true,
    })
  );
  const imagesId = images.map((img) => {
    return { id: crypto.randomUUID, src: img };
  });
  return (
    <>
      <div className="d-flex py-5 gap-3 flex-column justify-content-center align-items-center">
        <h1 className={`text-uppercase ${styles.textColor}`}>
          portfolio component
        </h1>
        <Star bgColor={"#2C3E50"} color={"#2C3E50"} />
        <div className="container">
          <div className="row justify-content-center">
            {imagesId.map((item) => (
              <div className="col-md-4 gy-2" style={{ width: "350px" }}>
                <div
                  className={` position-relative ${styles.imagecontainer} `}
                  onClick={() => {
                    setopenImage(true);
                    setshowImage(item.src);
                  }}
                >
                  <img src={item.src} key={item.id} className="w-100" alt="" />
                  <div
                    className={`position-absolute start-0 end-0 top-0 bottom-0 d-flex justify-content-center align-items-center ${styles.imageLayer}  `}
                  >
                    <FaPlus />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {openImage && (
        <div
          className={`${styles.modelDesign} d-flex justify-content-center align-items-center`}
          onClick={() => {
            setopenImage(false);
          }}
        >
          <img
            src={showImage}
            alt=""
            className={`${styles.wShowImg}`}
            onClick={(e) => {
              e.stopPropagation();
            }}
          />
        </div>
      )}
    </>
  );
};

export default Portoflio;
