
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="wrap footer-grid">
        <div>
          <a href="/" className="brand footer-brand">
            <span className="brand-mark">D</span>
            <span>DIGITAL<span className="brand-light">STORE</span></span>
          </a>
          <p>Escolhas que acompanham<br />seu jeito de viver.</p>
        </div>

        <div>
          <h4>Explore</h4>
          <a href="/products">Todos os produtos</a>
          <a href="/products?category=tenis">Tênis</a>
          <a href="/products?category=camisetas">Camisetas</a>
        </div>

        <div>
          <h4>Atendimento</h4>
          <p>Segunda a sexta<br />09h às 18h</p>
          <a href="mailto:contato@digitalstore.com">
            contato@digitalstore.com
          </a>
        </div>

        <div>
          <h4>Fique por dentro</h4>
          <p>Novidades, lançamentos<br />e inspirações.</p>
          <a className="social-link" href="https://instagram.com"
             target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span>© 2026 Digital Store. Projeto acadêmico Front-end.</span>
        <span>Feito com criatividade & cuidado.</span>
      </div>
    </footer>
  );
}
