// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { Menu, X, GraduationCap, ChevronDown } from "lucide-react";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [dropdownOpen, setDropdownOpen] = useState(false);

//   return (
//     <nav className="bg-white shadow-lg border-b border-blue-100 fixed w-full z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo and Brand */}
//           <div className="flex items-center">
//             <Link to="/" className="flex items-center space-x-2">
//               <GraduationCap className="h-8 w-8 text-blue-600" />
//               <span className="font-bold text-xl text-gray-800">
//                 <span className="text-blue-600">AI</span>Learn
//               </span>
//             </Link>
//           </div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-8">
//             <Link
//               to="/"
//               className="text-gray-700 hover:text-blue-600 transition-colors"
//             >
//               Home
//             </Link>
//             <Link
//               to="/courses"
//               className="text-gray-700 hover:text-blue-600 transition-colors"
//             >
//               Courses
//             </Link>
//             <Link
//               to="/about"
//               className="text-gray-700 hover:text-blue-600 transition-colors"
//             >
//               About
//             </Link>
//             <Link
//               to="/contact"
//               className="text-gray-700 hover:text-blue-600 transition-colors"
//             >
//               Contact
//             </Link>

//             {/* Login Dropdown */}
//             <div className="relative">
//               <button
//                 onClick={() => setDropdownOpen(!dropdownOpen)}
//                 className="flex items-center space-x-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//               >
//                 <span>Login</span>
//                 <ChevronDown
//                   className={`h-4 w-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
//                 />
//               </button>

//               {dropdownOpen && (
//                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-blue-100 py-2">
//                   <Link
//                     to="/login/student"
//                     className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
//                     onClick={() => setDropdownOpen(false)}
//                   >
//                     Student Login
//                   </Link>
//                   <Link
//                     to="/login/instructor"
//                     className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
//                     onClick={() => setDropdownOpen(false)}
//                   >
//                     Instructor Login
//                   </Link>
//                   <Link
//                     to="/login/admin"
//                     className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
//                     onClick={() => setDropdownOpen(false)}
//                   >
//                     Admin Login
//                   </Link>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-gray-700 hover:text-blue-600 focus:outline-none"
//             >
//               {isOpen ? (
//                 <X className="h-6 w-6" />
//               ) : (
//                 <Menu className="h-6 w-6" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isOpen && (
//           <div className="md:hidden pb-4">
//             <Link
//               to="/"
//               className="block py-2 text-gray-700 hover:text-blue-600"
//               onClick={() => setIsOpen(false)}
//             >
//               Home
//             </Link>
//             <Link
//               to="/courses"
//               className="block py-2 text-gray-700 hover:text-blue-600"
//               onClick={() => setIsOpen(false)}
//             >
//               Courses
//             </Link>
//             <Link
//               to="/about"
//               className="block py-2 text-gray-700 hover:text-blue-600"
//               onClick={() => setIsOpen(false)}
//             >
//               About
//             </Link>
//             <Link
//               to="/contact"
//               className="block py-2 text-gray-700 hover:text-blue-600"
//               onClick={() => setIsOpen(false)}
//             >
//               Contact
//             </Link>

//             <div className="pt-2 space-y-2">
//               <Link
//                 to="/login/student"
//                 className="block py-2 text-blue-600 font-medium"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Student Login
//               </Link>
//               <Link
//                 to="/login/instructor"
//                 className="block py-2 text-blue-600 font-medium"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Instructor Login
//               </Link>
//               <Link
//                 to="/login/admin"
//                 className="block py-2 text-blue-600 font-medium"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Admin Login
//               </Link>
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, GraduationCap, ChevronDown, LogOut } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Optional: clear login token
    // localStorage.removeItem("token");

    setDropdownOpen(false);
    setIsOpen(false);
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-lg border-b border-blue-100 fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="font-bold text-xl text-gray-800">
                <span className="text-blue-600">AI</span>Learn
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Home
            </Link>

            <Link
              to="/courses"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Courses
            </Link>

            <Link
              to="/about"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>

            {/* Login Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <span>Login</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-blue-100 py-2">
                  <Link
                    to="/login/student"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Student Login
                  </Link>

                  <Link
                    to="/login/instructor"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Instructor Login
                  </Link>

                  <Link
                    to="/login/admin"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Admin Login
                  </Link>

                  {/* Divider */}
                  <div className="border-t border-gray-200 my-2"></div>

                  {/* Logout Button */}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <Link
              to="/"
              className="block py-2 text-gray-700 hover:text-blue-600"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>

            <Link
              to="/courses"
              className="block py-2 text-gray-700 hover:text-blue-600"
              onClick={() => setIsOpen(false)}
            >
              Courses
            </Link>

            <Link
              to="/about"
              className="block py-2 text-gray-700 hover:text-blue-600"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>

            <Link
              to="/contact"
              className="block py-2 text-gray-700 hover:text-blue-600"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>

            <div className="pt-2 space-y-2">
              <Link
                to="/login/student"
                className="block py-2 text-blue-600 font-medium"
                onClick={() => setIsOpen(false)}
              >
                Student Login
              </Link>

              <Link
                to="/login/instructor"
                className="block py-2 text-blue-600 font-medium"
                onClick={() => setIsOpen(false)}
              >
                Instructor Login
              </Link>

              <Link
                to="/login/admin"
                className="block py-2 text-blue-600 font-medium"
                onClick={() => setIsOpen(false)}
              >
                Admin Login
              </Link>

              {/* Logout Button Mobile */}
              <button
                onClick={handleLogout}
                className="w-full text-left py-2 text-red-600 font-medium flex items-center"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
