import { useEffect } from "react";
import { createContext, useContext, useState } from "react";

// 1. إنشاء السياق (Context)
const UserContext = createContext("");

// 2. مزود السياق (Context Provider)
export const UserProvider = ({ children }) => {
  const [isOpen, setisOpen] = useState(true);
  const [orders, setOrders] = useState([]);
  const [faforetProduct, setFaforetProduct] = useState([]);
  // to return size to window
  const [windowSize, setWindowSize] = useState(window.innerWidth);

  // to show  categores
  const [showcategores, setShowCategores] = useState(false);

  // الغرض منها هو حساب حجم ال الشاشه كل ما يحصل اي تغير
  useEffect(() => {
    function setWindowWidth() {
      //   بالقيمه الجديدهsetWindowSizeبتعمل علي تحديث قيمة
      setWindowSize(window.innerWidth);
    }
    window.addEventListener("resize", setWindowWidth);

    return () => {
      window.removeEventListener("resize", setWindowWidth);
    };
  }, []);

  // تحميل البيانات من localStorage عند أول تحميل
  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);
  }, []);

  // تحديث localStorage تلقائيًا عند تغيير orders
  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  // faforet producف
  // تحميل المفضلة من localStorage عند أول تحميل
  useEffect(() => {
    try {
      const stored = localStorage.getItem("Faforet");
      if (stored && stored !== "undefined") {
        const parsed = JSON.parse(stored);
        setFaforetProduct(parsed);
      } else {
        setFaforetProduct([]);
      }
    } catch (error) {
      console.error("Error parsing Faforet from localStorage:", error);
      setFaforetProduct([]);
    }
  }, []);

  // حفظ المفضلة في localStorage عند كل تعديل
  useEffect(() => {
    localStorage.setItem("Faforet", JSON.stringify(faforetProduct));
  }, [faforetProduct]);

  return (
    <UserContext.Provider
      value={{
        isOpen,
        setisOpen,
        windowSize,
        setShowCategores,
        showcategores,
        orders,
        setOrders,
        setFaforetProduct,
        faforetProduct,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

// 3. هوك مخصص لاستخدام الـ Context بسهولة
export const useUser = () => useContext(UserContext);
