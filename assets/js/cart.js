(function(){
  function getCart(){ 
    return JSON.parse(localStorage.getItem('cart') || '[]'); 
  }
  
  function saveCart(c){ 
    localStorage.setItem('cart', JSON.stringify(c)); 
  }
  
  function addToCart(item, qty=1){
    const cart = getCart();
    const found = cart.find(i => i.id === item.id);
    
    if(found){ 
      found.qty = (found.qty || 1) + qty; 
    } else {
      // Get the full product data with metadata
      const fullProduct = window.getProductById(item.id) || item;
      
      cart.push({
        id: fullProduct.id, 
        name: fullProduct.name, 
        price: fullProduct.price, 
        discount: fullProduct.discount, 
        img: fullProduct.img, 
        qty: qty,
        // Store consistent metadata
        rating: fullProduct.rating,
        reviewsCount: fullProduct.reviewsCount,
        userComment: fullProduct.userComment
      });
    }
    saveCart(cart);
    updateCartCount();
    return cart;
  }
  
  function removeFromCart(id){ 
    const cart = getCart().filter(i => i.id !== id); 
    saveCart(cart);
    updateCartCount();
    return cart;
  }
  
  function updateQty(id, qty){
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if(item){ 
      item.qty = Math.max(1, qty); // Ensure at least 1
      saveCart(cart);
      updateCartCount();
    }
    return cart;
  }
  
  function getCartCount() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.qty || 1), 0);
  }
  
  function clearCart() {
    localStorage.removeItem('cart');
    updateCartCount();
  }

  // Migrate existing cart items to include metadata
  function migrateCartMetadata() {
    const cart = getCart();
    let updated = false;
    
    cart.forEach(item => {
      if (!item.rating) {
        const fullProduct = window.getProductById(item.id);
        if (fullProduct) {
          item.rating = fullProduct.rating;
          item.reviewsCount = fullProduct.reviewsCount;
          item.userComment = fullProduct.userComment;
          updated = true;
        }
      }
    });
    
    if (updated) {
      saveCart(cart);
    }
  }

  window.cartApi = {
    getCart,
    saveCart,
    addToCart,
    removeFromCart,
    updateQty,
    getCartCount,
    clearCart,
    migrateCartMetadata
  };

  // Initialize cart count and migrate metadata on load
  document.addEventListener('DOMContentLoaded', function() {
    migrateCartMetadata();
    updateCartCount();
  });

  function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
      const count = getCartCount();
      cartCountElement.textContent = count;
      cartCountElement.style.display = count > 0 ? 'inline' : 'none';
    }
  }
})();