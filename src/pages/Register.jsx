import { useState } from "react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Register clicked!");
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-md p-6 rounded-lg mt-10">
      <h2 className="text-2xl font-bold mb-4">Register</h2>

      <form onSubmit={handleSubmit} className="space-y-4 ">

        <input
          type="email"
          className="w-full border px-3 py-2 rounded shadow focus:outline-none focus:ring-2 focus:ring-green-400"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full border px-3 py-2 rounded shadow focus:outline-none focus:ring-2 focus:ring-green-400"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-green-600 text-white py-2 rounded shadow hover:bg-green-700 transition-colors duration-200">
          Register
        </button>
      </form>
    </div>
  );
}
