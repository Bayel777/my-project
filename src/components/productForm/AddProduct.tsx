
import { useState } from "react";
import ProductForm from "./productForm";
import Button from "./Button";

function AddProduct() {
  const [showForm, setShowForm] = useState(false);

  const handleAddClick = () => setShowForm(true);
  const handleCancel = () => setShowForm(false);

  return (
    <div>
      {showForm ? (
        <ProductForm onCancel={handleCancel} />
      ) : (
        <Button type="button" buttonText="Добавить" onClick={handleAddClick} />
      )}
    </div>
  );
}

export default AddProduct;