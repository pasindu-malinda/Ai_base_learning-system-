// import { Link, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   GraduationCap,
//   Rocket,
//   Brain,
//   Shield,
//   Award,
//   Users,
//   ChevronRight,
//   Star,
//   BookOpen,
//   Zap,
//   TrendingUp,
//   UserPlus,
//   Briefcase,
//   Target,
//   Heart,
//   Code,
//   Palette,
//   Camera,
//   Music,
//   Languages,
//   Sparkles,
//   Clock,
//   CheckCircle,
//   AlertCircle,
// } from "lucide-react";

// const HomePage = () => {
//   const navigate = useNavigate();
//   const [featuredCourses, setFeaturedCourses] = useState([]);
//   const [loadingCourses, setLoadingCourses] = useState(true);
//   const [coursesError, setCoursesError] = useState(null);

//   const features = [
//     {
//       icon: <Brain className="h-8 w-8 text-blue-600" />,
//       title: "AI-Powered Recommendations",
//       description:
//         "Personalized course suggestions based on your interests, performance, and learning style.",
//     },
//     {
//       icon: <Rocket className="h-8 w-8 text-blue-600" />,
//       title: "Smart Learning Paths",
//       description:
//         "Adaptive learning routes that evolve with your progress and identify areas for improvement.",
//     },
//     {
//       icon: <Shield className="h-8 w-8 text-blue-600" />,
//       title: "Secure Payments",
//       description:
//         "Safe and seamless transactions for premium courses with multiple payment options.",
//     },
//     {
//       icon: <Award className="h-8 w-8 text-blue-600" />,
//       title: "Performance Analytics",
//       description:
//         "Detailed insights into your learning journey with AI-generated progress reports.",
//     },
//   ];

//   const stats = [
//     { icon: <Users />, value: "10,000+", label: "Active Students" },
//     { icon: <BookOpen />, value: "500+", label: "Courses" },
//     { icon: <Award />, value: "50+", label: "Expert Instructors" },
//     { icon: <TrendingUp />, value: "95%", label: "Success Rate" },
//   ];

//   const testimonials = [
//     {
//       name: "Sarah Johnson",
//       role: "Computer Science Student",
//       content:
//         "The AI recommendations helped me find courses perfectly matched to my skill level. My learning progress has improved significantly!",
//       rating: 5,
//     },
//     {
//       name: "Michael Chen",
//       role: "Data Science Learner",
//       content:
//         "The personalized learning paths and quiz analysis are game-changers. I love how the platform adapts to my needs.",
//       rating: 5,
//     },
//     {
//       name: "Emily Rodriguez",
//       role: "Web Development Student",
//       content:
//         "As someone new to programming, the smart search and course suggestions made it easy to start my learning journey.",
//       rating: 5,
//     },
//   ];

//   const instructorBenefits = [
//     {
//       icon: <Users className="h-6 w-6 text-blue-600" />,
//       title: "Global Reach",
//       description: "Connect with students from around the world",
//     },
//     {
//       icon: <TrendingUp className="h-6 w-6 text-blue-600" />,
//       title: "Earn More",
//       description: "Competitive revenue sharing model",
//     },
//     {
//       icon: <Brain className="h-6 w-6 text-blue-600" />,
//       title: "AI Analytics",
//       description: "Get insights on student engagement and performance",
//     },
//     {
//       icon: <Award className="h-6 w-6 text-blue-600" />,
//       title: "Get Certified",
//       description: "Receive official recognition for your courses",
//     },
//   ];

//   const getCategoryIcon = (category) => {
//     switch (category) {
//       case "Programming":
//         return <Code className="h-4 w-4" />;
//       case "Design":
//         return <Palette className="h-4 w-4" />;
//       case "Business":
//         return <Briefcase className="h-4 w-4" />;
//       case "Marketing":
//         return <TrendingUp className="h-4 w-4" />;
//       case "Photography":
//         return <Camera className="h-4 w-4" />;
//       case "Music":
//         return <Music className="h-4 w-4" />;
//       case "Language":
//         return <Languages className="h-4 w-4" />;
//       default:
//         return <BookOpen className="h-4 w-4" />;
//     }
//   };

