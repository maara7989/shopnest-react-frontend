import { useEffect, useState } from "react";
import { getProducts } from "../services/products.js";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestNumber, setRequestNumber] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    getProducts()
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch(() => {
        if (active) setError("We couldn't load the collection. Check your connection and try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [requestNumber]);

  return { products, loading, error, retry: () => setRequestNumber((number) => number + 1) };
}
