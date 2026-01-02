import React, { useState } from 'react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
}

const LuxeCommerce = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [category, setCategory] = useState('All');

  const products: Product[] = [
    { id: 1, name: "The Essential Trench", category: "Outerwear", price: 890, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "Silk Crepe Blouse", category: "Tops", price: 340, image: "https://images.unsplash.com/photo-1604176354204-9268737828c4?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "Pleated Wool Trousers", category: "Bottoms", price: 450, image: "https://images.unsplash.com/photo-1584370848010-d7cc637703ef?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Cashmere Knit", category: "Tops", price: 520, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=800" },
    { id: 5, name: "Leather Chelsea Boot", category: "Footwear", price: 680, image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=800" },
    { id: 6, name: "Structured Tote", category: "Accessories", price: 1200, image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800" },
  ];

  const filteredProducts = category === 'All' ? products : products.filter(p => p.category === category);

  const addToCart = (product: Product) => {
    setCartItems([...cartItems, product]);
    setCartOpen(true);
  };

  const categories = ['All', 'Outerwear', 'Tops', 'Bottoms', 'Footwear', 'Accessories'];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1a1a1a] font-display relative overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#1a1a1a]/5 px-8 py-6 flex justify-between items-center">
        <a href="#" className="text-xs uppercase tracking-widest text-gray-500 hover:text-black transition-colors">← Back to Portfolio</a>
        <h1 className="text-3xl font-bold tracking-tighter uppercase">Maison<span className="font-serif italic font-normal text-4xl">Luxe</span></h1>
        <button onClick={() => setCartOpen(true)} className="relative group">
          <span className="text-xs uppercase tracking-widest group-hover:underline">Bag ({cartItems.length})</span>
        </button>
      </nav>

      {/* Hero */}
      <div className="px-4 md:px-8 py-12 mb-12">
        <div className="relative w-full h-[60vh] bg-gray-200 overflow-hidden rounded-sm">
           <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover grayscale opacity-90" alt="Collection" />
           <div className="absolute inset-0 flex flex-col justify-center items-center text-white bg-black/20">
              <p className="uppercase tracking-[0.3em] text-xs mb-4">Autumn / Winter 2024</p>
              <h2 className="text-5xl md:text-7xl font-serif italic text-center">The Silent Luxury</h2>
              <button className="mt-8 bg-white text-black px-8 py-3 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors">Explore Campaign</button>
           </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-8 mb-12 flex justify-center flex-wrap gap-8">
        {categories.map(cat => (
          <button 
            key={cat} 
            onClick={() => setCategory(cat)}
            className={`text-xs uppercase tracking-widest pb-1 border-b transition-colors ${category === cat ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-black'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="px-4 md:px-8 pb-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
        {filteredProducts.map(product => (
          <div key={product.id} className="group cursor-pointer">
            <div className="relative overflow-hidden mb-6 aspect-[3/4] bg-gray-100">
               <img 
                 src={product.image} 
                 alt={product.name} 
                 className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                 <button 
                   onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                   className="w-full bg-white text-black py-3 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors translate-y-4 group-hover:translate-y-0 duration-300"
                 >
                   Add to Bag
                 </button>
               </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-serif italic">{product.name}</h3>
                <p className="text-xs text-gray-500 uppercase mt-1">{product.category}</p>
              </div>
              <span className="text-sm font-medium">${product.price}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white py-16 px-8 grid grid-cols-1 md:grid-cols-4 gap-12 text-xs uppercase tracking-widest">
        <div>
          <h4 className="mb-6 font-bold">Client Service</h4>
          <ul className="space-y-4 text-gray-400">
            <li>Contact Us</li>
            <li>Shipping & Returns</li>
            <li>Size Guide</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-6 font-bold">The House</h4>
          <ul className="space-y-4 text-gray-400">
            <li>About Us</li>
            <li>Sustainability</li>
            <li>Careers</li>
          </ul>
        </div>
        <div className="md:col-span-2">
           <h4 className="mb-6 font-bold">Newsletter</h4>
           <div className="flex border-b border-white/20 pb-2">
             <input type="email" placeholder="Email Address" className="bg-transparent w-full outline-none placeholder-gray-600" />
             <button className="hover:text-gray-400">Subscribe</button>
           </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <div 
        className={`fixed inset-0 z-50 pointer-events-none transition-colors duration-500 ${cartOpen ? 'bg-black/50 pointer-events-auto' : 'bg-transparent'}`}
        onClick={() => setCartOpen(false)}
      >
        <div 
          className={`absolute top-0 right-0 h-full w-full max-w-md bg-white p-8 flex flex-col transform transition-transform duration-500 ease-out ${cartOpen ? 'translate-x-0' : 'translate-x-full'}`}
          onClick={e => e.stopPropagation()}
        >
           <div className="flex justify-between items-center mb-8">
             <h2 className="text-xl font-serif italic">Shopping Bag</h2>
             <button onClick={() => setCartOpen(false)} className="text-gray-400 hover:text-black">Close</button>
           </div>

           <div className="flex-1 overflow-y-auto space-y-6">
             {cartItems.length === 0 ? (
               <div className="h-full flex items-center justify-center text-gray-400 text-sm">Your bag is empty</div>
             ) : (
               cartItems.map((item, i) => (
                 <div key={i} className="flex gap-4">
                   <div className="w-20 h-24 bg-gray-100 flex-shrink-0">
                     <img src={item.image} className="w-full h-full object-cover" />
                   </div>
                   <div className="flex-1 flex flex-col justify-between">
                     <div>
                       <h4 className="font-serif italic">{item.name}</h4>
                       <p className="text-xs text-gray-500 mt-1 uppercase">{item.category}</p>
                     </div>
                     <p className="text-sm">${item.price}</p>
                   </div>
                 </div>
               ))
             )}
           </div>

           <div className="border-t border-gray-100 pt-6 mt-6">
             <div className="flex justify-between items-center mb-6">
               <span className="text-sm uppercase font-bold">Total</span>
               <span className="text-xl font-serif">${cartItems.reduce((acc, curr) => acc + curr.price, 0)}</span>
             </div>
             <button className="w-full bg-[#1a1a1a] text-white py-4 uppercase tracking-widest text-xs hover:bg-gray-800 transition-colors">
               Checkout
             </button>
           </div>
        </div>
      </div>

    </div>
  );
};

export default LuxeCommerce;