/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { useState } from "react";
import Modal from "../Modal";

const ProductItem = ({ product, onDelete }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = async () => {
    const response = await fetch(
      `https://localhost:7168/api/Products/${product.productId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    if (response.ok) {
      onDelete(product.productId);
    } else {
      console.error("Failed to delete product");
    }
    setIsModalOpen(false);
  };
  return (
    <div className="border p-4 rounded">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-48 object-cover mb-4"
      />
      <h3 className="text-xl font-bold mb-2">{product.name}</h3>
      <p className="text-gray-700 mb-2">{product.description}</p>
      <p className="text-gray-700 mb-2">Category: {product.categoryName}</p>
      <p className="text-gray-700 mb-2">Price: ${product.price}</p>
      <div className="flex justify-between">
        <Link
          to={`/products/update/${product.productId}`}
          className="text-blue-500"
        >
          Edit
        </Link>
        <button onClick={() => setIsModalOpen(true)} className="text-red-500">
          Delete
        </button>
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
        title="Confirm Delete"
      >
        Are you sure you want to delete this product?
      </Modal>
    </div>
  );
};
ProductItem.propTypes = {
  product: PropTypes.shape({
    imageUrl: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    categoryName: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    productId: PropTypes.number.isRequired,
  }).isRequired,
};

export default ProductItem;
