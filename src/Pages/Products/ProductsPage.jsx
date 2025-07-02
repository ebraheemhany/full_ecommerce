import React from "react";
import { BiMessageSquareEdit } from "react-icons/bi";
import { MdOutlineDeleteForever } from "react-icons/md";
import "./ProductsPage.css";
import { Link } from "react-router";
import { BsPlus } from "react-icons/bs";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../Auth/Auth"; // تأكد من المسار الصحيح
import { deleteDoc, doc } from "firebase/firestore";
import { Laoding } from "../../Commponent/Loading/Laoding";
import { Pagination } from "../../Commponent/Pagination/Pagination";

export const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loding, setLoading] = useState(true);
  const [search, setSearch] = useState();

  const filteredData = search
    ? products.filter(
        (item) =>
          item.title.toLowerCase().includes(search.toLowerCase()) ||
          item.description.toLowerCase().includes(search.toLowerCase()) ||
          item.price.toString().includes(search)
      )
    : products;

  const handelSearsh = (e) => {
    setSearch(e.target.value);
  };
  console.log(products);

  // to get All products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const productList = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productList);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, []);

  // remove product

  const handelDeleteProduct = async (id) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (!confirm) return;
    try {
      // delete element from firebase
      await deleteDoc(doc(db, "products", id));
      //  update state
      setProducts((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  return !loding ? (
    <div className="all_product">
      <div className="producy_header">
        <h2>All Product Page</h2>
        <Link to={"/dashbord/addproduct"}>
          <button className="cat_add">
            <BsPlus /> Add Category
          </button>
        </Link>
      </div>
      <div className="search_box">
        <input
          type="search"
          placeholder="Searsh..."
          name="searsh"
          value={search}
          onChange={handelSearsh}
        />
      </div>

      <div className="product_list">
        {filteredData.length === 0 ? (
          <div className="no_products">
            <h2>No Products Available</h2>
          </div>
        ) : (
          <>
            {filteredData.map((ele, idx) => {
              return (
                <div key={idx} className="product_item">
                  <div className="item_img">
                    <img src={ele.images[0]} alt="product img" />
                  </div>
                  <h3>{ele.title}</h3>
                  <p>{ele.description}</p>

                  <div className="price_discount">
                    <p className="item_price">
                      <span>Price :</span> ${ele.price}
                    </p>
                    <p className="item_discount">
                      <span>Over :</span> {ele.discount}%
                    </p>
                  </div>

                  <div className="item_action">
                    <Link to={`/dashbord/product/${ele.id}`}>
                      <span className="item_edit">
                        {" "}
                        <BiMessageSquareEdit />
                      </span>
                    </Link>
                    <span
                      onClick={() => handelDeleteProduct(ele.id)}
                      className="item_delet"
                    >
                      <MdOutlineDeleteForever />
                    </span>
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  ) : (
    <Laoding />
  );
};
