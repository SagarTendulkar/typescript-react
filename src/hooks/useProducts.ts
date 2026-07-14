import { useEffect, useState } from "react";
import getProducts from "../component/ApiCall";
import type { Product } from "../component/ApiCall";

const useProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            const response = await getProducts();
            setProducts(response.data);
            setLoading(false);
        };

        fetchProducts();
    }, []);
    return { products, loading };
};

export default useProducts;
