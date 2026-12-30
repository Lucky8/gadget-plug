import { useEffect, useMemo, useState } from 'react';
import { Search, ShoppingBag, PlugZap, SlidersHorizontal, Menu, X, ArrowRight, Truck, ShieldCheck, Headphones } from 'lucide-react';

type Product = {
  id: string;
  sku: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  sellingPriceCents: number;
  currency: 'ZAR';
  active: boolean;
};


const money = (value: number) => new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 2 }).format(value);

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch(
          'http://localhost:4000/api/products'
        );

        if (!response.ok) {
          throw new Error('Unable to load products.');
        }

        const data: Product[] = await response.json();
        setProducts(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);
  
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState<string[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
  const filtered = useMemo(() => products.filter(p =>
    (category === 'All' || p.category === category) &&
    `${p.name} ${p.description}`.toLowerCase().includes(query.toLowerCase())
  ), [query, category]);

  const addToCart = (id: string) => setCart(current => [...current, id]);

  return <div className="app-shell">
    <div className="announcement">Welcome to Gadget Plug · Smart tech, delivered across South Africa</div>
    <header className="header">
      <a className="brand" href="#"><span className="brand-icon"><PlugZap size={23}/></span><span>GADGET<span className="brand-blue">PLUG</span></span></a>
      <nav className={mobileOpen ? 'nav nav-open' : 'nav'}>
        <a href="#shop" onClick={() => setMobileOpen(false)}>Shop</a><a href="#categories" onClick={() => setMobileOpen(false)}>Categories</a><a href="#about" onClick={() => setMobileOpen(false)}>About</a>
      </nav>
      <div className="header-actions">
        <label className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search gadgets..." /></label>
        <button className="cart-button" aria-label="Shopping cart"><ShoppingBag size={19}/><span>Cart</span><b>{cart.length}</b></button>
        <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="pulse"/> YOUR EVERYDAY TECH DESTINATION</span>
          <h1>Plug into<br/><span>better technology.</span></h1>
          <p>Discover practical electronics, clever gadgets and smart-living essentials to make every day work better.</p>
          <a className="primary-button" href="#shop">Explore the collection <ArrowRight size={17}/></a>
          <div className="hero-note"><ShieldCheck size={16}/> A smarter way to shop tech in South Africa</div>
        </div>
        <div className="hero-art">
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="hero-product"><PlugZap size={112} strokeWidth={1.1}/><span>GADGET<br/>PLUG</span></div>
          <div className="floating-tag tag-top">TECH THAT FITS YOUR LIFE</div><div className="floating-tag tag-bottom">DISCOVER SOMETHING NEW ↗</div>
        </div>
      </section>

      <section className="benefits">
        <div><Truck/><span><b>Delivery across SA</b><small>Delivery options at checkout</small></span></div>
        <div><ShieldCheck/><span><b>Shopping made simple</b><small>Clear product information</small></span></div>
        <div><Headphones/><span><b>Here to help</b><small>Customer support</small></span></div>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-heading"><div><span className="eyebrow">THE GADGET PLUG EDIT</span><h2>Explore our products</h2><p>Useful tech for work, home and everywhere in between.</p></div><span className="product-count">{filtered.length} products</span></div>
        <div className="filters" id="categories"><span><SlidersHorizontal size={16}/> Browse by category</span>{categories.map(c => <button key={c} onClick={() => setCategory(c)} className={category === c ? 'filter active' : 'filter'}>{c}</button>)}</div>
        <div className="product-grid">

  {loading && <p>Loading products...</p>}

  {error && <p>{error}</p>}

  {!loading && !error && filtered.length === 0 && (
    <p>No products found.</p>
  )}

  {!loading && !error && filtered.map(product => (
    <article className="product-card" key={product.id}>

      <div className="product-image">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
          />
        ) : (
          <div className="image-placeholder">
            Gadget Plug
          </div>
        )}
      </div>

      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <div className="product-bottom">

          <strong>
            {money(product.sellingPriceCents / 100)}
          </strong>

          <button onClick={() => addToCart(product.id)}>
            <ShoppingBag size={17} />
            Add
          </button>

        </div>
      </div>
    </article>
  ))}

</div>
        <p className="demo-note">Preview catalogue: these are illustrative sample listings, not verified supplier products or live stock/prices.</p>
      </section>

      <section className="newsletter" id="about"><div><span className="eyebrow">STAY IN THE LOOP</span><h2>Good tech. No guesswork.</h2><p>Gadget Plug is being built to make discovering everyday technology easier.</p></div><a href="mailto:hello@gadgetplug.co.za" className="newsletter-link">Get in touch <ArrowRight size={17}/></a></section>
    </main>
    <footer><a className="brand footer-brand" href="#"><span className="brand-icon"><PlugZap size={20}/></span>GADGET<span className="brand-blue">PLUG</span></a><span>© {new Date().getFullYear()} Gadget Plug. Provisional brand.</span><span>South Africa · ZAR</span></footer>
  </div>;
}
