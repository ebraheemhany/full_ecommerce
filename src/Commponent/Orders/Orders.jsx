import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Pages/Auth/Auth";
import { CiCircleRemove } from "react-icons/ci";
import "./Orders.css";
import { deleteDoc, doc } from "firebase/firestore";
import {Laoding} from "../Loading/Laoding"
export const Orders = () => {
  const [userData, setUserData] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loding , setLoding] = useState(false)
  const handleDelete = async (id) => {
 const confirem = window.confirm("Are you sure to delete This order")
 if(!confirem) return;
  try {
    await deleteDoc(doc(db, "Orders", id));
    setOrders((prevOrders) => prevOrders.filter((order) => order.id !== id));
  } catch (error) {
    console.error("فشل حذف الطلب:", error);
  }
};

  useEffect(() => {
    const fetchData = async () => {
      try {
        const ordersSnap = await getDocs(collection(db, "Orders"));
        const usersSnap = await getDocs(collection(db, "UserDetails"));

        const ordersData = ordersSnap.docs.map((doc) => ({
             
          ...doc.data(), 
            id: doc.id
        }));

        const usersData = usersSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setOrders(ordersData);
        setUserData(usersData);
        setLoding(true)
      } catch (error) {
        console.error("Error loading data:", error);
      }
    };

    fetchData();
  }, []);



  return (
    <>
    {
      !loding ? (<Laoding />) : (
          orders.length <= 0 ? <h1 className="no" >No orders</h1> : (
            <div className="order_page">
          <div className="order_container">
            {orders.map((order, idx) => {
              // ربط الطلب بالمستخدم عن طريق الإيميل
              const user = userData.find((u) => u.email === order.userEmail);

              return (
                <div key={idx} className="order_card">
                  {/* بيانات المستخدم */}
                  {user && (
                    <div className="user_info">
                      <div className="name_phone">
                        <h2>👤 {user.name}</h2>
                        <p>📞 {user.phone}</p>
                      </div>
                      <div className="email_address">
                        <p>📧 {user.email}</p>
                        <p>📍 {user.address}</p>
                      </div>
                    </div>
                  )}

                  <div className="divider" />

                  {/* بيانات الطلب */}
                  <div className="order_detalis">
                    <div className="img_order">
                      <img src={order.images?.[0]} alt="order img" />
                    </div>
                    <div className="order_content">
                      <div className="title_remove">
                        <h2>{order.title}</h2>
                        <span  onClick={(() => handleDelete(order.id))}>
                          <CiCircleRemove />
                        </span>
                      </div>
                      <p className="catego">
                        {order.category || "No Category"}
                      </p>
                      <div className="order_price">
                        <p>
                          Price: <span>{order.price}</span>$
                        </p>
                        <p>
                          Discount: <span>{order.discount}</span>%
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
          )

      )
    }
     
    </>
  );
};
