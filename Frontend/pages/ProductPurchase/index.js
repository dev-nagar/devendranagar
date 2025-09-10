'use client';

import { useState } from 'react';
import Image from 'next/image';
import Layout from '@/components/layout/Layout';
import { useRouter } from 'next/router';

const products = [
  { id: 1, name: 'Electronics', price: 75, rating: 4.7, image: '/images/ele1.png' },
  { id: 2, name: 'Toy and Games', price: 75, rating: 4.7, image: '/images/toygames1.png' },
  { id: 3, name: 'Beauty', price: 75, rating: 4.7, image: '/images/personal1.png' },
  { id: 4, name: 'Art & Culture', price: 75, rating: 4.7, image: '/images/art.png' },
  { id: 5, name: 'Books', price: 75, rating: 4.7, image: '/images/noble.png' },
  { id: 6, name: 'Personal Care', price: 75, rating: 4.7, image: '/images/personal1.png' },
  { id: 7, name: 'Sports & Leisure', price: 75, rating: 4.7, image: '/images/cosco_football.png' },
  { id: 8, name: 'Books', price: 75, rating: 4.7, image: '/images/noble.png' },
  { id: 9, name: 'Sports & Leisure', price: 75, rating: 4.7, image: '/images/cosco_football.png' },
  { id: 10, name: 'Electronics', price: 75, rating: 4.7, image: '/images/ele1.png' },
  { id: 11, name: 'Toy and Games', price: 75, rating: 4.7, image: '/images/toygames1.png' },
  { id: 12, name: 'Beauty', price: 75, rating: 4.7, image: '/images/personal1.png' },
  { id: 13, name: 'Art & Culture', price: 75, rating: 4.7, image: '/images/art.png' },
  { id: 14, name: 'Books', price: 75, rating: 4.7, image: '/images/noble.png' },
  { id: 15, name: 'Personal Care', price: 75, rating: 4.7, image: '/images/personal1.png' },
  { id: 16, name: 'Sports & Leisure', price: 75, rating: 4.7, image: '/images/cosco_football.png' },
  { id: 17, name: 'Books', price: 75, rating: 4.7, image: '/images/noble.png' },
  { id: 18, name: 'Sports & Leisure', price: 75, rating: 4.7, image: '/images/cosco_football.png' },
];

const ProductGrid = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState({});
  const router = useRouter();

  const handleProductClick = (id) => {
    setSelectedProduct(id === selectedProduct ? null : id);
  };

  const handleAddToCart = (id) => {
    setCart({ ...cart, [id]: 1 });
  };

  const handleQuantityChange = (id, amount) => {
    setCart((prev) => {
      const newQty = (prev[id] || 0) + amount;
      if (newQty <= 0) {
        const newCart = { ...prev };
        delete newCart[id];
        return newCart;
      }
      return { ...prev, [id]: newQty };
    });
  };

  const handleClick = () => {
    router.push("/ProductPurchase/ProductSummary");
  }

  return (
    <>
      <Layout>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 d-flex flex-wrap pt-70">
          {products.map((product) => (
            <div key={product.id} className="border rounded-lg shadow-md bg-white" style={{ borderRadius: "8.28px",cursor:"pointer" }}
            onClick={handleClick}
            >
              <Image src={product.image} alt={product.name} width={255} height={230} className="" sx={{ borderTopLeftRadius: "8.28px", borderTopRightRadius: "8.28px" }} />
              <p className="cursor-pointer text-left font-semibold pl-10 " onClick={() => handleProductClick(product.id)} style={{ lineHeight: "40px", fontWeight: "600", fontSize: "23px", cursor: "pointer" }}>
                {product.name}
              </p>
              {selectedProduct === product.id && (
                <div className="" style={{
                  fontWeight: '500',
                  fontSize: '20px',
                  padding: '10px',
                  lineHeight: "30px"
                }}>
                  <p className="" >{product.rating}⭐⭐⭐⭐⭐ </p>
                  <p className="text-gray-900 font-bold">{product.price} €</p>
                  {cart[product.id] ? (
                    <div className="flex items-center space-x-2 mt-2" >
                      <button
                        className="px-2 py-1 bg-red-500 text-black"
                        onClick={() => handleQuantityChange(product.id, -1)}
                        style={{
                          background: "#FFFFFF",
                          border: "1px solid #00000014",
                          borderRadius: "5px !important",
                          fontSize: "18px"
                        }}
                      >
                        -
                      </button>
                      <button className="px-2 py-1 bg-green-500 text-black" style={{
                        background: "#FFFFFF",
                        border: "1px solid #00000014",
                        borderRadius: "5px !important",
                        fontSize: "18px"
                      }}>{cart[product.id]}</button>
                      <button
                        className="px-2 py-1 bg-green-500 text-black"
                        onClick={() => handleQuantityChange(product.id, 1)}
                        style={{
                          background: "#FFFFFF",
                          border: "1px solid #00000014",
                          borderRadius: "5px !important",
                          fontSize: "18px"
                        }}
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      className="mt-2 px-4 py-2 bg-blue-500 text-black"
                      onClick={() => handleAddToCart(product.id)}
                      style={{
                        background: "#FFFFFF",
                        border: "1px solid #00000014",
                        borderRadius: "5px !important",
                        fontSize: "18px"
                      }}
                    >
                      Add
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </Layout>
    </>
  );
}

export default ProductGrid;
