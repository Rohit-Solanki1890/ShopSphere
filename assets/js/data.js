const productData = [];

const fashion = ['Fashion', 'Electronics', 'Jewellery', 'Sports', 'DailyLife', 'Medicine'];

const fashionImages = {
  Fashion: [
    "https://i.pinimg.com/1200x/59/a6/07/59a60799d1c229db63c7562f63a7312b.jpg",
    "https://i.pinimg.com/736x/b7/9e/03/b79e03d76718b8771b848df5fd362915.jpg",
    "https://i.pinimg.com/1200x/c1/7f/88/c17f886e93ff75463aef70bc518501d8.jpg",
    "https://i.pinimg.com/1200x/74/23/c3/7423c3fa33cf7f3b32e73ed7123732b6.jpg",
    "https://i.pinimg.com/1200x/36/7a/61/367a61cf3aa17b9b5920cb8769afae9f.jpg",
    "https://i.pinimg.com/1200x/ce/cd/17/cecd177823182f8bef93297a7ac19aad.jpg",
    "https://i.pinimg.com/736x/d1/8d/ff/d18dff3bb9d721cc9bf71d8b16195526.jpg"
  ],
  Electronics: [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&q=80",
    "https://i.pinimg.com/1200x/8c/db/e1/8cdbe123010c380e20f264a8fdd57938.jpg",
    "https://i.pinimg.com/1200x/fc/e2/5e/fce25ef0d199a776f4174164db8be62a.jpg",
    "https://i.pinimg.com/1200x/6b/d3/10/6bd31019e6fa7960db86072c01b3f04b.jpg",
    "https://i.pinimg.com/736x/1d/93/13/1d931311b2e65cad33286db1aaa9b1c8.jpg",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&q=8",
    "https://i.pinimg.com/1200x/72/0d/d4/720dd4ca4b6eb04041b7333e515277c5.jpg"
  ],
  Jewellery: [
    "https://i.pinimg.com/736x/70/a0/45/70a045d6146336f581eecc3be902dd28.jpg",
    "https://i.pinimg.com/1200x/6d/a1/de/6da1deff51bbbd81f82c360b2ca929b7.jpg",
    "https://i.pinimg.com/1200x/1a/05/de/1a05de2f5b44ec0e339a33cf461dae53.jpg",
    "https://i.pinimg.com/736x/58/75/a0/5875a0d204fe8c5f1eef012fbcda9ea9.jpg",
    "https://i.pinimg.com/1200x/a4/94/e8/a494e8fbb16f26c77e4971cb13d324ea.jpg",
    "https://i.pinimg.com/736x/33/3a/d9/333ad9cb347942ef28fa6829550a6ca0.jpg",
    "https://i.pinimg.com/1200x/ff/7a/e1/ff7ae19ec6a2c56d14b6b021539ba804.jpg"
  ],
  Sports: [
    "https://i.pinimg.com/736x/02/33/f8/0233f8ba9803721f6ddcaa6913c82f2b.jpg",
    "https://i.pinimg.com/1200x/fd/df/77/fddf779977381b22244af0cf7d32510b.jpg",
    "https://i.pinimg.com/1200x/83/c5/4a/83c54a63a72144c8c99304f2b92864d4.jpg",
    "https://i.pinimg.com/736x/a5/3e/58/a53e587fb42ddbf19112b629faafaad4.jpg",
    "https://i.pinimg.com/1200x/69/ed/ab/69edab269dd7d9059c9f9dd13f30011c.jpg",
    "https://i.pinimg.com/1200x/1a/9d/46/1a9d4668aa4ee2f276733d80ab64d50c.jpg",
    "https://i.pinimg.com/1200x/cc/d2/54/ccd25462145a77549e01ea7faf187f7f.jpg"
  ],
  DailyLife: [
    "https://i.pinimg.com/1200x/57/82/9e/57829e29a74fc50884a93864adab2792.jpg",
    "https://i.pinimg.com/1200x/3c/eb/70/3ceb70d167c029755eef235269a8c9f7.jpg",
    "https://i.pinimg.com/736x/65/08/93/650893ccb8ab5e6056b85c94845ffafb.jpg",
    "https://i.pinimg.com/1200x/31/6c/fd/316cfdf3f5c1ee221b96ebf7753fbdea.jpg",
    "https://i.pinimg.com/1200x/50/a2/72/50a2725be457cdfbedae8ae0a86669de.jpg",
    "https://i.pinimg.com/1200x/58/84/78/588478b9deb44ad2e8f8cd52a57da0d6.jpg",
    "https://i.pinimg.com/1200x/4f/72/bc/4f72bc5bd5eae7d51672d9fb395edd71.jpg"
  ],
  Medicine: [
    "https://i.pinimg.com/1200x/12/ca/29/12ca2945c849e7680e183a1c9dc7385e.jpg",
    "https://i.pinimg.com/736x/6e/8f/a8/6e8fa8670eacd8fdd912a4f040c47875.jpg",
    "https://i.pinimg.com/1200x/63/11/da/6311da15381b7af862ad1cca0f9b62e1.jpg",
    "https://i.pinimg.com/1200x/0d/7b/ad/0d7bad42c5ec47e17655b27d08d89eb1.jpg",
    "https://i.pinimg.com/1200x/56/bd/71/56bd71e6f9c01872a21997de009f2bc3.jpg",
    "https://i.pinimg.com/1200x/86/aa/ac/86aaac391f638dd39e4cfbcd0b364771.jpg",
    "https://i.pinimg.com/1200x/38/ff/87/38ff874d19ccc5835727a48a351885da.jpg"
  ]
};

