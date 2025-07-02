import React from "react";
import { Header } from "../../Commponent/header/Header";
import { useUser } from "../../Commponent/Context/Context";
import { CartProduct } from "../../Commponent/CartProduct/CartProduct";
export const FaforetPage = () => {
  const { faforetProduct } = useUser();
  console.log(faforetProduct);
  return (
    <>
      <Header />
      <div className="faforet_page" style={{ margin: "50px 0" }}>
        {faforetProduct.length <= 0 ? (
          <h1 style={{ textAlign: "center", color: "red", marginTop: "30px" }}>
            Faforet Page is Already empty 😌
          </h1>
        ) : (
          <h1 style={{ textAlign: "center", color: "#11385A" ,marginBottom:"30px" }}>
            Products in Faforet Page :{faforetProduct.length}
          </h1>
        )}
        <div className="product_list">
          {!faforetProduct.length <= 0 &&
            faforetProduct.map((ele, idx) => {
              return <CartProduct element={ele} idx={idx} />;
            })}
        </div>
      </div>
    </>
  );
};
