export interface Product {
    id: number;
    name: string;
    price: number;
}
export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}
const getProducts = async (): Promise<ApiResponse<Product[]>> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                success: true,
                message: "Products fetched successfully",
                data: [
                    { id: 1, name: "Wireless Mouse", price: 25.99 },
                    { id: 2, name: "Mechanical Keyboard", price: 79.5 },
                    { id: 3, name: "USB-C Hub", price: 45.0 },
                ],
            });
        }, 500);
    });
};
export default getProducts;
