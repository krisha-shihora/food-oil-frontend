/**
 * Products Data - Static product information for the oil business
 * All products include comprehensive details for product pages
 */

export const products = [
  {
    slug: 'extra-virgin-olive-oil',
    name: 'Extra Virgin Olive Oil',
    image: '/images/products/extra-virgin-olive-oil.jpg',
    description:
      'Our premium extra virgin olive oil is cold-pressed from the finest Mediterranean olives. This first-press oil retains all natural antioxidants and vitamins, delivering exceptional flavor and health benefits. Perfect for drizzling over salads, finishing dishes, or as a base for marinades.',
    benefits: [
      'Rich in monounsaturated fats that support heart health',
      'High in antioxidants including vitamin E and polyphenols',
      'Anti-inflammatory properties that may reduce chronic disease risk',
      'Supports brain health and cognitive function',
      'May help with weight management and metabolism',
      'Promotes healthy skin and hair when consumed regularly',
    ],
    usage: [
      'Drizzle over fresh salads and vegetables',
      'Use as a finishing oil for pasta, soups, and grilled meats',
      'Perfect for dipping with artisan bread',
      'Ideal for light sautéing at low to medium heat',
      'Great for making homemade salad dressings and vinaigrettes',
      'Use in marinades for fish, chicken, and vegetables',
    ],
    nutrition: [
      { label: 'Calories', value: '884 kcal per 100ml' },
      { label: 'Total Fat', value: '100g per 100ml' },
      { label: 'Saturated Fat', value: '14g per 100ml' },
      { label: 'Monounsaturated Fat', value: '73g per 100ml' },
      { label: 'Polyunsaturated Fat', value: '11g per 100ml' },
      { label: 'Vitamin E', value: '14.3mg per 100ml' },
      { label: 'Vitamin K', value: '60.2µg per 100ml' },
    ],
    packSizes: [
      { size: '250ml', price: '$12.99' },
      { size: '500ml', price: '$22.99' },
      { size: '1L', price: '$39.99' },
      { size: '2L', price: '$74.99' },
      { size: '5L (Bulk)', price: '$179.99' },
    ],
  },
  {
    slug: 'coconut-oil',
    name: 'Organic Virgin Coconut Oil',
    image: '/images/products/coconut-oil.jpg',
    description:
      'Cold-pressed organic virgin coconut oil extracted from fresh coconut meat. This unrefined oil maintains its natural coconut flavor and aroma, along with all its beneficial medium-chain fatty acids. Ideal for cooking, baking, and as a natural beauty product.',
    benefits: [
      'Contains medium-chain triglycerides (MCTs) for quick energy',
      'Supports healthy metabolism and weight management',
      'Natural antimicrobial and antifungal properties',
      'Promotes healthy skin and hair when applied topically',
      'May improve brain function and memory',
      'Supports immune system health',
      'High in lauric acid with proven health benefits',
    ],
    usage: [
      'Excellent for high-heat cooking and frying',
      'Perfect for baking and making desserts',
      'Use as a butter substitute in recipes',
      'Add to smoothies and coffee for energy boost',
      'Apply topically for skin and hair care',
      'Use for oil pulling to support oral health',
    ],
    nutrition: [
      { label: 'Calories', value: '862 kcal per 100ml' },
      { label: 'Total Fat', value: '100g per 100ml' },
      { label: 'Saturated Fat', value: '87g per 100ml' },
      { label: 'Monounsaturated Fat', value: '6g per 100ml' },
      { label: 'Polyunsaturated Fat', value: '2g per 100ml' },
      { label: 'Lauric Acid', value: '44g per 100ml' },
      { label: 'Vitamin E', value: '0.1mg per 100ml' },
    ],
    packSizes: [
      { size: '500ml', price: '$15.99' },
      { size: '1L', price: '$28.99' },
      { size: '2L', price: '$54.99' },
      { size: '5L (Bulk)', price: '$129.99' },
    ],
  },
  {
    slug: 'avocado-oil',
    name: 'Cold-Pressed Avocado Oil',
    image: '/images/products/avocado-oil.jpg',
    description:
      'Premium cold-pressed avocado oil with a high smoke point, making it perfect for all types of cooking. This oil has a mild, buttery flavor and is rich in heart-healthy monounsaturated fats. Excellent for high-heat cooking, salad dressings, and as a finishing oil.',
    benefits: [
      'High smoke point (520°F) ideal for all cooking methods',
      'Rich in monounsaturated fats for heart health',
      'Contains lutein for eye health',
      'High in vitamin E for antioxidant protection',
      'Supports healthy cholesterol levels',
      'May reduce inflammation in the body',
      'Promotes better nutrient absorption from vegetables',
    ],
    usage: [
      'Perfect for high-heat cooking, grilling, and frying',
      'Excellent for making mayonnaise and aioli',
      'Use in salad dressings and marinades',
      'Great for baking and roasting vegetables',
      'Ideal for searing meats and fish',
      'Use as a finishing oil for soups and pasta',
    ],
    nutrition: [
      { label: 'Calories', value: '884 kcal per 100ml' },
      { label: 'Total Fat', value: '100g per 100ml' },
      { label: 'Saturated Fat', value: '12g per 100ml' },
      { label: 'Monounsaturated Fat', value: '71g per 100ml' },
      { label: 'Polyunsaturated Fat', value: '13g per 100ml' },
      { label: 'Vitamin E', value: '4.6mg per 100ml' },
      { label: 'Lutein', value: '369µg per 100ml' },
    ],
    packSizes: [
      { size: '250ml', price: '$18.99' },
      { size: '500ml', price: '$34.99' },
      { size: '1L', price: '$64.99' },
      { size: '2L (Bulk)', price: '$119.99' },
    ],
  },
  {
    slug: 'sesame-oil',
    name: 'Toasted Sesame Oil',
    image: '/images/products/sesame-oil.jpg',
    description:
      'Authentic toasted sesame oil with a rich, nutty flavor and aromatic profile. Made from premium quality sesame seeds that are carefully toasted to perfection. This oil adds depth and complexity to Asian dishes and is a staple in many traditional recipes.',
    benefits: [
      'Rich in antioxidants including sesamol and sesamin',
      'Contains healthy polyunsaturated and monounsaturated fats',
      'May help lower blood pressure',
      'Supports bone health with natural calcium',
      'Contains vitamin E for skin health',
      'May have anti-inflammatory properties',
      'Supports healthy hair growth when used topically',
    ],
    usage: [
      'Use as a finishing oil for stir-fries and noodles',
      'Add to marinades for Asian-inspired dishes',
      'Drizzle over salads and vegetables',
      'Use in dipping sauces and dressings',
      'Perfect for seasoning soups and broths',
      'Add to rice dishes for enhanced flavor',
    ],
    nutrition: [
      { label: 'Calories', value: '884 kcal per 100ml' },
      { label: 'Total Fat', value: '100g per 100ml' },
      { label: 'Saturated Fat', value: '14g per 100ml' },
      { label: 'Monounsaturated Fat', value: '40g per 100ml' },
      { label: 'Polyunsaturated Fat', value: '42g per 100ml' },
      { label: 'Vitamin E', value: '1.4mg per 100ml' },
      { label: 'Calcium', value: '5mg per 100ml' },
    ],
    packSizes: [
      { size: '250ml', price: '$9.99' },
      { size: '500ml', price: '$17.99' },
      { size: '1L', price: '$32.99' },
      { size: '2L (Bulk)', price: '$59.99' },
    ],
  },
  {
    slug: 'sunflower-oil',
    name: 'High-Oleic Sunflower Oil',
    image: '/images/products/sunflower-oil.jpg',
    description:
      'Premium high-oleic sunflower oil with a neutral flavor and high smoke point. This versatile cooking oil is rich in monounsaturated fats and vitamin E. Perfect for everyday cooking, baking, and frying. Light and clean taste that won\'t overpower your dishes.',
    benefits: [
      'High smoke point (450°F) for versatile cooking',
      'Rich in vitamin E for antioxidant protection',
      'High in monounsaturated fats for heart health',
      'Neutral flavor that complements all dishes',
      'Light texture perfect for baking',
      'May support healthy cholesterol levels',
      'Contains omega-6 fatty acids in balanced amounts',
    ],
    usage: [
      'Ideal for frying and deep-frying',
      'Perfect for baking cakes, cookies, and pastries',
      'Use for sautéing vegetables and meats',
      'Great for making salad dressings',
      'Excellent for grilling and roasting',
      'Use as a base for homemade mayonnaise',
    ],
    nutrition: [
      { label: 'Calories', value: '884 kcal per 100ml' },
      { label: 'Total Fat', value: '100g per 100ml' },
      { label: 'Saturated Fat', value: '10g per 100ml' },
      { label: 'Monounsaturated Fat', value: '84g per 100ml' },
      { label: 'Polyunsaturated Fat', value: '4g per 100ml' },
      { label: 'Vitamin E', value: '41.1mg per 100ml' },
    ],
    packSizes: [
      { size: '500ml', price: '$8.99' },
      { size: '1L', price: '$15.99' },
      { size: '2L', price: '$28.99' },
      { size: '5L (Bulk)', price: '$64.99' },
    ],
  },
  {
    slug: 'mustard-oil',
    name: 'Pure Mustard Oil',
    image: '/images/products/mustard-oil.jpg',
    description:
      'Traditional pure mustard oil with a distinctive pungent flavor and aroma. Cold-pressed from premium quality mustard seeds, this oil is a staple in Indian and Bengali cuisine. Rich in monounsaturated and polyunsaturated fats with a high smoke point.',
    benefits: [
      'High smoke point suitable for deep-frying',
      'Rich in monounsaturated and polyunsaturated fats',
      'Contains omega-3 and omega-6 fatty acids',
      'Natural antimicrobial properties',
      'May support cardiovascular health',
      'Traditional use for hair and skin care',
      'Contains glucosinolates with potential health benefits',
    ],
    usage: [
      'Essential for Indian and Bengali cooking',
      'Perfect for pickling and preserving',
      'Use for deep-frying and tempering spices',
      'Add to curries and traditional dishes',
      'Use in marinades for meat and fish',
      'Apply topically for hair and scalp health',
    ],
    nutrition: [
      { label: 'Calories', value: '884 kcal per 100ml' },
      { label: 'Total Fat', value: '100g per 100ml' },
      { label: 'Saturated Fat', value: '12g per 100ml' },
      { label: 'Monounsaturated Fat', value: '59g per 100ml' },
      { label: 'Polyunsaturated Fat', value: '21g per 100ml' },
      { label: 'Omega-3', value: '5.9g per 100ml' },
      { label: 'Omega-6', value: '15.2g per 100ml' },
    ],
    packSizes: [
      { size: '500ml', price: '$11.99' },
      { size: '1L', price: '$21.99' },
      { size: '2L', price: '$39.99' },
      { size: '5L (Bulk)', price: '$89.99' },
    ],
  },
  {
    slug: 'grapeseed-oil',
    name: 'Cold-Pressed Grapeseed Oil',
    image: '/images/products/grapeseed-oil.jpg',
    description:
      'Light and neutral-tasting grapeseed oil with a high smoke point. Extracted from grape seeds, this oil is rich in polyunsaturated fats and vitamin E. Its light texture and neutral flavor make it perfect for delicate dishes, salad dressings, and high-heat cooking.',
    benefits: [
      'Very high smoke point (420°F) for versatile cooking',
      'Light texture that doesn\'t overpower flavors',
      'Rich in polyunsaturated fats',
      'High in vitamin E for antioxidant benefits',
      'Contains linoleic acid for skin health',
      'May support heart health',
      'Neutral flavor perfect for all cuisines',
    ],
    usage: [
      'Excellent for high-heat cooking and frying',
      'Perfect for making light salad dressings',
      'Use in baking for moist, tender results',
      'Ideal for sautéing delicate vegetables',
      'Great for making homemade mayonnaise',
      'Use as a base for infused oils',
    ],
    nutrition: [
      { label: 'Calories', value: '884 kcal per 100ml' },
      { label: 'Total Fat', value: '100g per 100ml' },
      { label: 'Saturated Fat', value: '10g per 100ml' },
      { label: 'Monounsaturated Fat', value: '16g per 100ml' },
      { label: 'Polyunsaturated Fat', value: '70g per 100ml' },
      { label: 'Vitamin E', value: '28.8mg per 100ml' },
      { label: 'Linoleic Acid', value: '69.6g per 100ml' },
    ],
    packSizes: [
      { size: '500ml', price: '$12.99' },
      { size: '1L', price: '$23.99' },
      { size: '2L', price: '$44.99' },
      { size: '5L (Bulk)', price: '$99.99' },
    ],
  },
  {
    slug: 'walnut-oil',
    name: 'Cold-Pressed Walnut Oil',
    image: '/images/products/walnut-oil.jpg',
    description:
      'Premium cold-pressed walnut oil with a rich, nutty flavor and delicate aroma. This unrefined oil is rich in omega-3 fatty acids and antioxidants. Best used as a finishing oil due to its low smoke point. Perfect for salads, drizzling over dishes, and in desserts.',
    benefits: [
      'Rich in omega-3 fatty acids (ALA)',
      'High in antioxidants including ellagic acid',
      'Supports brain health and cognitive function',
      'May help reduce inflammation',
      'Contains gamma-tocopherol (vitamin E)',
      'Supports heart health',
      'May improve skin health when consumed',
    ],
    usage: [
      'Perfect as a finishing oil for salads',
      'Drizzle over pasta, risotto, and grain dishes',
      'Use in salad dressings and vinaigrettes',
      'Add to desserts and baked goods for nutty flavor',
      'Use for light sautéing at low heat',
      'Perfect for drizzling over roasted vegetables',
    ],
    nutrition: [
      { label: 'Calories', value: '884 kcal per 100ml' },
      { label: 'Total Fat', value: '100g per 100ml' },
      { label: 'Saturated Fat', value: '9g per 100ml' },
      { label: 'Monounsaturated Fat', value: '23g per 100ml' },
      { label: 'Polyunsaturated Fat', value: '63g per 100ml' },
      { label: 'Omega-3 (ALA)', value: '10.4g per 100ml' },
      { label: 'Vitamin E', value: '0.4mg per 100ml' },
    ],
    packSizes: [
      { size: '250ml', price: '$24.99' },
      { size: '500ml', price: '$44.99' },
      { size: '1L', price: '$84.99' },
    ],
  },
];

/**
 * Get product by slug
 * @param {string} slug - Product slug
 * @returns {Object|undefined} Product object or undefined
 */
export const getProductBySlug = (slug) => {
  return products.find((product) => product.slug === slug);
};

/**
 * Get all product slugs
 * @returns {string[]} Array of product slugs
 */
export const getAllProductSlugs = () => {
  return products.map((product) => product.slug);
};
