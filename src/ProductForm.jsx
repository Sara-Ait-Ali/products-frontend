import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function ProductForm() {
  const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        productdescription: "",
        productDate: "",
        productPrice: "",
        type: "",
        cat_id: ""
    });

    const [image, setImage] = useState(null);
    const [categories, setCategories] = useState([]);

    const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", form.name);
    data.append("productdescription", form.productdescription);
    data.append("productDate", form.productDate);
    data.append("productPrice", form.productPrice);
    data.append("type", form.type);
    data.append("cat_id", form.cat_id);

    if (image) {
      data.append("url", image); // must match backend key
    }

    axios
      .post("http://localhost:8000/api/apiProducts", data)
      .then(() => {
        navigate("/products"); // go back to list
      })
      .catch(err => console.error(err));
  };
    useEffect(() => {
  axios
    .get("http://localhost:8000/api/categories")
    .then(res => {
      console.log("Categories response:", res.data);
      setCategories(res.data.categories);
    })
    .catch(err => console.error(err));
}, []);



  return (
    <div>
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label><br />
          <input type="text" name="name" onChange={handleChange} required />
        </div>

        <div>
          <label>Description</label><br />
          <input type="text" name="productdescription" onChange={handleChange} />
        </div>

        <div>
          <label>Date</label><br />
          <input type="date" name="productDate" onChange={handleChange} />
        </div>

        <div>
          <label>Price</label><br />
          <input type="number" name="productPrice" onChange={handleChange} />
        </div>

        <div>
          <label>Type</label><br />
          <input type="text" name="type" onChange={handleChange} />
        </div>

        <div>
        <label>Category</label><br />
        <select name="cat_id" onChange={handleChange} required>
            <option value="">-- Select Category --</option>
            {categories.map(cat => (
            <option key={cat.id} value={cat.id}>
                {cat.name}
            </option>
            ))}
        </select>
        </div>


        <div>
          <label>Image</label><br />
          <input type="file" onChange={handleFileChange} />
        </div>

        <br />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default ProductForm;
