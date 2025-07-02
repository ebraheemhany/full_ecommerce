import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../../Pages/Auth/Auth";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { Laoding } from "../../Commponent/Loading/Laoding";

export const EditeCategory = () => {
  const id = useParams().id;
  const [category, setCategory] = useState({
    title: "",
    description: "",
    imageUrl: "",
  });
const [loading , setLoading] = useState(true)

  const handelStateChange = (e) => {
    setCategory({ ...category, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate();
 
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const docRef = doc(db, "categories", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setCategory(docSnap.data());
        } else {
          alert("Category غير موجود");
        }
        setLoading(false)
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategory();
  }, [id]);

  // update category
  const handelSubmit = async (e) => {
    e.preventDefault();
    if (!category.title || !category.description || !category.imageUrl) {
      alert("من فضلك املا الحقول");
      return;
    }

    try {
      const docRef = doc(db, "categories", id);
      await updateDoc(docRef, category);
        window.confirm("Category is Updated Successfully")
      setCategory({
        title: "",
        description: "",
        imageUrl: "",
      });
      navigate("/dashbord/categoy"); 
    } catch (error) {
      console.error("❌ فشل التعديل:", error);
    }
  };

  return ( 
    <>
 {
  !loading ? (
    <div className="add_category">
      <h2>Update Category</h2>
      <form onSubmit={handelSubmit}>
        <input
          type="text"
          placeholder="Category title"
          value={category.title}
          name="title"
          required
          onChange={handelStateChange}
        />

        <input
          type="text"
          placeholder="category description"
          value={category.description}
          name="description"
          required
          onChange={handelStateChange}
        />

        <input
          type="text"
          placeholder="category image Url"
          value={category.imageUrl}
          name="imageUrl"
          required
          onChange={handelStateChange}
        />

        <button type="submit">Update</button>
      </form>
    </div>
  ) : (
    <Laoding />
  )
}
</>

  );
};
