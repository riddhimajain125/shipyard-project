import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";
import Image from "next/image";
import dynamic from "next/dynamic";
import type { Metadata } from "next";
import { Suspense } from "react";
const Specifications = dynamic(
  () => import("./Specifications"),
  {
    loading: () => <p>Loading product specifications...</p>,
  }
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product Not Found | ShipYard",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: `Explore ${product.name} by ${product.brand} in the ShipYard catalog.`,
  };
}
type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

async function ProductDetailsContent({ params }: ProductPageProps) {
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
          <Image
            src={product.image}
            alt={product.name}
            width={600}
            height={500}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>

        <div className="detail-info">
          <span className="product-category">{product.category}</span>

          <h1>{product.name}</h1>

          <p className="product-brand">Brand: {product.brand}</p>

          <h2>₹{product.price.toLocaleString("en-IN")}</h2>
        </div>
      </div>
      <Specifications productId={product.id} />
    </main>
  );
}

export default function ProductDetails({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<p>Loading product...</p>}>
      <ProductDetailsContent params={params} />
    </Suspense>
  );
}
