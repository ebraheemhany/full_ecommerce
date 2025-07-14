import React from "react";
import { Header } from "../../Commponent/header/Header";
import { TiDeleteOutline } from "react-icons/ti";
import "./InCartPage.css";
import { useUser } from "../../Commponent/Context/Context";
import { Link } from "react-router";
import { SweetAleart } from "../../Commponent/SweetAleart/SweetAleart";
export const InCartPage = () => {
  const { orders, setOrders } = useUser();

  // handel Remove product from cart Page
  const handelRemoveProduct = async (id) => {
    const Sweetaleart = await SweetAleart({
      title: "Product Removed from Cart",
      OK: "OK",
      Cancel: "Cancel",
      icon: "question",
    });
    if (!Sweetaleart) {
      return;
    }

    const RemoveProduct = orders.filter((item) => item.id !== id);
    setOrders(RemoveProduct);
    localStorage.setItem("orders", JSON.stringify(RemoveProduct));
  };

  return (
    <>
      <Header />
      <div className="cart_page">
        {orders.length <= 0 ? (
          <div className="empty_cart">
            <h1>Your Cart is empty</h1>
            <p>Plese add Some Products in your Cart</p>
          </div>
        ) : (
          <div className="cart_container">
            {orders.map((ele, idx) => {
              return (
                <div key={idx} className="order_item">
                  <div className="order_item_parent">
                    <div className="order_item_img">
                      <img src={ele.images[0]} alt="...." />
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        width: "calc(75%)",
                      }}
                    >
                      <div className="title_remove">
                        <h1>{ele.title}</h1>
                        <span
                          className="remove_item"
                          onClick={() => handelRemoveProduct(ele.id)}
                        >
                          <TiDeleteOutline />
                        </span>
                      </div>
                      <h3>{ele.category}</h3>
                      {/* <p>{ele.description}</p> */}
                      <div className="price_item">
                        <p>
                          price : <span>{ele.price}$</span>
                        </p>
                        <p>
                          discount : <span>{ele.discount}%</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          <Link to={"/userDetalis"}>
          <button className="order_btn">Order Now</button>
        </Link>
          </div>
        )}
      </div>
    </>
  );
};
