import { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../Modal';
import PropTypes from 'prop-types';

const CategoryItem = ({ category, onDelete }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = async () => {
    const response = await fetch(`https://localhost:7168/api/Categories/${category.categoryId}`, {
      method: 'DELETE',
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token'),
      }

    });

    if (response.ok) {
      onDelete(category.categoryId);
    } else {
      console.error('Failed to delete category');
    }
    setIsModalOpen(false);
  };

  return (
    <div className="border p-4 rounded">
      <h3 className="text-xl font-bold mb-2">{category.name}</h3>
      <p className="text-gray-700 mb-2">Code: {category.categoryCode}</p>
      <p className="text-gray-700 mb-2">Active: {category.isActive ? 'Yes' : 'No'}</p>
      <div className="flex justify-between">
        <Link to={`/categories/edit/${category.categoryId}`} className="text-blue-500">Edit</Link>
        <button onClick={() => setIsModalOpen(true)} className="text-red-500">Delete</button>
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
        title="Confirm Delete"
      >
        Are you sure you want to delete this category?
      </Modal>
    </div>
  );
};
CategoryItem.propTypes = {
  category: PropTypes.shape({
    categoryId: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    categoryCode: PropTypes.string.isRequired,
    isActive: PropTypes.bool.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default CategoryItem;
