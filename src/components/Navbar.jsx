import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="fixed items-center top-5 left-1/6 p-6 flex space-x-10 bg-neutral-50 h-10 shadow rounded-full text-red-400 text-sm">
    <Link to="/" className="hover:text-pink-800">Home</Link>
    <Link to="/about" className="hover:text-pink-800">About</Link>
    <Link to="/projects" className="hover:text-pink-800">Projects</Link>
    <Link to="/contact" className="hover:text-pink-800">Contact</Link>
  </nav>
);

export default Navbar;
