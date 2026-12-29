import { NavLink } from "react-router";


export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
      <div className="text-xl font-bold text-gray-900">
        Pencho
      </div>
    
      <div className="flex space-x-6 text-gray-700 font-medium">
        <NavLink to="/" >Home</NavLink>
        <NavLink to="/about" >About</NavLink>
        <NavLink to="/product" >Product</NavLink>
        <NavLink to="/contact" >Contact</NavLink>
      </div>
    </nav>
  );
}
