import { useState } from 'react'

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message,, setMessage] = useState('');
    const [errors, setErrors] = useState([]);

    const handleRegister = async (e) => {
        e.preventDefault();

        const response = await fetch("https://localhost:7168/api/Auth/register",
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email,
                    password,
                }),
            }
        );
        if (response.ok) {
            const data = await response.json();
            setMessage('Registration successful');
            // store token
            localStorage.setItem('token', data.token);
        } else {
          const errorData = await response.json();
          setErrors(errorData.errors || [errorData.message]);
        }
    };
    return (
      <div className="max-w-md mx-auto mt-10">
        <h2 className="text-2xl font-bold mb-5">Register</h2>
        <form onSubmit={handleRegister}>
          <div className="mb-4">
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            Register
          </button>
        </form>
        {message && <p className="mt-4 text-green-500">{message}</p>}
        {errors.length > 0 && (
          <ul className="mt-4 text-red-500">
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        )}
      </div>
    );
      
}

export default Register