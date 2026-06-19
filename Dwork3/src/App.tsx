import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import './index.css';

function App() {
  return (
    <Router>
      <nav className="bg-gray-800 p-4 text-white flex space-x-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/catalog" className="hover:underline">Catalog</Link>
        <Link to="/cart" className="hover:underline">Cart</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </Router>
  );
}

export default App;
