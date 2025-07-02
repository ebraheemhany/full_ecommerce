import React from "react";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Pages/Auth/Auth";
import { doc, deleteDoc } from "firebase/firestore";
import { Laoding } from "../../Commponent/Loading/Laoding";
import "./CategoryPage.css";
import { RiDeleteBin2Line } from "react-icons/ri";
import { BiSolidEdit } from "react-icons/bi";
import { BsPlus } from "react-icons/bs";
import { Link } from "react-router";
export const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [loding, setLoding] = useState(true);
  const [searsh, setSearsh] = useState();

  const filterCategory = searsh ? 
    categories.filter((item) =>
    item.title.toLowerCase().includes(searsh.toLowerCase()) ||
    item.description.toLowerCase().includes(searsh.toLowerCase())
   
  ):categories;
  const handelSearsh = (e) => {
    setSearsh(e.target.value)
  }
  // to show All category
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const snapshot = await getDocs(collection(db, "categories"));
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setCategories(data);
        setLoding(false);
      } catch (error) {
        console.error("خطأ في جلب الكاتيجوريز:", error);
      }
    };

    fetchCategories();
  }, []);

  // to remove ctategory item

  const hadelDeleteItem = async (CateGoryID) => {
    try {
      await deleteDoc(doc(db, "categories", CateGoryID));
      const confirm = window.confirm(
        "Are you sure You wont to delete this Category"
      );
      if (!confirm) return;
      setCategories(categories.filter((ele) => ele.id !== CateGoryID));
    } catch (erroe) {
      console.log(erroe);
    }
  };

  return (
    <>
      {!loding ? (
        <div className="all_category">
          <div className="cat_top">
            <h2>All Category</h2>
            <Link to={"/dashbord/addcategoy"}>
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
          value={searsh}
          onChange={handelSearsh}
        />
      </div>
          <dev className="category_list">
            {filterCategory.length === 0 ? (
              <p className="embty">Category is Empety 😌</p>
            ) : (
              filterCategory.map((ele, idx) => {
                return (
                  <div key={idx} className="category_item">
                    <div className="cat_image">
                      <img src={ele.imageUrl} alt="image" />
                    </div>
                    <h3>{ele.title}</h3>
                    <p>{ele.description}</p>
                    <div className="cat_action">
                      <Link to={`/dashbord/category/${ele.id}`}>
                        <span className="cat_edit">
                          <BiSolidEdit />
                        </span>
                      </Link>
                      <span
                        className="cat_delete"
                        onClick={() => hadelDeleteItem(ele.id)}
                      >
                        <RiDeleteBin2Line />
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </dev>
        </div>
      ) : (
        <Laoding />
      )}
    </>
  );
};
