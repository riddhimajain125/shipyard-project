import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ShipYard | Discover Amazing Products",
  description:
    "Explore clothing, bags, footwear, wearables and accessories at ShipYard.",
};

export default function Home() {
  return (
    <main className="catalog-container">
      <header className="catalog-header">
        <h1>ShipYard</h1>
        <p>Discover products across your favourite categories.</p>
      </header>

      <section className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </section>
    </main>
  );
}
