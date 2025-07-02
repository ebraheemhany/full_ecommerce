import React, { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";
import { collection, getDocs, limit, orderBy, query, startAfter } from "firebase/firestore";
import { db } from "../../Pages/Auth/Auth"

const itemsPerPage = 4;

export const Pagination = () => {
  const [products, setProducts] = useState([]);
  const [lastVisibleDocs, setLastVisibleDocs] = useState([]); // لتتبع بداية كل صفحة
  const [currentPage, setCurrentPage] = useState(0);
  const [pageCount, setPageCount] = useState(0);

  const fetchPage = async (pageIndex) => {
    let q = query(collection(db, "products"), orderBy("title"), limit(itemsPerPage));

    // لو الصفحة أكبر من 0 نبدأ من آخر وثيقة للصفحة السابقة
    if (pageIndex > 0 && lastVisibleDocs[pageIndex - 1]) {
      q = query(
        collection(db, "products"),
        orderBy("title"),
        startAfter(lastVisibleDocs[pageIndex - 1]),
        limit(itemsPerPage)
      );
    }

    const snapshot = await getDocs(q);
    const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    // حفظ العنصر الأخير علشان نبدأ بعده في الصفحة التالية
    const lastVisible = snapshot.docs[snapshot.docs.length - 1];
    const newLastDocs = [...lastVisibleDocs];
    newLastDocs[pageIndex] = lastVisible;

    setLastVisibleDocs(newLastDocs);
    setProducts(data);
    setCurrentPage(pageIndex);

    // تحديث عدد الصفحات (ممكن تحسبه من إجمالي عدد المنتجات لو متاح)
    if (pageIndex === 0) {
      const allDocs = await getDocs(collection(db, "products"));
      setPageCount(Math.ceil(allDocs.docs.length / itemsPerPage));
    }
  };

  const handlePageClick = (event) => {
    fetchPage(event.selected);
  };

  useEffect(() => {
    fetchPage(0); // تحميل أول صفحة
  }, []);

  return (
    <div>
      <h2>Products (Page {currentPage + 1})</h2>
      <div className="product_list">
        {products.map((product) => (
          <div key={product.id} className="product_card">
            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <p>Price: ${product.price}</p>
          </div>
        ))}
      </div>

      {pageCount > 1 && (
        <ReactPaginate
          breakLabel="..."
          nextLabel="التالي >"
          onPageChange={handlePageClick}
          pageRangeDisplayed={3}
          pageCount={pageCount}
          previousLabel="< السابق"
          forcePage={currentPage}
          renderOnZeroPageCount={null}
        />
      )}
    </div>
  );
};

