export const ITEMS = [
  {
    id: '1',
    image: 'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp',
    category: 'Bottoms',
    color: 'Black',
    style: 'Pleated',
    name: 'Pleated Trousers',
  },
  {
    id: '2',
    image: 'https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp',
    category: 'Tops',
    color: 'Light Blue',
    style: 'Button-up',
    name: 'Cotton Button-up Shirt',
  },
  {
    id: '3',
    image: 'https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp',
    category: 'Accessories',
    color: 'Brown',
    style: 'Tote',
    name: 'Leather Tote Bag',
  },
  {
    id: '4',
    image: 'https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp',
    category: 'Tops',
    color: 'Black',
    style: 'Crop',
    name: 'Black Crop Top',
  },
  {
    id: '5',
    image: 'https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/thumbnail.webp',
    category: 'Tops',
    color: 'Off-white',
    style: 'Knit',
    name: 'Knot Detail Knit Top',
  },
  {
    id: '6',
    image: 'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.web',
    category: 'Tops',
    color: 'Navy',
    style: 'Printed',
    name: 'Motif Printed Blouse',
  },
  {
    id: '7',
    image: 'https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/thumbnail.webp',
    category: 'Bottoms',
    color: 'Blue',
    style: 'Denim',
    name: 'Denim Shorts',
  },
  {
    id: '8',
    image: 'https://i.ibb.co/q7X4y4n/dress-green.png',
    category: 'Dresses',
    color: 'Mint Green',
    style: 'Mini',
    name: 'Ruching Mini Dress',
  },
  {
    id: '9',
    image: 'https://i.ibb.co/yY11fVq/bag-suede.png',
    category: 'Accessories',
    color: 'Brown',
    style: 'Suede',
    name: 'Suede Hobo Bag',
  },
  {
    id: '10',
    image: 'https://i.ibb.co/GvxYmG6/sandals.png',
    category: 'Footwear',
    color: 'Tan',
    style: 'Strappy',
    name: 'Strappy Heeled Sandals',
  },
];

export const FILTERS = [
  'Tops',
  'Bottoms',
  'Accessories',
  'Footwear',
  'Black',
  'Blue',
  'Brown',
  'Denim',
  'Knit',
  'Crop',
];

export const CATEGORIES = [
  'Tops',
  'Bottoms',
  'Dresses',
  'Accessories',
  'Footwear',
];

// Add this to your existing data.ts file
export const OUTFITS = [
  {
    id: 'o1',
    title: 'Casual City Look',
    tags: ['everyday', 'casual', 'denim'],
    items: ['2', '7', '3'], // IDs of the items
  },
  {
    id: 'o2',
    title: 'Evening Glam',
    tags: ['evening', 'dressy', 'minimalist'],
    items: ['8', '10', '9'],
  },
  {
    id: 'o3',
    title: 'Cozy at Home',
    tags: ['lounge', 'knit', 'comfy'],
    items: ['5', '1', '10'], // You can reuse items
  },
  {
    id: 'o4',
    title: 'Work Day Essential',
    tags: ['work', 'professional', 'pleated'],
    items: ['1', '2', '3'],
  },
];

// Add this to your existing data.ts file
export const COLLECTIONS = [
  {
    id: 'c1',
    name: 'Work',
    items: ['1', '2', '3'],
  },
  {
    id: 'c2',
    name: 'Leisure',
    items: ['4', '5', '7'],
  },
  {
    id: 'c3',
    name: 'Desserts',
    items: ['8', '10', '9'],
  },
];