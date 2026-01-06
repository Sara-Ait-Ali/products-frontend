import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Logout from "./Logout";


function Products() {
  const [products, setProducts] = useState([]);

  // 🔐 Fetch protected products (PDF page 17)
  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("auth_token");

      if (!token) {
        alert("Please login first!");
        window.location.href = "/login";
        return;
      }

      const response = await axios.get(
        "http://localhost:8000/api/apiProducts",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      setProducts(response.data.products);
    } catch (error) {
      alert("Please login first!");
      window.location.href = "/login";
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <h2>Products List</h2>
      <Logout /><br></br><br></br>

      <Link to="/product/add">Add Product</Link>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Product description</th>
            <th>Product price</th>
            <th>Picture</th>
            <th>Type</th>
            <th>Category</th>
            <th>Show</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {products.map(
            ({
              id,
              name,
              productdescription,
              productPrice,
              url,
              type,
              category,
            }) => (
              <tr key={id}>
                <td>{id}</td>
                <td>{name}</td>
                <td>{productdescription}</td>
                <td>{productPrice}</td>
                <td align="center">
                  <img
                    src={`http://localhost:8000/pictures/${url}`}
                    alt={name}
                    width="80"
                  />
                </td>
                <td>{type === "u" ? "Unit" : type === "w" ? "Weight" : ""}</td>
                <td>{category?.name}</td>
                <td>
                  <Link to={`/product/show/${id}`}>
                    <img src="images/show.png" alt="show" width="50px" />
                  </Link>
                </td>
                <td>
                  <Link to={`/product/edit/${id}`}>
                    <img src="images/edit.jpg" alt="edit" width="50px" />
                  </Link>
                </td>
                <td>
                  <Link to={`/product/delete/${id}`}>
                    <img src="images/delete.jpg" alt="delete" width="50px" />
                  </Link>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Products;

