import { useState } from "react";
import AllProducts from "./components/products/allProducts";
import AddProduct from "./components/productForm/AddProduct";

type ProductType = {
  id: number;
  name: string;
  price: number;
  category: "Electronics" | "Clothing" | "Footwear";
  inStock: boolean;
  date: Date;
};

const products: ProductType[] = [
  {
    id: 1,
    name: "Laptop",
    price: 1000,
    category: "Electronics",
    inStock: true,
    date: new Date(2023, 10, 10),
  },
  {
    id: 2,
    name: "Phone",
    price: 500,
    category: "Electronics",
    inStock: false,
    date: new Date(2023, 10, 10),
  },
  {
    id: 3,
    name: "Shirt",
    price: 30,
    category: "Clothing",
    inStock: true,
    date: new Date(2023, 10, 10),
  },
  {
    id: 4,
    name: "Sneakers",
    price: 60,
    category: "Footwear",
    inStock: true,
    date: new Date(2023, 10, 10),
  },
  {
    id: 5,
    name: "Headphones",
    price: 150,
    category: "Electronics",
    inStock: true,
    date: new Date(2023, 10, 10),
  },
  {
    id: 6,
    name: "Jacket",
    price: 120,
    category: "Clothing",
    inStock: false,
    date: new Date(2023, 10, 10),
  },
  {
    id: 7,
    name: "Smartwatch",
    price: 200,
    category: "Electronics",
    inStock: true,
    date: new Date(2023, 10, 10),
  },
];

function App() {
  const [isAuth, setIsAuth] = useState(false);

  const loginHandler = () => {
    setIsAuth(true);
  };

  const logoutHandler = () => {
    setIsAuth(false);
  };

  if (isAuth) {
    return (
      <div>
        <button onClick={logoutHandler}>выход</button>
        <AddProduct />
        <AllProducts products={products} />;
      </div>
    );
  }
  return <button onClick={loginHandler}>войти</button>;
}

export default App;
