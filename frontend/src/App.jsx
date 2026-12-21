import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import ProductItem from "./pages/Product_Item";
import Locations from "./pages/Locations";
import About from "./pages/About";
import News from "./pages/News";
import NewsArticle from "./pages/NewsArticle";
import Licenses from "./pages/Licenses";
import NotFound from "./pages/NotFound";
import './App.css'
import ScrollToTop from './components/scrollToTop'
import CartDrawer from './components/CartDrawer'
import FloatingCart from './components/FloatingCart'
import useReveal from './hooks/useReveal'

function App() {
  useReveal();
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/product/:productId" element={<ProductItem />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/about" element={<About />} />
        <Route path="/news" element={<News />} />
        <Route path="/news/:slug" element={<NewsArticle />} />
        <Route path="/licenses" element={<Licenses />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <CartDrawer />
      <FloatingCart />
    </>
  )
}

export default App
