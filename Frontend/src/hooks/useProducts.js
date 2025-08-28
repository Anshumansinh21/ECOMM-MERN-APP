import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/products";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(API_URL).then((res) => {
      setProducts(res.data);
      setLoading(false);
    });
  }, []);

  return { products, loading };
}
