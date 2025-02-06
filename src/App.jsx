import { Link } from "react-router-dom";
import logout from "./utils/logout";

const App = () => {
  return (
    <div>
      <h1>Fruit SA Web App</h1>
      <nav>
        <ul>
          <li>
            <Link to="/register" className="text-blue-500">
              Register
            </Link>
          </li>
          <li>
            <Link to="/login" className="text-blue-500">
              Login
            </Link>
          </li>
          <li>
            <Link to="/products" className="text-blue-500">
              Products
            </Link>
          </li>
          <li>
            <Link to="/categories" className="text-blue-500">
              Categories
            </Link>
          </li>
          <li>
            <button onClick={logout} className="text-red-500">
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default App;
