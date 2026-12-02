
interface SpecificationsProps {
  productId: string;
  productCategory: string;
}

export default function Specifications({
  productId,productCategory,
}: SpecificationsProps) {
  return (
    <section className="specifications-section">
      <h2>Product Specifications</h2>

      <div className="specification-row">
        <strong>Product ID</strong>
        <span>{productId}</span>
      </div>

      <div className="specification-row">
        <strong>Category</strong>
        <span>{productCategory}</span>
      </div>

    </section>
  );
}
