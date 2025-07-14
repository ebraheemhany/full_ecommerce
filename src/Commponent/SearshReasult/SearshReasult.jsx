import React, { useEffect } from "react";
import { Header } from "../header/Header";
import { useLocation } from "react-router-dom";

import { CartProduct } from "../CartProduct/CartProduct";
import "./SearshReasult.css";
import { useAllProducts } from "../Context/AllProductContext";
export const SearshReasult = () => {
  // const [products, setProducts] = useState([]);
  const location = useLocation();
  const { setProducts, products } = useAllProducts();
  const query =
    new URLSearchParams(location.search).get("query")?.toLowerCase() || "";

  useEffect(() => {
    const filtered = products.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.price.toString().toLowerCase().includes(query)
    );

    setProducts(filtered);
  }, [query]);

  return (
    <>
      <Header />
      <div className="product_searsh">
        <h2 className="search">
          Search result for : <span>{query}</span>
        </h2>
        <h3 className="count">
          Count Search result : <span>{products.length}</span>{" "}
        </h3>
        <div className="product_list">
          {products.length <= 0 ? (
            <h1>There are no products for your search...</h1>
          ) : (
            products.map((ele, idx) => {
              return <CartProduct key={idx} element={ele} idx={idx} />;
            })
          )}
        </div>
      </div>
    </>
  );
};
