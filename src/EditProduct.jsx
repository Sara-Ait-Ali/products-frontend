import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [categories, setCategories] = useState([]);


  // 🔹 LOAD PRODUCT (PDF STYLE)
  useEffect(() => {
  // 🔹 Load product
  axios
    .get("http://localhost:8000/api/apiProducts/" + id)
    .then(res => {
      setProduct(res.data.product);
    })
    .catch(err => console.error(err));

  // 🔹 Load categories
  axios
    .get("http://localhost:8000/api/categories")
    .then(res => {
      setCategories(res.data.categories);
    })
    .catch(err => console.error(err));

}, [id]);



  // 🔹 UPDATE PRODUCT (PDF STYLE)
  const updateProduct = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", document.getElementById("name").value);
    data.append("productdescription", document.getElementById("productdescription").value);
    data.append("productPrice", document.getElementById("productPrice").value);
    data.append("type", document.getElementById("type").value);
    data.append("cat_id", document.getElementById("cat_id").value);

    const file = document.getElementById("url")?.files[0];
    if (file) {
    data.append("url", file);
    }       



    axios
      .put("http://localhost:8000/api/apiProducts/" + id, data)
      .then(() => navigate("/products"));
  };

  return (
    <div>
      <form method="post" onSubmit={updateProduct}>
        <table border="1" align="center">
          <tbody>
            <tr>
              <th colSpan="2">Edit Product</th>
            </tr>

            <tr>
              <td>ID</td>
              <td>{product.id}</td>
            </tr>

            <tr>
              <td>Name</td>
              <td>
                <input
                  type="text"
                  id="name"
                  name="name"
                  defaultValue={product.name}
                />
              </td>
            </tr>

            <tr>
              <td>Description</td>
              <td>
                <input
                  type="text"
                  id="productdescription"
                  defaultValue={product.productdescription}
                />
              </td>
            </tr>

            <tr>
              <td>Price</td>
              <td>
                <input
                  type="number"
                  id="productPrice"
                  defaultValue={product.productPrice}
                />
              </td>
            </tr>

            <tr>
              <td>Type</td>
              <td>
                <input
                  type="text"
                  id="type"
                  defaultValue={product.type}
                />
              </td>
            </tr>
            {/* <tr>
            <td>Change Picture</td>
            <td>
                <input type="file" id="url" />
            </td>
            </tr> */}

            <tr>
            <td>Current Picture</td>
            <td><input type="file" id="url" />
                {product.url && (
                <img
                    src={`http://localhost:8000/pictures/${product.url}`}
                    alt="product"
                    width="80"
                />
                )}
            </td>
            </tr>

            <td>Category</td>
            <td>
                <select id="cat_id" defaultValue={product.cat_id}>
                {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>
                    {cat.name}
                    </option>
                ))}
                </select>
            </td>

            <tr align="center">
              <td>
                <input type="submit" value="Valider" />
              </td>
              <td>
                <input type="reset" value="Annuler" />
              </td>
            </tr>
            <tr>
            
            </tr>

          </tbody>
        </table>
      </form>
    </div>
  );
}

export default EditProduct;