let idCounter = 1;
const fashionitems = {
  Fashion: ['Men Vintage Army Green Waffle Pocket Hoodie And Sweatpants Jogger Set Army Green-M',
    'Manfinity Homme Men Color Block Figure Graphic Shirt & Shorts Without Tee',
    'Autumn Winter Men Round Neck Knit Sweater Fashion Plaid Knitted Pullovers Men Casual Loose Warm',
    'Men Geometric Pattern Geometry Gradual',
    'Men Summer Floral Navy Blue Button Up Short Sleeve Cotton Shirt',
    'child t-shirts',
    'gaming style black tshirt'],
  Electronics: ['Smartphone XYZ Pro',
    'Wireless Noise-Cancelling Headphones',
    '4K Ultra HD Smart TV',
    'Bluetooth Portable Speaker',
    'Smartwatch with Fitness Tracker',
    'Laptop ABC 16GB RAM',
    'Digital Camera 20MP'],
  Jewellery: ['Sterling Silver Necklace',
    'Gold Plated Hoop Earrings',
    'Diamond Studded Ring',
    'Pearl Bracelet',
    'Men\'s Luxury Watch',
    'Charm Anklet',
    'Cufflinks Set'],
  Sports: ['Professional Soccer Ball',
    'Tennis Racket Pro Series',
    'Yoga Mat with Carrying Strap',
    'Adjustable Dumbbell Set',
    'Mountain Bike Helmet',
    'Running Shoes',
    'Fitness Tracker Band'],
  DailyLife: ['Stainless Steel Water Bottle',
    'Organic Cotton Tote Bag',
    'LED Desk Lamp with USB Charging Port',
    'Ceramic Coffee Mug',
    'Bluetooth Sleep Headphones',
    'Compact Umbrella',
    'Portable Phone Charger'],
  Medicine: ['Pain Relief Tablets',
    'Vitamin C Supplements',
    'Allergy Relief Syrup',
    'Cough Suppressant Lozenges',
    'Antacid Chewable Tablets',
    'Cold and Flu Capsules',
    'Topical Antiseptic Cream']
};

const userComments = [
  "Amazing quality! Totally worth it.",
  "Delivered on time and product is perfect.",
  "Packaging was neat and product works flawlessly.",
  "Could be slightly better, but still satisfied.",
  "Best value for money in this category!"
];

function getPrice(cat) {
  switch (cat) {
    case 'Fashion': return Math.floor(Math.random() * 80) + 20; 
    case 'Electronics': return Math.floor(Math.random() * 400) + 100;
    case 'Jewellery': return Math.floor(Math.random() * 300) + 50;
    case 'Sports': return Math.floor(Math.random() * 150) + 30;
    case 'DailyLife': return Math.floor(Math.random() * 50) + 10;
    case 'Medicine': return Math.floor(Math.random() * 40) + 5;
    default: return 20;
  }
}

