import "./Product.css";

import ProductDate from "../ProductDate";
import ProductTitleAndCategory from "./ProductTitleAndCategory";
import ProductPrice from "./ProductPrice";
import ProductButton from "./PruductButton";

interface ProductProps {
  title: string;
  price: number;
  year: Date;
  inStock: boolean;
  category: string;
}

function Product(props: ProductProps) {
  const otherStyle = props.category === "Electronics" ? "extra" : "";

  return (
    <div className={`product ${otherStyle}`}>
      {/* props 1 */}
      <ProductDate date={props.year} />
      {/* //props 2 */}
      <ProductTitleAndCategory title={props.title} category={props.category} />
      {/* //props 3  */}
      <ProductPrice price={props.price} />
      {/* //props 4 */}
      <ProductButton inStock={props.inStock} />
    </div>
  );
}
export default Product;
