import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../Pages/Auth/Auth";
import "./AddCategoryPage.css"

export const AddCategoryPage = () => {
  const [category, setCategory] = useState({
    title: "",
    description: "",
    imageUrl: "",
  });
  // handel state changes
  const handelStateChange = (e) => {
    setCategory({ ...category, [e.target.name]: e.target.value });
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();

    if (!category.title || !category.description || !category.imageUrl) {
      alert("من فضلك املأ كل الحقول");
      return;
    }

    try {
      await addDoc(collection(db, "categories"), {
        title: category.title,
        description: category.description,
        imageUrl: category.imageUrl,
        createdAt: new Date(),
      });
      alert("category Added Successfully")
      setCategory({
        title: "",
        description: "",
        imageUrl: "",
      });
    } catch (error) {
      console.error("خطأ أثناء الإضافة:", error);
      alert("حدث خطأ أثناء إضافة الكاتيجوري");
    }
  };

  return (
    <div className="add_category">
      <h2>Add New Category</h2>
      <form onSubmit={handleAddCategory}>
       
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

        <button type="submit">Add</button>
      </form>
    </div>
  );
};
