import useProducts from "../hooks/useProducts";

const Products = () => {
    const { products, loading } = useProducts();
    if (loading) {
        return <h1>Loading...</h1>;
    }
    return (
        <div>
            <h1>Products</h1>
            {products.map((product) => (
                <div key={product.id}>
                    {product.name} - {product.price}
                </div>
            ))}
        </div>
    );
};

export default Products;
