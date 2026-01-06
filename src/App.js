import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Products from "./Products.jsx";
import Product from "./Product.jsx";
import ProductForm from "./ProductForm.jsx";
import EditProduct from "./EditProduct.jsx";
import DeleteProduct from "./DeleteProduct.jsx";
import Login from "./Login.jsx";
import Logout from './Logout.jsx';
// import NoMatch from "./Components/NoMatch.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/show/:id" element={<Product />} />
        <Route path="/product/add" element={<ProductForm />} /> 
         <Route path="/product/edit/:id" element={<EditProduct />} />
        <Route path="/product/delete/:id" element={<DeleteProduct />} />
         <Route path="/login" element={<Login />} />
         <Route path="/logout" element={<Logout />} />

        {/*<Route path="*" element={<NoMatch />} />  */}
      </Routes>
    </BrowserRouter>
    
    
  );
}

export default App;
