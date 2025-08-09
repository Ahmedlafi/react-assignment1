import React from "react";
import Star from "../../components/Star/Star";

const About = () => {
  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center  text-white"
      style={{ height: "80vh" }}
    >
      <h1 className="text-uppercase">about component</h1>
      <Star bgColor={"#ffff"} color={"#ffff"} />

      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <p>
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </p>
          </div>
          <div className="col-md-6">
            <p>
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
