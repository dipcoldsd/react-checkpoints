import React from "react";
import { product } from "./product";

export default function Description() {
  return <p className="text-gray-700">{product.description}</p>;
}

