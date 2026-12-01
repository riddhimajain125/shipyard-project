
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetails({
  params,
}: ProductPageProps) {
  const { id } = await params;

  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="detail-container">
      <Link href="/" className="back-link">
        ← Back to products
      </Link>

      <div className="detail-card">
        <div className="detail-image">
          <img src={product.imageUrl} alt={product.name} />
        </div>

        <div className="detail-info">
          <span className="product-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <p className="product-brand">
            Brand: {product.brand}
          </p>

          <h2>
            ₹{product.price.toLocaleString("en-IN")}
          </h2>
        </div>
      </div>
    </main>
  );
}
