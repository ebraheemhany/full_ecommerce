import { useState } from "react";
import "./SignUp.css";
import { auth, db } from "../Auth/Auth.jsx";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { collection, addDoc } from "firebase/firestore";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Header } from "../../Commponent/header/Header.jsx";
import { Laoding } from "../../Commponent/Loading/Laoding.jsx";
export const SignUp = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    repeatPass: "",
  });
  const [Accept, setAccept] = useState(false);
  const [message, setMessage] = useState(""); // لعرض رسالة نجاح/خطأ
  const [loding , setLoding] = useState(false) 
  // تحديث قيم ال from
  const handelchangeform = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate();

  const handelSubmit = async (e) => {
    e.preventDefault();
    setAccept(true);

    if (
      form.name === "" ||
      form.password.length < 6 ||
      form.password !== form.repeatPass
    ) {
      return;
    }
 
    try {
        setLoding(true)
      // انشاء مستخدم جديد
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      // حفظ بيانات اضافية في Firestore
      await addDoc(collection(db, "users"), {
        uid: userCredential.user.uid,
        name: form.name,
        email: form.email,
        createdAt: new Date(),
      });

      setMessage("✅ تم إنشاء الحساب بنجاح");

      setForm({
        name: "",
        email: "",
        password: "",
        repeatPass: "",
      });
     
      setAccept(false);
    
      window.localStorage.setItem("email", form.email);
      navigate("/")
    } catch (error) {
      let msg = "حدث خطأ، حاول مرة أخرى";

      if (error.code === "auth/email-already-in-use") {
        msg = "البريد الإلكتروني مستخدم بالفعل";
      } else if (error.code === "auth/invalid-email") {
        msg = "البريد الإلكتروني غير صالح";
      } else if (error.code === "auth/weak-password") {
        msg = "كلمة المرور ضعيفة (يجب أن تكون 6 أحرف على الأقل)";
    }
  setMessage(msg); 
  setLoding(false);
  }; 
}
  return (
    <>
      <Header />
     {
  !loding ? (
         <div className="container">
        <div className="Sign">
          <form onSubmit={handelSubmit}>
            <h1>Register Now</h1>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter uour name..."
              value={form.name}
              onChange={handelchangeform}
              required
            />
            {form.name === "" && Accept && <p>UserName is Requird</p>}
            <label htmlFor="email">Email:</label>
            <input
              type="text"
              id="email"
              name="email"
              placeholder="Enter uour email..."
              value={form.email}
              onChange={handelchangeform}
              required
            />

       <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Password..."
              value={form.password}
              onChange={handelchangeform}
              minLength={6}
              required
            />
                 
            {form.password.length < 6 && Accept && (
              <p>password must be more than 6 Char</p>
            )}
            <label htmlFor="repet_password">Repeat Password:</label>
            <input
              type="password"
              id="repet_password"
              name="repeatPass"
              placeholder="Repeat Password..."
              value={form.repeatPass}
              onChange={handelchangeform}
              minLength={6}
              required
            />
            
            {form.repeatPass !== form.password && Accept && (
              <p>password not Match</p>
            )}
            <button type="submit">Register</button>
            {message && Accept && <p>{message}</p>}
            <h6>
              Did you have an account?<Link to={"/Login"}> Login</Link>
            </h6>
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