//   const handleViewCourse = (courseId) => {
//     // Check if user is logged in (student token exists)
//     const studentToken = localStorage.getItem("studentToken");
//     if (studentToken) {
//       // If logged in, navigate to course details
//       navigate(`/course/${courseId}`);
//     } else {
//       // If not logged in, redirect to student login page with return URL
//       navigate("/login/student", {
//         state: {
//           from: `/course/${courseId}`,
//           message: "Please login as student to view course details",
//         },
//       });
//     }
//   };

//   const fetchFeaturedCourses = async () => {
//     setLoadingCourses(true);
//     try {
//       const response = await axios.get(
//         "http://localhost:5000/api/students/public-courses",
//       );
//       if (response.data.success) {
//         setFeaturedCourses(response.data.courses.slice(0, 3));
//       }
//     } catch (error) {
//       console.error("Error fetching featured courses:", error);
//       setCoursesError("Unable to load featured courses");
//     } finally {
//       setLoadingCourses(false);
//     }
//   };

//   useEffect(() => {
//     fetchFeaturedCourses();
//   }, []);

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Hero Section */}
//       <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-blue-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid lg:grid-cols-2 gap-12 items-center">
//             <div>
//               <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
//                 Learn Smarter with{" "}
//                 <span className="text-blue-600">AI-Powered</span> Education
//               </h1>
//               <p className="text-xl text-gray-600 mb-8">
//                 Welcome to{" "}
//                 <span className="font-semibold text-blue-600">AILearn</span> -
//                 Your premier online learning platform. Whether you're a student
//                 eager to expand your knowledge or an instructor ready to share
//                 your expertise, we provide the tools and community to help you
//                 succeed.
//               </p>
//               <div className="flex flex-wrap gap-4">
//                 <Link
//                   to="/courses"
//                   className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center"
//                 >
//                   Start Learning
//                   <ChevronRight className="ml-2 h-5 w-5" />
//                 </Link>
//                 <Link
//                   to="/about"
//                   className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center"
//                 >
//                   Join as Instructor
//                   <UserPlus className="ml-2 h-5 w-5" />
//                 </Link>
//               </div>

//               {/* Stats */}
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
//                 {stats.map((stat, index) => (
//                   <div key={index} className="text-center">
//                     <div className="text-blue-600 flex justify-center mb-2">
//                       {stat.icon}
//                     </div>
//                     <div className="font-bold text-2xl text-gray-900">
//                       {stat.value}
//                     </div>
//                     <div className="text-sm text-gray-600">{stat.label}</div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="relative">
//               <img
//                 src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80"
//                 alt="Students learning"
//                 className="rounded-2xl shadow-2xl"
//               />
//               <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg border border-blue-100">
//                 <div className="flex items-center space-x-2">
//                   <Zap className="h-5 w-5 text-blue-600" />
//                   <span className="font-semibold">AI-Powered Learning</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Featured Courses Section */}
//       <section className="py-20 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <div className="flex items-center justify-center gap-2 mb-4">
//               <Sparkles className="h-8 w-8 text-blue-600" />
//               <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
//                 Explore Our{" "}
//                 <span className="text-blue-600">Featured Courses</span>
//               </h2>
//             </div>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Discover popular courses chosen by our community to kickstart your
//               learning journey
//             </p>
//           </div>

