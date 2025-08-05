import axios from 'axios';
import React, { useState } from 'react';

const Login = ({ setIsAuthenticated }) => {


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        { email, password }
      );

      if (response.data.success) {
        // Store token and user data
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.log(error);
      setError(error.response?.data?.error || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };




  return (
    <div className="flex flex-col items-center h-screen justify-center bg-gradient-to-b from-teal-600 from-50% to-gray-100 to-50% space-y-6">
      <h2 className="font-Pacific text-3xl text-white">Staff Nest HR Portal</h2>
      <div className="border shadow p-6 w-80 bg-white">
        <h2 className="text-2xl font-bold mb-4"> Login</h2>
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className=" mb-4">
            <label htmlFor="email" className="block text-gray-700">Email</label>
            <input type="email"
              value={email}
              className="w-full px-3 py-2 border"
              placeholder='Enter Email'
              onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className=" mb-4">
            <label htmlFor="password" className="block text-gray-700">Password</label>
            <input type="password"
              value={password}
              className="w-full px-3 py-2 border"
              placeholder='Enter Password'
              onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className="mb-4 flex items-center justify-between">
            <label className="inline-flex items-center">
              <input type="checkbox" className="form-checkbox" />
              <span className="ml-2 text-gray-700">Remember me</span>
            </label>
            <a href="#" className="text-teal-600">
              Forgot password?
            </a>
          </div>
          <div className="mb-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-600 text-white py-2 hover:bg-teal-700 disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </div>

        </form>
      </div>

    </div>
  )
}
export default Login