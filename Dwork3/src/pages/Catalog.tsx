import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Link } from 'react-router-dom';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
}

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase.from('products').select('*');
      if (error) {
        console.error('Error fetching products', error);
      } else {
        setProducts(data as Product[]);
      }
      setLoading(false);
    }
    fetchProducts();
  }, []);

  if (loading) return <div className="p-6">Loading products…</div>;

  return (
    <section className="p-6">
      <h1 className="text-3xl font-bold mb-4">Product Catalog</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border rounded p-4 hover:shadow-lg transition-shadow">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-48 object-cover mb-2 rounded"
              loading="lazy"
            />
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-600">${product.price.toFixed(2)}</p>
            <Link
              to={`/product/${product.id}`}
              className="mt-2 inline-block text-indigo-600 hover:underline"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