//           {loadingCourses ? (
//             <div className="flex justify-center items-center py-12">
//               <div className="text-center">
//                 <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//                 <p className="text-gray-500">Loading featured courses...</p>
//               </div>
//             </div>
//           ) : coursesError ? (
//             <div className="text-center py-12">
//               <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
//               <p className="text-gray-500">{coursesError}</p>
//               <button
//                 onClick={fetchFeaturedCourses}
//                 className="mt-4 text-blue-600 hover:text-blue-700"
//               >
//                 Try Again
//               </button>
//             </div>
//           ) : featuredCourses.length > 0 ? (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {featuredCourses.map((course) => (
//                 <div
//                   key={course._id}
//                   className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
//                 >
//                   <div className="relative h-48 overflow-hidden">
//                     {course.coverPhoto ? (
//                       <img
//                         src={`http://localhost:5000${course.coverPhoto}`}
//                         alt={course.title}
//                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                       />
//                     ) : (
//                       <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
//                         <BookOpen className="h-12 w-12 text-white opacity-50" />
//                       </div>
//                     )}
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
//                     {course.pricingType === "paid" ? (
//                       <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
//                         ${course.price}
//                       </div>
//                     ) : (
//                       <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
//                         Free
//                       </div>
//                     )}
//                     <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-blue-600 flex items-center space-x-1 shadow-lg">
//                       {getCategoryIcon(course.type)}
//                       <span>{course.type}</span>
//                     </div>
//                   </div>
//                   <div className="p-5">
//                     <div className="flex items-center justify-between mb-2">
//                       <div className="flex items-center text-yellow-500">
//                         <Star className="h-4 w-4 fill-current" />
//                         <span className="text-sm text-gray-600 ml-1">4.5</span>
//                       </div>
//                       <div className="flex items-center text-xs text-gray-500">
//                         <Users className="h-3 w-3 mr-1" />
//                         {course.enrolledCount || 0} students
//                       </div>
//                     </div>
//                     <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1 hover:text-blue-600 transition-colors">
//                       {course.title}
//                     </h3>
//                     <p className="text-sm text-gray-600 mb-3 line-clamp-2">
//                       {course.benefits}
//                     </p>
//                     {course.whatStudentsAchieve && (
//                       <div className="mb-3 p-2 bg-blue-50 rounded-lg">
//                         <p className="text-xs text-blue-700 flex items-center">
//                           <Target className="h-3 w-3 mr-1" />
//                           {course.whatStudentsAchieve.substring(0, 60)}...
//                         </p>
//                       </div>
//                     )}
//                     <p className="text-xs text-gray-400 mb-4 flex items-center">
//                       <GraduationCap className="h-3 w-3 mr-1" />
//                       By {course.instructorName}
//                     </p>
//                     <button
//                       onClick={() => handleViewCourse(course._id)}
//                       className="w-full text-center px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all text-sm font-medium shadow-md cursor-pointer"
//                     >
//                       View Course Details
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-12">
//               <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//               <h3 className="text-xl font-semibold text-gray-700 mb-2">
//                 No courses available yet
//               </h3>
//               <p className="text-gray-500">
//                 Check back soon for our latest courses
//               </p>
//             </div>
//           )}

