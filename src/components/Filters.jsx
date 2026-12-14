//import axios from 'axios';
import { useQuery } from "@tanstack/react-query";
import PropTypes from 'prop-types';
import { productsService } from "../services/ProductService";
import { useCategories } from "../hooks/useCategories";

// const fetchCategories = async () => {
//     try {
//         const { data } = await axios.get('https://fakestoreapi.com/products/categories');
//         return data;
//     }
//     catch (error) {
//         console.log(error)
//     }
// }

function SkeletonFilters() {
    return (
        <aside className='w-1/4 p-4 bg-white mb-4 animated-pulse'>

            <div className="mb-4">
                <div className="h-4 bg-gray-200 w-1/3 mb-4 rounded" />
                <div className="h-10 bg-gray-200 rounded-md" />
            </div>

            <div className="mb-4">
              <div className="h-4 bg-gray-200 w-1/3 mb-4 rounded" />
              <div className="flex flex-wrap gap-2">
                {[...Array(4)].map((_,i)=>{
                    <div key={i} className="h-8 bg-gray-200 w-20 rounded-full"/>
                })}

              </div>
            </div>

        </aside>
    )
}

export default function Filters({ filters, onFilter }) {

    // const { data, error, isLoading } = useQuery({
    //     queryKey: ['categories'],
    //     queryFn: ()=> productsService.getCategories()
    //     //queryFn: fetchCategories
    // });

    const { data, error, isLoading } = useCategories()

    if (isLoading) return <SkeletonFilters />;
    if (error) return <div>{error.message}</div>;


    return (
        <aside className='w-1/4 p-4 bg-white mb-4'>

            <div className='mb-4'>
                <h3 className='text-lg font-semibold mb-4'> Sort By</h3>
                <select
                    onChange={(e) => onFilter((prev) => ({ ...prev, sort: e.target.value }))}
                    className='w-full p-2 border rounded-md'>
                    <option value='asc'>Ascending</option>
                    <option value='desc'>Descending</option>
                </select>
            </div>

            <div className='mb-4'>
                <h3 className='text-lg font-semibold mb-4'> Categories</h3>

                <div className='flex flex-wrap gap-2'>

                    <button
                        onClick={() => onFilter((prev) => ({ ...prev, category: '' }))}
                        className={`px-3 py-1 rounded-full capitalize ${filters.category === ''
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 hover:bg-gray-300'
                            }`}
                    >
                        All products
                    </button>

                    {
                        data.map((category) => (
                            <button
                                key={category}
                                onClick={() => onFilter((prev) => ({ ...prev, category: category }))}
                                className={`px-3 py-1 rounded-full capitalize ${filters.category === category
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-200 hover:bg-gray-300'
                                    }`}>
                                {category}
                            </button>
                        ))
                    }

                </div>
            </div>
        </aside>
    )
}

Filters.propTypes = {
    filters: PropTypes.shape({
        category: PropTypes.string,
        sort: PropTypes.string,
        maxPrice: PropTypes.number
    }),
    onFilter: PropTypes.func.isRequired
}

