import React, { useEffect, useState } from "react";
import { TiUserAdd } from "react-icons/ti";
import { useUser } from "../../Commponent/Context/Context";
import "./Header.css";
import { IoIosLogOut } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom"; // ✅ تصحيح هنا
import logo from "../../img/logo.png";

import { TbLayoutDashboardFilled } from "react-icons/tb";

import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Pages/Auth/Auth";
import { HeaderBottom } from "./HeaderBottom";

export const Header = () => {
  const [searsh, setSearsh] = useState("");
  const [products, setProducts] = useState([]);

  const { windowSize } = useUser();
  const navigate = useNavigate();
  const getAdmin = window.localStorage.getItem("email")?.trim().toLowerCase();
  const isAdmin = getAdmin === "admin@gmail.com";
  const isLoggedIn = !!getAdmin;
  // handel log out And delete email from localstroge
  const handleLogOut = () => {
    window.localStorage.removeItem("email");
    navigate("/Login");
  };

  // handel searsh button
  const handelSearsh = () => {
    if (searsh.trim()) {
      navigate(`/search?query=${encodeURIComponent(searsh.trim())}`);

      setSearsh("");
    }
  };
  //  show seearsh box
  const searchBox = (
    <div className="header_searsh">
      <input
        value={searsh}
        onChange={(e) => setSearsh(e.target.value)}
        type="search"
        placeholder="search here ..."
      />
      <button onClick={handelSearsh}>Search</button>
    </div>
  );

  // show all products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const productList = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productList);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <div className="header">
        <div className="header_parent">
          <Link to={"/"}>
            <div className="logo_header">
              <img src={logo} alt="logo" />
            </div>
          </Link>

          {windowSize > 766 && searchBox}

          <div className="header_right">
            <div className="logOut_cart">
              {isLoggedIn ? (
                <>
                  <span onClick={handleLogOut}>
                    <IoIosLogOut />
                  </span>
                </>
              ) : (
                <Link to={"/siginup"}>
                  <TiUserAdd />
                </Link>
              )}
            </div>

            {isAdmin && (
              <div className="dashBord">
                <Link to={"/dashbord"}>
                  <div>
                    <TbLayoutDashboardFilled />
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* ✅ search يظهر في الأسفل للموبايل */}
        {windowSize <= 766 && searchBox}
      </div>
      <HeaderBottom />
    </>
  );
};
