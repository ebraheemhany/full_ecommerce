import React, { useEffect, useState } from 'react'
import "./UpdateUser.css";
import { useNavigate, useParams } from 'react-router';
import { doc, getDoc } from "firebase/firestore";
import { updateDoc } from "firebase/firestore";
import { db } from "../../Pages/Auth/Auth";
export const UpdateUser = () => {
   const [user , setUser] = useState({})
   const [Accept, setAccept] = useState(false);

const { id }= useParams();
const navigate = useNavigate()


 const handleSubmit = async (e) => {
  e.preventDefault();
  setAccept(true);

  if (
    user.name === "" ||
    user.email === "" ||
    user.password.length < 6 ||
    user.password !== user.repeatPass
  ) {
    return;
  }
 const confirm = window.confirm("تم تعديل البيانات بنحاح");
    if (!confirm) return;
      navigate("/dashbord/user");
  try {
    const userRef = doc(db, "users", id);
    await updateDoc(userRef, user);
   user.name("");
   user.password("");
   user.email("");
   user.repeatPass("");
   setAccept(false);
 

  } catch (error) {
    console.error("خطأ أثناء التعديل:", error);
  }
};
useEffect(() => {
  const getUser = async () => {
    try {
      const userRef = doc(db, "users", id);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        setUser(userSnap.data());
      } else {
        console.log("المستخدم غير موجود");
      }
    } catch (error) {
      console.error("خطأ في جلب المستخدم:", error);
    }
  };

  getUser();
}, [id]);


  return (
    <div className='update_user'>
        <form onSubmit={handleSubmit}>
         <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          placeholder="Enter uour name..."
          value={user.name}
          onChange={(e) =>  setUser({ ...user, name: e.target.value })}
        />
        {user.name === "" && Accept && <p>UserName is Requird</p>}
        <label htmlFor="email">Email:</label>
        <input
          type="text"
          id="email"
          placeholder="Enter uour email..."
          value={user.email}
           onChange={(e) =>  setUser({ ...user, email: e.target.value })}
          required
        />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          placeholder="Password..."
          value={user.password}
          onChange={(e) =>  setUser({ ...user, password: e.target.value })}
        />
        {user.password< 6 && Accept && (
          <p>password must be more than 6 Char</p>
        )}
        <label htmlFor="repet_password">Repeat Password:</label>
        <input
          type="password"
          id="repet_password"
          placeholder="Repeat Password..."
          value={user.repeatPass}
           onChange={(e) =>  setUser({ ...user, repeatPass: e.target.value })}
        />
        {user.repeatPass !== user.password && Accept && <p>password not Match</p>}
        <button type="submit">Update</button>

        </form>
    </div>
  )
}
