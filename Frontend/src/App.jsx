// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import HomePage from "./pages/HomePage";
// import StudentAuth from "./pages/StudentAuth";
// import InstructorAuth from "./pages/InstructorAuth";
// import AdminAuth from "./pages/AdminAuth";

// // Instructor Imports
// import InstructorDashboard from "./Instractor/InstructorDashboard";
// import StudentDashboard from "./Student/StudentDashboard";
// import AdminDashboard from "./Admin/AdminDashboard";

// function App() {
//   return (
//     <Router>
//       <div className="flex flex-col min-h-screen">
//         <Navbar />
//         <main className="flex-grow">
//           <Routes>
//             {/* Public Routes */}
//             <Route path="/" element={<HomePage />} />
//             <Route path="/login/student" element={<StudentAuth />} />
//             <Route path="/login/instructor" element={<InstructorAuth />} />
//             <Route path="/login/admin" element={<AdminAuth />} />

//             {/* Instructor Routes */}
//             <Route
//               path="/instructor/dashboard"
//               element={<InstructorDashboard />}
//             />
//             <Route path="/student/dashboard" element={<StudentDashboard />} />

//             <Route path="/admin/auth" element={<AdminAuth />} />
//             <Route path="/admin/dashboard" element={<AdminDashboard />} />
//           </Routes>
//         </main>
//         <Footer />
//       </div>
//     </Router>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import CoursesPage from "./pages/CoursesPage";
import StudentAuth from "./pages/StudentAuth";
import InstructorAuth from "./pages/InstructorAuth";
import AdminAuth from "./pages/AdminAuth";
import ContactPage from "./pages/Contact";

// Instructor Imports
import InstructorDashboard from "./Instractor/InstructorDashboard";
import StudentDashboard from "./Student/StudentDashboard";
import AdminDashboard from "./Admin/AdminDashboard";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/login/student" element={<StudentAuth />} />
            <Route path="/login/instructor" element={<InstructorAuth />} />
            <Route path="/login/admin" element={<AdminAuth />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Instructor Routes */}
            <Route
              path="/instructor/dashboard"
              element={<InstructorDashboard />}
            />
            <Route path="/student/dashboard" element={<StudentDashboard />} />

            <Route path="/admin/auth" element={<AdminAuth />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
