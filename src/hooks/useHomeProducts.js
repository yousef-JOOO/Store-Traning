import { useCallback, useEffect, useState } from "react";
import { getProducts } from "../api/products.api";

async function loadAllProducts() {
  const response = await getProducts({ page: 1, limit: 100 });
  const data = response.data;

  if (!data.success || !Array.isArray(data.products)) {
    throw new Error("Invalid products response");
  }

  const allProducts = [...data.products];

  for (let page = 2; page <= data.totalPages; page++) {
    const nextResponse = await getProducts({ page, limit: 100 });
    const nextData = nextResponse.data;

    if (!nextData.success || !Array.isArray(nextData.products)) {
      throw new Error("Invalid products response");
    }

    allProducts.push(...nextData.products);
  }

  return allProducts.filter(
    (product) => product.isActive !== false
  );
}

export default function useHomeProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [requestVersion, setRequestVersion] = useState(0);

  useEffect(() => {
    let active = true;

    loadAllProducts()
      .then((data) => {
        if (active) {
          setProducts(data);
          setError(null);
        }
      })
      .catch(() => {
        if (active) {
          setError("Unable to load products. Please try again.");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [requestVersion]);

  const refetch = useCallback(() => {
    setLoading(true);
    setError(null);
    setRequestVersion((previous) => previous + 1);
  }, []);

  return {
    products,
    loading,
    error,
    refetch,
  };
}