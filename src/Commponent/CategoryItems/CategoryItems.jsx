import React, { useEffect, useState } from "react";
import "./CategoryItems.css";
import { useParams } from "react-router-dom";
import { Header } from "../header/Header";
import { Laoding } from "../Loading/Laoding";
import { CartProduct } from "../CartProduct/CartProduct";
import { useAllProducts } from "../Context/AllProductContext";
export const CategoryItems = () => {
  const { categoryTitle } = useParams();
  const [categoryItems, setCategoryItems] = useState([]);

  const { products, loding } = useAllProducts();
  useEffect(() => {
    const filtered = products.filter(
      (p) =>
        p.category?.trim().toLowerCase() === categoryTitle?.trim().toLowerCase()
    );
    setCategoryItems(filtered);
  }, [categoryTitle]);



  return (
    <>
      <Header />
      <div className="parent_cat">
        {!loding ? (
          <Laoding />
        ) : categoryItems.length === 0 ? (
          <h2 style={{ textAlign: "center", marginTop: "50px" }}>
            This Category is embty 😟
          </h2>
        ) : (
          <div className="product_list">
            {categoryItems.map((ele, idx) => (
              <CartProduct key={idx} element={ele} idx={idx} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};
