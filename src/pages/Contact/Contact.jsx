import React, { useState } from "react";
import Star from "../../components/Star/Star";
import styles from "./Contact.module.css";
const Contact = () => {
  const [inputForm, setinputForm] = useState({
    name: "",
    email: "",
    age: "",
    password: "",
  });
  const handleChange = (e) => {
    setinputForm({ ...inputForm, [e.target.name]: e.target.value });
  };
  return (
    <>
      <div className="py-5">
        <h1 className={`text-uppercase ${styles.textColor} text-center `}>
          conatct section
        </h1>
        <div className="d-flex justify-content-center">
          <Star bgColor={"#2C3E50"} color={"#2C3E50"} />
        </div>
        <div className="container py-5">
          <div className="row justify-content-center  ">
            <div className="col-md-8">
              <form>
                <div className="position-relative mb-4">
                  <input
                    type="text"
                    onChange={handleChange}
                    name="name"
                    id="fullName"
                    value={inputForm.name}
                    className={`${styles.customInput} w-100`}
                    placeholder="Your Full Name"
                  />
                  {inputForm.name.length > 0 ? (
                    <label
                      htmlFor="fullName"
                      className={`${styles.customLabel} opacity-1`}
                    >
                      User Name
                    </label>
                  ) : (
                    <label
                      htmlFor="fullName"
                      className={`${styles.mainLabel} opacity-0`}
                    >
                      User Name
                    </label>
                  )}
                </div>
                <div className="position-relative mb-4">
                  <input
                    type="text"
                    onChange={handleChange}
                    name="email"
                    id="email"
                    value={inputForm.email}
                    className={`${styles.customInput} w-100`}
                    placeholder="Your Email"
                  />
                  {inputForm.email.length > 0 ? (
                    <label
                      htmlFor="email"
                      className={`${styles.customLabel} opacity-1`}
                    >
                      Email address
                    </label>
                  ) : (
                    <label
                      htmlFor="email"
                      className={`${styles.mainLabel} opacity-0`}
                    >
                      Email address
                    </label>
                  )}
                </div>
                <div className="position-relative mb-4">
                  <input
                    type="number"
                    onChange={handleChange}
                    name="age"
                    id="age"
                    value={inputForm.age}
                    className={`${styles.customInput} w-100`}
                    placeholder="Your age"
                  />
                  {inputForm.age.length > 0 ? (
                    <label
                      htmlFor="age"
                      className={`${styles.customLabel} opacity-1`}
                    >
                      User Age
                    </label>
                  ) : (
                    <label
                      htmlFor="age"
                      className={`${styles.mainLabel} opacity-0`}
                    >
                      User Age
                    </label>
                  )}
                </div>
                <div className="position-relative mb-4">
                  <input
                    type="password"
                    onChange={handleChange}
                    name="password"
                    id="password"
                    value={inputForm.password}
                    className={`${styles.customInput} w-100`}
                    placeholder="Please add your password"
                  />
                  {inputForm.password.length > 0 ? (
                    <label
                      htmlFor="password"
                      className={`${styles.customLabel} opacity-1`}
                    >
                      password
                    </label>
                  ) : (
                    <label
                      htmlFor="password"
                      className={`${styles.mainLabel} opacity-0`}
                    >
                      password
                    </label>
                  )}
                </div>
                <button className={`rounded-3 p-2 ${styles.bgButtonColor}`}>
                  send message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
