const categoryData = {
  Fashion: ["Tops", "Jeans", "Jackets", "Shirts", "Skirts"],
  Makeup: ["Eye makeup palette", "Lipstick", "Eyeliner", "Concealer", "Foundation", "Compact powder", "Lip liner", "highlighter", "setting spray"],
  Skincare: ["Toner", "exfoliating face wash", "moisturizer", "sunscreen", "lip balm", "face masks", "serums"],
  Bags: ["Clutches", "Handbags", "Shoulder bags", "Travel bags", "School bags"],
  Footwear: ["Heels", "Shoes & sneakers", "School shoes", "Sandals and house wear slippers"],
  Accessories: ["Earrings", "Rings", "Bracelets", "Anklets"],
  Toys:["Soft plushies","Cars for boys","Barbie dolls","Stress relievers","Keychains"],
  Gadgets:["Smartphones","Laptops","Tablets","Headphones","watches"],
  Groceries:["Vegetables", "Fruits", "Cereals", "Snacks", "Container lids", "Spice powders", "Sugar", "Pancakes batter", "Imported snacks and frozen products", "Washing soap and powder"]
};

const products = [
  { id: 1, name: "Maxi Dress", category: "Fashion", subcategory: "Tops", price: 1499, image: "https://via.placeholder.com/300" },
  { id: 2, name: "Knee length", category: "Fashion", subcategory: "Tops", price: 1999, image: "https://via.placeholder.com/300" },

  { id: 3, name: "Baggy Jeans", category: "Fashion", subcategory: "Jeans", price: 1999, image: "https://via.placeholder.com/300" },
  { id: 4, name: "Straight fit Jeans", category: "Fashion", subcategory: "Jeans", price: 2499, image: "https://via.placeholder.com/300" },
  { id: 5, name: "boyfriend fit jeans", category: "Fashion", subcategory: "Jeans", price: 2499, image: "https://via.placeholder.com/300" },
  { id: 6, name: "Highwaist jeans", category: "Fashion", subcategory: "Jeans", price: 2499, image: "https://via.placeholder.com/300" },
  { id: 7, name: "wide legged jeans", category: "Fashion", subcategory: "Jeans", price: 2499, image: "https://via.placeholder.com/300" },
  { id: 8, name: "Flared Jeans", category: "Fashion", subcategory: "Jeans", price: 2499, image: "https://via.placeholder.com/300" },
  { id: 9, name: "Chopped Jeans", category: "Fashion", subcategory: "Jeans", price: 2499, image: "https://via.placeholder.com/300" },

  { id: 10, name: "Leather Jacket", category: "Fashion", subcategory: "Jackets", price: 2999, image: "https://via.placeholder.com/300" },
  { id: 11, name: "Fur Coat", category: "Fashion", subcategory: "Jackets", price: 2499, image: "https://via.placeholder.com/300" },
  { id: 12, name: "Denim Jacket", category: "Fashion", subcategory: "Jackets", price: 2499, image: "https://via.placeholder.com/300" },
  { id: 13, name: "crop & Trench coats", category: "Fashion", subcategory: "Jackets", price: 2499, image: "https://via.placeholder.com/300" },

  { id: 14, name: "Shirts", category: "Fashion", subcategory: "Shirts", price: 1499, image: "https://via.placeholder.com/300" },

  { id: 15, name: "Mini Skirt", category: "Fashion", subcategory: "Skirts", price: 1299, image: "https://via.placeholder.com/300" },
  { id: 16, name: "Knee length Skirt", category: "Fashion", subcategory: "Skirts", price: 1299, image: "https://via.placeholder.com/300" },
  { id: 17, name: "Maxi Skirt", category: "Fashion", subcategory: "Skirts", price: 1299, image: "https://via.placeholder.com/300" },

  // Makeup
  { id: 18, name: "Lipstick", category: "Makeup",  price: 499, image: "https://via.placeholder.com/300" },
  { id: 19, name: "Foundation", category: "Makeup", price: 899, image: "https://via.placeholder.com/300" },
  { id: 20, name: "Eyeliner", category: "Makeup", price: 299, image: "https://via.placeholder.com/300" },
  { id: 21, name: "Concealer", category: "Makeup", price: 399, image: "https://via.placeholder.com/300" },
  { id: 22, name: "Compact powder", category: "Makeup", price: 499, image: "https://via.placeholder.com/300" },
  { id: 23, name: "Lip liner", category: "Makeup", price: 299, image: "https://via.placeholder.com/300" },
  { id: 24, name: "Highlighter", category: "Makeup", price: 399, image: "https://via.placeholder.com/300" },
  { id: 25, name: "Setting spray", category: "Makeup", price: 599, image: "https://via.placeholder.com/300" },
  { id: 26, name: "Eye makeup palette", category: "Makeup", price: 499, image: "https://via.placeholder.com/300" },


  // Skincare
  { id: 27, name: "Moisturizer", category: "Skincare", price: 699, image: "https://via.placeholder.com/300" },
  { id: 28, name: "Toner", category: "Skincare", price: 699, image: "https://via.placeholder.com/300" },
  { id: 29, name: "Exfoliating face wash", category: "Skincare", price: 699, image: "https://via.placeholder.com/300" },
  { id: 30, name: "Sunscreen", category: "Skincare", price: 699, image: "https://via.placeholder.com/300" },
  { id: 31, name: "Lip balm", category: "Skincare", price: 699, image: "https://via.placeholder.com/300" },
  { id: 32, name: "Face masks", category: "Skincare", price: 699, image: "https://via.placeholder.com/300" },
  { id: 33, name: "Serums", category: "Skincare", price: 699, image: "https://via.placeholder.com/300" },

  // Bags
  { id: 34, name: "Handbag", category: "Bags", price: 1299, image: "https://via.placeholder.com/300" },
  { id: 35, name: "Shoulder Bag", category: "Bags", price: 1499, image: "https://via.placeholder.com/300" },
  { id: 36, name: "Clutch", category: "Bags", price: 999, image: "https://via.placeholder.com/300" },
  { id: 37, name: "Travel Bag", category: "Bags", price: 1999, image: "https://via.placeholder.com/300" },
  { id: 38, name: "School Bag", category: "Bags", price: 899, image: "https://via.placeholder.com/300" },

  // Footwear
  { id: 39, name: "Sneakers & shoes", category: "Footwear", price: 2499, image: "https://via.placeholder.com/300" },
  { id: 40, name: "Heels", category: "Footwear", price: 1999, image: "https://via.placeholder.com/300" },
  { id: 41, name: "School Shoes", category: "Footwear", price: 1499, image: "https://via.placeholder.com/300" },
  { id: 42, name: "Sandals", category: "Footwear", price: 999, image: "https://via.placeholder.com/300" },
  { id: 43, name: "House wear slippers", category: "Footwear", price: 499, image: "https://via.placeholder.com/300" },

  // Accessories
  { id: 44, name: "studs", category: "Accessories", price: 299, image: "https://via.placeholder.com/300" },
  { id: 45, name: "loops & jhumkas", category: "Accessories", price: 499, image: "https://via.placeholder.com/300" },
  { id: 46, name: "Rings", category: "Accessories", price: 399, image: "https://via.placeholder.com/300" },
  { id: 47, name: "Bracelets", category: "Accessories", price: 599, image: "https://via.placeholder.com/300" },
  { id: 48, name: "Anklets", category: "Accessories", price: 199, image: "https://via.placeholder.com/300" },

  // Toys
  { id: 49, name: "Soft Plush Toy", category: "Toys", price: 599, image: "https://via.placeholder.com/300" },
  { id: 50, name: "Car for boys", category: "Toys", price: 499, image: "https://via.placeholder.com/300" },
  { id: 51, name: "Barbie Doll", category: "Toys", price: 699, image: "https://via.placeholder.com/300" },
  { id: 52, name: "Stress Reliever Toy", category: "Toys", price: 299, image: "https://via.placeholder.com/300" },
  { id: 53, name: "Keychain Toy", category: "Toys", price: 199, image: "https://via.placeholder.com/300" },

  // Gadgets
  { id: 54, name: "Headphones", category: "Gadgets", price: 1999, image: "https://via.placeholder.com/300" },
  { id: 55, name: "Smartphone", category: "Gadgets", price: 19999, image: "https://via.placeholder.com/300" },
  { id: 56, name: "Laptop", category: "Gadgets", price: 49999, image: "https://via.placeholder.com/300" },
  { id: 57, name: "Tablet", category: "Gadgets", price: 29999, image: "https://via.placeholder.com/300" },
  { id: 58, name: "Smartwatch", category: "Gadgets", price: 9999, image: "https://via.placeholder.com/300" },

  // Groceries
  { id: 59, name: "Fresh Vegetables Pack", category: "Groceries", price: 199, image: "https://via.placeholder.com/300" },
  { id: 60, name: "Fruits", category: "Groceries", price: 299, image: "https://via.placeholder.com/300" },
  { id: 61, name: "Snack Combo Pack", category: "Groceries", price: 299, image: "https://via.placeholder.com/300" },
  { id: 62, name: "Spice Powder Set", category: "Groceries", price: 399, image: "https://via.placeholder.com/300" },
  { id: 63, name: "Washing Powder & soap", category: "Groceries", price: 249, image: "https://via.placeholder.com/300" },
  { id: 64, name: "cereals", category: "Groceries", price: 499, image: "https://via.placeholder.com/300" },
  { id: 65, name: "Container lids", category: "Groceries", price: 199, image: "https://via.placeholder.com/300" },
  { id: 66, name: "Sugar", category: "Groceries", price: 99, image: "https://via.placeholder.com/300" },
  { id: 67, name: "Pancakes batter", category: "Groceries", price: 299, image: "https://via.placeholder.com/300" },
  { id: 68, name: "Imported snacks and frozen products", category: "Groceries", price: 499, image: "https://via.placeholder.com/300" },
];

export default products;