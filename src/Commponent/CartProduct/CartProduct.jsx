import React from "react";
import "./CartProduct.css";
import { IoCartOutline } from "react-icons/io5";
import { IoIosShareAlt } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../Pages/Auth/Auth";
import { Link, useNavigate } from "react-router";
import { useUser } from "../Context/Context";
import { SweetAleart } from "../SweetAleart/SweetAleart";

export const CartProduct = ({ element, idx }) => {
  const navigate = useNavigate();
  const { orders, setOrders, faforetProduct, setFaforetProduct } = useUser();

  //  add orders to fireBase and save it in localStorge
  const handleAddToCart = async (element) => {
    const userEmail = localStorage.getItem("email");

    if (!userEmail) {
      const singn = await SweetAleart({
        title: "Plese Sign in Now",
        OK: "Sign",
        Cancel: "Cancel",
        icon: "warning",
      });
      if (singn) {
        return navigate("/siginup");
      } else {
        return;
      }
    }
    const sweetAlert = await SweetAleart({
      title: "Add Product in Cart",
      OK: "OK",
      Cancel: "Cancel",
      icon: "question",
    });
    if (!sweetAlert) {
      return;
    }

    const existing = orders.find((item) => item.id === element.id);
    if (existing) {
      const Oreder = await SweetAleart({
        title: "Product already in Cart",
        OK: "OK",
        Cancel: "Cancel",
        icon: "info",
      });
      return Oreder;
    }

    try {
      await addDoc(collection(db, "Orders"), {
        ...element,
        quantity: 1,
        userEmail: userEmail,
      });

      const newOrder = [...orders, { ...element, quantity: 1, userEmail }];
      setOrders(newOrder);
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("There are a Problem. ");
    }
  };

  // add element to faforet
  const handelAddedInFaforet = async (element) => {
    const userEmail = localStorage.getItem("email");
    if (!userEmail) {
      const singn = await SweetAleart({
        title: "Plese Sign in Now",
        OK: "Sign",
        Cancel: "Cancel",
        icon: "warning",
      });
      if (singn) {
        return navigate("/siginup");
      } else {
        return;
      }
    }

    const alertToAddtoFaforet = await SweetAleart({
      title: "Are you Sure to Add This product to Faforet",
      OK: "OK",
      Cancel: "Cancel",
      icon: "question",
    });
    if(!alertToAddtoFaforet) {
      return;
    }
    try {
      // check if item already in faforet
      const itemFafo = faforetProduct.find((item) => item.id === element.id);
      if (itemFafo) {
        alert("Product already in Faforet");
        return;
      }
      const newFaforet = [...faforetProduct, { ...element, quantity: 1 }];
      setFaforetProduct(newFaforet);
    } catch (error) {
      console.error("Error adding to Faforet:", error);
      alert("There are a Problem. ");
    }
  };

  return (
    <>
      <div key={idx} className="product">
        <Link to={`/productDetalis/${element.id}`}>
          <div className="element_img">
            {element?.images?.[0] && (
              <img src={element.images[0]} alt="product img" loading="lazy" />
            )}
          </div>
        </Link>
        <h3>{element.title}</h3>
        <p>{element.discription}</p>
        <div className="cart_icon">
          <span onClick={() => handleAddToCart(element)}>
            <IoCartOutline />
          </span>
          <span onClick={() => handelAddedInFaforet(element)}>
            <CiHeart />
          </span>
          <span>
            <IoIosShareAlt />
          </span>
        </div>
        <div className="price_discount">
          <p className="element_price">
            <span>Price:</span> ${element.price}
          </p>
          <p className="element_discount">
            <span>Over:</span> {element.discount}%
          </p>
        </div>
      </div>
    </>
  );
};
