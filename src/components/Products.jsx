import { useEffect, useState } from "react";
import ProductGrid from "./ProductGrid";
import axios from 'axios';

export default function Products() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const response = await axios.get('https://fakestoreapi.com/products');
                setProducts(response.data);
            } catch (error) {
                console.log(error);
            }
            finally{
                setLoading(false);
            }
        }
        fetchProducts();
    }, [])

    if (loading) return <div>Loading Products...</div>
    return (
        <section className='grow p-4'>
            <ProductGrid products={products} />
        </section>
    )
}