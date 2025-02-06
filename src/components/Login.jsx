import { useState } from "react";


const Login = () => {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage('');

        const response = await fetch("https://localhost:7168/api/Auth/login",{
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username,
                password,
            }),
        });
        if (response.ok) {
            const data = await response.json();
            setMessage('Login successful');
            // store token
            localStorage.setItem('token', data.token);
        } else {
          const errorData = await response.json();
          setMessage(errorData.message || 'Login failed');
        }
    }

    return (
        <div className="max-w-md mx-auto mt-10">
          <h2 className="text-2xl font-bold mb-5">Login</h2>
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-gray-700">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded">
              Login
            </button>
          </form>
          {message && <p className="mt-4 text-red-500">{message}</p>}
        </div>
      );
}

export default Login