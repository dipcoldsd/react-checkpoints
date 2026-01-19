import React from "react";
import { product } from "./product";

export default function Image() {
  return <img src={product.imgSrc} alt={product.name} className="rounded-lg" />;
}
