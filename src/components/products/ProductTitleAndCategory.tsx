interface ProductTitleAndCategoryProps {
  title: string;
  category: string;
}

function ProductTitleAndCategory({ title, category }: ProductTitleAndCategoryProps) {
  return (
    <h2 className="tovar">
      {title}/ <span style={{ color: "red" }}>{category}</span>
    </h2>
  );
}

export default ProductTitleAndCategory;