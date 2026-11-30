import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
export default function Header({ onSearch }) {
  const { count } = useCart(); const [mobileOpen, setMobileOpen] = useState(false);
  return <header className="site-header"><div className="top-note">FRETE GRÁTIS NAS COMPRAS ACIMA DE R$ 299 <span>·</span> SEU NOVO FAVORITO ESTÁ AQUI</div>
    <div className="header-main wrap"><Link to="/" className="brand" aria-label="Digital Store home"><span className="brand-mark">D</span><span>DIGITAL<span className="brand-light">STORE</span></span></Link>
      <nav className={`nav-links ${mobileOpen ? 'open' : ''}`}><NavLink to="/" onClick={() => setMobileOpen(false)}>Home</NavLink><NavLink to="/products" onClick={() => setMobileOpen(false)}>Produtos</NavLink><a href="#about" onClick={() => setMobileOpen(false)}>Sobre</a></nav>
      <div className="header-actions"><button className="icon-button search-trigger" aria-label="Buscar produtos" onClick={onSearch}><Search size={20}/></button><Link to="/cart" className="cart-button" aria-label="Carrinho"><ShoppingBag size={20}/><span>Carrinho</span><b>{count}</b></Link><button className="icon-button mobile-toggle" onClick={() => setMobileOpen((v) => !v)} aria-label="Abrir menu">{mobileOpen ? <X/> : <Menu/>}</button></div>
    </div></header>
}
