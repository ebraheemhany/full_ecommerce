import React from 'react'
import { Header } from '../../Commponent/header/Header'
import { LandingPage } from '../../Commponent/LandingPage/LandingPage'
import { SliderBrands } from '../../Commponent/SliderBrands/SliderBrands'
import { SliderProducts } from '../../Commponent/SliderProducts/SliderProducts'
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Pages/Auth/Auth";
import { Hero } from '../../Commponent/Hero/Hero'

export const Home = () => {
    const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products")); // اسم المجموعة في Firestore
        const productsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setProducts(productsData);
      } catch (error) {
        console.error("خطأ أثناء جلب المنتجات:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
 <>
   <Header />
    <LandingPage />
    <SliderBrands />
    <SliderProducts item={products}  header="Men Colothes" category="Men clothes" products={products} />

    <SliderProducts item={products}  header="Kids Colothes" category="Kids clothes" products={products} />
     <Hero />
    <SliderProducts item={products}  header="Smartphones" category="SmartProduct" products={products} />
    <SliderProducts item={products}  header="Women watches" category="Women watches" products={products} />
 </>
  )
}
