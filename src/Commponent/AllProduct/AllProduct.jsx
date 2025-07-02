import React, { useEffect, useState } from "react";
import { Header } from "../header/Header";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Pages/Auth/Auth";
import { CartProduct } from "../CartProduct/CartProduct";
import { Laoding } from "../Loading/Laoding";

export const AllProduct = () => {
  const [Allproduct, setAllproduct] = useState([]);
  const [loding, setLoding] = useState(false);
  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const productsSnap = await getDocs(collection(db, "products"));
        const productsList = productsSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setAllproduct(productsList);
        setLoding(true);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchAllProducts();
  }, []);

  return (
    <>
      <Header />

      {loding ? (
        <div className="all_product_page" style={{marginTop:"50px"}}>
          <div className="product_list">
            {Allproduct.map((ele, idx) => {
              return <CartProduct key={idx} element={ele} idx={idx} />;
            })}
          </div>
        </div>
      ):(
        <Laoding />
      )
    }
    </>
  );
};
