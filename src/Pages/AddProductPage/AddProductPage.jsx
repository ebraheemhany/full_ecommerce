import { useState } from "react";
import { db } from "../Auth/Auth.jsx";
import { collection, addDoc } from "firebase/firestore";
import "./AddProductPage.css";

export const AddProductPage = () => {
  const [product, setProduct] = useState({
    title: "",
    description: "",
    price: "",
    category:"",
    discount: "",
    colors: "",
    images: "", // روابط مفصولة بفاصلة
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

const confirm = window.confirm("Product added successfully")
if(!confirm)return;
    try {
      await addDoc(collection(db, "products"), {
        title: product.title,
        description: product.description,
        category:product.category,
        price: Number(product.price),
        discount: Number(product.discount),
        colors: product.colors.split(",").map((c) => c.trim()),
        images: product.images.split(",").map((url) => url.trim()),
        createdAt: new Date(),
      });

      // alert("Product added successfully!");
      setProduct({
        title: "",
        description: "",
        category:"",
        price: "",
        discount: "",
        colors: "",
        images: "",
      });
    } catch (err) {
      console.error(err);
      alert("Error adding product");
    }
  };

  return (
    <div className="add_product">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <h4>Image URLs (separated by commas)</h4>
        <input
          type="text"
          name="images"
          placeholder="Enter multiple image URLs, separated by commas"
          value={product.images}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="title"
          placeholder="Product Title"
          value={product.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Product Description"
          value={product.description}
          onChange={handleChange}
          required
        />
          <input
          type="text"
          name="category"
          placeholder="Product category"
          value={product.category}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="discount"
          placeholder="Discount"
          value={product.discount}
          onChange={handleChange}
        />

        <input
          type="text"
          name="colors"
          placeholder="Colors (separated by commas)"
          value={product.colors}
          onChange={handleChange}
        />

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
};
