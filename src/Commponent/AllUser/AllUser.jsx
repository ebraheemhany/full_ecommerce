import React, { useEffect, useState } from "react";
import GetAllUser from "../GetALLUserFromFirBase/GetALLUser";
import { RiDeleteBin6Line } from "react-icons/ri";
import { GrDocumentUpdate } from "react-icons/gr";
import "./AllUser.css"
import { db } from "../../Pages/Auth/Auth";
import { doc, deleteDoc } from "firebase/firestore";
import { Link } from "react-router";
import Cookie from 'cookie-universal'
export const AllUser = () => {
  const [users, setUsers] = useState([]);
   const [reload, setReload] = useState(false);
   const [search , setSearsh] = useState()

   const filterUsers = search ? 
   users.filter((item) => 
    item.name.toLowerCase().includes(search.toLowerCase())||
    item.email.toLowerCase().includes(search.toLowerCase())
  ) : users;
const handelSearsh = (e) => {
  setSearsh(e.target.value)
}

const cookie = Cookie();

useEffect(() => {
  const token = cookie.get("e-commerce");

  GetAllUser({
    headers: {
      Authorization: "Bearer " + token,
    },
  }).then((data) => setUsers(data));
}, [reload]);


  // to remove user
  const handeluserDelete = async (id) => {
    const confirm = window.confirm("هل أنت متأكد أنك تريد حذف هذا المستخدم؟");
    if (!confirm) return;
    try {
      await deleteDoc(doc(db, "users", id));
      setReload(prev => !prev)
      window.localStorage.removeItem("email")
    } catch (error) {
      console.log(error);
    }
  };



  return (
    <div className="all_user">
      {filterUsers.length === 0 ? (
       <div className="no_user"> <h1 >User List is Empty</h1></div>
      ) : (
       <>
       <h2 >All User</h2>
           <div className="search_box">
        <input
          type="search"
          placeholder="Searsh..."
          name="searsh"
          value={search}
          onChange={handelSearsh}
        />
      </div>
       <div className="user_show">

       {
        filterUsers.map((ele , idx) => {
          return(
             <div className="user_cart">
      <h3>name: {ele.name}</h3>
       <p>email :{ele.email}</p>
       <div className="action_id">
        <div className="action" >
         <span onClick={() => handeluserDelete(ele.id)} className="delete"> <RiDeleteBin6Line /></span>
        <Link to={ `/dashbord/user/${ele.id}`}>
            <span className="update"><GrDocumentUpdate /></span>
        </Link>
        </div>
        <p>id :{idx + 1}</p>

       </div>
       </div>
          )
        })
       }

        
       </div>
        </>
        
      )}
    </div>
  );
};
