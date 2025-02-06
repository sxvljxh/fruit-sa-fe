import { useState } from "react";

const AddCategory = () => {
  const [name, setName] = useState("");
  const [categoryCode, setCategoryCode] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [parentCategoryId, setParentCategoryId] = useState(null);
  const [message, setMessage] = useState("");
  const [isCodeUnique, setIsCodeUnique] = useState(true);
  const [isCodeValid, setIsCodeValid] = useState(true);

  const handleAddCategory = async (e) => {
    e.preventDefault();

    if (!isCodeValid || !isCodeUnique) {
      setMessage("Please fix the errors before submitting");
      return;
    }

    const response = await fetch("https://localhost:7168/api/Categories", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ name, categoryCode, isActive, parentCategoryId }),
    });

    if (response.ok) {
      setMessage("Category added successfully");
    } else {
      setMessage("Failed to add category");
    }
  };

  const handleCategoryCodeChange = async (e) => {
    const code = e.target.value;
    setCategoryCode(code);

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

  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-5">Add Category</h2>
      <form onSubmit={handleAddCategory}>
        <div className="mb-4">
          <label className="block text-gray-700">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Category Code</label>
          <input
            type="text"
            value={categoryCode}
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
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="mr-2"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Parent Category</label>
          <input
            type="number"
            value={parentCategoryId}
            onChange={(e) => setParentCategoryId(e.target.value)}
            className="w-full px-3 py-2 border rounded"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded"
        >
          Add Category
        </button>
      </form>
      {message && <p className="mt-4 text-green-500">{message}</p>}
    </div>
  );
};

export default AddCategory;
