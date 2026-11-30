import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Filters from './components/Filters'
import Products from './components/Products'


function App() {

  const handleFilter = (filterType) => {
    // if (filterType === 'under500') {
    //   setFilteredProducts(products.filter(product => product.price < 500))
    // }
    // else {
    //   setFilteredProducts(products.filter(product => product.price > 500))
    // }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className='grow flex bg-gray-100'>

        <Filters onFilter={handleFilter}/>
           
        <Products/>
      </main>

      <Footer />
    </div>
  )
}

export default App
