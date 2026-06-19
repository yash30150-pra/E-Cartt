import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
}

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    async function fetchProduct() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', Number(id))
        .single();
      if (error) {
        console.error('Error fetching product', error);
      } else {
        setProduct(data as Product);
      }
      setLoading(false);
    }
    fetchProduct();
  }, [id]);

  if (loading) return <div className="p-6">Loading product…</div>;
  if (!product) return <div className="p-6">Product not found.</div>;

  return (
    <section className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <img
        src={product.image_url}
        alt={product.name}
        className="w-full h-96 object-cover mb-4 rounded"
        loading="lazy"
      />
      <p className="mb-2">{product.description}</p>
      <p className="text-xl font-semibold mb-4">${product.price.toFixed(2)}</p>
      {/* Placeholder for Add to Cart button */}
      <button className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors">
        Add to Cart
      </button>
    </section>
  );
}
