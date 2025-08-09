import React from "react";
import styles from "./Footer.module.css";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { TbWorld } from "react-icons/tb";
import { FaLinkedin } from "react-icons/fa";
const Footer = () => {
  return (
    <>
    <div>
      <div className={`upperfooter ${styles.bgfooter} p-5 text-white`}>
        <div className="container">
          <div className="row">
            <div className="col-md-4 text-center">
              <h1>LOCATION</h1>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>
            <div className="col-md-4 text-center">
              <h1>AROUND THE WEB</h1>
              <ul className="d-flex gap-3 justify-content-center align-items-center list-unstyled">
                <li className={`${styles.icon}`}>
                  <FaFacebook fontSize={"25px"} />
                </li>
                <li className={`${styles.icon}`}>
                  <FaTwitter fontSize={"25px"} />
                </li>
                <li className={`${styles.icon}`}>
                  <FaLinkedin fontSize={"25px"} />
                </li>
                <li className={`${styles.icon}`}>
                  <TbWorld fontSize={"25px"} />
                </li>
              </ul>{" "}
            </div>
            <div className="col-md-4 text-center">
              <h1>ABOUT FREELANCER</h1>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by
                Route
              </p>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${styles.bgLowerFooter} p-3 d-flex justify-content-center align-items-center`}
      >
        <p className=" text-white">Copyright © Your Website 2021</p>
      </div>
    </div>
    </>
  );
};

export default Footer;
