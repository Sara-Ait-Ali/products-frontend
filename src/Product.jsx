import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:8000/api/apiProducts/${id}`)
      .then(res => setProduct(res.data.product));
  }, [id]);

  return (
    <div>
      <h2>Product Details</h2>
      <table border="1">
        <tr><th>ID</th><td>{product.id}</td></tr>
        <tr><th>Name</th><td>{product.name}</td></tr>
        <tr><th>Description</th><td>{product.productdescription}</td></tr>
        <tr><th>Price</th><td>{product.productPrice}</td></tr>
        <tr><th>Production date</th><td>{product.productDate}</td></tr>
        <tr><th>Type</th><td>{product.type === 'u' ? 'Unit' : product.type === 'w' ? 'Weight' : ''}</td></tr>
        <tr><th>Picture</th><td>
                <img
                    src={`http://localhost:8000/pictures/${product.url}`}
                    
                    width="80"
                    /></td></tr>
        <tr><th>Category</th><td>{product.category?.name}</td></tr>

      </table>

      <Link to="/products">Back</Link>
    </div>
  );
}

export default Product;