import React from "react";
import "./DashBordSideBar.css";
import { Link, NavLink } from "react-router";
import { FiUsers } from "react-icons/fi";
import { useUser } from "../../Context/Context";
import { AiOutlineProduct } from "react-icons/ai";
import { RiAddFill } from "react-icons/ri";
import { GoListOrdered } from "react-icons/go";
export const DashBordSideBar = () => {
  const { isOpen , windowSize } = useUser();

  return (
    <div className={`side_bar ${windowSize <= 768 && isOpen ? "open" : ""}`} style={{
      width: isOpen ? "220px" : "50px",
   
      }}
     
      >
      <ul>
        <NavLink to={"/dashbord/user"}>
          <FiUsers /> 
          <p style={{display:isOpen ? "block" : "none"}}>Users</p>
        </NavLink>

        <NavLink to={"/dashbord/categoy"}>
          <AiOutlineProduct />  
          <p style={{display:isOpen ? "block" : "none"}}>Category</p>
        </NavLink>

        <NavLink to={"/dashbord/addcategoy"}>
          <RiAddFill />  
          <p style={{display:isOpen ? "block" : "none"}}>Add Category</p>
        </NavLink>

        <NavLink to={"/dashbord/products"}>
          <AiOutlineProduct /> 
          <p style={{display:isOpen ? "block" : "none"}}>Products</p>
        </NavLink>


          <NavLink to={"/dashbord/addproduct"}>
          <RiAddFill />  
          <p style={{display:isOpen ? "block" : "none"}}>Add Product</p>
        </NavLink>

         <NavLink to={"/dashbord/orders"}>
          <GoListOrdered />  
          <p style={{display:isOpen ? "block" : "none"}}>Orders</p>
        </NavLink>
       
      </ul>
    </div>
  );
};
