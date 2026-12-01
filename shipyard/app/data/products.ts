export type ProductCategory = "Clothing" | "Bags" | "Footwear" | "Wearables" | "Accessories";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  brand: string;
  image: string;
  productUrl: string;
}

export const products: Product[] = [
  {
    "id": "hh-wide-leg-jeans",
    "name": "Women Wide Leg High Rise Blue Jeans",
    "price": 663,
    "category": "Clothing",
    "brand": "H&H",
    "image" : "/products/jeans.jpeg",
    "productUrl": "https://www.flipkart.com/h-h-wide-leg-women-blue-jeans/p/itmf04166ea87ce8?pid=JEAHHNC5VYQMZZBG&lid=LSTJEAHHNC5VYQMZZBGUEQP4O&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJwbXVfdjMiLCJwcnB0IjoiaHAiLCJtaWQiOiJjb250aW51dW0vaHAifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjY2MyJ9"
  },
  {
    "id": "ritzy-laptop-backpack",
    "name": "Large 37 L Laptop Backpack for School, College and Travel",
    "price": 430,
    "category": "Bags",
    "brand": "RITZY",
    "image" : "/products/bag.jpeg",
    "productUrl": "https://www.flipkart.com/ritzy-37l-girls-women-backpack-school-college-travel-brown-37-l/p/itme42c476d00b18?pid=BKPHR5E5RNH7BXNM&lid=LSTBKPHR5E5RNH7BXNMVKW7DN&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJwbXVfdjMiLCJwcnB0IjoiaHAiLCJtaWQiOiJjb250aW51dW0vaHAifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjQzMCJ9"
  },
  {
    "id": "denill-women-heels",
    "name": "Women Heels Sandal",
    "price": 680,
    "category": "Footwear",
    "brand": "Denill",
    "image" : "/products/heels.jpeg",

    "productUrl": "https://www.flipkart.com/denill-women-heels/p/itm5b140a431ce8d?pid=SNDHA3UPCZQFCRGZ&lid=LSTSNDHA3UPCZQFCRGZFPAXZJ&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJwbXVfdjMiLCJwcnB0IjoiaHAiLCJtaWQiOiJjb250aW51dW0vaHAifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjY4MCJ9"
  },
  {
    "id": "thursday-black-tshirt",
    "name": "Women Embroidered Crew Neck Organic Cotton Black T-Shirt",
    "price": 2404,
    "category": "Clothing",
    "brand": "Thursday",
    "image" : "/products/t-shirts.jpeg",

    "productUrl": "https://www.flipkart.com/thursday-embroidered-women-crew-neck-black-t-shirt/p/itmf1c1cdf7dc14c?pid=TSHHZYK8VBFQKZFW&lid=LSTTSHHZYK8VBFQKZFWJA3LLM&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJwbXVfdjMiLCJwcnB0IjoiaHAiLCJtaWQiOiJwbGEifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjI0MDQifQ=="
  },
  {
    "id": "fastrack-revoltt-fr2",
    "name": "Fastrack Revoltt FR2 Smartwatch",
    "price": 1799,
    "category": "Wearables",
    "brand": "Fastrack",
    "image" : "/products/watch.jpeg",

    "productUrl": "https://www.flipkart.com/fastrack-revoltt-fr2-smartwatch/p/itm3cdf65361c386?pid=SMWHFUN4SW9MFUXF&lid=LSTSMWHFUN4SW9MFUXFTNNSJE&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJwbXVfdjMiLCJwcnB0IjoiaHAiLCJtaWQiOiJjb250aW51dW0vaHAifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjE3OTkifQ=="
  },
  {
    "id": "souled-store-blue-tshirt",
    "name": "Women Graphic Print Round Neck Pure Cotton Blue T-Shirt",
    "price": 799,
    "category": "Clothing",
    "brand": "The Souled Store",
    "image" : "/products/blue tshirt.jpeg",

    "productUrl": "https://www.flipkart.com/souled-store-graphic-print-women-round-neck-blue-t-shirt/p/itm107f4328f2ffb?pid=TSHHQ6XVGG8DQ6ZX&lid=LSTTSHHQ6XVGG8DQ6ZXFKCKNH&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJwbXVfdjMiLCJwcnB0IjoiaHAiLCJtaWQiOiJwbGEifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6Ijc5OSJ9"
  },
  {
    "id": "haveglam-red-bag",
    "name": "Women Red Shoulder Bag",
    "price": 998,
    "category": "Bags",
    "brand": "HaveGlam",
    "image" : "/products/purse.jpeg",

    "productUrl": "https://www.flipkart.com/haveglam-women-red-shoulder-bag/p/itmd6bd0d1492dfd?pid=HMBHZ4GYXUXGP2MT&lid=LSTHMBHZ4GYXUXGP2MTZN91A9&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJwbXVfdjMiLCJwcnB0IjoiaHAiLCJtaWQiOiJjb250aW51dW0vaHAifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjI2MyJ9"
  },
  {
    "id": "gimiss-oxidised-earrings",
    "name": "Ethnic Oxidised Drop Earrings",
    "price": 185,
    "category": "Accessories",
    "brand": "Gimiss",
    "image" : "/products/earrings.jpeg",

    "productUrl": "https://www.flipkart.com/gimiss-ethnic-oxidised-drop-earrings-silicone-drops-danglers/p/itm5307ef7e3aa60?pid=ERGHMNYTPMTJX7SB&lid=LSTERGHMNYTPMTJX7SB2PKPKN&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJwbXVfdjMiLCJwcnB0IjoiaHAiLCJtaWQiOiJjb250aW51dW0vaHAifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjE4NSJ9"
  }
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