//           <div className="text-center mt-12">
//             <Link
//               to="/courses"
//               className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
//             >
//               View All Courses
//               <ChevronRight className="ml-2 h-5 w-5" />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* For Students Section */}
//       <section className="py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
//               For <span className="text-blue-600">Students</span>
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Unlock your potential with our comprehensive learning platform
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div>
//               <img
//                 src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
//                 alt="Student learning"
//                 className="rounded-2xl shadow-lg"
//               />
//             </div>
//             <div className="space-y-6">
//               <div className="flex items-start space-x-4">
//                 <div className="bg-blue-100 p-3 rounded-lg">
//                   <Target className="h-6 w-6 text-blue-600" />
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-semibold text-gray-900 mb-2">
//                     Personalized Learning Paths
//                   </h3>
//                   <p className="text-gray-600">
//                     Our AI analyzes your skills and goals to create a custom
//                     learning journey just for you.
//                   </p>
//                 </div>
//               </div>
//               <div className="flex items-start space-x-4">
//                 <div className="bg-blue-100 p-3 rounded-lg">
//                   <Star className="h-6 w-6 text-blue-600" />
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-semibold text-gray-900 mb-2">
//                     Expert-Led Courses
//                   </h3>
//                   <p className="text-gray-600">
//                     Learn from industry professionals and top instructors in
//                     various fields.
//                   </p>
//                 </div>
//               </div>
//               <div className="flex items-start space-x-4">
//                 <div className="bg-blue-100 p-3 rounded-lg">
//                   <Award className="h-6 w-6 text-blue-600" />
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-semibold text-gray-900 mb-2">
//                     Earn Certificates
//                   </h3>
//                   <p className="text-gray-600">
//                     Get certified upon course completion and showcase your
//                     achievements.
//                   </p>
//                 </div>
//               </div>
//               <Link
//                 to="/courses"
//                 className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
//               >
//                 Explore Courses
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* For Instructors Section */}
//       <section className="py-20 bg-blue-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
//               For <span className="text-blue-600">Instructors</span>
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Share your knowledge and build your teaching career with us
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div className="order-2 md:order-1">
//               <div className="space-y-6">
//                 {instructorBenefits.map((benefit, index) => (
//                   <div key={index} className="flex items-start space-x-4">
//                     <div className="bg-white p-3 rounded-lg shadow">
//                       {benefit.icon}
//                     </div>
//                     <div>
//                       <h3 className="text-xl font-semibold text-gray-900 mb-2">
//                         {benefit.title}
//                       </h3>
//                       <p className="text-gray-600">{benefit.description}</p>
//                     </div>
//                   </div>
//                 ))}
//                 <Link
//                   to="/about"
//                   className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
//                 >
//                   Join Our Team
//                 </Link>
//               </div>
//             </div>
//             <div className="order-1 md:order-2">
//               <img
//                 src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80"
//                 alt="Instructor teaching"
//                 className="rounded-2xl shadow-lg"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
//               Why Choose <span className="text-blue-600">AILearn</span>
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Discover a smarter way to learn with our AI-driven features
//               designed to enhance your educational journey
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {features.map((feature, index) => (
//               <div
//                 key={index}
//                 className="bg-white p-6 rounded-xl border border-blue-100 hover:shadow-xl transition-shadow"
//               >
//                 <div className="bg-blue-50 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
//                   {feature.icon}
//                 </div>
//                 <h3 className="font-semibold text-xl text-gray-900 mb-2">
//                   {feature.title}
//                 </h3>
//                 <p className="text-gray-600">{feature.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* How It Works */}
//       <section className="py-20 bg-blue-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
//               How <span className="text-blue-600">AILearn</span> Works
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Three simple steps to start your personalized learning journey
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               {
//                 step: "01",
//                 title: "Create Account",
//                 description:
//                   "Sign up as a student or instructor to access your personalized dashboard.",
//               },
//               {
//                 step: "02",
//                 title: "Take Assessment",
//                 description:
//                   "Complete initial quizzes to help our AI understand your skill level and interests.",
//               },
//               {
//                 step: "03",
//                 title: "Start Learning",
//                 description:
//                   "Receive AI-curated course recommendations and begin your personalized learning path.",
//               },
//             ].map((item, index) => (
//               <div key={index} className="text-center">
//                 <div className="bg-blue-600 text-white text-2xl font-bold w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                   {item.step}
//                 </div>
//                 <h3 className="font-semibold text-xl text-gray-900 mb-2">
//                   {item.title}
//                 </h3>
//                 <p className="text-gray-600">{item.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section className="py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
//               What Our <span className="text-blue-600">Community Says</span>
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Join thousands of satisfied learners and instructors who have
//               transformed their education with AILearn
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8">
//             {testimonials.map((testimonial, index) => (
//               <div
//                 key={index}
//                 className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow"
//               >
//                 <div className="flex mb-4">
//                   {[...Array(testimonial.rating)].map((_, i) => (
//                     <Star
//                       key={i}
//                       className="h-5 w-5 text-yellow-400 fill-current"
//                     />
//                   ))}
//                 </div>
//                 <p className="text-gray-600 mb-4">"{testimonial.content}"</p>
//                 <div>
//                   <p className="font-semibold text-gray-900">
//                     {testimonial.name}
//                   </p>
//                   <p className="text-sm text-gray-500">{testimonial.role}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
//         <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
//           <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
//             Ready to Start Your Learning Journey?
//           </h2>
//           <p className="text-xl text-blue-100 mb-8">
//             Join thousands of students already learning with AI-powered
//             personalization
//           </p>
//           <div className="flex flex-wrap gap-4 justify-center">
//             <Link
//               to="/courses"
//               className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center"
//             >
//               Start Learning
//               <ChevronRight className="ml-2 h-5 w-5" />
//             </Link>
//             <Link
//               to="/about"
//               className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors inline-flex items-center"
//             >
//               Become an Instructor
//               <UserPlus className="ml-2 h-5 w-5" />
//             </Link>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default HomePage;

import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import {
  GraduationCap,
  Rocket,
  Brain,
  Shield,
  Award,
  Users,
  ChevronRight,
  Star,
  BookOpen,
  Zap,
  TrendingUp,
  UserPlus,
  Briefcase,
  Target,
  Heart,
  Code,
  Palette,
  Camera,
  Music,
  Languages,
  Sparkles,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const HomePage = () => {
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [coursesError, setCoursesError] = useState(null);

  const features = [
    {
      icon: <Brain className="h-8 w-8 text-blue-600" />,
      title: "AI-Powered Recommendations",
      description:
        "Personalized course suggestions based on your interests, performance, and learning style.",
    },
    {
      icon: <Rocket className="h-8 w-8 text-blue-600" />,
      title: "Smart Learning Paths",
      description:
        "Adaptive learning routes that evolve with your progress and identify areas for improvement.",
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: "Secure Payments",
      description:
        "Safe and seamless transactions for premium courses with multiple payment options.",
    },
    {
      icon: <Award className="h-8 w-8 text-blue-600" />,
      title: "Performance Analytics",
      description:
        "Detailed insights into your learning journey with AI-generated progress reports.",
    },
  ];

  const stats = [
    { icon: <Users />, value: "10,000+", label: "Active Students" },
    { icon: <BookOpen />, value: "500+", label: "Courses" },
    { icon: <Award />, value: "50+", label: "Expert Instructors" },
    { icon: <TrendingUp />, value: "95%", label: "Success Rate" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Computer Science Student",
      content:
        "The AI recommendations helped me find courses perfectly matched to my skill level. My learning progress has improved significantly!",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Data Science Learner",
      content:
        "The personalized learning paths and quiz analysis are game-changers. I love how the platform adapts to my needs.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Web Development Student",
      content:
        "As someone new to programming, the smart search and course suggestions made it easy to start my learning journey.",
      rating: 5,
    },
  ];

  const instructorBenefits = [
    {
      icon: <Users className="h-6 w-6 text-blue-600" />,
      title: "Global Reach",
      description: "Connect with students from around the world",
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-blue-600" />,
      title: "Earn More",
      description: "Competitive revenue sharing model",
    },
    {
      icon: <Brain className="h-6 w-6 text-blue-600" />,
      title: "AI Analytics",
      description: "Get insights on student engagement and performance",
    },
    {
      icon: <Award className="h-6 w-6 text-blue-600" />,
      title: "Get Certified",
      description: "Receive official recognition for your courses",
    },
  ];

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Programming":
        return <Code className="h-4 w-4" />;
      case "Design":
        return <Palette className="h-4 w-4" />;
      case "Business":
        return <Briefcase className="h-4 w-4" />;
      case "Marketing":
        return <TrendingUp className="h-4 w-4" />;
      case "Photography":
        return <Camera className="h-4 w-4" />;
      case "Music":
        return <Music className="h-4 w-4" />;
      case "Language":
        return <Languages className="h-4 w-4" />;
      default:
        return <BookOpen className="h-4 w-4" />;
    }
  };

  const fetchFeaturedCourses = async () => {
    setLoadingCourses(true);
    try {
      const response = await axios.get(
        "http://localhost:5000/api/students/public-courses",
      );
      if (response.data.success) {
        setFeaturedCourses(response.data.courses.slice(0, 3));
      }
    } catch (error) {
      console.error("Error fetching featured courses:", error);
      setCoursesError("Unable to load featured courses");
    } finally {
      setLoadingCourses(false);
    }
  };

  useEffect(() => {
    fetchFeaturedCourses();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Learn Smarter with{" "}
                <span className="text-blue-600">AI-Powered</span> Education
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Welcome to{" "}
                <span className="font-semibold text-blue-600">AILearn</span> -
                Your premier online learning platform. Whether you're a student
                eager to expand your knowledge or an instructor ready to share
                your expertise, we provide the tools and community to help you
                succeed.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/courses"
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center"
                >
                  Start Learning
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/"
                  className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center"
                >
                  Join as Instructor
                  <UserPlus className="ml-2 h-5 w-5" />
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-blue-600 flex justify-center mb-2">
                      {stat.icon}
                    </div>
                    <div className="font-bold text-2xl text-gray-900">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80"
                alt="Students learning"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg border border-blue-100">
                <div className="flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-blue-600" />
                  <span className="font-semibold">AI-Powered Learning</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="h-8 w-8 text-blue-600" />
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Explore Our{" "}
                <span className="text-blue-600">Featured Courses</span>
              </h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover popular courses chosen by our community to kickstart your
              learning journey
            </p>
          </div>

          {loadingCourses ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-500">Loading featured courses...</p>
              </div>
            </div>
          ) : coursesError ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <p className="text-gray-500">{coursesError}</p>
              <button
                onClick={fetchFeaturedCourses}
                className="mt-4 text-blue-600 hover:text-blue-700"
              >
                Try Again
              </button>
            </div>
          ) : featuredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses.map((course) => (
                <div
                  key={course._id}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="relative h-48 overflow-hidden">
                    {course.coverPhoto ? (
                      <img
                        src={`http://localhost:5000${course.coverPhoto}`}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                        <BookOpen className="h-12 w-12 text-white opacity-50" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    {course.pricingType === "paid" ? (
                      <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                        ${course.price}
                      </div>
                    ) : (
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                        Free
                      </div>
                    )}
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-blue-600 flex items-center space-x-1 shadow-lg">
                      {getCategoryIcon(course.type)}
                      <span>{course.type}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center text-yellow-500">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">4.5</span>
                      </div>
                      <div className="flex items-center text-xs text-gray-500">
                        <Users className="h-3 w-3 mr-1" />
                        {course.enrolledCount || 0} students
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1 hover:text-blue-600 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {course.benefits}
                    </p>
                    {course.whatStudentsAchieve && (
                      <div className="mb-3 p-2 bg-blue-50 rounded-lg">
                        <p className="text-xs text-blue-700 flex items-center">
                          <Target className="h-3 w-3 mr-1" />
                          {course.whatStudentsAchieve.substring(0, 60)}...
                        </p>
                      </div>
                    )}
                    <p className="text-xs text-gray-400 mb-4 flex items-center">
                      <GraduationCap className="h-3 w-3 mr-1" />
                      By {course.instructorName}
                    </p>
                    <Link
                      to="/login/student"
                      className="block w-full text-center px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all text-sm font-medium shadow-md"
                    >
                      Login to View Course Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No courses available yet
              </h3>
              <p className="text-gray-500">
                Check back soon for our latest courses
              </p>
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/courses"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              View All Courses
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* For Students Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              For <span className="text-blue-600">Students</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Unlock your potential with our comprehensive learning platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                alt="Student learning"
                className="rounded-2xl shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Target className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Personalized Learning Paths
                  </h3>
                  <p className="text-gray-600">
                    Our AI analyzes your skills and goals to create a custom
                    learning journey just for you.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Star className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Expert-Led Courses
                  </h3>
                  <p className="text-gray-600">
                    Learn from industry professionals and top instructors in
                    various fields.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Award className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Earn Certificates
                  </h3>
                  <p className="text-gray-600">
                    Get certified upon course completion and showcase your
                    achievements.
                  </p>
                </div>
              </div>
              <Link
                to="/courses"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Explore Courses
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* For Instructors Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              For <span className="text-blue-600">Instructors</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Share your knowledge and build your teaching career with us
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="space-y-6">
                {instructorBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-white p-3 rounded-lg shadow">
                      {benefit.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
                <Link
                  to="/about"
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Join Our Team
                </Link>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80"
                alt="Instructor teaching"
                className="rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-blue-600">AILearn</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover a smarter way to learn with our AI-driven features
              designed to enhance your educational journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl border border-blue-100 hover:shadow-xl transition-shadow"
              >
                <div className="bg-blue-50 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-xl text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              How <span className="text-blue-600">AILearn</span> Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Three simple steps to start your personalized learning journey
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Create Account",
                description:
                  "Sign up as a student or instructor to access your personalized dashboard.",
              },
              {
                step: "02",
                title: "Take Assessment",
                description:
                  "Complete initial quizzes to help our AI understand your skill level and interests.",
              },
              {
                step: "03",
                title: "Start Learning",
                description:
                  "Receive AI-curated course recommendations and begin your personalized learning path.",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white text-2xl font-bold w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-xl text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Our <span className="text-blue-600">Community Says</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of satisfied learners and instructors who have
              transformed their education with AILearn
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of students already learning with AI-powered
            personalization
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/courses"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center"
            >
              Start Learning
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/about"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors inline-flex items-center"
            >
              Become an Instructor
              <UserPlus className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
