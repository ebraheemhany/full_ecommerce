import React, { useEffect, useState } from "react";
import { Header } from "../header/Header";
import { useNavigate, useParams } from "react-router";
import { addDoc, collection, doc, getDoc, getDocs } from "firebase/firestore";
import { db } from "../../Pages/Auth/Auth";

import { ImgGallarey } from "./ImgGallarey";
import { Laoding } from "../Loading/Laoding";
import "./ProductDetalis.css";
import { useUser } from "../Context/Context";
import { SliderProducts } from "../SliderProducts/SliderProducts";
import { SweetAleart } from "../SweetAleart/SweetAleart";
export const ProductDetalis = () => {
  const id = useParams().id;
  const [product, setProduct] = useState();
  const {orders , setOrders} = useUser();
  const [allProduct , setAllProduct] = useState([])
 
const navigate = useNavigate();


  useEffect(() => {
    const fetcElement = async () => {
      const productRef = doc(db, "products", id);
      const productSnap = await getDoc(productRef);
      // if product exists in fireBase Store
      if (productSnap.exists()) {
        setProduct(productSnap.data());
      } else {
        console.log("No such product!");
      }
    };

    fetcElement();
  }, [id]);

//  add orders to fireBase and save it in localStorge
  const handleAddToCart = async (product) => {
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
const confrim = await SweetAleart({title:"Add Product in Cart" , OK:"OK" , Cancel:"Cancel",icon:"question"})
if(!confrim) return;
    const existing = orders.find((item) => item.id === product.id);
    if (existing) {
      alert("product aleardy token");
      return;
    }

    try {
      await addDoc(collection(db, "Orders"), {
        ...product,
        quantity: 1,
        userEmail: userEmail,
      });

      const newOrder = [...orders, { ...product, quantity: 1, userEmail }];
      setOrders(newOrder);
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("There are a Problem. ");
    }
  };


;


    // show all products
    
useEffect(() => {
  const fetchAllProducts = async () => {
    try {
      const productsSnap = await getDocs(collection(db, "products"));
      const productsList = productsSnap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setAllProduct(productsList);

    
      
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // نفذ الفنكشن فقط لما يكون المنتج جاهز
  
    fetchAllProducts();
  
}, [id]);





  if (!product)
    return (
      <div>
        <Laoding />
      </div>
    )
  return (
    <>
      <Header />
      <div className="product_details">
        <div className="product_container">
          <div className="product_left">
            <ImgGallarey images={product.images} />
          </div>

          <div className="product_right">
            <h1>{product.title}</h1>
            <h3>{product.category}</h3>
            <p className="description">{product.description}</p>

            <div className="price">
              <p>price : {product.price}$ </p>
              <p>descount :{product.discount}%</p>
            </div>

            <div className="product_color">
              <h2>Colors :</h2>
              {product.colors.map((ele, idx) => {
                return (
                  <div
                    key={idx}
                    className="color"
                    style={{ backgroundColor: ele }}
                  ></div>
                );
              })}
            </div>

            <button onClick={() => handleAddToCart(product)} type="submit">Add To Cart</button>
          </div>
        </div>
      </div>

  <SliderProducts item={allProduct}  header={product.category} category={product.category} products={allProduct} />

    </>
  );
};
