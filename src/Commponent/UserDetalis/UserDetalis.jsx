import React, { useState } from "react";
import { Header } from "../header/Header";
import "./UserDetalis.css";
import { db } from "../../Pages/Auth/Auth"; // مسار ملف firebase.js حسب مشروعك
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router";

export const UserDetalis = () => {
  const [userData, setUserDate] = useState({
    name: "",
    email: "",
    phone: 0,
    address: "",
  });
  const navigate = useNavigate()
  const handelStateChange = (e) => {
    setUserDate({ ...userData, [e.target.name]: e.target.value });
  };

const handelSubmit =async (e) => {
e.preventDefault()

try{
    const emailFromLocal = localStorage.getItem("email");
    if (!emailFromLocal) {
      alert("Please sign in first.");
      return navigate("/signup");
    }

    await addDoc(collection(db, "UserDetails"), {
       name: userData.name,
      email: emailFromLocal,
      phone: userData.phone,
      address: userData.address, 
    });
     alert("✅ Your data saved successfully!");
     setUserDate({
    name: "",
    email: "",
    phone: "",
    address: "",
     })
}
catch(error) {
console.error("error is :", error)
alert("thare are a problem")
}
}


  return (
    <>
      <Header />
      <div className="user_detalis">
        <div className="user_container">
          <form onSubmit={handelSubmit}>
            <label htmlFor="name">Your Name :</label>
            <input
              name="name"
              id="name"
              type="text"
              required
              placeholder="Enter your name"
              value={userData.name}
              onChange={handelStateChange}
            />

            <label htmlFor="email">Your Email :</label>
            <input
              name="email"
              id="email"
              type="text"
              required
              placeholder="Enter your email"
              value={localStorage.getItem("email") || ""}
              onChange={handelStateChange}
              readOnly //علشان المستخدم ميغيرش الايميل اللي سجل بيه
            />

            <label htmlFor="phone">Your Number Phone : </label>
            <input
              id="phone"
              type="number"
              placeholder="Enter your Number Phone"
              name="phone"
              required
              value={userData.phone}
              onChange={handelStateChange}
            />

            <label htmlFor="address">Your Address : </label>
            <input
              id="address"
              type="text"
              placeholder="Enter your address"
              name="address"
              required
              value={userData.address}
              onChange={handelStateChange}
            />

            <button type="submit">Save</button>
          </form>
        </div>
      </div>
    </>
  );
};
