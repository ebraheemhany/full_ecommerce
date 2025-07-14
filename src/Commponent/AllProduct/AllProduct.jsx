
import { Header } from "../header/Header";

import { CartProduct } from "../CartProduct/CartProduct";
import { Laoding } from "../Loading/Laoding";
import { useAllProducts } from "../Context/AllProductContext";
export const AllProduct = () => {
  const { products, loding } = useAllProducts();


  return (
    <>
      <Header />

      {loding ? (
        <div className="all_product_page" style={{ marginTop: "50px" }}>
          <div className="product_list">
            {products.map((ele, idx) => {
              return <CartProduct key={idx} element={ele} idx={idx} />;
            })}
          </div>
        </div>
      ) : (
        <Laoding />
      )}
    </>
  );
};
