import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Products from './pages/Products';
import Checkout from './pages/Checkout';
import Product from './pages/Product';
import NotFound from './pages/NotFound';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Routes, Outlet } from 'react-router';


const queryClient = new QueryClient();

function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <div className='flex-1'>
        <Outlet />
      </div>
      
      <Footer />
    </div>
  )
}

function App() {

  return (
    <QueryClientProvider client={queryClient}>

      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Products />} />
          <Route path='/product/:id' element={<Product />}/>
          <Route path='/checkout' element={<Checkout />} />
          <Route path='*' element={<NotFound />} />
        </Route>
      </Routes>

    </QueryClientProvider>


  )
}

export default App
