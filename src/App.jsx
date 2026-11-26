import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import ProductGrid from './components/ProductGrid'
import { useState } from 'react'
import Filters from './components/Filters'


const products = [
  { id: 1, title: 'Product 1', price: 19.99, image: "path/fdfd.jpg" },
  { id: 2, title: 'Product 2', price: 29.99, image: "path/fdfd.jpg" },
  { id: 3, title: 'Product 3', price: 39.99, image: "path/fdfd.jpg" },
  { id: 4, title: 'Product 4', price: 49.99, image: "path/fdfd.jpg" }
]

function App() {

  const [filteredProudcts, setFilteredProducts] = useState(products);


  const handleFilter = (filterType) => {
    if (filterType === 'under500') {
      setFilteredProducts(products.filter(product => product.price < 500))
    }
    else {
      setFilteredProducts(products.filter(product => product.price > 500))
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className='grow flex bg-gray-100'>

        <Filters onFilter={handleFilter}/>

        <section className='grow p-4'>
          <ProductGrid products={filteredProudcts} />
        </section>


      </main>

      <Footer />
    </div>
  )
}

export default App
