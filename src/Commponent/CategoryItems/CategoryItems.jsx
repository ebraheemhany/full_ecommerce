import React, { useEffect, useState } from "react";
import "./CategoryItems.css";
import { useParams } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Pages/Auth/Auth";
import { Header } from "../header/Header";
import { Laoding } from "../Loading/Laoding";
import { CartProduct } from "../CartProduct/CartProduct";
export const CategoryItems = () => {
  const { categoryTitle } = useParams();
  const [categoryItems, setCategoryItems] = useState([]);
  const [loding, setLoding] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      const snapshot = await getDocs(collection(db, "products"));
      const allProducts = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      const filtered = allProducts.filter(
        (p) =>
          p.category?.trim().toLowerCase() ===
          categoryTitle?.trim().toLowerCase()
      );
      setCategoryItems(filtered);
      setLoding(true);
    };

    fetchProducts();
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
