import react from "react";

export default function Button(props) {
  return (
    <button
      className="px-4 py-2 rounded mr-4 "
      style={{ backgroundColor: props.color, color: props.textColor }}
    >
      {props.text}
    </button>
  );
}
