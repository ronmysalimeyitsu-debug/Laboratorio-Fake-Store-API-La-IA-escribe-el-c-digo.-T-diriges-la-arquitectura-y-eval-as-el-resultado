import { useEffect, useState } from 'react';
import ProductCard from './ProductCard.jsx';
import './ProductList.css';

const API_URL = '/custom-api/products.json';

export default function ProductList() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('Iniciando fetch...');

    fetch(API_URL)
      .then((response) => {
        console.log('Respuesta recibida:', response.status, response.ok);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log('Datos recibidos:', data);
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error de fetch:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="status">Cargando productos...</p>;
  }

  if (error) {
    return <p className="status status--error">Error: {error}</p>;
  }

  return (
    <section className="product-list">
      <div className="product-list__grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
