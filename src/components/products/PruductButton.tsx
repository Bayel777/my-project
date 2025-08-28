interface ProductButtonProps {
  inStock: boolean;
}

function ProductButton({ inStock }: ProductButtonProps) {
  return (
    <button className="buy">
      {inStock ? "Купить" : "Нет в наличии"}
    </button>
  );
}

export default ProductButton;