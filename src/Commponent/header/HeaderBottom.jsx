import React, { useEffect, useState } from "react";
import { useUser } from "../Context/Context";
import { IoMdArrowDropdown } from "react-icons/io";

import { Link } from "react-router";
import { BsCart2 } from "react-icons/bs";
import { CiHeart } from "react-icons/ci";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Pages/Auth/Auth";
export const HeaderBottom = () => {


  const [categories, setCategories] = useState([]);
   
  const getAdmin = window.localStorage.getItem("email")?.trim().toLowerCase();
  // const isAdmin = getAdmin === "admin@gmail.com";
  const isLoggedIn = !!getAdmin;
  const { showcategores, setShowCategores,orders, faforetProduct } = useUser();
  // to change value to showCategores
  const handelshowCategores = () => {
    setShowCategores((prev) => !prev);
  };
  // show all category title
  useEffect(() => {
    const fetchCategories = async () => {
      const snapshot = await getDocs(collection(db, "categories"));
      const cats = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setCategories(cats);
    };

    fetchCategories();
  }, []);

  return (
    <>
      {isLoggedIn && (
        <div className="header_bottom">
          <div className="header_container">
            <div className="show_categores" onClick={handelshowCategores}>
              <p>categores</p>
              <IoMdArrowDropdown />
            </div>

            <div className="header_icons">
              <Link to={`/inCart`}>
                <BsCart2 />
                <div className="count">{orders.length}</div>
              </Link>

              <Link to={`/faforetPage`}>
                <CiHeart />
                <div className="count">{faforetProduct.length}</div>
              </Link>
            </div>
            {showcategores && (
              <div className="show_all_category">
                <ul>
                  {categories.map((ele, idx) => (
                    <Link
                      key={idx}
                      to={`/category/${ele.title}`}
                      onClick={() => setShowCategores(false)}
                    >
                      <li>{ele.title}</li>
                    </Link>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
