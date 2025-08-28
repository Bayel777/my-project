interface ProductPriceProps {
  price: number;
}
function ProductPrice({ price }: ProductPriceProps) {
  const style = price > 150 ? { backgroundColor: "red" } : {};
  return (
    <div className="price" style={style}>
      ${price}
    </div>
  );
}
export default ProductPrice;
