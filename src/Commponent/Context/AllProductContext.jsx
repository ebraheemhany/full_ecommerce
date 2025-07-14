

import { collection, getDocs } from "firebase/firestore";
import { createContext , useContext, useEffect, useState } from "react";
import { db } from "../../Pages/Auth/Auth";

const AllProductContext = createContext("");

export const AllProductProvider = ({children}) => {
const [products , setProducts] = useState([])
const [loding, setLoding] = useState(false);
useEffect(() => {
const fetchAllProducts= async () => {
try {
    const productsSnap = await getDocs(collection(db, "products"));
        const productsList = productsSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productsList)
        setLoding(true)
}catch (error) {
   console.error("Error fetching products:", error);  
}



}
fetchAllProducts()
},[])


    return (
        <AllProductContext.Provider value ={{products , loding, setProducts}}>
      {children}
        </AllProductContext.Provider>
    )
}

export const useAllProducts = () => useContext(AllProductContext)

