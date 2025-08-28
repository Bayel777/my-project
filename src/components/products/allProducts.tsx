import Product from "./Product";

type ProductType = {
  id: number;
  name: string;
  price: number;
  category: "Electronics" | "Clothing" | "Footwear";
  inStock: boolean;
  date: Date;
};

type AllProductsProps = {
  products: ProductType[];
};

function AllProducts(props: AllProductsProps) {
  return (
    <div>
      {props.products.map((elem) => (
        <Product
          key={elem.id}
          title={elem.name}
          price={elem.price}
          year={elem.date}
          inStock={elem.inStock}
          category={elem.category}
        />
      ))}
    </div>
  );
}

export default AllProducts;
