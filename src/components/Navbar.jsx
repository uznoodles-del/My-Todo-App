import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container mx-auto flex justify-between items-center px-4">

        <Link to="/" className="text-2xl font-bold text-blue-600">
          TodoApp
        </Link>
        <div className="space-x-6 text-lg flex gap-3">
          <div className="avatar">
  <div className="mask mask-squircle w-24 flex items-center gap-2 font-bold text-lg">
    <img src="https://img.daisyui.com/images/profile/demo/distracted1@192.webp" className="w-10 h-10 rounded-4" />
    <p>You</p>
  </div>
</div>
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/mytodos" className="hover:text-blue-600">My Todos</Link>
          <Link to="/login" className="hover:text-blue-600">Login</Link>
          <Link to="/register" className="hover:text-blue-600">Register</Link>
        </div>
      </div>
    </nav>
  );
}
