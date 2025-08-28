interface ProductDateProps {
  date: Date;
}

function ProductDate({ date }: ProductDateProps) {
  const year = date.getFullYear();
  const day = date.getDate();
  const month = date.toLocaleString("en", { month: "long" });

  return (
    <div className="date">
      <p>{month}</p>
      <p>{year}</p>
      <p>{day}</p>
    </div>
  );
}

export default ProductDate;