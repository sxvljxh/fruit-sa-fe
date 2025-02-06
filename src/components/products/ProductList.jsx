import { useState, useEffect } from "react";
import ProductItem from "./ProductItem.jsx";
import ImportExport from './ImportExport.jsx';
import CategoryList from "../categories/CategoryList.jsx";
const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize] = useState(10);
  const [totalProducts, setTotalProducts] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await fetch(
        `https://localhost:7168/api/Products?pageNumber=${pageNumber}&pageSize=${pageSize}&search=${search}&category=${category}`
      );
      const data = await response.json();
      setProducts(data.items);
      setTotalProducts(data.totalProducts);
      setLoading(false);
    };

    fetchProducts();
  }, [pageNumber, pageSize, search, category]);

  const handleDelete = (productId) => {
    setProducts(products.filter((product) => product.productId !== productId));
  };

  const handlePreviousPage = () => {
    if (pageNumber > 1) {
      setPageNumber(pageNumber - 1);
    }
  };

  const handleNextPage = () => {
    if (pageNumber < Math.ceil(totalProducts / pageSize)) {
      setPageNumber(pageNumber + 1);
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPageNumber(1);
    setLoading(true);
  };

  if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-5">Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <form onSubmit={handleSearchSubmit} className="mb-5">
          <input
            type="text"
            placeholder="Search by name or description"
            value={search}
            onChange={handleSearchChange}
            className="border p-2 rounded mr-2"
          />
          <input
            type="text"
            placeholder="Filter by category"
            value={category}
            onChange={handleCategoryChange}
            className="border p-2 rounded mr-2"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white py-2 px-4 rounded"
          >
            Search
          </button>
        </form>
        <ImportExport />
        <CategoryList />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductItem
              key={product.productId}
              product={product}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
      <div className="flex justify-between mt-5">
        <button
          onClick={handlePreviousPage}
          disabled={pageNumber === 1}
          className="bg-gray-300 text-gray-700 py-2 px-4 rounded"
        >
          Previous
        </button>
        <button
          onClick={handleNextPage}
          disabled={pageNumber === Math.ceil(totalProducts / pageSize)}
          className="bg-gray-300 text-gray-700 py-2 px-4 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductList;
