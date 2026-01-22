/**
 * Testimonials Data - Customer testimonials for the oil business
 * All testimonials are realistic and business-ready
 */

export const testimonials = [
  {
    name: 'Sarah Johnson',
    company: 'Green Leaf Restaurant Group',
    message:
      'We\'ve been using their extra virgin olive oil for over three years now, and it has completely transformed our Mediterranean dishes. The quality is consistently excellent, and our customers frequently comment on the exceptional flavor. Their bulk ordering process is seamless, and the customer service team is always responsive to our needs.',
  },
  {
    name: 'Michael Chen',
    company: 'Wellness Nutrition Center',
    message:
      'As a nutritionist, I recommend their oils to all my clients. The purity and quality are unmatched, and I trust their sourcing and production methods. The avocado oil has become a staple in my own kitchen, and I\'ve seen great results recommending it to clients for heart health. Their commitment to quality is evident in every bottle.',
  },
  {
    name: 'Emma Rodriguez',
    company: 'Artisan Bakery Co.',
    message:
      'Their coconut oil is the secret ingredient in our best-selling pastries. The flavor is clean and natural, and it performs beautifully in all our baking applications. We\'ve tried many suppliers, but none match the consistency and quality. Our customers love the subtle coconut notes in our products.',
  },
  {
    name: 'David Thompson',
    company: 'Thompson Family Farm',
    message:
      'We supply fresh produce to restaurants, and many of our clients specifically request products that pair well with this company\'s oils. The quality is so high that we\'ve started recommending them to all our restaurant partners. The relationship between quality ingredients and quality oils makes all the difference.',
  },
  {
    name: 'Lisa Park',
    company: 'Zen Kitchen Asian Fusion',
    message:
      'Their toasted sesame oil is absolutely authentic and brings our Asian dishes to life. We use it in everything from stir-fries to dressings, and the depth of flavor it adds is incredible. We\'ve been loyal customers for five years and have never been disappointed. The consistency is remarkable.',
  },
  {
    name: 'Robert Martinez',
    company: 'Martinez Catering Services',
    message:
      'When catering large events, we need oils that can handle high-volume cooking without compromising on quality. Their grapeseed oil is perfect for our needs—neutral flavor, high smoke point, and excellent performance. Our clients always notice the quality, even if they can\'t pinpoint exactly why the food tastes so good.',
  },
  {
    name: 'Jennifer Walsh',
    company: 'Walsh Health & Wellness',
    message:
      'I\'ve incorporated their oils into my wellness programs, and the results speak for themselves. Clients following the Mediterranean diet approach with their olive oil have shown significant improvements in cholesterol levels and overall heart health markers. The educational resources they provide are also incredibly helpful.',
  },
  {
    name: 'James Anderson',
    company: 'Anderson\'s Fine Foods',
    message:
      'As a specialty food retailer, we\'re very selective about the products we carry. Their entire product line meets our high standards, and our customers appreciate the quality. The walnut oil is particularly popular—it\'s become a bestseller in our store. The packaging is also excellent, which helps maintain freshness.',
  },
  {
    name: 'Maria Santos',
    company: 'Santos Family Restaurant',
    message:
      'We\'ve been using their mustard oil for our traditional Indian dishes, and it\'s exactly what we were looking for. The authentic flavor brings back memories of home, and our customers from India always comment on how authentic our dishes taste. The bulk pricing makes it affordable for our high-volume kitchen.',
  },
  {
    name: 'Thomas Wright',
    company: 'Wright\'s Health Foods',
    message:
      'Our customers trust us to provide only the highest quality products, and this company never disappoints. The transparency in their sourcing and production gives us confidence in recommending their products. We\'ve seen a significant increase in repeat purchases, which tells us our customers are just as satisfied as we are.',
  },
  {
    name: 'Patricia Lee',
    company: 'Lee\'s Culinary Academy',
    message:
      'I use their oils exclusively in my cooking classes because they demonstrate the difference quality makes. Students can immediately taste and see the difference between premium oils and standard supermarket varieties. The educational aspect of understanding quality oils is invaluable, and these products are perfect teaching tools.',
  },
  {
    name: 'Christopher Brown',
    company: 'Brown\'s Organic Market',
    message:
      'We\'ve carried their products for two years, and they\'ve become one of our top-selling oil brands. The organic certifications and quality standards align perfectly with our store\'s values. Our customers appreciate that we carry such high-quality options, and many have become regular purchasers.',
  },
];

/**
 * Get random testimonials
 * @param {number} count - Number of testimonials to return
 * @returns {Array} Array of testimonial objects
 */
export const getRandomTestimonials = (count = 3) => {
  const shuffled = [...testimonials].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, testimonials.length));
};

/**
 * Get testimonials by company name (case-insensitive search)
 * @param {string} companyName - Company name to search for
 * @returns {Array} Array of matching testimonial objects
 */
export const getTestimonialsByCompany = (companyName) => {
  const searchTerm = companyName.toLowerCase();
  return testimonials.filter(
    (testimonial) => testimonial.company.toLowerCase().includes(searchTerm)
  );
};
