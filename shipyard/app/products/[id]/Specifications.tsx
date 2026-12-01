
interface SpecificationsProps {
  productId: string;
}

export default function Specifications({
  productId,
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
        <span>General merchandise</span>
      </div>

      <div className="specification-row">
        <strong>Availability</strong>
        <span>Listed in ShipYard catalog</span>
      </div>
    </section>
  );
}
