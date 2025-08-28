interface ButtonProps {
  type?: "button" | "submit" | "reset";
  buttonText: string;
  disabled?: boolean;
  onClick?: () => void;
}

function Button(props: ButtonProps) {
  return (
    <button
      className="button"
      type={props.type}
      disabled={props.disabled}
      onClick={props.onClick}
    >
      {props.buttonText}
    </button>
  );
}
export default Button;
