import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const EditCategory = () => {
  const { categoryId } = useParams();
  const [category, setCategory] = useState(null);
  const [message, setMessage] = useState("");
  const [isCodeUnique, setIsCodeUnique] = useState(true);
  const [isCodeValid, setIsCodeValid] = useState(true);

  useEffect(() => {
    const fetchCategory = async () => {
      const response = await fetch(
        `https://localhost:7168/api/Categories/${categoryId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      const data = await response.json();
      setCategory(data);
    };

    fetchCategory();
  }, [categoryId]);

  const handleUpdateCategory = async (e) => {
    e.preventDefault();

    if (!isCodeValid || !isCodeUnique) {
      setMessage("Please fix the errors before submitting");
      return;
    }

    const response = await fetch(
      `https://localhost:7168/api/Categories/${categoryId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(category),
      }
    );

    if (response.ok) {
      setMessage("Category updated successfully");
    } else {
      setMessage("Failed to update category");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCategory((prevCategory) => ({
      ...prevCategory,
      [name]: value,
    }));
  };

  const handleCategoryCodeChange = async (e) => {
    const code = e.target.value;
    setCategory((prevCategory) => ({
      ...prevCategory,
      categoryCode: code,
    }));

    // Validate category code format
    const isValid = /^[A-Za-z]{3}\d{3}$/.test(code);
    setIsCodeValid(isValid);

    if (isValid) {
      // Check for uniqueness
      const response = await fetch(
        `/api/categories/unique-code?categoryCode=${code}`
      );
      const data = await response.json();
      setIsCodeUnique(data.isUnique);
    } else {
      setIsCodeUnique(true); // Reset uniqueness check if code is invalid
    }

    const response = await fetch(
     `https://localhost:7168/api/Categories/unique-code?categoryCode=${code}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    const data = await response.json();
    setIsCodeUnique(data.isUnique);
  };

  if (!category) {
    return <p>Loading...</p>;
  }

  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-5">Edit Category</h2>
      <form onSubmit={handleUpdateCategory}>
        <div className="mb-4">
          <label className="block text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            value={category.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Category Code</label>
          <input
            type="text"
            name="categoryCode"
            value={category.categoryCode}
            onChange={handleCategoryCodeChange}
            className="w-full px-3 py-2 border rounded"
            required
          />
           {!isCodeValid && <p className="text-red-500">Category code must be 3 letters followed by 3 digits (e.g., ABC123)</p>}
          {!isCodeUnique && (
            <p className="text-red-500">Category code must be unique</p>
          )}
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Is Active</label>
          <input
            type="checkbox"
            name="isActive"
            checked={category.isActive}
            onChange={(e) =>
              setCategory((prevCategory) => ({
                ...prevCategory,
                isActive: e.target.checked,
              }))
            }
            className="mr-2"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Parent Category</label>
          <input
            type="number"
            name="parentCategoryId"
            value={category.parentCategoryId}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded"
        >
          Update Category
        </button>
      </form>
      {message && <p className="mt-4 text-green-500">{message}</p>}
    </div>
  );
};

export default EditCategory;
