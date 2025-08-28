import "./ProductForm.css";

interface ProductFieldsProps {
  labelText: string;
  placeholder: string;
  type: "text" | "number" | "date";
  id: string;
  css?: string;
  error?: string;
}

function ProductFields({
  id,
  labelText,
  placeholder,
  type,
  css,
  error,
}: ProductFieldsProps) {
  const productClassName = `fields_wrapper ` + css;
  const errorClassName = error ? "input error" : "input";

  return (
    <div className={productClassName}>
      <label htmlFor={id}>{labelText}</label>
      <input
        className={errorClassName}
        type={type}
        placeholder={placeholder}
        id={id}
      />
      {error && <p className="errorText">{error}</p>}
    </div>
  );
}
export default ProductFields;
