
import { useState } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';

export default function App() {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  function submitSearch(event) {
    event.preventDefault();
    const term = query.trim();
    navigate(term ? `/products?q=${encodeURIComponent(term)}` : '/products');
    setSearchOpen(false);
  }

  return (
    <>
      <Header onSearch={() => setSearchOpen(open => !open)} />

      {searchOpen && (
        <form className="search-panel wrap" onSubmit={submitSearch}>
          <Search size={19} />
          <input
            autoFocus
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="O que você está procurando?"
            aria-label="Buscar produtos"
          />
          <button type="submit">Buscar</button>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Fechar busca"
          >
            <X size={19} />
          </button>
        </form>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:slug" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={
          <main className="wrap not-found">
            <h1>Página não encontrada</h1>
            <a href="/" className="text-link">Voltar à página inicial</a>
          </main>
        } />
      </Routes>

      <Footer />
    </>
  );
}