function generateProductMetadata(cat, index) {
  const baseRating = {
    'Fashion': 4,
    'Electronics': 4,
    'Jewellery': 5,
    'Sports': 4,
    'DailyLife': 3,
    'Medicine': 4
  }[cat] || 4;
  
  const rating = baseRating + (index % 3 - 1) * 0.5; // Slight variation
  const reviewsCount = Math.floor(Math.random() * 400) + 50 + (index * 20);
  const userComment = userComments[index % userComments.length];
  
  return {
    rating: Math.min(5, Math.max(3, rating.toFixed(1))), // Keep between 3-5 stars
    reviewsCount: reviewsCount,
    userComment: userComment
  };
}

fashion.forEach(cat => {
  for (let i = 1; i <= 7; i++) {
    const metadata = generateProductMetadata(cat, i);
    
    productData.push({
      id: idCounter++,
      name: (fashionitems[cat] && fashionitems[cat][i - 1]),
      price: getPrice(cat),
      discount: [0, 5, 10, 15, 20][Math.floor(Math.random() * 5)],
      category: cat,
      img: (fashionImages[cat] && fashionImages[cat][i - 1]) || fashionImages['DailyLife'][0],
      description: `Premium ${cat.toLowerCase()} item — quality assured. Perfect for everyday use or gifting.`,
      rating: metadata.rating,
      reviewsCount: metadata.reviewsCount,
      userComment: metadata.userComment
    });
  }
});

const retailers = [
  { id: 1, name: 'City Apparel', contact: 'retailer1@example.com' },
  { id: 2, name: 'Trendy Clothiers', contact: 'retailer2@example.com' },
  { id: 3, name: 'Kids Wear Co', contact: 'retailer3@example.com' },
  { id: 4, name: 'Downtown Retailers', contact: 'retailer4@example.com' }
];

const mockOrders = [
  { id: 1, userEmail: 'john@example.com', items: [{ id: 1, qty: 2 }, { id: 5, qty: 1 }], total: 75, date: '2025-08-10' },
  { id: 2, userEmail: 'amy@example.com', items: [{ id: 10, qty: 1 }], total: 25, date: '2025-10-02' },
  { id: 3, userEmail: 'john@example.com', items: [{ id: 3, qty: 1 }, { id: 8, qty: 2 }], total: 95, date: '2025-11-01' }
];

const initialUsers = [
  { name: "Solanki", email: "admin@shopsphere.com", password: "admin123", role: "admin" },
  { name: "Abhay", email: "abhay@gmail.com", password: "abhay123", role: "user" },
  { name: "Rohit Solanki", email: "rohit@gmail.com", password: "rohit123", role: "user" }
];

window.appData = { productData, initialUsers, mockOrders, retailers, userComments };

window.getProductById = function(id) {
  return productData.find(product => product.id === id);
};

// ONLY INITIALIZE IF DATA DOESN'T EXIST - DON'T RESET EVERY TIME!
(function initializeIfNeeded() {
  try {
    // Check if users exist, if not initialize
    if (!localStorage.getItem('users')) {
      console.log("Initializing users for the first time...");
      localStorage.setItem('users', JSON.stringify(initialUsers));
    }
    
    // Check if orders exist, if not initialize
    if (!localStorage.getItem('orders')) {
      console.log("Initializing orders for the first time...");
      localStorage.setItem('orders', JSON.stringify(mockOrders));
    }
    
    // Check if retailers exist, if not initialize
    if (!localStorage.getItem('retailers')) {
      console.log("Initializing retailers for the first time...");
      localStorage.setItem('retailers', JSON.stringify(retailers));
    }
    
    // Check if cart exists, if not initialize empty cart
    if (!localStorage.getItem('cart')) {
      console.log("Initializing empty cart for the first time...");
      localStorage.setItem('cart', JSON.stringify([]));
    }

  } catch (e) {
    console.warn("Initialization failed", e);
  }
})();