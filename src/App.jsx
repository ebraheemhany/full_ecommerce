import { Route, Routes } from "react-router";
import { SignUp } from "./Pages/SignUp/SignUp";
import { Login } from "./Pages/LoginPage/Login";
import { Header } from "./Commponent/header/Header";
import { Home } from "./Pages/Home/Home";
import { DashBord } from "./Pages/DashBord/DashBord";
import { AllUser } from "./Commponent/AllUser/AllUser";
import { UpdateUser } from "./Commponent/UpdateUser/UpdateUser";
import { ProductsPage } from "./Pages/Products/ProductsPage";
import { CategoryPage } from "./Pages/CategoryPage/CategoryPage";
import { AddCategoryPage } from "./Pages/AddCategoryPage/AddCategoryPage";
import { EditeCategory } from "./Pages/EditCategory/EditeCategory";
import { AddProductPage } from "./Pages/AddProductPage/AddProductPage";
import { EditProduct } from "./Pages/EditProduct/EditProduct";
import { CategoryItems } from "./Commponent/CategoryItems/CategoryItems";
import { SearshReasult } from "./Commponent/SearshReasult/SearshReasult";
import { InCartPage } from "./Pages/InCartPage/InCartPage";
import { FaforetPage } from "./Pages/FaforetPage/FaforetPage";
import { Orders } from "./Commponent/Orders/Orders";
import { UserDetalis } from "./Commponent/UserDetalis/UserDetalis";
import { ProductDetalis } from "./Commponent/ProductDetalis/ProductDetalis";
import { AllProduct } from "./Commponent/AllProduct/AllProduct";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/siginup" element={<SignUp />} />
        <Route path="/Login" element={<Login />} />

        <Route path="/dashbord" element={<DashBord />}>
          <Route path="/dashbord/user" element={<AllUser />} />
          <Route path="/dashbord/products" element={<ProductsPage />} />
          <Route path="/dashbord/categoy" element={<CategoryPage />} />
          <Route path="/dashbord/addcategoy" element={<AddCategoryPage />} />
          <Route path="/dashbord/addproduct" element={<AddProductPage />} />
          <Route path="/dashbord/orders" element={<Orders />} />
          <Route path="/dashbord/user/:id" element={<UpdateUser />} />
          <Route path="/dashbord/category/:id" element={<EditeCategory />} />
          <Route path="/dashbord/product/:id" element={<EditProduct />} />
        </Route>
         
        <Route path="/category/:categoryTitle" element={<CategoryItems />} />
        <Route path="/search" element={<SearshReasult />} />
        <Route path="/inCart" element={<InCartPage />} />
        <Route path="/faforetPage" element={<FaforetPage />} />
        <Route path="/userDetalis" element={<UserDetalis />} />
        <Route path="/allproduct" element={<AllProduct />} />
        
        <Route path="/productDetalis/:id" element={<ProductDetalis />} />
      </Routes>
    </>
  );
}

export default App;
