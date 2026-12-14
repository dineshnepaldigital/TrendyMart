import ProductGrid from "../components/ProductGrid";
//import axios from 'axios';
//import { useQuery } from "@tanstack/react-query";
import Filters from "../components/Filters";
import { useState } from "react";
import { productsService } from "../services/ProductService";
import { useProducts } from "../hooks/useProducts"


// const fetchProducts = async( { queryKey} )=>{

//     const [key, filters] = queryKey

//     let url = 'https://fakestoreapi.com/products'

//     if(filters.category){
//         url += `/category/${filters.category}`
//     }
//    if(filters.sort){
//      url += `?sort=${filters.sort}`
//    }
//     try{
//        const { data } = await axios.get(url);
//        return data;
//     }
//     catch(error){
//       console.log(error);
//     }
// }

//const productsPromise = fetchProducts();

export default function Products() {

   const [filters, setFilters] = useState({
       category:'',
       sort: 'asc'
   })

    // const {data, error, isLoading} = useQuery({
    //     queryKey: ['products', filters],
    //     queryFn: () => productsService.getProducts(filters),
    //     // queryFn: fetchProducts
    // });
    
    const {data, error, isLoading} = useProducts(filters)

    // 1. no use of use hook
    //const products = use(productsPromise);

    //2. commented, insted used use hook above
    // const [products, setProducts] = useState([]);
    // const [loading, setLoading] = useState(true);

    // useEffect(() => {
    //     async function fetchProducts() {
    //         try {
    //             const response = await axios.get('https://fakestoreapi.com/products');
    //             setProducts(response.data);
    //         } catch (error) {
    //             console.log(error);
    //         }
    //         finally{
    //             setLoading(false);
    //         }
    //     }
    //     fetchProducts();
    // }, [])

    // if (loading) return <div>Loading Products...</div>

    //if (isLoading) return <div>Loading products...</div>;

    if (error) {
        return <div>{error.message}</div>;
    }

    return (
        <main className='grow flex bg-gray-100'>

        <Filters filters= {filters} onFilter={setFilters}/>
        <ProductGrid products={data} loading={isLoading}/>     
        
        </main>
    )
}