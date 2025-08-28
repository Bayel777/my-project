import Button from "./Button";
import ProductFields from "./ProductField";

interface ProductFormProps {
  onCancel: () => void;
}

function ProductForm({onCancel}: ProductFormProps) {
  return (
    <form className="productForm">
      <div className="productForm_inputs">
        <ProductFields
          labelText="Заголовок"
          placeholder="Название"
          id="title"
          type="text"
          error="Something went wrong"
        />
        <ProductFields
          labelText="Цена"
          placeholder="Сколько"
          id="price"
          type="number"
        />
      </div>
      <ProductFields
        labelText="Дата"
        placeholder="дд.мм.гггг"
        id="date"
        type="date"
        css="additionally"
      />
      <div className="productForm_buttons">
        <Button type="button" buttonText="Отмена" onClick={onCancel}/>
        <Button type="submit" buttonText="Добавить" onClick={onCancel}/>
      </div>
    </form>
  );
}
export default ProductForm;
