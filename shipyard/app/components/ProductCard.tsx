
import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="product-card">
      <div className="product-image">
        <Image
          src={product.image}
          alt={product.name}
          width={460}
          height={345}
          className="product-img"
          sizes="(max-width: 520px) 100vw, (max-width: 850px) 50vw, 33vw"
        />
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h2>{product.name}</h2>
        <p className="product-brand">{product.brand}</p>

        <div className="product-bottom">
          <span className="product-price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

        </div>
      </div>
    </Link>
  );
}
