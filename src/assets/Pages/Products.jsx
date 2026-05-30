import React, { useState } from 'react';
import './Products.css';

function Products() {
     const [cartCount, setCartCount] = useState(0);
    
        const addToCart = (productName) => {
            setCartCount(prevCount => prevCount + 1);
            alert(`✨ ${productName} has been added to your cart!`);
        };
        const remove = (productName) =>{
          setCartCount(prevCount => prevCount - 1);
           alert(`✨ ${productName} has been removed from your cart!`);
        }
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const productsData = [
    {
      id: 1,
      title: 'Aura Hydrating Cleanser',
      category: 'Cleansers',
      price: '$32.00',
      description: 'A botanical milk formula that purifies without stripping natural lipids.',
      image:'/images/cleanser.jpg'
    },
    {
      id: 2,
      title: 'Bakuchiol Glow Serum',
      category: 'Serums',
      price: '$48.00',
      description: 'Plant-powered vitamin fusion to lift, smooth, and restore youthful vibrance.',
        image:'/images/serum.jpg'
    },
    {
      id: 3,
      title: 'Luminous Niacinamide Cream',
      category: 'Moisturizers',
      price: '$42.00',
      description: 'Velvety skin base cream that locks down deep moisture and balances red tones.',
        image:'/images/moisturizer.jpg'
    },
    {
      id: 4,
      title: 'Mineral Shield SPF 50',
      category: 'Sun protection',
      price: '$36.00',
      description: 'Ultra-lightweight invisible defense layer against daily smoke and sun aging.',
         image:'/images/sunscreen.jpg'
    },
    {
      id: 5,
      title: 'Rosewater Petal Toner',
      category: 'Cleansers',
      price: '$28.00',
      description: 'Distilled active botanicals to refine pores and prep skin for deep serum stages.',
         image:'/images/cleanser1.jpg'
    },
    {
      id: 6,
      title: 'Vitamin C Brightening Elixir',
      category: 'Serums',
      price: '$54.00',
      description: 'High-potency antioxidant blend designed to target dark spots and ignite glow.',
         image:'/images/serum1.jpg'
    },
    {
      id: 7,
      title: 'Ceramide Barrier Balm',
      category: 'Moisturizers',
      price: '$46.00',
      description: 'Intense overnight relief repair cushion designed for ultra-sensitive skin layers.',
         image:'/images/moisturizer1.jpg'
    },
    {
      id: 8,
      title: 'Tinted Radiance Fluid SPF 30',
      category: 'Sun protection',
      price: '$38.00',
      description: 'Broad-spectrum mineral defense mixed with a sheer, light-reflecting dewy tint.',
         image:'/images/sunscreen1.jpg'
    },
    {
      id: 9,
      title: 'Enzyme Gentle Exfoliator',
      category: 'Cleansers',
      price: '$34.00',
      description: 'Papaya and pineapple fruit extract wash that safely removes dulling surface cells.',
         image:'/images/cleanser2.jpg'
    },
    {
      id: 10,
      title: 'Hyaluronic Plump Concentrate',
      category: 'Serums',
      price: '$50.00',
      description: 'Multi-molecular weight acid complex pulling instant water deep into dry lines.',
         image:'/images/serum2.jpg'
    },
    {
      id: 11,
      title: 'Squalane Satin Face Oil',
      category: 'Moisturizers',
      price: '$52.00',
      description: 'A weightless luxury sugarcane oil lock that mimics your organic face moisture.',
         image:'/images/moisturizer2.jpg'
    },
    {
      id: 12,
      title: 'Sun Aura Lip Treatment',
      category: 'Sun protection',
      price: '$22.00',
      description: 'Soothing luxury peptide lip butter providing vital gloss sheen and SPF protection.',
         image:'/images/sunscreen2.jpg'
    }
  ];

  const categories = ['All', 'Cleansers', 'Serums', 'Moisturizers', 'Sun protection'];

  const filteredProducts = productsData.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="products-page">
           <div className="floating-cart-status">
                    🛒 Cart Items: <strong>{cartCount}</strong>
                </div>
      <div className="filter-wrapper">
        <div className="search-bar-container">
          <input 
            type="text" 
            placeholder="Search our luxury collection..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="product-search-input"
          />
        </div>

        <div className="category-badges">
          {categories.map(category => (
            <button
              key={category}
              className={`category-badge ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="products-grid-container">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div className="product-item-card" key={product.id}>
              <div className="product-image-wrapper">
  <img 
    src={product.image} 
    alt={product.title} 
    className="product-card-image" 
  />
</div>
              <span className="product-item-category">{product.category}</span>
              <h3 className="product-title">{product.title}</h3>
              <p className="product-description">{product.description}</p>
              <span className="product-price">{product.price}</span>
              <button className="add-to-cart-btn" onClick={()=>addToCart(product.title)}>Add To Cart</button>
              <button className="link-remove" onClick={()=>remove(product.title)}>Remove</button>

            </div>
          ))
        ) : (
          <div className="no-products-found">
            <p>No clean beauty products match your selection.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;