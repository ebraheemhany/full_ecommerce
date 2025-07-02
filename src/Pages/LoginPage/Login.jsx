import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Auth/Auth";
import "./Login.css";
import { useNavigate } from "react-router";
import { Header } from "../../Commponent/header/Header";
import {Laoding} from "../../Commponent/Loading/Laoding"
import Cookie from 'cookie-universal'
export const Login = () => {

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [Accept, setAccept] = useState(false);
  const [message, setMessage] = useState("");
  const [loding , setLoding] = useState(false)
  // Destructuring email and password from form state
  const handelChngeForm = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

// cookie
const cookies = Cookie()

  const navigate = useNavigate();

  const handelUubmit = async (e) => {
    e.preventDefault();
    setAccept(true);
    if (form.email === "" || form.password === "") return;

    try {
      setLoding(true)
     const res=  await signInWithEmailAndPassword(auth, form.email, form.password);
      // save the toen in cookies
     const token = res.user.accessToken;
      cookies.set('e-commerce', token , { path: '/' })


      setMessage("✅ تم تسجيل الدخول بنجاح");
      navigate("/");
      setForm({
        email: "",
        password: "",
      });
      setAccept(false);
      window.localStorage.setItem("email", form.email);
    } catch (error) {
      setMessage(`❌ ${error.message}`);
    }
  };

  return (
    <>
      <Header />
      {
        !loding ? (
          <div className="container">
        <div className="login">
          <form onSubmit={handelUubmit}>
            <h1>Login now</h1>
            <label htmlFor="elmail">Email:</label>
            <input
           type="text"
              id="email"
              name="email"
              placeholder="Enter uour email..."
              value={form.email}
              onChange={handelChngeForm}
              required
            />

            <label htmlFor="password">password:</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password..."
              value={form.password}
              minLength={6}
              required
              onChange={handelChngeForm}
            />
            {form.password.length < 6 && Accept && (
              <p>password is must be more than 6 char</p>
            )}
            <button type="submit">Login</button>
            {message && Accept && <p>{message}</p>}
          </form>
        </div>
      </div>
        ) : (
          <Laoding />
        )
      }
    </>
  );
};
