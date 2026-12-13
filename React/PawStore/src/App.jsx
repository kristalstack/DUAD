import { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Catalog from './pages/Catalog.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Contact from './pages/Contact.jsx';
import products from '../data/products.json';

export default function App() {
  const [view, setView] = useState('home');
  const [selectedId, setSelectedId] = useState(null);

  const navigate = (nextView) => {
    setView(nextView);
    window.scrollTo(0, 0);
  };

  const showDetail = (id) => {
    setSelectedId(id);
    navigate('detail');
  };

  const selectedProduct = products.find((product) => product.id === selectedId);

  return (
    <>
      <Header view={view} onNavigate={navigate} />
      <main>
        {view === 'home' && <Home onCatalog={() => navigate('catalog')} />}
        {view === 'catalog' && (
          <Catalog products={products} onDetail={showDetail} />
        )}
        {view === 'detail' && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onBack={() => navigate('catalog')}
          />
        )}
        {view === 'contact' && <Contact />}
      </main>
      <Footer />
    </>
  );
}
