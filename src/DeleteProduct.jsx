import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function DeleteProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    axios
      .delete("http://localhost:8000/api/apiProducts/" + id)
      .then(() => navigate("/products"))
      .catch(err => console.error(err));
  }, [id, navigate]);

  return null;
}

export default DeleteProduct;
