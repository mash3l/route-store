import React from "react";
import { Link } from "react-router-dom";

export default function ProductItem({ product, addCart }) {
  return (
    <div className="product-card">
      {/* Image + add-to-cart button */}
      <div className="img-box">
        <Link
          to={`/product-details/${product._id}/${product.category?._id}`}
          className="overlay"
        >
          <img
            src={product.imageCover}
            className="img-content"
            alt={product.title}
          />
        </Link>
        <button className="add-btn" onClick={() => addCart(product._id, product)} title="Add to Cart">
          <i className="fa-solid fa-plus text-lg"></i>
        </button>
      </div>

      {/* Product info */}
      <div className="product-info">
        <span className="cat-name">{product.category?.name}</span>

        <Link
          to={`/product-details/${product._id}/${product.category?._id}`}
          className="prod-title-link"
        >
          <h3 className="prod-title hover:text-green-600 transition-colors">
            {product.title.split(" ").slice(0, 2).join(" ")}
          </h3>

          <div className="flex justify-between items-center w-full mt-1">
            <span className="prod-price">{product.price} EGP</span>
            <span className="text-xs text-gray-400 flex items-center">
              <i className="fas fa-star text-yellow-400 mr-1"></i>{" "}
              {product.ratingsAverage}
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
