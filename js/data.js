/**
 * Bay & Bloom Boutique — static sample data.
 * In the data-driven version of this site, these arrays would come from a database / API.
 */
var CATEGORIES = ['Dresses', 'Tops', 'Denim', 'Outerwear', 'Accessories', 'Shoes'];

var PRODUCTS = [
  { sku: 'DR-1001', name: 'Linen Wrap Midi Dress',   category: 'Dresses',     color: 'Terracotta', size: 'S-XL',  price: 88,  stock: 14 },
  { sku: 'DR-1002', name: 'Floral Tiered Maxi',      category: 'Dresses',     color: 'Blush',      size: 'XS-L',  price: 96,  stock: 6  },
  { sku: 'DR-1003', name: 'Satin Slip Dress',        category: 'Dresses',     color: 'Champagne',  size: 'XS-XL', price: 72,  stock: 3  },
  { sku: 'TP-2001', name: 'Puff Sleeve Blouse',      category: 'Tops',        color: 'Ivory',      size: 'XS-XL', price: 48,  stock: 22 },
  { sku: 'TP-2002', name: 'Ribbed Knit Tank',        category: 'Tops',        color: 'Sage',       size: 'S-L',   price: 28,  stock: 31 },
  { sku: 'TP-2003', name: 'Cropped Cardigan',        category: 'Tops',        color: 'Oatmeal',    size: 'S-XL',  price: 58,  stock: 9  },
  { sku: 'DN-3001', name: 'High-Rise Wide Leg Jean', category: 'Denim',       color: 'Light Wash', size: '24-32', price: 84,  stock: 17 },
  { sku: 'DN-3002', name: 'Distressed Denim Short',  category: 'Denim',       color: 'Medium Wash',size: '24-32', price: 52,  stock: 4  },
  { sku: 'OW-4001', name: 'Oversized Linen Blazer',  category: 'Outerwear',   color: 'Sand',       size: 'XS-L',  price: 110, stock: 8  },
  { sku: 'OW-4002', name: 'Cropped Denim Jacket',    category: 'Outerwear',   color: 'Vintage Blue',size: 'S-XL', price: 78,  stock: 11 },
  { sku: 'AC-5001', name: 'Woven Straw Tote',        category: 'Accessories', color: 'Natural',    size: 'One Size', price: 45, stock: 19 },
  { sku: 'AC-5002', name: 'Gold Hoop Earrings',      category: 'Accessories', color: 'Gold',       size: 'One Size', price: 24, stock: 40 },
  { sku: 'AC-5003', name: 'Silk Hair Scarf',         category: 'Accessories', color: 'Leopard',    size: 'One Size', price: 22, stock: 2  },
  { sku: 'SH-6001', name: 'Strappy Block Heel Sandal', category: 'Shoes',     color: 'Tan',        size: '6-10',  price: 68,  stock: 12 },
  { sku: 'SH-6002', name: 'Leather Slide',           category: 'Shoes',       color: 'Black',      size: '6-10',  price: 54,  stock: 5  }
];

/* Monthly sample sales for the analytics page (Jan–Sep 2026), in USD */
var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
var MONTHLY_REVENUE = {
  'In-store': [14200, 15800, 19400, 21300, 22900, 20100, 18700, 19900, 21600],
  'Online':   [ 6100,  7300,  9800, 11200, 12900, 13400, 12800, 14600, 16200]
};

/* Year-to-date revenue share by category (USD) */
var REVENUE_BY_CATEGORY = {
  'Dresses': 61400, 'Tops': 43800, 'Denim': 38200,
  'Outerwear': 22600, 'Accessories': 26900, 'Shoes': 24300
};

/* Units sold year-to-date, top sellers */
var TOP_SELLERS = [
  { name: 'Linen Wrap Midi Dress', units: 412 },
  { name: 'Ribbed Knit Tank',      units: 388 },
  { name: 'Gold Hoop Earrings',    units: 351 },
  { name: 'High-Rise Wide Leg Jean', units: 297 },
  { name: 'Puff Sleeve Blouse',    units: 264 },
  { name: 'Floral Tiered Maxi',    units: 231 }
];
