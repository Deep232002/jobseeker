import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const {user,isAuthenticated}=useAuth()
  console.log(user,isAuthenticated)

  return (
    <nav className="w-full px-6 py-4 bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
       
        <a href="#" className="text-2xl font-bold text-blue-950">
          JobSeeker
        </a>

       
        <div className="hidden md:flex gap-8 items-center">
          <a href="/" className="text-gray-700 hover:text-blue-950 transition">
            Homes
          </a>
          <a href="/find-jobes" className="text-gray-700 hover:text-blue-950 transition">
            Jobs
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-950 transition">
            Companies
          </a>
        </div>
        {
          isAuthenticated?<div className="flex items-center justify-center gap-4">
  <h2 className="">Welcome, {user.name}</h2>
          <a
            href={`/${user.role}-dashboard`}
            className="px-4 py-2 bg-blue-950 text-white rounded-md hover:bg-blue-900 transition"
          >
            Dashboard
          </a>
         </div>:<div className="flex items-center gap-4">
              <a href="/login" className="text-gray-700 hover:text-blue-950">
                Login
              </a>
              <a
                href="/signup"
                className="px-4 py-2 bg-blue-950 text-white rounded-md hover:bg-blue-900"
              >
                Sign Up
              </a>
            </div>
        }
        
       
        <button
          className="md:hidden text-blue-950 text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

 
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 px-4">
          <a href="#" className="text-gray-700 hover:text-blue-950">
            Jobs
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-950">
            Companies
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-950">
            Login
          </a>
          <a
            href="#"
            className="text-center px-4 py-2 bg-blue-950 text-white rounded-md"
          >
            Sign Up
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
