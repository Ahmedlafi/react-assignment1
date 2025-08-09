import React from "react";
import image from "./../../assets/images/stylish-spectacles-guy-3d-avatar-character-illustrations-png.webp";
import styles from "./Home.module.css";
import Star from "../../components/Star/Star";
const Home = () => {
  return (
    <>
      <div className="d-flex flex-column justify-content-center align-items-center text-white p-5 gap-2">
        <img src={image} alt="person image" className={`${styles["img-w"]}`} />
        <h1 className="text-center text-uppercase">start Framework</h1>
        <Star bgColor={"#ffff"} color={"#ffff"} />
        <p>Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </>
  );
};

export default Home;
