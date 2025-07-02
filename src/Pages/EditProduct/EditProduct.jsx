import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../Auth/Auth"; // تأكد من مسار ملف Auth.jsx الصحيح

export const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    discount: "",
    colors: "",
    images: "",
  });

  // 1. جلب بيانات المنتج عند أول تحميل للمكون
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setProduct({
            title: data.title || "",
            description: data.description || "",
            category: data.category || "",
            price: data.price || "",
            discount: data.discount || "",
            colors: (data.colors || []).join(","), // تحويل المصفوفة إلى نص مفصول بفواصل
            images: (data.images || []).join(","),
          });
        } else {
          console.warn("No such product!");
        }
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    };
    fetchProduct();
  }, [id]);

  // 2. تحديث الـ state عند تغيّر الحقول
  const handleStateChange = (e) => {
    setProduct((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // 3. دالة الإرسال لتحديث المستند في Firestore
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const docRef = doc(db, "products", id);
      await updateDoc(docRef, {
        title: product.title,
        description: product.description,
        price: Number(product.price),
        discount: Number(product.discount),
        colors: product.colors
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean),
        images: product.images
          .split(",")
          .map((url) => url.trim())
          .filter(Boolean),
      });
      alert("Product updated successfully!");
      navigate("/dashbord/products"); // أو أي مسار تريد العودة إليه
    } catch (err) {
      console.error("Error updating product:", err);
      alert("Failed to update product.");
    }
  };

  return (
    <div className="add_product">
      <h2>Update Product</h2>
      <form onSubmit={handleSubmit}>
        <h4>Image URLs (separated by commas)</h4>
        <input
          type="text"
          name="images"
          placeholder="Enter multiple image URLs, separated by commas"
          value={product.images}
          onChange={handleStateChange}
          required
        />

        <input
          type="text"
          name="title"
          placeholder="Product Title"
          value={product.title}
          onChange={handleStateChange}
          required
        />

        <textarea
          name="description"
          placeholder="Product Description"
          value={product.description}
          onChange={handleStateChange}
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Product category"
          value={product.category}
          onChange={handleStateChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleStateChange}
          required
        />

        <input
          type="number"
          name="discount"
          placeholder="Discount"
          value={product.discount}
          onChange={handleStateChange}
        />

        <input
          type="text"
          name="colors"
          placeholder="Colors (separated by commas)"
          value={product.colors}
          onChange={handleStateChange}
        />

        <button type="submit">Update Product</button>
      </form>
    </div>
  );
};
