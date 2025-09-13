import React from "react";

export default function Card(props) {
  return (
    <div className="border p-4 rounded shadow-md max-w-sm">
      <h2 className="text-2xl font-bold mb-2">{props.title}</h2>
      <p className="text-gray-700">{props.description}</p>
    </div>
  );
}
