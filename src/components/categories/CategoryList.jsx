import { useState, useEffect } from "react";
import CategoryItem from "./CategoryItem";

const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      const response = await fetch(`https://localhost:7168/api/Categories?search=${search}`,
        {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`,
            },
        }
      );
      const data = await response.json();
      setCategories(data);
      setLoading(false);
    };
  
    fetchCategories();
  }, [search]);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };
  
  const renderCategoryTree = (category) => (
    <li key={category.categoryId}>
      <CategoryItem category={category} onDelete={handleDelete} />
      {category.subCategories && category.subCategories.length > 0 && (
        <ul>
          {category.subCategories.map((subCategory) => renderCategoryTree(subCategory))}
        </ul>
      )}
    </li>
  );

  const handleDelete = (categoryId) => {
    setCategories(categories.filter(category => category.categoryId !== categoryId));
  };
  
  if (loading) {
    return <p>Loading...</p>;
  }
  
  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-5">Categories</h2>
      <input
        type="text"
        placeholder="Search categories"
        value={search}
        onChange={handleSearchChange}
        className="border p-2 rounded mb-5 w-full"
      />
      <ul>
        {categories.map((category) => renderCategoryTree(category))}
      </ul>
    </div>
  );
};

export default CategoryList;
