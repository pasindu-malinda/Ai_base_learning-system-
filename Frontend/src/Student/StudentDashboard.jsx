// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import {
//   BookOpen,
//   GraduationCap,
//   LogOut,
//   Menu,
//   X,
//   ChevronRight,
//   Search,
//   DollarSign,
//   Clock,
//   CheckCircle,
//   Star,
//   TrendingUp,
//   User,
//   CreditCard,
//   Award,
//   Target,
//   Zap,
//   Code,
//   Palette,
//   Briefcase,
//   Camera,
//   Music,
//   Languages,
//   FileText,
//   Image,
//   File,
//   Eye,
//   Download,
//   Play,
//   Video,
//   Heart,
//   Share2,
//   Bookmark,
//   Camera as CameraIcon,
//   Calendar,
//   Edit2,
//   Upload,
//   Building2,
//   XCircle,
//   AlertCircle,
//   History,
//   Layers,
//   HelpCircle,
//   ChevronDown,
//   ChevronUp,
//   Lock,
//   Unlock,
//   Trophy,
//   RefreshCw,
//   Sparkles,
//   ArrowRight,
// } from "lucide-react";

// const StudentDashboard = () => {
//   const [student, setStudent] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [activeTab, setActiveTab] = useState("browse");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [selectedCourse, setSelectedCourse] = useState(null);
//   const [showCourseModal, setShowCourseModal] = useState(false);
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [showMaterialsModal, setShowMaterialsModal] = useState(false);
//   const [showVideoPlayerModal, setShowVideoPlayerModal] = useState(false);
//   const [selectedVideo, setSelectedVideo] = useState(null);
//   const [paymentProcessing, setPaymentProcessing] = useState(false);
//   const [myCourses, setMyCourses] = useState([]);
//   const [allCourses, setAllCourses] = useState([]);
//   const [enrolledCourseIds, setEnrolledCourseIds] = useState([]);
//   const [paymentHistory, setPaymentHistory] = useState([]);
//   const [paymentStats, setPaymentStats] = useState({
//     totalSpent: 0,
//     totalCourses: 0,
//   });
//   const [showProfileEditModal, setShowProfileEditModal] = useState(false);
//   const [profileFormData, setProfileFormData] = useState({
//     name: "",
//     educationStatus: "",
//     major: "",
//     interestedCourseType: "All",
//     bio: "",
//   });
//   const [profileImagePreview, setProfileImagePreview] = useState("");
//   const [uploadingImage, setUploadingImage] = useState(false);
//   const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
//   const [passwordData, setPasswordData] = useState({
//     currentPassword: "",
//     newPassword: "",
//     confirmPassword: "",
//   });
//   const [recommendedCourses, setRecommendedCourses] = useState([]);
//   const [courseMaterials, setCourseMaterials] = useState([]);
//   const [currentMaterialCourse, setCurrentMaterialCourse] = useState(null);

//   // AI Search states
//   const [aiSearchQuery, setAiSearchQuery] = useState("");
//   const [aiRecommendations, setAiRecommendations] = useState([]);
//   const [isAiSearching, setIsAiSearching] = useState(false);
//   const [personalizedRecs, setPersonalizedRecs] = useState([]);
//   const [showAISearch, setShowAISearch] = useState(false);
//   const [aiSearchError, setAiSearchError] = useState("");
//   const [aiThinkingMessage, setAiThinkingMessage] = useState("");
//   const [aiResponseMessage, setAiResponseMessage] = useState("");

//   // Course learning states
//   const [selectedLearningCourse, setSelectedLearningCourse] = useState(null);
//   const [showLearningModal, setShowLearningModal] = useState(false);
//   const [expandedSections, setExpandedSections] = useState({});
//   const [showQuizModal, setShowQuizModal] = useState(false);
//   const [currentQuiz, setCurrentQuiz] = useState(null);
//   const [currentSection, setCurrentSection] = useState(null);
//   const [quizAnswers, setQuizAnswers] = useState({});
//   const [quizResult, setQuizResult] = useState(null);
//   const [quizSubmitting, setQuizSubmitting] = useState(false);
//   const [studentProgress, setStudentProgress] = useState({});

//   // Payment request states
//   const [showPaymentRequestModal, setShowPaymentRequestModal] = useState(false);
//   const [selectedPayCourse, setSelectedPayCourse] = useState(null);
//   const [paymentForm, setPaymentForm] = useState({
//     bankName: "",
//     accountName: "",
//     accountNumber: "",
//     transactionId: "",
//   });
//   const [screenshotFile, setScreenshotFile] = useState(null);
//   const [screenshotPreview, setScreenshotPreview] = useState("");
//   const [uploadingScreenshot, setUploadingScreenshot] = useState(false);
//   const [myPaymentRequests, setMyPaymentRequests] = useState([]);
//   const [paymentRequestStats, setPaymentRequestStats] = useState({});
//   const [adminBankDetails, setAdminBankDetails] = useState([]);

//   const navigate = useNavigate();

//   // Category icons mapping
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

//   // Configure axios with token
//   const axiosInstance = axios.create({
//     baseURL: "http://localhost:5000/api",
//   });

//   axiosInstance.interceptors.request.use((config) => {
//     const token = localStorage.getItem("studentToken");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   });

//   // Fetch complete profile
//   const fetchCompleteProfile = async () => {
//     try {
//       const response = await axiosInstance.get("/students/complete-profile");
//       if (response.data.success) {
//         setStudent(response.data.student);
//         setProfileFormData({
//           name: response.data.student.name || "",
//           educationStatus: response.data.student.educationStatus || "",
//           major: response.data.student.major || "",
//           interestedCourseType:
//             response.data.student.interestedCourseType || "All",
//           bio: response.data.student.bio || "",
//         });
//         setProfileImagePreview(
//           response.data.student.profileImage
//             ? `http://localhost:5000${response.data.student.profileImage}`
//             : "",
//         );
//         setEnrolledCourseIds(
//           response.data.student.enrolledCourses?.map((c) => c._id) || [],
//         );
//       }
//     } catch (error) {
//       console.error("Error fetching complete profile:", error);
//     }
//   };

//   // Fetch all published courses
//   const fetchAllCourses = async () => {
//     try {
//       const response = await axiosInstance.get("/students/courses");
//       if (response.data.success) {
//         const publishedCourses = response.data.courses.filter(
//           (c) => c.isPublishedToStudents === true,
//         );
//         setAllCourses(publishedCourses);
//         const shuffled = [...publishedCourses].sort(() => 0.5 - Math.random());
//         setRecommendedCourses(shuffled.slice(0, 3));
//       }
//     } catch (error) {
//       console.error("Error fetching courses:", error);
//     }
//   };

//   // Fetch my enrolled courses
//   const fetchMyCourses = async () => {
//     try {
//       const response = await axiosInstance.get("/students/my-courses");
//       if (response.data.success) {
//         setMyCourses(response.data.courses);
//         for (const course of response.data.courses) {
//           await fetchStudentProgress(course._id);
//         }
//       }
//     } catch (error) {
//       console.error("Error fetching my courses:", error);
//     }
//   };

//   // Fetch student progress for a course
//   const fetchStudentProgress = async (courseId) => {
//     try {
//       const response = await axiosInstance.get(
//         `/students/progress/${courseId}`,
//       );
//       if (response.data.success) {
//         setStudentProgress((prev) => ({
//           ...prev,
//           [courseId]: response.data.progress,
//         }));
//       }
//     } catch (error) {
//       console.error("Error fetching progress:", error);
//     }
//   };

//   // Fetch payment history
//   const fetchPaymentHistory = async () => {
//     try {
//       const response = await axiosInstance.get("/students/payment-history");
//       if (response.data.success) {
//         setPaymentHistory(response.data.payments);
//         setPaymentStats(response.data.stats);
//       }
//     } catch (error) {
//       console.error("Error fetching payment history:", error);
//     }
//   };

//   // Fetch my payment requests
//   const fetchMyPaymentRequests = async () => {
//     try {
//       const response = await axiosInstance.get("/student-payments/my-requests");
//       if (response.data.success) {
//         setMyPaymentRequests(response.data.payments);
//         setPaymentRequestStats(response.data.stats);
//       }
//     } catch (error) {
//       console.error("Error fetching payment requests:", error);
//     }
//   };

//   // Fetch admin bank details
//   const fetchAdminBankDetails = async () => {
//     try {
//       const response = await axiosInstance.get(
//         "/student-payments/bank-details",
//       );
//       if (response.data.success) {
//         setAdminBankDetails(response.data.bankDetails);
//       }
//     } catch (error) {
//       console.error("Error fetching bank details:", error);
//     }
//   };

//   // Fetch AI recommendations with animations
//   const fetchAIRecommendations = async (query) => {
//     if (!query.trim() || query.trim().length < 2) {
//       setAiSearchError("Please enter at least 2 characters for search");
//       return;
//     }

//     setIsAiSearching(true);
//     setAiSearchError("");
//     setShowAISearch(true);
//     setAiRecommendations([]);
//     setAiResponseMessage("");

//     // Animated thinking messages
//     const thinkingMessages = [
//       "🧠 Analyzing your query...",
//       "🔍 Searching our course database...",
//       "🤖 AI is thinking deeply...",
//       "📚 Finding the best matches...",
//       "✨ Almost there...",
//       "🎯 Matching with real-world knowledge...",
//     ];

//     let messageIndex = 0;
//     const interval = setInterval(() => {
//       setAiThinkingMessage(
//         thinkingMessages[messageIndex % thinkingMessages.length],
//       );
//       messageIndex++;
//     }, 800);

//     try {
//       const response = await axiosInstance.get(`/students/ai-search`, {
//         params: { query: query.trim(), limit: 12 },
//       });

//       clearInterval(interval);
//       setAiThinkingMessage("");

//       if (response.data.success) {
//         let recommendations = response.data.recommendations || [];

//         if (recommendations.length > 0) {
//           let courses = [];
//           for (let rec of recommendations) {
//             if (rec.course && rec.course._id) {
//               courses.push({
//                 ...rec.course,
//                 aiScore: rec.score || rec.aiScore || 70,
//                 aiReason:
//                   rec.reason ||
//                   rec.aiReason ||
//                   "AI recommended based on your search",
//                 matchType: rec.match_type || "semantic",
//               });
//             } else if (rec._id) {
//               courses.push({
//                 ...rec,
//                 aiScore: rec.score || rec.aiScore || 70,
//                 aiReason:
//                   rec.reason ||
//                   rec.aiReason ||
//                   "AI recommended based on your search",
//                 matchType: rec.match_type || "semantic",
//               });
//             }
//           }

//           // if (courses.length > 0) {
//           //   setAiRecommendations(courses);
//           //   setAiResponseMessage(
//           //     `🎉 Found ${courses.length} amazing course${courses.length > 1 ? "s" : ""} for you!`,
//           //   );
//           //   setAiSearchError("");
//           // } else {
//           //   setAiRecommendations([]);
//           //   setAiResponseMessage(
//           //     "😅 Hmm... I couldn't find any courses matching your request. Try different keywords like 'programming', 'music', or 'design'!",
//           //   );
//           // }

//           // In fetchAIRecommendations function, update the success messages:
//           if (courses.length > 0) {
//             setAiRecommendations(courses);
//             setAiResponseMessage(
//               `🎉 We found ${courses.length} amazing course${courses.length > 1 ? "s" : ""} for you! Based on your search "${query}", our AI hand-picked these recommendations because they match your learning interests. Each course card below shows you exactly why it was recommended.`,
//             );
//             setAiSearchError("");
//           } else {
//             setAiRecommendations([]);
//             setAiResponseMessage(
//               "😅 Hmm... I searched my entire course database but couldn't find anything matching your request. Try different keywords like 'programming', 'music', or 'design' and I'll find the perfect courses for you!",
//             );
//           }
//         } else {
//           setAiRecommendations([]);
//           const queryLower = query.toLowerCase();
//           if (queryLower.length < 3) {
//             setAiResponseMessage(
//               "🔍 That's a very short search! Try something more specific like 'learn Python', 'music theory', or 'graphic design' to get better results.",
//             );
//           } else if (
//             queryLower.includes("how") ||
//             queryLower.includes("what") ||
//             queryLower.includes("why")
//           ) {
//             setAiResponseMessage(
//               "💡 I see you're asking a question! I'm designed to recommend courses. Try searching for 'web development course', 'data science', or 'photography basics' instead!",
//             );
//           } else {
//             setAiResponseMessage(
//               "🤔 I couldn't find any courses matching that. Try searching for 'programming', 'business', 'design', 'music', 'photography', or 'language' courses!",
//             );
//           }
//         }
//       } else {
//         setAiRecommendations([]);
//         setAiResponseMessage(
//           "😅 Oops! Something went wrong. Please try again with different keywords like 'Java programming', 'digital marketing', or 'photo editing'.",
//         );
//       }
//     } catch (error) {
//       console.error("AI search error:", error);
//       clearInterval(interval);
//       setAiThinkingMessage("");
//       setAiResponseMessage(
//         "🔌 AI service is currently unavailable. Please try again in a few moments, or browse our courses below.",
//       );
//       setAiRecommendations([]);
//     } finally {
//       setIsAiSearching(false);
//     }
//   };

//   // Fetch personalized recommendations
//   const fetchPersonalizedRecommendations = async () => {
//     try {
//       const response = await axiosInstance.get(
//         "/students/personalized-recommendations",
//       );
//       if (response.data.success) {
//         setPersonalizedRecs(response.data.recommendations);
//       }
//     } catch (error) {
//       console.error("Personalized recommendations error:", error);
//     }
//   };

//   // Fetch course materials
//   const fetchCourseMaterials = async (courseId, courseTitle) => {
//     try {
//       const response = await axiosInstance.get(
//         `/students/courses/${courseId}/materials`,
//       );
//       if (response.data.success) {
//         setCourseMaterials(response.data.materials);
//         setCurrentMaterialCourse({ id: courseId, title: courseTitle });
//         setShowMaterialsModal(true);
//       }
//     } catch (error) {
//       console.error("Error fetching materials:", error);
//       alert(error.response?.data?.message || "Error loading materials");
//     }
//   };

//   // Load personalized recommendations on mount
//   useEffect(() => {
//     fetchPersonalizedRecommendations();
//   }, []);

//   // Handle profile image upload
//   const handleProfileImageUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("profileImage", file);

//     setUploadingImage(true);
//     try {
//       const response = await axiosInstance.post(
//         "/students/upload-profile-image",
//         formData,
//         {
//           headers: { "Content-Type": "multipart/form-data" },
//         },
//       );
//       if (response.data.success) {
//         setProfileImagePreview(
//           `http://localhost:5000${response.data.profileImage}`,
//         );
//         alert("Profile image updated successfully!");
//         await fetchCompleteProfile();
//       }
//     } catch (error) {
//       alert(error.response?.data?.message || "Error uploading image");
//     } finally {
//       setUploadingImage(false);
//     }
//   };

//   // Handle complete profile update
//   const handleUpdateCompleteProfile = async () => {
//     try {
//       const response = await axiosInstance.put(
//         "/students/complete-profile",
//         profileFormData,
//       );
//       if (response.data.success) {
//         alert("Profile updated successfully!");
//         setShowProfileEditModal(false);
//         await fetchCompleteProfile();
//         fetchPersonalizedRecommendations();
//       }
//     } catch (error) {
//       alert(error.response?.data?.message || "Error updating profile");
//     }
//   };

//   // Handle payment request submission
//   const handleSubmitPaymentRequest = async () => {
//     if (
//       !paymentForm.bankName ||
//       !paymentForm.accountName ||
//       !paymentForm.accountNumber
//     ) {
//       alert("Please fill in all bank details");
//       return;
//     }

//     try {
//       setPaymentProcessing(true);
//       const response = await axiosInstance.post("/student-payments/initiate", {
//         courseId: selectedPayCourse._id,
//         amount: selectedPayCourse.studentPrice || selectedPayCourse.price || 0,
//         bankName: paymentForm.bankName,
//         accountName: paymentForm.accountName,
//         accountNumber: paymentForm.accountNumber,
//         transactionId: paymentForm.transactionId,
//       });

//       if (response.data.success) {
//         const paymentId = response.data.paymentRequest._id;

//         if (screenshotFile) {
//           const screenshotFormData = new FormData();
//           screenshotFormData.append("screenshot", screenshotFile);
//           await axiosInstance.post(
//             `/student-payments/${paymentId}/screenshot`,
//             screenshotFormData,
//             {
//               headers: { "Content-Type": "multipart/form-data" },
//             },
//           );
//         }

//         alert(
//           "Payment request submitted successfully! Please wait for admin approval.",
//         );
//         setShowPaymentRequestModal(false);
//         setSelectedPayCourse(null);
//         setPaymentForm({
//           bankName: "",
//           accountName: "",
//           accountNumber: "",
//           transactionId: "",
//         });
//         setScreenshotFile(null);
//         setScreenshotPreview("");
//         await fetchMyPaymentRequests();
//       }
//     } catch (error) {
//       console.error("Error submitting payment request:", error);
//       alert(
//         error.response?.data?.message || "Error submitting payment request",
//       );
//     } finally {
//       setPaymentProcessing(false);
//     }
//   };

//   // Handle screenshot upload
//   const handleScreenshotUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setScreenshotFile(file);
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setScreenshotPreview(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   // View material
//   const handleViewMaterial = (material) => {
//     if (material.type === "video") {
//       setSelectedVideo(material);
//       setShowVideoPlayerModal(true);
//     } else if (material.url) {
//       window.open(`http://localhost:5000${material.url}`, "_blank");
//     } else {
//       alert("Preview not available");
//     }
//   };

//   // Download material
//   const handleDownloadMaterial = (material) => {
//     if (material.url) {
//       const link = document.createElement("a");
//       link.href = `http://localhost:5000${material.url}`;
//       link.download = material.name;
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//     } else {
//       alert("Download not available");
//     }
//   };

//   // Change password
//   const handleChangePassword = async () => {
//     if (passwordData.newPassword !== passwordData.confirmPassword) {
//       alert("New passwords do not match");
//       return;
//     }
//     try {
//       const response = await axiosInstance.put("/students/change-password", {
//         currentPassword: passwordData.currentPassword,
//         newPassword: passwordData.newPassword,
//       });
//       if (response.data.success) {
//         alert("Password changed successfully!");
//         setShowChangePasswordModal(false);
//         setPasswordData({
//           currentPassword: "",
//           newPassword: "",
//           confirmPassword: "",
//         });
//       }
//     } catch (error) {
//       alert(error.response?.data?.message || "Error changing password");
//     }
//   };

//   // Open learning modal for a course
//   const handleOpenLearning = (course) => {
//     setSelectedLearningCourse(course);

//     if (course.sections && course.sections.length > 0) {
//       const newExpanded = {};
//       newExpanded[course.sections[0]._id] = true;
//       setExpandedSections(newExpanded);
//     }

//     setShowLearningModal(true);
//   };

//   // Toggle section expansion
//   const toggleSection = (sectionId) => {
//     setExpandedSections((prev) => ({ ...prev, [sectionId]: !prev[sectionId] }));
//   };

//   // Open quiz modal
//   const handleOpenQuiz = (section) => {
//     setCurrentSection(section);
//     setCurrentQuiz(section.quiz);
//     setQuizAnswers({});
//     setQuizResult(null);
//     setShowQuizModal(true);
//   };

//   // Handle answer selection
//   const handleAnswerSelect = (questionIndex, optionIndex) => {
//     setQuizAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
//   };

//   // Handle quiz submission
//   const handleSubmitQuiz = async () => {
//     if (!currentQuiz) return;

//     const totalQuestions = currentQuiz.questions.length;
//     const answeredCount = Object.keys(quizAnswers).length;

//     if (answeredCount !== totalQuestions) {
//       alert(
//         `Please answer all ${totalQuestions} questions before submitting. You have answered ${answeredCount} of ${totalQuestions}.`,
//       );
//       return;
//     }

//     setQuizSubmitting(true);

//     try {
//       let correctCount = 0;
//       const results = currentQuiz.questions.map((question, idx) => {
//         const isCorrect = quizAnswers[idx] === question.correctAnswer;
//         if (isCorrect) correctCount++;
//         return {
//           questionId: idx,
//           selectedOption: quizAnswers[idx],
//           isCorrect,
//           correctAnswer: question.correctAnswer,
//           explanation: question.explanation,
//         };
//       });

//       const percentage = (correctCount / currentQuiz.questions.length) * 100;
//       const passed = percentage >= currentQuiz.passingScore;

//       const answersArray = [];
//       for (let i = 0; i < currentQuiz.questions.length; i++) {
//         answersArray.push(quizAnswers[i] !== undefined ? quizAnswers[i] : -1);
//       }

//       const submitData = {
//         courseId: selectedLearningCourse._id,
//         sectionId: currentSection._id,
//         quizId: currentQuiz._id || "quiz",
//         answers: answersArray,
//         score: correctCount,
//         percentage: percentage,
//         passed: passed,
//       };

//       const response = await axiosInstance.post(
//         "/students/quiz/submit",
//         submitData,
//       );

//       if (response.data.success) {
//         setQuizResult({
//           correctCount,
//           totalQuestions: currentQuiz.questions.length,
//           percentage,
//           passed,
//           passingScore: currentQuiz.passingScore,
//           results,
//         });

//         await fetchStudentProgress(selectedLearningCourse._id);
//         await fetchMyCourses();

//         if (passed) {
//           alert("Congratulations! You passed the quiz!");
//         } else {
//           alert(
//             `You scored ${Math.round(percentage)}%. ${currentQuiz.passingScore}% required to pass. Please review and try again.`,
//           );
//         }
//       } else {
//         alert(response.data.message || "Error submitting quiz");
//       }
//     } catch (error) {
//       console.error("Error saving quiz results:", error);
//       alert(
//         error.response?.data?.message ||
//           "Error submitting quiz. Please try again.",
//       );
//     } finally {
//       setQuizSubmitting(false);
//     }
//   };

//   // Close quiz
//   const handleCloseQuiz = () => {
//     if (quizResult && quizResult.passed) {
//       fetchMyCourses();
//       if (selectedLearningCourse) {
//         fetchStudentProgress(selectedLearningCourse._id);
//       }
//     }
//     setShowQuizModal(false);
//     setCurrentQuiz(null);
//     setCurrentSection(null);
//     setQuizAnswers({});
//     setQuizResult(null);
//   };

//   // Get progress for a course
//   const getCourseProgress = (courseId) => {
//     const progress = studentProgress[courseId];
//     if (progress) {
//       return progress.overallProgress || 0;
//     }
//     return 0;
//   };

//   // Check if section is unlocked
//   const isSectionUnlocked = (course, sectionIndex, progress) => {
//     if (sectionIndex === 0) return true;
//     const prevSection = course.sections[sectionIndex - 1];
//     if (!prevSection) return true;

//     if (prevSection.quiz && progress) {
//       const prevSectionProgress = progress.sections?.find(
//         (s) => s.sectionId === prevSection._id,
//       );
//       if (prevSectionProgress) {
//         return prevSectionProgress.lastQuizPassed === true;
//       }
//       return false;
//     }
//     return true;
//   };

//   // Render legacy materials for courses without sections
//   const renderLegacyMaterials = () => {
//     if (!selectedLearningCourse) return null;

//     const legacyMaterials = selectedLearningCourse.materials || [];

//     if (legacyMaterials.length === 0) {
//       return (
//         <div className="text-center py-12 bg-gray-50 rounded-lg">
//           <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//           <h3 className="text-lg font-medium text-gray-700">
//             No course materials available
//           </h3>
//           <p className="text-gray-500 mt-2">
//             This course doesn't have any materials or sections yet.
//           </p>
//         </div>
//       );
//     }

//     return (
//       <div>
//         <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
//           <FileText className="h-5 w-5 mr-2 text-indigo-600" />
//           Course Materials
//         </h3>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {legacyMaterials.map((material, index) => (
//             <div
//               key={index}
//               className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all bg-white"
//             >
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center space-x-3">
//                   <div className="p-3 bg-indigo-100 rounded-lg">
//                     {material.type === "pdf" && (
//                       <FileText className="h-6 w-6 text-red-500" />
//                     )}
//                     {material.type === "ppt" && (
//                       <FileText className="h-6 w-6 text-orange-500" />
//                     )}
//                     {material.type === "image" && (
//                       <Image className="h-6 w-6 text-green-500" />
//                     )}
//                     {material.type === "video" && (
//                       <Video className="h-6 w-6 text-purple-500" />
//                     )}
//                     {!material.type && (
//                       <File className="h-6 w-6 text-gray-500" />
//                     )}
//                   </div>
//                   <div>
//                     <p className="font-medium text-gray-800">{material.name}</p>
//                     <p className="text-xs text-gray-500 mt-1">
//                       {material.type?.toUpperCase() || "FILE"}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex space-x-2">
//                   {material.url && (
//                     <>
//                       <button
//                         onClick={() => handleViewMaterial(material)}
//                         className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
//                         title="View"
//                       >
//                         <Eye className="h-5 w-5" />
//                       </button>
//                       <button
//                         onClick={() => handleDownloadMaterial(material)}
//                         className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
//                         title="Download"
//                       >
//                         <Download className="h-5 w-5" />
//                       </button>
//                     </>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   };

//   useEffect(() => {
//     const fetchUserData = async () => {
//       try {
//         const token = localStorage.getItem("studentToken");
//         const storedStudent = localStorage.getItem("student");
//         if (!token || !storedStudent) {
//           navigate("/login/student");
//           return;
//         }
//         setStudent(JSON.parse(storedStudent));
//         await Promise.all([
//           fetchCompleteProfile(),
//           fetchAllCourses(),
//           fetchMyCourses(),
//           fetchPaymentHistory(),
//           fetchMyPaymentRequests(),
//           fetchAdminBankDetails(),
//         ]);
//       } catch (error) {
//         console.error("Error:", error);
//         navigate("/login/student");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchUserData();
//   }, [navigate]);

//   const handleLogout = () => {
//     localStorage.removeItem("studentToken");
//     localStorage.removeItem("student");
//     navigate("/login/student");
//   };

//   const handleEnrollCourse = async (course) => {
//     if (course.pricingType === "free") {
//       try {
//         const response = await axiosInstance.post("/students/enroll", {
//           courseId: course._id,
//         });
//         if (response.data.success) {
//           alert("Successfully enrolled in course!");
//           await Promise.all([
//             fetchCompleteProfile(),
//             fetchMyCourses(),
//             fetchAllCourses(),
//           ]);
//         }
//       } catch (error) {
//         alert(error.response?.data?.message || "Error enrolling in course");
//       }
//     } else {
//       setSelectedPayCourse(course);
//       setPaymentForm({
//         bankName: "",
//         accountName: "",
//         accountNumber: "",
//         transactionId: "",
//       });
//       setScreenshotFile(null);
//       setScreenshotPreview("");
//       setShowPaymentRequestModal(true);
//     }
//   };

//   const handleViewCourse = (course) => {
//     setSelectedCourse(course);
//     setShowCourseModal(true);
//   };

//   const getPriceString = (course) => {
//     if (course.pricingType === "free") return "Free";
//     return `$${course.studentPrice || course.price || 0}`;
//   };

//   const getPriceDisplay = (course) => {
//     if (course.pricingType === "free") {
//       return <span className="text-green-600 font-semibold">Free</span>;
//     }
//     const price = course.studentPrice || course.price || 0;
//     return <span className="text-indigo-600 font-semibold">${price}</span>;
//   };

//   const getPaymentStatusBadge = (status) => {
//     switch (status) {
//       case "completed":
//         return (
//           <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-600">
//             Completed
//           </span>
//         );
//       case "approved":
//         return (
//           <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-600">
//             Approved
//           </span>
//         );
//       case "pending":
//         return (
//           <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-600">
//             Pending
//           </span>
//         );
//       case "rejected":
//         return (
//           <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-600">
//             Rejected
//           </span>
//         );
//       default:
//         return (
//           <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
//             Unknown
//           </span>
//         );
//     }
//   };

//   const getFilteredCourses = () => {
//     let filtered = allCourses;
//     if (searchTerm) {
//       filtered = filtered.filter(
//         (course) =>
//           course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           course.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           course.benefits?.toLowerCase().includes(searchTerm.toLowerCase()),
//       );
//     }
//     if (selectedCategory !== "all") {
//       filtered = filtered.filter((course) => course.type === selectedCategory);
//     }
//     return filtered;
//   };

//   const categories = [
//     "all",
//     "Programming",
//     "Design",
//     "Business",
//     "Marketing",
//     "Photography",
//     "Music",
//     "Language",
//   ];

//   const menuItems = [
//     { id: "browse", icon: BookOpen, label: "Browse Courses" },
//     { id: "my-courses", icon: GraduationCap, label: "My Courses" },
//     {
//       id: "payment-requests",
//       icon: CreditCard,
//       label: "My Payments",
//       count: paymentRequestStats.pendingRequests || 0,
//     },
//     { id: "payment-history", icon: History, label: "Payment History" },
//     { id: "profile", icon: User, label: "My Profile" },
//   ];

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-gray-600">Loading dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   const filteredCourses = getFilteredCourses();

//   // Course Card Component for reuse

//   // const CourseCard = ({
//   //   course,
//   //   isEnrolled,
//   //   showScore = false,
//   //   score = 0,
//   //   reason = "",
//   //   learningOutcomes = [],
//   // }) => (
//   //   <div className="bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 group animate-fadeInUp">
//   //     <div className="relative h-52 overflow-hidden">
//   //       {course.coverPhoto ? (
//   //         <img
//   //           src={`http://localhost:5000${course.coverPhoto}`}
//   //           alt={course.title}
//   //           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//   //         />
//   //       ) : (
//   //         <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
//   //           <div className="text-center">
//   //             {getCategoryIcon(course.type)}
//   //             <BookOpen className="h-12 w-12 text-white opacity-50 mx-auto mt-2" />
//   //           </div>
//   //         </div>
//   //       )}
//   //       <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
//   //       {course.pricingType === "paid" && (
//   //         <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
//   //           ${course.studentPrice || course.price || 0}
//   //         </div>
//   //       )}
//   //       {course.pricingType === "free" && (
//   //         <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
//   //           Free
//   //         </div>
//   //       )}
//   //       {isEnrolled && (
//   //         <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg flex items-center space-x-1">
//   //           <CheckCircle className="h-4 w-4" />
//   //           <span>Enrolled</span>
//   //         </div>
//   //       )}
//   //       {showScore && !isEnrolled && score > 0 && (
//   //         <div className="absolute top-4 left-4 bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg flex items-center space-x-1">
//   //           <Zap className="h-3 w-3" />
//   //           <span>{Math.round(score)}% Match</span>
//   //         </div>
//   //       )}
//   //       <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-indigo-600 flex items-center space-x-1 shadow-lg">
//   //         {getCategoryIcon(course.type)}
//   //         <span>{course.type}</span>
//   //       </div>
//   //     </div>
//   //     <div className="p-5">
//   //       <div className="flex items-center justify-between mb-2">
//   //         <div className="flex items-center text-yellow-500">
//   //           <Star className="h-4 w-4 fill-current" />
//   //           <span className="text-sm text-gray-600 ml-1">
//   //             {course.rating || 4.5}
//   //           </span>
//   //         </div>
//   //         {course.sections?.length > 0 && (
//   //           <div className="flex items-center text-xs text-gray-500">
//   //             <Layers className="h-3 w-3 mr-1" />
//   //             {course.sections.length} sections
//   //           </div>
//   //         )}
//   //       </div>
//   //       <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1 hover:text-indigo-600 transition-colors">
//   //         {course.title}
//   //       </h3>
//   //       <p className="text-sm text-gray-600 mb-3 line-clamp-2">
//   //         {course.benefits}
//   //       </p>

//   //       {/* AI Reason - Show for AI results */}
//   //       {reason && !isEnrolled && (
//   //         <div className="mb-3 p-2 bg-indigo-50 rounded-lg border border-indigo-100">
//   //           <p className="text-xs text-indigo-700 flex items-start gap-1">
//   //             <Sparkles className="h-3 w-3 mt-0.5 flex-shrink-0" />
//   //             <span className="font-medium">AI says:</span> {reason}
//   //           </p>
//   //         </div>
//   //       )}

//   //       {/* Learning Outcomes - Show for AI results */}
//   //       {learningOutcomes && learningOutcomes.length > 0 && !isEnrolled && (
//   //         <div className="mb-3">
//   //           <p className="text-xs font-semibold text-gray-700 flex items-center gap-1 mb-1">
//   //             <Target className="h-3 w-3 text-indigo-600" /> What you'll learn:
//   //           </p>
//   //           <ul className="text-xs text-gray-600 space-y-0.5 list-disc list-inside">
//   //             {learningOutcomes.slice(0, 2).map((outcome, idx) => (
//   //               <li key={idx} className="truncate">
//   //                 {outcome.length > 80
//   //                   ? outcome.substring(0, 80) + "…"
//   //                   : outcome}
//   //               </li>
//   //             ))}
//   //             {learningOutcomes.length > 2 && (
//   //               <li className="text-indigo-500 text-xs">
//   //                 +{learningOutcomes.length - 2} more
//   //               </li>
//   //             )}
//   //           </ul>
//   //         </div>
//   //       )}

//   //       <p className="text-xs text-gray-400 mb-4 flex items-center">
//   //         <User className="h-3 w-3 mr-1" />
//   //         By {course.instructorId?.name || "Expert Instructor"}
//   //       </p>
//   //       <div className="flex space-x-2">
//   //         <button
//   //           onClick={() => handleViewCourse(course)}
//   //           className="flex-1 px-4 py-2 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-all text-sm font-medium"
//   //         >
//   //           View Details
//   //         </button>
//   //         {!isEnrolled && (
//   //           <button
//   //             onClick={() => handleEnrollCourse(course)}
//   //             className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all text-sm font-medium shadow-md hover:shadow-lg"
//   //           >
//   //             {course.pricingType === "free" ? "Enroll Now" : "Buy Now"}
//   //           </button>
//   //         )}
//   //         {isEnrolled && (
//   //           <button
//   //             onClick={() => handleOpenLearning(course)}
//   //             className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all text-sm font-medium shadow-md"
//   //           >
//   //             Continue Learning
//   //           </button>
//   //         )}
//   //       </div>
//   //     </div>
//   //   </div>
//   // );

//   // Course Card Component for reuse - UPDATED with better AI message highlighting
//   const CourseCard = ({
//     course,
//     isEnrolled,
//     showScore = false,
//     score = 0,
//     reason = "",
//     learningOutcomes = [],
//   }) => (
//     <div className="bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 group animate-fadeInUp">
//       <div className="relative h-52 overflow-hidden">
//         {course.coverPhoto ? (
//           <img
//             src={`http://localhost:5000${course.coverPhoto}`}
//             alt={course.title}
//             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//           />
//         ) : (
//           <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
//             <div className="text-center">
//               {getCategoryIcon(course.type)}
//               <BookOpen className="h-12 w-12 text-white opacity-50 mx-auto mt-2" />
//             </div>
//           </div>
//         )}
//         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
//         {course.pricingType === "paid" && (
//           <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
//             ${course.studentPrice || course.price || 0}
//           </div>
//         )}
//         {course.pricingType === "free" && (
//           <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
//             Free
//           </div>
//         )}
//         {isEnrolled && (
//           <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg flex items-center space-x-1">
//             <CheckCircle className="h-4 w-4" />
//             <span>Enrolled</span>
//           </div>
//         )}
//         {showScore && !isEnrolled && score > 0 && (
//           <div className="absolute top-4 left-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg flex items-center space-x-1">
//             <Zap className="h-3 w-3" />
//             <span>{Math.round(score)}% Match</span>
//           </div>
//         )}
//         <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-indigo-600 flex items-center space-x-1 shadow-lg">
//           {getCategoryIcon(course.type)}
//           <span>{course.type}</span>
//         </div>
//       </div>
//       <div className="p-5">
//         <div className="flex items-center justify-between mb-2">
//           <div className="flex items-center text-yellow-500">
//             <Star className="h-4 w-4 fill-current" />
//             <span className="text-sm text-gray-600 ml-1">
//               {course.rating || 4.5}
//             </span>
//           </div>
//           {course.sections?.length > 0 && (
//             <div className="flex items-center text-xs text-gray-500">
//               <Layers className="h-3 w-3 mr-1" />
//               {course.sections.length} sections
//             </div>
//           )}
//         </div>
//         <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1 hover:text-indigo-600 transition-colors">
//           {course.title}
//         </h3>
//         <p className="text-sm text-gray-600 mb-3 line-clamp-2">
//           {course.benefits}
//         </p>

//         {/* Enhanced AI Recommendation Message - More Prominent */}
//         {reason && !isEnrolled && (
//           <div className="mb-3 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-l-4 border-indigo-500 shadow-sm">
//             <div className="flex items-start gap-2">
//               <div className="flex-shrink-0">
//                 <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
//                   <Sparkles className="h-3 w-3 text-indigo-600" />
//                 </div>
//               </div>
//               <div className="flex-1">
//                 <p className="text-xs font-semibold text-indigo-700 mb-1 flex items-center gap-1">
//                   🤖 AI RECOMMENDATION
//                 </p>
//                 <p className="text-sm text-gray-700 leading-relaxed">
//                   {reason}
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Alternative AI message style for different context */}
//         {reason && !isEnrolled && score >= 80 && (
//           <div className="mb-3 p-3 bg-green-50 rounded-xl border-l-4 border-green-500 shadow-sm">
//             <div className="flex items-start gap-2">
//               <div className="flex-shrink-0">
//                 <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
//                   <Trophy className="h-3 w-3 text-green-600" />
//                 </div>
//               </div>
//               <div className="flex-1">
//                 <p className="text-xs font-semibold text-green-700 mb-1 flex items-center gap-1">
//                   ⭐ EXCELLENT MATCH
//                 </p>
//                 <p className="text-sm text-gray-700 leading-relaxed">
//                   {reason}
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Learning Outcomes - Show for AI results */}
//         {learningOutcomes && learningOutcomes.length > 0 && !isEnrolled && (
//           <div className="mb-3">
//             <p className="text-xs font-semibold text-gray-700 flex items-center gap-1 mb-2">
//               <Target className="h-3 w-3 text-indigo-600" />
//               <span>What you'll learn in this course:</span>
//             </p>
//             <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside pl-1">
//               {learningOutcomes.slice(0, 2).map((outcome, idx) => (
//                 <li key={idx} className="leading-relaxed">
//                   {outcome.length > 80
//                     ? outcome.substring(0, 80) + "…"
//                     : outcome}
//                 </li>
//               ))}
//               {learningOutcomes.length > 2 && (
//                 <li className="text-indigo-500 text-xs font-medium">
//                   +{learningOutcomes.length - 2} more learning outcomes
//                 </li>
//               )}
//             </ul>
//           </div>
//         )}

//         <p className="text-xs text-gray-400 mb-4 flex items-center">
//           <User className="h-3 w-3 mr-1" />
//           By {course.instructorId?.name || "Expert Instructor"}
//         </p>
//         <div className="flex space-x-2">
//           <button
//             onClick={() => handleViewCourse(course)}
//             className="flex-1 px-4 py-2 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-all text-sm font-medium"
//           >
//             View Details
//           </button>
//           {!isEnrolled && (
//             <button
//               onClick={() => handleEnrollCourse(course)}
//               className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all text-sm font-medium shadow-md hover:shadow-lg"
//             >
//               {course.pricingType === "free" ? "Enroll Now" : "Buy Now"}
//             </button>
//           )}
//           {isEnrolled && (
//             <button
//               onClick={() => handleOpenLearning(course)}
//               className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all text-sm font-medium shadow-md"
//             >
//               Continue Learning
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       <style>{`
//         @keyframes fadeIn {
//           from { opacity: 0; }
//           to { opacity: 1; }
//         }
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//         @keyframes slideUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//         @keyframes shake {
//           0%, 100% { transform: translateX(0); }
//           10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
//           20%, 40%, 60%, 80% { transform: translateX(2px); }
//         }
//         @keyframes progress {
//           0% { transform: translateX(-100%); }
//           100% { transform: translateX(0%); }
//         }
//         @keyframes bounce {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-10px); }
//         }
//         @keyframes pulse {
//           0%, 100% { opacity: 1; }
//           50% { opacity: 0.5; }
//         }
//         @keyframes spin {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }
//         .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
//         .animate-fadeInUp { animation: fadeInUp 0.5s ease-out forwards; opacity: 0; }
//         .animate-slideUp { animation: slideUp 0.4s ease-out; }
//         .animate-shake { animation: shake 0.3s ease-in-out; }
//         .animate-progress { animation: progress 1.5s ease-in-out infinite; }
//         .animate-bounce { animation: bounce 0.5s ease-in-out infinite; }
//         .animate-pulse-slow { animation: pulse 2s ease-in-out infinite; }
//         .animate-spin-slow { animation: spin 3s linear infinite; }
//         .delay-100 { animation-delay: 0.1s; }
//         .delay-200 { animation-delay: 0.2s; }
//         .delay-300 { animation-delay: 0.3s; }
//       `}</style>

//       {/* Sidebar */}
//       <div
//         className={`${sidebarOpen ? "w-64" : "w-20"} bg-gradient-to-b from-indigo-900 to-indigo-800 text-white transition-all duration-300 fixed h-full left-0 top-0 z-30 hidden md:block`}
//       >
//         <div className="p-6">
//           <div className="flex items-center space-x-2 mb-8">
//             <GraduationCap className="h-8 w-8 text-indigo-300" />
//             {sidebarOpen && (
//               <span className="font-bold text-xl">
//                 <span className="text-indigo-300">AI</span>Learn
//               </span>
//             )}
//           </div>
//           <div className="mb-8">
//             <div
//               className={`flex items-center ${sidebarOpen ? "space-x-3 p-3" : "justify-center p-2"} bg-indigo-800/50 rounded-lg`}
//             >
//               <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
//                 <span className="font-bold text-lg">
//                   {student?.name?.charAt(0) || "S"}
//                 </span>
//               </div>
//               {sidebarOpen && (
//                 <div className="overflow-hidden">
//                   <p className="font-semibold truncate">
//                     {student?.name || "Student"}
//                   </p>
//                   <p className="text-xs text-indigo-300 truncate">Learner</p>
//                 </div>
//               )}
//             </div>
//           </div>
//           <nav className="space-y-2">
//             {menuItems.map((item) => (
//               <button
//                 key={item.id}
//                 onClick={() => setActiveTab(item.id)}
//                 className={`w-full flex items-center ${sidebarOpen ? "space-x-3 px-4" : "justify-center px-2"} py-3 rounded-lg transition-colors ${activeTab === item.id ? "bg-indigo-600 text-white" : "text-indigo-100 hover:bg-indigo-800"}`}
//               >
//                 <item.icon className="h-5 w-5 flex-shrink-0" />
//                 {sidebarOpen && <span>{item.label}</span>}
//                 {item.count > 0 && sidebarOpen && (
//                   <span className="ml-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
//                     {item.count}
//                   </span>
//                 )}
//               </button>
//             ))}
//           </nav>
//           <button
//             onClick={handleLogout}
//             className={`absolute bottom-6 left-0 right-0 mx-auto w-[calc(100%-3rem)] flex items-center ${sidebarOpen ? "space-x-3 px-4" : "justify-center px-2"} py-3 text-indigo-100 hover:bg-red-600/20 rounded-lg transition-colors`}
//           >
//             <LogOut className="h-5 w-5 flex-shrink-0" />
//             {sidebarOpen && <span>Logout</span>}
//           </button>
//         </div>
//         <button
//           onClick={() => setSidebarOpen(!sidebarOpen)}
//           className="absolute -right-3 top-20 bg-indigo-600 text-white p-1 rounded-full hidden md:block"
//         >
//           <ChevronRight
//             className={`h-4 w-4 transform transition-transform ${!sidebarOpen && "rotate-180"}`}
//           />
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       <button
//         onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//         className="md:hidden fixed top-4 left-4 z-50 bg-indigo-600 text-white p-2 rounded-lg"
//       >
//         {mobileMenuOpen ? (
//           <X className="h-6 w-6" />
//         ) : (
//           <Menu className="h-6 w-6" />
//         )}
//       </button>
//       {mobileMenuOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
//           onClick={() => setMobileMenuOpen(false)}
//         >
//           <div
//             className="w-64 bg-gradient-to-b from-indigo-900 to-indigo-800 text-white h-full p-6"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex items-center space-x-2 mb-8">
//               <GraduationCap className="h-8 w-8 text-indigo-300" />
//               <span className="font-bold text-xl">
//                 <span className="text-indigo-300">AI</span>Learn
//               </span>
//             </div>
//             <div className="mb-8 p-3 bg-indigo-800/50 rounded-lg">
//               <div className="flex items-center space-x-3">
//                 <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
//                   <span className="font-bold text-lg">
//                     {student?.name?.charAt(0) || "S"}
//                   </span>
//                 </div>
//                 <div>
//                   <p className="font-semibold">{student?.name || "Student"}</p>
//                   <p className="text-xs text-indigo-300">Learner</p>
//                 </div>
//               </div>
//             </div>
//             {menuItems.map((item) => (
//               <button
//                 key={item.id}
//                 onClick={() => {
//                   setActiveTab(item.id);
//                   setMobileMenuOpen(false);
//                 }}
//                 className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 ${activeTab === item.id ? "bg-indigo-600" : "hover:bg-indigo-800"}`}
//               >
//                 <item.icon className="h-5 w-5" />
//                 <span>{item.label}</span>
//               </button>
//             ))}
//             <button
//               onClick={handleLogout}
//               className="w-full flex items-center space-x-3 px-4 py-3 text-indigo-100 hover:bg-red-600/20 rounded-lg mt-8"
//             >
//               <LogOut className="h-5 w-5" />
//               <span>Logout</span>
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Main Content */}
//       <div
//         className={`flex-1 ${sidebarOpen ? "md:ml-64" : "md:ml-20"} transition-all duration-300`}
//       >
//         <header className="bg-white border-b border-indigo-100 p-4 md:p-6 sticky top-0 z-20">
//           <div className="flex justify-between items-center ml-12 md:ml-0">
//             <h1 className="text-xl md:text-2xl font-bold text-gray-800">
//               {activeTab === "browse" && "Browse Courses"}
//               {activeTab === "my-courses" && "My Learning"}
//               {activeTab === "payment-requests" && "My Payment Requests"}
//               {activeTab === "payment-history" && "Payment History"}
//               {activeTab === "profile" && "My Profile"}
//             </h1>
//             {activeTab === "browse" && !showAISearch && (
//               <div className="relative">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//                 <input
//                   type="text"
//                   placeholder="Search courses..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10 pr-4 py-2 border rounded-lg w-64 focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>
//             )}
//           </div>
//         </header>

//         <div className="p-4 md:p-6">
//           {/* Browse Courses Tab */}
//           {activeTab === "browse" && (
//             <>
//               {/* Welcome Hero Section */}
//               <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 mb-8 text-white animate-fadeIn">
//                 <div className="flex flex-col md:flex-row justify-between items-center">
//                   <div>
//                     <h2 className="text-2xl md:text-3xl font-bold mb-2">
//                       Welcome back, {student?.name}!
//                     </h2>
//                     <p className="text-indigo-100 mb-4">
//                       Continue your learning journey with our top courses
//                     </p>
//                     <div className="flex items-center space-x-4">
//                       <div className="flex items-center space-x-2">
//                         <CheckCircle className="h-5 w-5" />
//                         <span>{myCourses.length} Courses Enrolled</span>
//                       </div>
//                       <div className="flex items-center space-x-2">
//                         <Clock className="h-5 w-5" />
//                         <span>15+ Hours Learned</span>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="mt-4 md:mt-0 animate-bounce">
//                     <Award className="h-24 w-24 text-indigo-300 opacity-50" />
//                   </div>
//                 </div>
//               </div>

//               {/* AI Search Section */}
//               <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 mb-8 border border-indigo-100 relative overflow-hidden animate-fadeIn">
//                 <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-200/20 to-purple-200/20 rounded-full blur-3xl -mr-32 -mt-32 animate-pulse-slow"></div>
//                 <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-indigo-200/20 to-purple-200/20 rounded-full blur-3xl -ml-32 -mb-32 animate-pulse-slow"></div>

//                 <div className="relative z-10">
//                   <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
//                     <div className="flex-1">
//                       <div className="flex items-center gap-2 mb-2">
//                         <div className="relative">
//                           <Sparkles className="h-7 w-7 text-indigo-600 animate-pulse" />
//                           <div className="absolute inset-0 bg-indigo-400 rounded-full blur-md opacity-50 animate-ping"></div>
//                         </div>
//                         <h3 className="text-xl font-bold text-gray-800">
//                           AI-Powered Course Search
//                         </h3>
//                         <span className="px-2 py-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs rounded-full animate-pulse">
//                           LIVE
//                         </span>
//                       </div>
//                       <p className="text-gray-600 text-sm">
//                         Describe what you want to learn naturally. Our AI will
//                         find the perfect courses for you.
//                       </p>
//                       <p className="text-gray-500 text-xs mt-1">
//                         Examples: "I need a programming course", "Learn music
//                         for beginners", "Best business courses"
//                       </p>
//                     </div>
//                     <div className="flex-1 w-full">
//                       <div className="flex gap-2">
//                         <div className="relative flex-1">
//                           <Sparkles className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-indigo-400" />
//                           <input
//                             type="text"
//                             placeholder="Ask AI anything about courses..."
//                             value={aiSearchQuery}
//                             onChange={(e) => setAiSearchQuery(e.target.value)}
//                             onKeyPress={(e) =>
//                               e.key === "Enter" &&
//                               fetchAIRecommendations(aiSearchQuery)
//                             }
//                             className="w-full pl-10 pr-4 py-3 border-2 border-indigo-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all bg-white/80 backdrop-blur-sm"
//                             disabled={isAiSearching}
//                           />
//                         </div>
//                         <button
//                           onClick={() => fetchAIRecommendations(aiSearchQuery)}
//                           disabled={!aiSearchQuery.trim() || isAiSearching}
//                           className={`px-6 py-3 rounded-xl transition-all font-medium shadow-md flex items-center gap-2 relative overflow-hidden ${
//                             isAiSearching
//                               ? "bg-indigo-400 cursor-not-allowed"
//                               : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 hover:scale-105"
//                           } text-white`}
//                         >
//                           {isAiSearching ? (
//                             <>
//                               <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 animate-pulse"></div>
//                               <RefreshCw className="h-4 w-4 animate-spin relative z-10" />
//                               <span className="relative z-10">Thinking...</span>
//                             </>
//                           ) : (
//                             <>
//                               <Sparkles className="h-4 w-4" />
//                               <span>Search with AI</span>
//                             </>
//                           )}
//                         </button>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex flex-wrap gap-2 mt-4">
//                     {[
//                       "learn Python for beginners",
//                       "I need a music course",
//                       "best web development course",
//                       "digital marketing basics",
//                       "graphic design tutorial",
//                     ].map((tip, idx) => (
//                       <button
//                         key={idx}
//                         onClick={() => setAiSearchQuery(tip)}
//                         className="px-3 py-1 text-xs bg-white rounded-full text-indigo-600 hover:bg-indigo-100 transition-all shadow-sm hover:shadow-md hover:scale-105 transform duration-200"
//                       >
//                         {tip.includes("Python") && "🐍"}{" "}
//                         {tip.includes("music") && "🎵"} {tip}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* AI Search Results
//               {showAISearch && (
//                 <div className="mb-8 animate-fadeIn">
//                   <div className="flex items-center justify-between mb-4">
//                     <div>
//                       <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
//                         <Sparkles className="h-5 w-5 text-indigo-600" />
//                         AI Recommendations
//                         {aiSearchQuery && (
//                           <span className="text-sm font-normal text-gray-500">
//                             for "{aiSearchQuery}"
//                           </span>
//                         )}
//                       </h2>
//                       {(aiRecommendations?.length > 0 || aiResponseMessage) && (
//                         <p className="text-sm text-gray-500 mt-1">
//                           {aiResponseMessage ||
//                             `Found ${aiRecommendations?.length || 0} courses`}
//                         </p>
//                       )}
//                     </div>
//                     <button
//                       onClick={() => {
//                         setShowAISearch(false);
//                         setAiSearchQuery("");
//                         setAiRecommendations([]);
//                         setAiSearchError("");
//                         setAiResponseMessage("");
//                       }}
//                       className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-all flex items-center gap-2"
//                     >
//                       <X className="h-4 w-4" />
//                       Clear Results
//                     </button>
//                   </div>

//                   {isAiSearching && (
//                     <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-12 border-2 border-indigo-200 animate-fadeIn">
//                       <div className="flex flex-col items-center justify-center space-y-6">
//                         <div className="relative">
//                           <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center animate-bounce">
//                             <Sparkles className="h-12 w-12 text-white animate-pulse" />
//                           </div>
//                           <div className="absolute inset-0 bg-indigo-400 rounded-full blur-xl opacity-30 animate-ping"></div>
//                           <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-spin-slow">
//                             <span className="text-sm">⚡</span>
//                           </div>
//                         </div>
//                         <div className="text-center">
//                           <div className="flex items-center gap-2 justify-center mb-2">
//                             <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></div>
//                             <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse delay-100"></div>
//                             <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse delay-200"></div>
//                           </div>
//                           <p className="text-lg font-medium text-indigo-700">
//                             {aiThinkingMessage || "🧠 AI is thinking..."}
//                           </p>
//                           <p className="text-sm text-gray-500 mt-2">
//                             Analyzing your request with real-world
//                             understanding...
//                           </p>
//                         </div>
//                         <div className="w-64 h-1 bg-indigo-100 rounded-full overflow-hidden">
//                           <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-progress"></div>
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {!isAiSearching &&
//                     aiResponseMessage &&
//                     !aiSearchError &&
//                     aiRecommendations.length === 0 && (
//                       <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200 animate-slideUp">
//                         <div className="flex items-start gap-4">
//                           <div className="text-4xl animate-bounce">🤖</div>
//                           <div>
//                             <h3 className="font-semibold text-gray-800 mb-1">
//                               AI Assistant Says:
//                             </h3>
//                             <p className="text-gray-700">{aiResponseMessage}</p>
//                             <button
//                               onClick={() => {
//                                 setShowAISearch(false);
//                                 setAiSearchQuery("");
//                               }}
//                               className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all text-sm"
//                             >
//                               Browse All Courses
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     )}

//                   {aiSearchError && (
//                     <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 animate-shake">
//                       <p className="text-red-700 text-sm flex items-center gap-2">
//                         <AlertCircle className="h-4 w-4" />
//                         {aiSearchError}
//                       </p>
//                     </div>
//                   )}

//                   {!isAiSearching &&
//                     aiRecommendations &&
//                     aiRecommendations.length > 0 && (
//                       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slideUp">
//                         {aiRecommendations.map((course, idx) => {
//                           if (!course || !course._id) return null;
//                           const isEnrolled = enrolledCourseIds.includes(
//                             course._id,
//                           );
//                           return (
//                             <div
//                               key={course._id}
//                               className="animate-fadeInUp"
//                               style={{ animationDelay: `${idx * 0.1}s` }}
//                             >
//                               <CourseCard
//                                 course={course}
//                                 isEnrolled={isEnrolled}
//                                 showScore={true}
//                                 score={course.aiScore || 70}
//                                 reason={course.aiReason}
//                                 learningOutcomes={
//                                   course.learning_outcomes || []
//                                 }
//                               />
//                             </div>
//                           );
//                         })}
//                       </div>
//                     )}
//                 </div>
//               )} */}

//               {/* AI Search Results */}
//               {showAISearch && (
//                 <div className="mb-8 animate-fadeIn">
//                   <div className="flex items-center justify-between mb-4">
//                     <div>
//                       <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
//                         <Sparkles className="h-5 w-5 text-indigo-600" />
//                         AI Recommendations
//                         {aiSearchQuery && (
//                           <span className="text-sm font-normal text-gray-500">
//                             for "{aiSearchQuery}"
//                           </span>
//                         )}
//                       </h2>
//                       {(aiRecommendations?.length > 0 || aiResponseMessage) && (
//                         <div className="mt-2">
//                           <p className="text-sm text-gray-600">
//                             {aiResponseMessage ||
//                               `Found ${aiRecommendations?.length || 0} courses`}
//                           </p>
//                           {aiRecommendations?.length > 0 && (
//                             <p className="text-xs text-indigo-600 mt-1 flex items-center gap-1">
//                               <Sparkles className="h-3 w-3" />
//                               Based on your search, our AI selected these
//                               courses because they match your learning goals
//                             </p>
//                           )}
//                         </div>
//                       )}
//                     </div>
//                     <button
//                       onClick={() => {
//                         setShowAISearch(false);
//                         setAiSearchQuery("");
//                         setAiRecommendations([]);
//                         setAiSearchError("");
//                         setAiResponseMessage("");
//                       }}
//                       className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-all flex items-center gap-2"
//                     >
//                       <X className="h-4 w-4" />
//                       Clear Results
//                     </button>
//                   </div>

//                   {/* Animated Loading State */}
//                   {isAiSearching && (
//                     <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-12 border-2 border-indigo-200 animate-fadeIn">
//                       <div className="flex flex-col items-center justify-center space-y-6">
//                         <div className="relative">
//                           <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center animate-bounce">
//                             <Sparkles className="h-12 w-12 text-white animate-pulse" />
//                           </div>
//                           <div className="absolute inset-0 bg-indigo-400 rounded-full blur-xl opacity-30 animate-ping"></div>
//                           <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-spin-slow">
//                             <span className="text-sm">⚡</span>
//                           </div>
//                         </div>
//                         <div className="text-center">
//                           <div className="flex items-center gap-2 justify-center mb-2">
//                             <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></div>
//                             <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse delay-100"></div>
//                             <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse delay-200"></div>
//                           </div>
//                           <p className="text-lg font-medium text-indigo-700">
//                             {aiThinkingMessage || "🧠 AI is thinking..."}
//                           </p>
//                           <p className="text-sm text-gray-500 mt-2">
//                             Analyzing your request with real-world
//                             understanding...
//                           </p>
//                         </div>
//                         <div className="w-64 h-1 bg-indigo-100 rounded-full overflow-hidden">
//                           <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-progress"></div>
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {/* AI Smart Response Message - No Results Found */}
//                   {!isAiSearching &&
//                     aiResponseMessage &&
//                     !aiSearchError &&
//                     aiRecommendations.length === 0 && (
//                       <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200 animate-slideUp">
//                         <div className="flex items-start gap-4">
//                           <div className="text-4xl animate-bounce">🤖</div>
//                           <div className="flex-1">
//                             <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
//                               <Sparkles className="h-4 w-4 text-indigo-600" />
//                               AI Assistant Says:
//                             </h3>
//                             <p className="text-gray-700 leading-relaxed">
//                               {aiResponseMessage}
//                             </p>
//                             <div className="flex gap-3 mt-4">
//                               <button
//                                 onClick={() => {
//                                   setShowAISearch(false);
//                                   setAiSearchQuery("");
//                                 }}
//                                 className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all text-sm"
//                               >
//                                 Browse All Courses
//                               </button>
//                               <button
//                                 onClick={() => {
//                                   setAiSearchQuery("");
//                                   setShowAISearch(false);
//                                 }}
//                                 className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all text-sm"
//                               >
//                                 Try Another Search
//                               </button>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     )}

//                   {/* Error Message */}
//                   {aiSearchError && (
//                     <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 animate-shake">
//                       <p className="text-red-700 text-sm flex items-center gap-2">
//                         <AlertCircle className="h-4 w-4" />
//                         {aiSearchError}
//                       </p>
//                     </div>
//                   )}

//                   {/* Course Results Grid with Enhanced AI Messages */}
//                   {!isAiSearching &&
//                     aiRecommendations &&
//                     aiRecommendations.length > 0 && (
//                       <>
//                         {/* Recommendation Summary Banner */}
//                         <div className="mb-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200">
//                           <div className="flex items-start gap-3">
//                             <div className="flex-shrink-0">
//                               <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
//                                 <Sparkles className="h-5 w-5 text-indigo-600" />
//                               </div>
//                             </div>
//                             <div className="flex-1">
//                               <h3 className="font-semibold text-gray-800 mb-1">
//                                 Why these courses?
//                               </h3>
//                               <p className="text-sm text-gray-600">
//                                 Our AI analyzed your search
//                                 <span className="font-medium text-indigo-600">
//                                   {" "}
//                                   "{aiSearchQuery}"
//                                 </span>
//                                 and found these {aiRecommendations.length}{" "}
//                                 course{aiRecommendations.length > 1 ? "s" : ""}{" "}
//                                 that best match your learning interests. Each
//                                 recommendation includes an AI-generated
//                                 explanation of why it's relevant to you.
//                               </p>
//                             </div>
//                           </div>
//                         </div>

//                         {/* Course Cards Grid */}
//                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slideUp">
//                           {aiRecommendations.map((course, idx) => {
//                             if (!course || !course._id) return null;
//                             const isEnrolled = enrolledCourseIds.includes(
//                               course._id,
//                             );
//                             return (
//                               <div
//                                 key={course._id}
//                                 className="animate-fadeInUp"
//                                 style={{ animationDelay: `${idx * 0.1}s` }}
//                               >
//                                 <CourseCard
//                                   course={course}
//                                   isEnrolled={isEnrolled}
//                                   showScore={true}
//                                   score={course.aiScore || 70}
//                                   reason={course.aiReason}
//                                   learningOutcomes={
//                                     course.learning_outcomes || []
//                                   }
//                                 />
//                               </div>
//                             );
//                           })}
//                         </div>

//                         {/* Feedback Section */}
//                         <div className="mt-8 p-4 bg-gray-50 rounded-xl text-center">
//                           <p className="text-xs text-gray-500">
//                             🤖 These recommendations were generated by AI based
//                             on your search query. Not finding what you're
//                             looking for? Try being more specific or browse all
//                             courses below.
//                           </p>
//                         </div>
//                       </>
//                     )}
//                 </div>
//               )}

//               {/* Personalized Recommendations */}
//               {personalizedRecs.length > 0 && !showAISearch && (
//                 <div className="mb-8 animate-fadeInUp">
//                   <div className="flex items-center mb-4">
//                     <User className="h-5 w-5 text-indigo-600 mr-2" />
//                     <h2 className="text-xl font-bold text-gray-800">
//                       Recommended For You
//                     </h2>
//                     <span className="ml-2 text-xs text-gray-400">
//                       Based on your profile
//                     </span>
//                   </div>
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                     {personalizedRecs.slice(0, 3).map((course, idx) => (
//                       <div
//                         key={course._id}
//                         className="animate-fadeInUp"
//                         style={{ animationDelay: `${idx * 0.1}s` }}
//                       >
//                         <CourseCard
//                           course={course}
//                           isEnrolled={enrolledCourseIds.includes(course._id)}
//                         />
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {/* Category Filters */}
//               {!showAISearch && (
//                 <div className="flex flex-wrap gap-2 mb-6 animate-fadeInUp">
//                   {categories.map((cat) => (
//                     <button
//                       key={cat}
//                       onClick={() => setSelectedCategory(cat)}
//                       className={`px-4 py-2 rounded-lg capitalize transition-all flex items-center space-x-2 hover:scale-105 ${
//                         selectedCategory === cat
//                           ? "bg-indigo-600 text-white shadow-lg"
//                           : "bg-white text-gray-600 hover:bg-gray-50 border border-indigo-100"
//                       }`}
//                     >
//                       {cat !== "all" && getCategoryIcon(cat)}
//                       <span>{cat === "all" ? "All Categories" : cat}</span>
//                     </button>
//                   ))}
//                 </div>
//               )}

//               {/* All Courses Grid */}
//               {!showAISearch && (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {filteredCourses.map((course, idx) => (
//                     <div
//                       key={course._id}
//                       className="animate-fadeInUp"
//                       style={{ animationDelay: `${idx * 0.05}s` }}
//                     >
//                       <CourseCard
//                         course={course}
//                         isEnrolled={enrolledCourseIds.includes(course._id)}
//                       />
//                     </div>
//                   ))}
//                 </div>
//               )}

//               {!showAISearch && filteredCourses.length === 0 && (
//                 <div className="text-center py-12 bg-white rounded-xl border border-indigo-100 animate-fadeIn">
//                   <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//                   <h3 className="text-lg font-medium text-gray-900">
//                     No courses found
//                   </h3>
//                   <p className="text-gray-500">
//                     No published courses available yet. Please check back later.
//                   </p>
//                 </div>
//               )}
//             </>
//           )}

//           {/* My Courses Tab */}
//           {activeTab === "my-courses" && (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {myCourses.map((course, idx) => {
//                 const progress = getCourseProgress(course._id);
//                 return (
//                   <div
//                     key={course._id}
//                     className="bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 group animate-fadeInUp"
//                     style={{ animationDelay: `${idx * 0.1}s` }}
//                   >
//                     <div className="relative h-44 overflow-hidden">
//                       {course.coverPhoto ? (
//                         <img
//                           src={`http://localhost:5000${course.coverPhoto}`}
//                           alt={course.title}
//                           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                         />
//                       ) : (
//                         <div className="w-full h-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
//                           <BookOpen className="h-12 w-12 text-white opacity-50" />
//                         </div>
//                       )}
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
//                       <div className="absolute top-4 right-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center space-x-1 shadow-lg">
//                         <CheckCircle className="h-3 w-3" />
//                         <span>Enrolled</span>
//                       </div>
//                       <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-indigo-600 flex items-center space-x-1 shadow-lg">
//                         {getCategoryIcon(course.type)}
//                         <span>{course.type}</span>
//                       </div>
//                     </div>
//                     <div className="p-5">
//                       <div className="flex items-center justify-between mb-2">
//                         <h3 className="text-lg font-bold text-gray-800 line-clamp-1">
//                           {course.title}
//                         </h3>
//                         {course.sections?.length > 0 && (
//                           <div className="flex items-center text-xs text-gray-500">
//                             <Layers className="h-3 w-3 mr-1" />
//                             {course.sections.length} sections
//                           </div>
//                         )}
//                       </div>
//                       <p className="text-sm text-gray-600 mb-3 line-clamp-2">
//                         {course.benefits}
//                       </p>
//                       <div className="mb-3">
//                         <div className="flex justify-between text-xs mb-1">
//                           <span>Progress</span>
//                           <span>{Math.round(progress)}%</span>
//                         </div>
//                         <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
//                           <div
//                             className="h-full bg-indigo-600 rounded-full transition-all duration-500"
//                             style={{ width: `${progress}%` }}
//                           ></div>
//                         </div>
//                       </div>
//                       <div className="flex space-x-2">
//                         <button
//                           onClick={() => handleOpenLearning(course)}
//                           className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all text-sm font-medium shadow-md"
//                         >
//                           Continue Learning
//                         </button>
//                         <button
//                           onClick={() =>
//                             fetchCourseMaterials(course._id, course.title)
//                           }
//                           className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all text-sm font-medium shadow-md"
//                           title="View Materials"
//                         >
//                           <FileText className="h-4 w-4" />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//               {myCourses.length === 0 && (
//                 <div className="text-center py-12 bg-white rounded-xl border border-indigo-100 animate-fadeIn">
//                   <GraduationCap className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//                   <h3 className="text-lg font-medium text-gray-900">
//                     No courses enrolled yet
//                   </h3>
//                   <p className="text-gray-500">
//                     Browse courses and start your learning journey
//                   </p>
//                   <button
//                     onClick={() => setActiveTab("browse")}
//                     className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all"
//                   >
//                     Browse Courses
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Payment Requests Tab */}
//           {activeTab === "payment-requests" && (
//             <div className="animate-fadeIn">
//               <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//                 <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white transform hover:scale-105 transition-all">
//                   <p className="text-sm opacity-90">Total Requests</p>
//                   <p className="text-2xl font-bold">
//                     {paymentRequestStats.totalRequests || 0}
//                   </p>
//                 </div>
//                 <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-4 text-white transform hover:scale-105 transition-all">
//                   <p className="text-sm opacity-90">Pending</p>
//                   <p className="text-2xl font-bold">
//                     {paymentRequestStats.pendingRequests || 0}
//                   </p>
//                 </div>
//                 <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white transform hover:scale-105 transition-all">
//                   <p className="text-sm opacity-90">Completed</p>
//                   <p className="text-2xl font-bold">
//                     {paymentRequestStats.completedRequests || 0}
//                   </p>
//                 </div>
//                 <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 text-white transform hover:scale-105 transition-all">
//                   <p className="text-sm opacity-90">Total Amount</p>
//                   <p className="text-2xl font-bold">
//                     ${paymentRequestStats.totalAmount || 0}
//                   </p>
//                 </div>
//               </div>
//               <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
//                 <div className="p-6 border-b">
//                   <h2 className="text-lg font-semibold">My Payment Requests</h2>
//                 </div>
//                 <div className="overflow-x-auto">
//                   <table className="w-full">
//                     <thead className="bg-gray-50">
//                       <tr>
//                         <th className="p-4 text-left">Date</th>
//                         <th className="p-4 text-left">Course</th>
//                         <th className="p-4 text-left">Amount</th>
//                         <th className="p-4 text-left">Bank</th>
//                         <th className="p-4 text-left">Status</th>
//                         <th className="p-4 text-left">Actions</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {myPaymentRequests.map((payment) => (
//                         <tr
//                           key={payment._id}
//                           className="border-b hover:bg-gray-50 transition-colors"
//                         >
//                           <td className="p-4">
//                             {new Date(payment.createdAt).toLocaleDateString()}
//                           </td>
//                           <td className="p-4 font-medium">
//                             {payment.courseId?.title}
//                           </td>
//                           <td className="p-4 font-semibold text-green-600">
//                             ${payment.amount}
//                           </td>
//                           <td className="p-4">{payment.bankName}</td>
//                           <td className="p-4">
//                             {getPaymentStatusBadge(payment.status)}
//                           </td>
//                           <td className="p-4">
//                             {payment.status === "pending" &&
//                               payment.screenshotUrl && (
//                                 <button
//                                   onClick={() =>
//                                     window.open(
//                                       `http://localhost:5000${payment.screenshotUrl}`,
//                                       "_blank",
//                                     )
//                                   }
//                                   className="text-blue-600 text-sm hover:underline"
//                                 >
//                                   View Screenshot
//                                 </button>
//                               )}
//                           </td>
//                         </tr>
//                       ))}
//                       {myPaymentRequests.length === 0 && (
//                         <tr>
//                           <td
//                             colSpan="6"
//                             className="text-center py-8 text-gray-500"
//                           >
//                             No payment requests found
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Payment History Tab */}
//           {activeTab === "payment-history" && (
//             <div className="animate-fadeIn">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//                 <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white transform hover:scale-105 transition-all">
//                   <p className="text-sm opacity-90">Total Spent</p>
//                   <p className="text-2xl font-bold">
//                     ${paymentStats.totalSpent}
//                   </p>
//                 </div>
//                 <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white transform hover:scale-105 transition-all">
//                   <p className="text-sm opacity-90">Courses Purchased</p>
//                   <p className="text-2xl font-bold">
//                     {paymentStats.totalCourses}
//                   </p>
//                 </div>
//               </div>
//               <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
//                 <div className="p-6 border-b">
//                   <h2 className="text-lg font-semibold">Payment History</h2>
//                 </div>
//                 <div className="overflow-x-auto">
//                   <table className="w-full">
//                     <thead className="bg-gray-50">
//                       <tr>
//                         <th className="p-4 text-left">Date</th>
//                         <th className="p-4 text-left">Course</th>
//                         <th className="p-4 text-left">Amount</th>
//                         <th className="p-4 text-left">Status</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {paymentHistory.map((payment) => (
//                         <tr
//                           key={payment._id}
//                           className="border-b hover:bg-gray-50 transition-colors"
//                         >
//                           <td className="p-4">
//                             {new Date(payment.createdAt).toLocaleDateString()}
//                           </td>
//                           <td className="p-4 font-medium">
//                             {payment.courseId?.title}
//                           </td>
//                           <td className="p-4 font-semibold text-green-600">
//                             ${payment.amount}
//                           </td>
//                           <td className="p-4">
//                             <span className="px-2 py-1 text-xs bg-green-100 text-green-600 rounded-full">
//                               Completed
//                             </span>
//                           </td>
//                         </tr>
//                       ))}
//                       {paymentHistory.length === 0 && (
//                         <tr>
//                           <td
//                             colSpan="4"
//                             className="text-center py-8 text-gray-500"
//                           >
//                             No payment history found
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Profile Tab */}
//           {activeTab === "profile" && (
//             <div className="max-w-3xl mx-auto animate-fadeInUp">
//               <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
//                 <div className="relative h-32 bg-gradient-to-r from-indigo-600 to-purple-600">
//                   <button
//                     onClick={() => setShowProfileEditModal(true)}
//                     className="absolute bottom-4 right-4 bg-white text-indigo-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-all shadow-md z-10 cursor-pointer"
//                   >
//                     <Edit2 className="h-4 w-4 inline mr-1" /> Edit Profile
//                   </button>
//                 </div>
//                 <div className="relative px-6">
//                   <div className="flex justify-center -mt-12 mb-4">
//                     <div className="relative group">
//                       <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg bg-indigo-100">
//                         {profileImagePreview ? (
//                           <img
//                             src={profileImagePreview}
//                             alt="Profile"
//                             className="w-full h-full object-cover"
//                           />
//                         ) : (
//                           <div className="w-full h-full flex items-center justify-center">
//                             <span className="text-3xl font-bold text-indigo-600">
//                               {student?.name?.charAt(0)}
//                             </span>
//                           </div>
//                         )}
//                       </div>
//                       <label className="absolute bottom-0 right-0 bg-indigo-600 text-white p-1.5 rounded-full cursor-pointer hover:bg-indigo-700 transition-colors shadow-md z-10">
//                         <CameraIcon className="h-3 w-3" />
//                         <input
//                           type="file"
//                           accept="image/*"
//                           onChange={handleProfileImageUpload}
//                           className="hidden"
//                           disabled={uploadingImage}
//                         />
//                       </label>
//                       {uploadingImage && (
//                         <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
//                           <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//                 <div className="px-6 pb-6">
//                   <div className="text-center mb-6">
//                     <h2 className="text-2xl font-bold text-gray-800">
//                       {student?.name}
//                     </h2>
//                     <p className="text-gray-500">{student?.email}</p>
//                     <span className="inline-block mt-2 px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm">
//                       Student
//                     </span>
//                   </div>
//                   <div className="grid grid-cols-2 gap-4 mb-6">
//                     <div className="text-center p-4 bg-gray-50 rounded-lg">
//                       <BookOpen className="h-6 w-6 text-indigo-600 mx-auto mb-2" />
//                       <p className="text-2xl font-bold text-gray-800">
//                         {myCourses.length}
//                       </p>
//                       <p className="text-sm text-gray-500">Courses Enrolled</p>
//                     </div>
//                     <div className="text-center p-4 bg-gray-50 rounded-lg">
//                       <Clock className="h-6 w-6 text-indigo-600 mx-auto mb-2" />
//                       <p className="text-2xl font-bold text-gray-800">15</p>
//                       <p className="text-sm text-gray-500">Hours Learned</p>
//                     </div>
//                   </div>
//                   <div className="border-t pt-4 space-y-3">
//                     {student?.educationStatus && (
//                       <div className="flex items-start space-x-3">
//                         <GraduationCap className="h-5 w-5 text-indigo-600 mt-0.5" />
//                         <div>
//                           <p className="text-sm font-medium text-gray-700">
//                             Education Status
//                           </p>
//                           <p className="text-sm text-gray-600">
//                             {student.educationStatus}
//                           </p>
//                         </div>
//                       </div>
//                     )}
//                     {student?.major && (
//                       <div className="flex items-start space-x-3">
//                         <Target className="h-5 w-5 text-indigo-600 mt-0.5" />
//                         <div>
//                           <p className="text-sm font-medium text-gray-700">
//                             Major/Field of Study
//                           </p>
//                           <p className="text-sm text-gray-600">
//                             {student.major}
//                           </p>
//                         </div>
//                       </div>
//                     )}
//                     {student?.interestedCourseType && (
//                       <div className="flex items-start space-x-3">
//                         <Zap className="h-5 w-5 text-indigo-600 mt-0.5" />
//                         <div>
//                           <p className="text-sm font-medium text-gray-700">
//                             Interested In
//                           </p>
//                           <p className="text-sm text-gray-600">
//                             {student.interestedCourseType}
//                           </p>
//                         </div>
//                       </div>
//                     )}
//                     {student?.bio && (
//                       <div className="flex items-start space-x-3">
//                         <FileText className="h-5 w-5 text-indigo-600 mt-0.5" />
//                         <div>
//                           <p className="text-sm font-medium text-gray-700">
//                             Bio
//                           </p>
//                           <p className="text-sm text-gray-600">{student.bio}</p>
//                         </div>
//                       </div>
//                     )}
//                     <div className="flex items-start space-x-3">
//                       <Calendar className="h-5 w-5 text-indigo-600 mt-0.5" />
//                       <div>
//                         <p className="text-sm font-medium text-gray-700">
//                           Member Since
//                         </p>
//                         <p className="text-sm text-gray-600">
//                           {new Date(student?.createdAt).toLocaleDateString()}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Course Details Modal */}
//       {showCourseModal && selectedCourse && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
//           <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="relative h-64 overflow-hidden">
//               {selectedCourse.coverPhoto ? (
//                 <img
//                   src={`http://localhost:5000${selectedCourse.coverPhoto}`}
//                   alt={selectedCourse.title}
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="w-full h-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
//                   <BookOpen className="h-16 w-16 text-white opacity-50" />
//                 </div>
//               )}
//               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
//               <button
//                 onClick={() => {
//                   setShowCourseModal(false);
//                   setSelectedCourse(null);
//                 }}
//                 className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
//               >
//                 <X className="h-5 w-5" />
//               </button>
//               <div className="absolute bottom-6 left-6">
//                 <h2 className="text-3xl font-bold text-white mb-2">
//                   {selectedCourse.title}
//                 </h2>
//                 <div className="flex items-center space-x-3">
//                   <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm flex items-center space-x-1">
//                     {getCategoryIcon(selectedCourse.type)}{" "}
//                     <span>{selectedCourse.type}</span>
//                   </span>
//                   {selectedCourse.pricingType === "paid" ? (
//                     <span className="px-3 py-1 bg-yellow-500 text-white rounded-full text-sm font-semibold">
//                       $
//                       {selectedCourse.studentPrice || selectedCourse.price || 0}
//                     </span>
//                   ) : (
//                     <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm font-semibold">
//                       Free
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </div>
//             <div className="p-6 space-y-4">
//               {selectedCourse.ageLimit && (
//                 <p className="text-sm text-gray-500">
//                   Age: {selectedCourse.ageLimit}
//                 </p>
//               )}
//               <div>
//                 <h3 className="font-semibold text-gray-800 mb-2">
//                   Description
//                 </h3>
//                 <p className="text-gray-700 whitespace-pre-wrap">
//                   {selectedCourse.benefits}
//                 </p>
//               </div>
//               {selectedCourse.whatStudentsAchieve && (
//                 <div className="bg-blue-50 p-4 rounded-lg">
//                   <h3 className="font-semibold text-blue-800 mb-2 flex items-center">
//                     <Target className="h-4 w-4 mr-2" /> What You'll Learn
//                   </h3>
//                   <p className="text-blue-700 whitespace-pre-wrap">
//                     {selectedCourse.whatStudentsAchieve}
//                   </p>
//                 </div>
//               )}
//               {selectedCourse.sections &&
//                 selectedCourse.sections.length > 0 && (
//                   <div>
//                     <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
//                       <Layers className="h-4 w-4 mr-2 text-indigo-600" /> Course
//                       Content ({selectedCourse.sections.length} sections)
//                     </h3>
//                     <div className="space-y-2">
//                       {selectedCourse.sections.map((section, idx) => (
//                         <div
//                           key={idx}
//                           className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
//                         >
//                           <div>
//                             <p className="font-medium">
//                               {idx + 1}. {section.title}
//                             </p>
//                             <p className="text-xs text-gray-500">
//                               {section.materials?.length || 0} materials
//                             </p>
//                           </div>
//                           {section.quiz && (
//                             <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
//                               Has Quiz
//                             </span>
//                           )}
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               <div className="border-t pt-4">
//                 <p className="text-sm text-gray-500">
//                   Instructor:{" "}
//                   {selectedCourse.instructorId?.name || "Expert Instructor"}
//                 </p>
//                 <p className="text-sm text-gray-500">
//                   Students Enrolled:{" "}
//                   {selectedCourse.enrolledStudents?.length || 0}
//                 </p>
//               </div>
//             </div>
//             <div className="p-6 border-t flex justify-end space-x-3">
//               <button
//                 onClick={() => {
//                   setShowCourseModal(false);
//                   setSelectedCourse(null);
//                 }}
//                 className="px-4 py-2 border rounded-lg"
//               >
//                 Close
//               </button>
//               {!enrolledCourseIds.includes(selectedCourse._id) && (
//                 <button
//                   onClick={() => {
//                     setShowCourseModal(false);
//                     handleEnrollCourse(selectedCourse);
//                   }}
//                   className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
//                 >
//                   {selectedCourse.pricingType === "free"
//                     ? "Enroll Now"
//                     : `Buy $${selectedCourse.studentPrice || selectedCourse.price || 0}`}
//                 </button>
//               )}
//               {enrolledCourseIds.includes(selectedCourse._id) && (
//                 <button
//                   onClick={() => {
//                     setShowCourseModal(false);
//                     handleOpenLearning(selectedCourse);
//                   }}
//                   className="px-6 py-2 bg-green-600 text-white rounded-lg"
//                 >
//                   Start Learning
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Learning Modal */}
//       {showLearningModal && selectedLearningCourse && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="sticky top-0 bg-white z-10 p-4 border-b flex justify-between items-center">
//               <div>
//                 <h2 className="text-xl font-bold text-gray-800">
//                   {selectedLearningCourse.title}
//                 </h2>
//                 <p className="text-sm text-gray-500">
//                   {selectedLearningCourse.sections?.length > 0
//                     ? "Course Content"
//                     : "Course Materials"}
//                 </p>
//               </div>
//               <button
//                 onClick={() => {
//                   setShowLearningModal(false);
//                   setSelectedLearningCourse(null);
//                 }}
//                 className="text-gray-400 hover:text-gray-600"
//               >
//                 <X className="h-6 w-6" />
//               </button>
//             </div>
//             <div className="p-6">
//               {selectedLearningCourse.sections &&
//               selectedLearningCourse.sections.length > 0 ? (
//                 <div className="space-y-4">
//                   {selectedLearningCourse.sections.map((section, idx) => {
//                     const progress =
//                       studentProgress[selectedLearningCourse._id];
//                     const isUnlocked = isSectionUnlocked(
//                       selectedLearningCourse,
//                       idx,
//                       progress,
//                     );
//                     const sectionProgress = progress?.sections?.find(
//                       (s) => s.sectionId === section._id,
//                     );
//                     const isCompleted = sectionProgress?.isCompleted || false;
//                     const quizPassed = sectionProgress?.lastQuizPassed || false;
//                     return (
//                       <div
//                         key={section._id}
//                         className="border rounded-lg overflow-hidden"
//                       >
//                         <div
//                           className={`p-4 flex justify-between items-center cursor-pointer ${!isUnlocked ? "bg-gray-100 opacity-75" : "bg-gray-50 hover:bg-gray-100"}`}
//                           onClick={() =>
//                             isUnlocked && toggleSection(section._id)
//                           }
//                         >
//                           <div className="flex items-center space-x-3">
//                             <div
//                               className={`w-8 h-8 rounded-full flex items-center justify-center ${isCompleted ? "bg-green-500 text-white" : isUnlocked ? "bg-indigo-100 text-indigo-600" : "bg-gray-300 text-gray-500"}`}
//                             >
//                               {isCompleted ? (
//                                 <CheckCircle className="h-4 w-4" />
//                               ) : (
//                                 idx + 1
//                               )}
//                             </div>
//                             <div>
//                               <h3 className="font-semibold text-gray-800">
//                                 {section.title}
//                               </h3>
//                               {section.description && (
//                                 <p className="text-sm text-gray-500">
//                                   {section.description}
//                                 </p>
//                               )}
//                             </div>
//                           </div>
//                           <div className="flex items-center space-x-3">
//                             {section.materials?.length > 0 && (
//                               <span className="text-xs text-gray-500">
//                                 {section.materials.length} materials
//                               </span>
//                             )}
//                             {section.quiz && (
//                               <span
//                                 className={`text-xs px-2 py-1 rounded-full ${quizPassed ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"}`}
//                               >
//                                 {quizPassed ? "Quiz Passed" : "Quiz Available"}
//                               </span>
//                             )}
//                             {!isUnlocked && (
//                               <Lock className="h-4 w-4 text-gray-400" />
//                             )}
//                             {expandedSections[section._id] ? (
//                               <ChevronUp className="h-5 w-5 text-gray-400" />
//                             ) : (
//                               <ChevronDown className="h-5 w-5 text-gray-400" />
//                             )}
//                           </div>
//                         </div>
//                         {expandedSections[section._id] && isUnlocked && (
//                           <div className="p-4 border-t space-y-4">
//                             {section.materials &&
//                               section.materials.length > 0 && (
//                                 <div>
//                                   <h4 className="font-medium text-gray-700 mb-2">
//                                     Materials
//                                   </h4>
//                                   <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                                     {section.materials.map((material, mIdx) => (
//                                       <div
//                                         key={mIdx}
//                                         className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
//                                       >
//                                         <div className="flex items-center space-x-2">
//                                           {material.type === "pdf" && (
//                                             <FileText className="h-4 w-4 text-red-500" />
//                                           )}
//                                           {material.type === "ppt" && (
//                                             <FileText className="h-4 w-4 text-orange-500" />
//                                           )}
//                                           {material.type === "image" && (
//                                             <Image className="h-4 w-4 text-green-500" />
//                                           )}
//                                           {material.type === "video" && (
//                                             <Video className="h-4 w-4 text-purple-500" />
//                                           )}
//                                           <span className="text-sm">
//                                             {material.name}
//                                           </span>
//                                         </div>
//                                         <button
//                                           onClick={() =>
//                                             handleViewMaterial(material)
//                                           }
//                                           className="px-2 py-1 bg-indigo-600 text-white rounded text-xs hover:bg-indigo-700"
//                                         >
//                                           View
//                                         </button>
//                                       </div>
//                                     ))}
//                                   </div>
//                                 </div>
//                               )}
//                             {section.quiz && !quizPassed && (
//                               <div className="bg-yellow-50 rounded-lg p-4">
//                                 <div className="flex justify-between items-center">
//                                   <div>
//                                     <h4 className="font-semibold text-yellow-800 flex items-center">
//                                       <HelpCircle className="h-4 w-4 mr-1" />{" "}
//                                       {section.quiz.title}
//                                     </h4>
//                                     <p className="text-sm text-yellow-700">
//                                       {section.quiz.description}
//                                     </p>
//                                     <p className="text-xs text-yellow-600 mt-1">
//                                       Passing Score: {section.quiz.passingScore}
//                                       % | Questions:{" "}
//                                       {section.quiz.questions?.length || 0}
//                                     </p>
//                                   </div>
//                                   <button
//                                     onClick={() => handleOpenQuiz(section)}
//                                     className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 text-sm"
//                                   >
//                                     Take Quiz
//                                   </button>
//                                 </div>
//                               </div>
//                             )}
//                             {section.quiz && quizPassed && (
//                               <div className="bg-green-50 rounded-lg p-4">
//                                 <div className="flex justify-between items-center">
//                                   <div>
//                                     <h4 className="font-semibold text-green-800 flex items-center">
//                                       <CheckCircle className="h-4 w-4 mr-1" />{" "}
//                                       {section.quiz.title}
//                                     </h4>
//                                     <p className="text-sm text-green-700">
//                                       You have successfully completed this quiz!
//                                     </p>
//                                   </div>
//                                   <Trophy className="h-8 w-8 text-green-500" />
//                                 </div>
//                               </div>
//                             )}
//                           </div>
//                         )}
//                         {!isUnlocked && (
//                           <div className="p-4 border-t bg-gray-50">
//                             <p className="text-sm text-gray-500 flex items-center">
//                               <Lock className="h-4 w-4 mr-2" /> Complete the
//                               previous section's quiz to unlock this section.
//                             </p>
//                           </div>
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               ) : (
//                 renderLegacyMaterials()
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Quiz Modal */}
//       {showQuizModal && currentQuiz && currentSection && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="sticky top-0 bg-white z-10 p-4 border-b">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <h2 className="text-xl font-bold text-gray-800">
//                     {currentQuiz.title}
//                   </h2>
//                   <p className="text-sm text-gray-500">
//                     {currentSection.title}
//                   </p>
//                 </div>
//                 <button
//                   onClick={handleCloseQuiz}
//                   className="text-gray-400 hover:text-gray-600"
//                 >
//                   <X className="h-6 w-6" />
//                 </button>
//               </div>
//             </div>
//             {!quizResult ? (
//               <div className="p-6 space-y-6">
//                 <div className="bg-blue-50 p-3 rounded-lg">
//                   <p className="text-sm text-blue-700">
//                     Passing Score: {currentQuiz.passingScore}% | Total
//                     Questions: {currentQuiz.questions.length}
//                   </p>
//                   {currentQuiz.timeLimit > 0 && (
//                     <p className="text-sm text-blue-700">
//                       Time Limit: {currentQuiz.timeLimit} minutes
//                     </p>
//                   )}
//                 </div>
//                 {currentQuiz.questions.map((question, qIdx) => (
//                   <div key={qIdx} className="border rounded-lg p-4">
//                     <p className="font-medium text-gray-800 mb-3">
//                       {qIdx + 1}. {question.questionText}
//                     </p>
//                     <div className="space-y-2 ml-4">
//                       {question.options.map((option, optIdx) => (
//                         <label
//                           key={optIdx}
//                           className="flex items-center space-x-3 cursor-pointer p-2 rounded-lg hover:bg-gray-50"
//                         >
//                           <input
//                             type="radio"
//                             name={`question_${qIdx}`}
//                             value={optIdx}
//                             checked={quizAnswers[qIdx] === optIdx}
//                             onChange={() => handleAnswerSelect(qIdx, optIdx)}
//                             className="h-4 w-4 text-indigo-600"
//                           />
//                           <span className="text-gray-700">
//                             {String.fromCharCode(65 + optIdx)}. {option}
//                           </span>
//                         </label>
//                       ))}
//                     </div>
//                   </div>
//                 ))}
//                 <div className="flex justify-end">
//                   <button
//                     onClick={handleSubmitQuiz}
//                     disabled={quizSubmitting}
//                     className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center space-x-2"
//                   >
//                     {quizSubmitting ? (
//                       <>
//                         <RefreshCw className="h-4 w-4 animate-spin" />
//                         <span>Submitting...</span>
//                       </>
//                     ) : (
//                       <>
//                         <CheckCircle className="h-4 w-4" />
//                         <span>Submit Quiz</span>
//                       </>
//                     )}
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               <div className="p-6">
//                 <div
//                   className={`rounded-lg p-6 text-center ${quizResult.passed ? "bg-green-50" : "bg-red-50"}`}
//                 >
//                   {quizResult.passed ? (
//                     <Trophy className="h-16 w-16 text-green-500 mx-auto mb-4" />
//                   ) : (
//                     <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
//                   )}
//                   <h3
//                     className={`text-2xl font-bold ${quizResult.passed ? "text-green-700" : "text-red-700"}`}
//                   >
//                     {quizResult.passed
//                       ? "Congratulations! You Passed!"
//                       : "Not This Time!"}
//                   </h3>
//                   <p className="mt-2 text-gray-600">
//                     You scored {quizResult.correctCount} out of{" "}
//                     {quizResult.totalQuestions} (
//                     {Math.round(quizResult.percentage)}%)
//                   </p>
//                   <p className="text-sm">
//                     Passing score required: {quizResult.passingScore}%
//                   </p>
//                   {!quizResult.passed && (
//                     <p className="text-sm text-red-600 mt-2">
//                       Please review the material and try again.
//                     </p>
//                   )}
//                 </div>
//                 <div className="mt-6">
//                   <h4 className="font-semibold text-gray-800 mb-3">
//                     Review Answers
//                   </h4>
//                   <div className="space-y-3">
//                     {quizResult.results.map((result, idx) => (
//                       <div
//                         key={idx}
//                         className={`border rounded-lg p-3 ${result.isCorrect ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}
//                       >
//                         <p className="font-medium text-gray-800">
//                           {idx + 1}. {currentQuiz.questions[idx].questionText}
//                         </p>
//                         <p className="text-sm mt-1">
//                           Your answer:{" "}
//                           {String.fromCharCode(65 + result.selectedOption)}.{" "}
//                           {
//                             currentQuiz.questions[idx].options[
//                               result.selectedOption
//                             ]
//                           }
//                         </p>
//                         {!result.isCorrect && (
//                           <p className="text-sm text-green-600 mt-1">
//                             Correct answer:{" "}
//                             {String.fromCharCode(65 + result.correctAnswer)}.{" "}
//                             {
//                               currentQuiz.questions[idx].options[
//                                 result.correctAnswer
//                               ]
//                             }
//                           </p>
//                         )}
//                         {result.explanation && (
//                           <p className="text-xs text-gray-500 mt-1">
//                             Explanation: {result.explanation}
//                           </p>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//                 <div className="flex justify-end mt-6">
//                   <button
//                     onClick={handleCloseQuiz}
//                     className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
//                   >
//                     Continue Learning
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       )}

//       {/* Materials Modal */}
//       {showMaterialsModal && currentMaterialCourse && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="p-6 border-b border-gray-200">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <h2 className="text-2xl font-bold text-gray-800">
//                     Course Materials
//                   </h2>
//                   <p className="text-sm text-gray-500 mt-1">
//                     {currentMaterialCourse.title}
//                   </p>
//                 </div>
//                 <button
//                   onClick={() => {
//                     setShowMaterialsModal(false);
//                     setCourseMaterials([]);
//                     setCurrentMaterialCourse(null);
//                   }}
//                   className="text-gray-400 hover:text-gray-600"
//                 >
//                   <X className="h-6 w-6" />
//                 </button>
//               </div>
//             </div>
//             <div className="p-6">
//               {courseMaterials.length === 0 ? (
//                 <div className="text-center py-12">
//                   <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//                   <h3 className="text-lg font-medium text-gray-900">
//                     No materials available
//                   </h3>
//                   <p className="text-gray-500 mt-2">
//                     This course doesn't have any materials yet.
//                   </p>
//                 </div>
//               ) : (
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   {courseMaterials.map((material, index) => (
//                     <div
//                       key={index}
//                       className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all"
//                     >
//                       <div className="flex items-start justify-between">
//                         <div className="flex items-center space-x-3">
//                           <div className="p-3 bg-indigo-100 rounded-lg">
//                             {material.type === "pdf" && (
//                               <FileText className="h-6 w-6 text-red-500" />
//                             )}
//                             {material.type === "ppt" && (
//                               <FileText className="h-6 w-6 text-orange-500" />
//                             )}
//                             {material.type === "image" && (
//                               <Image className="h-6 w-6 text-green-500" />
//                             )}
//                             {material.type === "video" && (
//                               <Video className="h-6 w-6 text-purple-500" />
//                             )}
//                             {!material.type && (
//                               <File className="h-6 w-6 text-gray-500" />
//                             )}
//                           </div>
//                           <div>
//                             <p className="font-medium text-gray-800">
//                               {material.name}
//                             </p>
//                             <p className="text-xs text-gray-500 mt-1">
//                               {material.type?.toUpperCase() || "FILE"}
//                             </p>
//                           </div>
//                         </div>
//                         <div className="flex space-x-2">
//                           {material.url && (
//                             <>
//                               <button
//                                 onClick={() => handleViewMaterial(material)}
//                                 className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
//                                 title="View"
//                               >
//                                 <Eye className="h-4 w-4" />
//                               </button>
//                               <button
//                                 onClick={() => handleDownloadMaterial(material)}
//                                 className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
//                                 title="Download"
//                               >
//                                 <Download className="h-4 w-4" />
//                               </button>
//                             </>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//             <div className="p-6 border-t border-gray-200 flex justify-end">
//               <button
//                 onClick={() => {
//                   setShowMaterialsModal(false);
//                   setCourseMaterials([]);
//                   setCurrentMaterialCourse(null);
//                 }}
//                 className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Video Player Modal */}
//       {showVideoPlayerModal && selectedVideo && (
//         <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
//           <div className="relative w-full max-w-4xl">
//             <button
//               onClick={() => {
//                 setShowVideoPlayerModal(false);
//                 setSelectedVideo(null);
//               }}
//               className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
//             >
//               <X className="h-8 w-8" />
//             </button>
//             <div className="bg-black rounded-xl overflow-hidden">
//               <video
//                 controls
//                 autoPlay
//                 className="w-full"
//                 controlsList="nodownload"
//               >
//                 <source src={`http://localhost:5000${selectedVideo.url}`} />
//               </video>
//             </div>
//             <div className="mt-4 text-white">
//               <h3 className="text-lg font-semibold">{selectedVideo.name}</h3>
//               <p className="text-sm text-gray-400">
//                 {selectedVideo.type?.toUpperCase()} Video
//               </p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Payment Request Modal */}
//       {showPaymentRequestModal && selectedPayCourse && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
//             <div className="p-6 border-b">
//               <div className="flex justify-between items-center">
//                 <h2 className="text-xl font-bold">Complete Payment</h2>
//                 <button
//                   onClick={() => setShowPaymentRequestModal(false)}
//                   className="text-gray-400 hover:text-gray-600"
//                 >
//                   <X className="h-6 w-6" />
//                 </button>
//               </div>
//               <p className="text-sm text-gray-500 mt-1">
//                 Course: {selectedPayCourse.title}
//               </p>
//               <p className="text-lg font-bold text-indigo-600 mt-2">
//                 Amount: $
//                 {selectedPayCourse.studentPrice || selectedPayCourse.price || 0}
//               </p>
//             </div>
//             <div className="p-6 space-y-4">
//               {adminBankDetails.length > 0 && (
//                 <div className="bg-blue-50 p-4 rounded-lg">
//                   <h3 className="font-semibold text-blue-800 mb-2 flex items-center">
//                     <Building2 className="h-4 w-4 mr-2" /> Bank Transfer Details
//                   </h3>
//                   {adminBankDetails.map((bank, idx) => (
//                     <div key={idx} className="mt-2 p-2 bg-white rounded">
//                       <p>
//                         <span className="font-medium">Bank:</span>{" "}
//                         {bank.bankName}
//                       </p>
//                       <p>
//                         <span className="font-medium">Account Name:</span>{" "}
//                         {bank.accountName}
//                       </p>
//                       <p>
//                         <span className="font-medium">Account Number:</span>{" "}
//                         {bank.accountNumber}
//                       </p>
//                       <p>
//                         <span className="font-medium">Branch:</span>{" "}
//                         {bank.branch}
//                       </p>
//                       {bank.ifscCode && (
//                         <p>
//                           <span className="font-medium">IFSC Code:</span>{" "}
//                           {bank.ifscCode}
//                         </p>
//                       )}
//                       {bank.instructions && (
//                         <p className="text-sm mt-2 text-blue-600">
//                           {bank.instructions}
//                         </p>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               )}
//               <div className="border-t pt-4">
//                 <h3 className="font-semibold text-gray-800 mb-3">
//                   Your Bank Details for Verification
//                 </h3>
//                 <div className="space-y-3">
//                   <input
//                     type="text"
//                     placeholder="Bank Name *"
//                     value={paymentForm.bankName}
//                     onChange={(e) =>
//                       setPaymentForm({
//                         ...paymentForm,
//                         bankName: e.target.value,
//                       })
//                     }
//                     className="w-full px-4 py-2 border rounded-lg"
//                   />
//                   <input
//                     type="text"
//                     placeholder="Account Holder Name *"
//                     value={paymentForm.accountName}
//                     onChange={(e) =>
//                       setPaymentForm({
//                         ...paymentForm,
//                         accountName: e.target.value,
//                       })
//                     }
//                     className="w-full px-4 py-2 border rounded-lg"
//                   />
//                   <input
//                     type="text"
//                     placeholder="Account Number *"
//                     value={paymentForm.accountNumber}
//                     onChange={(e) =>
//                       setPaymentForm({
//                         ...paymentForm,
//                         accountNumber: e.target.value,
//                       })
//                     }
//                     className="w-full px-4 py-2 border rounded-lg"
//                   />
//                   <input
//                     type="text"
//                     placeholder="Transaction ID / Reference Number"
//                     value={paymentForm.transactionId}
//                     onChange={(e) =>
//                       setPaymentForm({
//                         ...paymentForm,
//                         transactionId: e.target.value,
//                       })
//                     }
//                     className="w-full px-4 py-2 border rounded-lg"
//                   />
//                 </div>
//               </div>
//               <div className="border-t pt-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Payment Screenshot (Optional)
//                 </label>
//                 <div className="flex items-center space-x-4">
//                   {screenshotPreview ? (
//                     <div className="relative w-24 h-24 rounded-lg overflow-hidden border">
//                       <img
//                         src={screenshotPreview}
//                         alt="Screenshot preview"
//                         className="w-full h-full object-cover"
//                       />
//                       <button
//                         onClick={() => {
//                           setScreenshotFile(null);
//                           setScreenshotPreview("");
//                         }}
//                         className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-0.5"
//                       >
//                         <X className="h-3 w-3" />
//                       </button>
//                     </div>
//                   ) : (
//                     <label className="flex flex-col items-center justify-center w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-indigo-500">
//                       <Upload className="h-6 w-6 text-gray-400" />
//                       <span className="text-xs text-gray-500 mt-1">Upload</span>
//                       <input
//                         type="file"
//                         accept="image/*"
//                         onChange={handleScreenshotUpload}
//                         className="hidden"
//                       />
//                     </label>
//                   )}
//                   <p className="text-xs text-gray-500">
//                     Upload payment screenshot for faster verification
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <div className="p-6 border-t flex justify-end space-x-3">
//               <button
//                 onClick={() => setShowPaymentRequestModal(false)}
//                 className="px-4 py-2 border rounded-lg"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSubmitPaymentRequest}
//                 disabled={paymentProcessing}
//                 className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
//               >
//                 {paymentProcessing ? "Submitting..." : "Submit Payment Request"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit Profile Modal */}
//       {showProfileEditModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
//             <div className="p-6 border-b">
//               <div className="flex justify-between items-center">
//                 <h2 className="text-xl font-bold">Edit Profile</h2>
//                 <button
//                   onClick={() => setShowProfileEditModal(false)}
//                   className="text-gray-400 hover:text-gray-600"
//                 >
//                   <X className="h-6 w-6" />
//                 </button>
//               </div>
//             </div>
//             <div className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Full Name
//                 </label>
//                 <input
//                   type="text"
//                   value={profileFormData.name}
//                   onChange={(e) =>
//                     setProfileFormData({
//                       ...profileFormData,
//                       name: e.target.value,
//                     })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Education Status
//                 </label>
//                 <select
//                   value={profileFormData.educationStatus}
//                   onChange={(e) =>
//                     setProfileFormData({
//                       ...profileFormData,
//                       educationStatus: e.target.value,
//                     })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg"
//                 >
//                   <option value="">Select</option>
//                   <option value="High School">High School</option>
//                   <option value="Undergraduate">Undergraduate</option>
//                   <option value="Graduate">Graduate</option>
//                   <option value="Post Graduate">Post Graduate</option>
//                   <option value="Working Professional">
//                     Working Professional
//                   </option>
//                   <option value="Other">Other</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Major/Field of Study
//                 </label>
//                 <input
//                   type="text"
//                   value={profileFormData.major}
//                   onChange={(e) =>
//                     setProfileFormData({
//                       ...profileFormData,
//                       major: e.target.value,
//                     })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg"
//                   placeholder="e.g., Computer Science, Business, etc."
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Interested Course Type
//                 </label>
//                 <select
//                   value={profileFormData.interestedCourseType}
//                   onChange={(e) =>
//                     setProfileFormData({
//                       ...profileFormData,
//                       interestedCourseType: e.target.value,
//                     })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg"
//                 >
//                   <option value="All">All Categories</option>
//                   <option value="Programming">Programming</option>
//                   <option value="Design">Design</option>
//                   <option value="Business">Business</option>
//                   <option value="Marketing">Marketing</option>
//                   <option value="Photography">Photography</option>
//                   <option value="Music">Music</option>
//                   <option value="Language">Language</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Bio
//                 </label>
//                 <textarea
//                   rows="3"
//                   value={profileFormData.bio}
//                   onChange={(e) =>
//                     setProfileFormData({
//                       ...profileFormData,
//                       bio: e.target.value,
//                     })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg"
//                   placeholder="Tell us about yourself..."
//                 />
//               </div>
//             </div>
//             <div className="p-6 border-t flex justify-end space-x-3">
//               <button
//                 onClick={() => setShowProfileEditModal(false)}
//                 className="px-4 py-2 border rounded-lg"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleUpdateCompleteProfile}
//                 className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
//               >
//                 Save Changes
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Change Password Modal */}
//       {showChangePasswordModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-md w-full">
//             <div className="p-6 border-b">
//               <h2 className="text-xl font-bold">Change Password</h2>
//             </div>
//             <div className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Current Password
//                 </label>
//                 <input
//                   type="password"
//                   value={passwordData.currentPassword}
//                   onChange={(e) =>
//                     setPasswordData({
//                       ...passwordData,
//                       currentPassword: e.target.value,
//                     })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   New Password
//                 </label>
//                 <input
//                   type="password"
//                   value={passwordData.newPassword}
//                   onChange={(e) =>
//                     setPasswordData({
//                       ...passwordData,
//                       newPassword: e.target.value,
//                     })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Confirm New Password
//                 </label>
//                 <input
//                   type="password"
//                   value={passwordData.confirmPassword}
//                   onChange={(e) =>
//                     setPasswordData({
//                       ...passwordData,
//                       confirmPassword: e.target.value,
//                     })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg"
//                 />
//               </div>
//             </div>
//             <div className="p-6 border-t flex justify-end space-x-3">
//               <button
//                 onClick={() => setShowChangePasswordModal(false)}
//                 className="px-4 py-2 border rounded-lg"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleChangePassword}
//                 className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
//               >
//                 Change Password
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default StudentDashboard;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  BookOpen,
  GraduationCap,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Search,
  DollarSign,
  Clock,
  CheckCircle,
  Star,
  TrendingUp,
  User,
  CreditCard,
  Award,
  Target,
  Zap,
  Code,
  Palette,
  Briefcase,
  Camera,
  Music,
  Languages,
  FileText,
  Image,
  File,
  Eye,
  Download,
  Play,
  Video,
  Heart,
  Share2,
  Bookmark,
  Camera as CameraIcon,
  Calendar,
  Edit2,
  Upload,
  Building2,
  XCircle,
  AlertCircle,
  History,
  Layers,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Lock,
  Unlock,
  Trophy,
  RefreshCw,
  Sparkles,
  ArrowRight,
  MessageCircle,
  Mail,
  Inbox,
  Reply,
  Send as SendIcon,
  Info,
  Linkedin,
  Twitter,
  Globe,
  Briefcase as BriefcaseIcon,
  GraduationCap as EducationIcon,
} from "lucide-react";

const StudentDashboard = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("browse");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showMaterialsModal, setShowMaterialsModal] = useState(false);
  const [showVideoPlayerModal, setShowVideoPlayerModal] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [myCourses, setMyCourses] = useState([]);
  const [allCourses, setAllCourses] = useState([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState([]);
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [paymentStats, setPaymentStats] = useState({
    totalSpent: 0,
    totalCourses: 0,
  });
  const [showProfileEditModal, setShowProfileEditModal] = useState(false);
  const [profileFormData, setProfileFormData] = useState({
    name: "",
    educationStatus: "",
    major: "",
    interestedCourseType: "All",
    bio: "",
  });
  const [profileImagePreview, setProfileImagePreview] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [recommendedCourses, setRecommendedCourses] = useState([]);
  const [courseMaterials, setCourseMaterials] = useState([]);
  const [currentMaterialCourse, setCurrentMaterialCourse] = useState(null);

  // AI Search states
  const [aiSearchQuery, setAiSearchQuery] = useState("");
  const [aiRecommendations, setAiRecommendations] = useState([]);
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [personalizedRecs, setPersonalizedRecs] = useState([]);
  const [showAISearch, setShowAISearch] = useState(false);
  const [aiSearchError, setAiSearchError] = useState("");
  const [aiThinkingMessage, setAiThinkingMessage] = useState("");
  const [aiResponseMessage, setAiResponseMessage] = useState("");

  // Course learning states
  const [selectedLearningCourse, setSelectedLearningCourse] = useState(null);
  const [showLearningModal, setShowLearningModal] = useState(false);
  const [expandedSections, setExpandedSections] = useState({});
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [currentSection, setCurrentSection] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [quizSubmitting, setQuizSubmitting] = useState(false);
  const [studentProgress, setStudentProgress] = useState({});

  // Payment request states
  const [showPaymentRequestModal, setShowPaymentRequestModal] = useState(false);
  const [selectedPayCourse, setSelectedPayCourse] = useState(null);
  const [paymentForm, setPaymentForm] = useState({
    bankName: "",
    accountName: "",
    accountNumber: "",
    transactionId: "",
  });
  const [screenshotFile, setScreenshotFile] = useState(null);
  const [screenshotPreview, setScreenshotPreview] = useState("");
  const [uploadingScreenshot, setUploadingScreenshot] = useState(false);
  const [myPaymentRequests, setMyPaymentRequests] = useState([]);
  const [paymentRequestStats, setPaymentRequestStats] = useState({});
  const [adminBankDetails, setAdminBankDetails] = useState([]);

  // Messaging states
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messageText, setMessageText] = useState("");
  const [messageSubject, setMessageSubject] = useState("");
  const [selectedRecipient, setSelectedRecipient] = useState(null);
  const [recipients, setRecipients] = useState([]);
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [apiLoading, setApiLoading] = useState(false);

  // Instructor Details Modal states
  const [showInstructorModal, setShowInstructorModal] = useState(false);
  const [selectedInstructor, setSelectedInstructor] = useState(null);
  const [instructorDetails, setInstructorDetails] = useState(null);

  const navigate = useNavigate();

  // Category icons mapping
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

  // Configure axios with token
  const axiosInstance = axios.create({
    baseURL: "http://localhost:5000/api",
  });

  axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("studentToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // ==================== MESSAGING FUNCTIONS ====================

  const fetchMessages = async () => {
    try {
      const response = await axiosInstance.get("/messages/my-messages");
      if (response.data.success) {
        setConversations(response.data.conversations);
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  const fetchUnreadCount = async () => {
    try {
      const response = await axiosInstance.get("/messages/unread-count");
      if (response.data.success) {
        setUnreadCount(response.data.count);
      }
    } catch (error) {
      console.error("Error fetching unread count:", error);
    }
  };

  const fetchRecipients = async () => {
    try {
      const response = await axiosInstance.get("/messages/recipients");
      if (response.data.success) {
        setRecipients(response.data.recipients);
      }
    } catch (error) {
      console.error("Error fetching recipients:", error);
    }
  };

  const handleSendMessage = async () => {
    if (!messageSubject || !messageText || !selectedRecipient) {
      alert("Please fill in all fields");
      return;
    }

    try {
      setApiLoading(true);
      const response = await axiosInstance.post("/messages/send", {
        receiverId: selectedRecipient.id,
        receiverModel: selectedRecipient.model,
        subject: messageSubject,
        message: messageText,
      });
      if (response.data.success) {
        alert("Message sent successfully!");
        setShowNewMessageModal(false);
        setMessageSubject("");
        setMessageText("");
        setSelectedRecipient(null);
        await fetchMessages();
        await fetchUnreadCount();
      }
    } catch (error) {
      console.error("Error sending message:", error);
      alert(error.response?.data?.message || "Error sending message");
    } finally {
      setApiLoading(false);
    }
  };

  const handleViewConversation = async (conversation) => {
    try {
      setApiLoading(true);
      const response = await axiosInstance.get(
        `/messages/conversation/${conversation.otherPartyId}/${conversation.otherPartyModel}`,
      );
      if (response.data.success) {
        setSelectedConversation({
          ...conversation,
          messages: response.data.messages,
        });
        await fetchUnreadCount();
      }
    } catch (error) {
      console.error("Error fetching conversation:", error);
    } finally {
      setApiLoading(false);
    }
  };

  const handleReply = async () => {
    if (!messageText) {
      alert("Please enter a reply");
      return;
    }

    try {
      setApiLoading(true);
      const response = await axiosInstance.post("/messages/send", {
        receiverId: selectedConversation.otherPartyId,
        receiverModel: selectedConversation.otherPartyModel,
        subject: `Re: ${selectedConversation.lastMessage?.subject || "Message"}`,
        message: messageText,
        parentMessageId:
          selectedConversation.messages[
            selectedConversation.messages.length - 1
          ]?._id,
      });
      if (response.data.success) {
        setMessageText("");
        await handleViewConversation(selectedConversation);
        await fetchMessages();
        await fetchUnreadCount();
        alert("Reply sent!");
      }
    } catch (error) {
      console.error("Error sending reply:", error);
      alert(error.response?.data?.message || "Error sending reply");
    } finally {
      setApiLoading(false);
    }
  };

  // ==================== INSTRUCTOR DETAILS FUNCTIONS ====================

  const fetchInstructorDetails = async (instructorId) => {
    if (!instructorId) {
      console.error("No instructor ID provided");
      alert("Cannot load instructor details: Invalid instructor ID");
      return;
    }

    try {
      setApiLoading(true);
      console.log("Fetching instructor details for ID:", instructorId);
      const response = await axiosInstance.get(
        `/students/instructors/${instructorId}`,
      );
      console.log("Instructor details response:", response.data);
      if (response.data.success) {
        setInstructorDetails(response.data.instructor);
        setShowInstructorModal(true);
      } else {
        alert(response.data.message || "Could not load instructor details");
      }
    } catch (error) {
      console.error("Error fetching instructor details:", error);
      console.error("Error response:", error.response?.data);
      alert(
        error.response?.data?.message || "Could not load instructor details",
      );
    } finally {
      setApiLoading(false);
    }
  };
  // ==================== EXISTING FUNCTIONS ====================

  // Fetch complete profile
  const fetchCompleteProfile = async () => {
    try {
      const response = await axiosInstance.get("/students/complete-profile");
      if (response.data.success) {
        setStudent(response.data.student);
        setProfileFormData({
          name: response.data.student.name || "",
          educationStatus: response.data.student.educationStatus || "",
          major: response.data.student.major || "",
          interestedCourseType:
            response.data.student.interestedCourseType || "All",
          bio: response.data.student.bio || "",
        });
        setProfileImagePreview(
          response.data.student.profileImage
            ? `http://localhost:5000${response.data.student.profileImage}`
            : "",
        );
        setEnrolledCourseIds(
          response.data.student.enrolledCourses?.map((c) => c._id) || [],
        );
      }
    } catch (error) {
      console.error("Error fetching complete profile:", error);
    }
  };

  // Fetch all published courses
  const fetchAllCourses = async () => {
    try {
      const response = await axiosInstance.get("/students/courses");
      if (response.data.success) {
        const publishedCourses = response.data.courses.filter(
          (c) => c.isPublishedToStudents === true,
        );
        setAllCourses(publishedCourses);
        const shuffled = [...publishedCourses].sort(() => 0.5 - Math.random());
        setRecommendedCourses(shuffled.slice(0, 3));
      }
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  // Fetch my enrolled courses
  const fetchMyCourses = async () => {
    try {
      const response = await axiosInstance.get("/students/my-courses");
      if (response.data.success) {
        setMyCourses(response.data.courses);
        for (const course of response.data.courses) {
          await fetchStudentProgress(course._id);
        }
      }
    } catch (error) {
      console.error("Error fetching my courses:", error);
    }
  };

  // Fetch student progress for a course
  const fetchStudentProgress = async (courseId) => {
    try {
      const response = await axiosInstance.get(
        `/students/progress/${courseId}`,
      );
      if (response.data.success) {
        setStudentProgress((prev) => ({
          ...prev,
          [courseId]: response.data.progress,
        }));
      }
    } catch (error) {
      console.error("Error fetching progress:", error);
    }
  };

  // Fetch payment history
  const fetchPaymentHistory = async () => {
    try {
      const response = await axiosInstance.get("/students/payment-history");
      if (response.data.success) {
        setPaymentHistory(response.data.payments);
        setPaymentStats(response.data.stats);
      }
    } catch (error) {
      console.error("Error fetching payment history:", error);
    }
  };

  // Fetch my payment requests
  const fetchMyPaymentRequests = async () => {
    try {
      const response = await axiosInstance.get("/student-payments/my-requests");
      if (response.data.success) {
        setMyPaymentRequests(response.data.payments);
        setPaymentRequestStats(response.data.stats);
      }
    } catch (error) {
      console.error("Error fetching payment requests:", error);
    }
  };

  // Fetch admin bank details
  const fetchAdminBankDetails = async () => {
    try {
      const response = await axiosInstance.get(
        "/student-payments/bank-details",
      );
      if (response.data.success) {
        setAdminBankDetails(response.data.bankDetails);
      }
    } catch (error) {
      console.error("Error fetching bank details:", error);
    }
  };

  // Fetch AI recommendations with animations
  const fetchAIRecommendations = async (query) => {
    if (!query.trim() || query.trim().length < 2) {
      setAiSearchError("Please enter at least 2 characters for search");
      return;
    }

    setIsAiSearching(true);
    setAiSearchError("");
    setShowAISearch(true);
    setAiRecommendations([]);
    setAiResponseMessage("");

    // Animated thinking messages
    const thinkingMessages = [
      "🧠 Analyzing your query...",
      "🔍 Searching our course database...",
      "🤖 AI is thinking deeply...",
      "📚 Finding the best matches...",
      "✨ Almost there...",
      "🎯 Matching with real-world knowledge...",
    ];

    let messageIndex = 0;
    const interval = setInterval(() => {
      setAiThinkingMessage(
        thinkingMessages[messageIndex % thinkingMessages.length],
      );
      messageIndex++;
    }, 800);

    try {
      const response = await axiosInstance.get(`/students/ai-search`, {
        params: { query: query.trim(), limit: 12 },
      });

      clearInterval(interval);
      setAiThinkingMessage("");

      if (response.data.success) {
        let recommendations = response.data.recommendations || [];

        if (recommendations.length > 0) {
          let courses = [];
          for (let rec of recommendations) {
            if (rec.course && rec.course._id) {
              courses.push({
                ...rec.course,
                aiScore: rec.score || rec.aiScore || 70,
                aiReason:
                  rec.reason ||
                  rec.aiReason ||
                  "AI recommended based on your search",
                matchType: rec.match_type || "semantic",
              });
            } else if (rec._id) {
              courses.push({
                ...rec,
                aiScore: rec.score || rec.aiScore || 70,
                aiReason:
                  rec.reason ||
                  rec.aiReason ||
                  "AI recommended based on your search",
                matchType: rec.match_type || "semantic",
              });
            }
          }

          if (courses.length > 0) {
            setAiRecommendations(courses);
            setAiResponseMessage(
              `🎉 We found ${courses.length} amazing course${courses.length > 1 ? "s" : ""} for you! Based on your search "${query}", our AI hand-picked these recommendations because they match your learning interests. Each course card below shows you exactly why it was recommended.`,
            );
            setAiSearchError("");
          } else {
            setAiRecommendations([]);
            setAiResponseMessage(
              "😅 Hmm... I searched my entire course database but couldn't find anything matching your request. Try different keywords like 'programming', 'music', or 'design' and I'll find the perfect courses for you!",
            );
          }
        } else {
          setAiRecommendations([]);
          const queryLower = query.toLowerCase();
          if (queryLower.length < 3) {
            setAiResponseMessage(
              "🔍 That's a very short search! Try something more specific like 'learn Python', 'music theory', or 'graphic design' to get better results.",
            );
          } else if (
            queryLower.includes("how") ||
            queryLower.includes("what") ||
            queryLower.includes("why")
          ) {
            setAiResponseMessage(
              "💡 I see you're asking a question! I'm designed to recommend courses. Try searching for 'web development course', 'data science', or 'photography basics' instead!",
            );
          } else {
            setAiResponseMessage(
              "🤔 I couldn't find any courses matching that. Try searching for 'programming', 'business', 'design', 'music', 'photography', or 'language' courses!",
            );
          }
        }
      } else {
        setAiRecommendations([]);
        setAiResponseMessage(
          "😅 Oops! Something went wrong. Please try again with different keywords like 'Java programming', 'digital marketing', or 'photo editing'.",
        );
      }
    } catch (error) {
      console.error("AI search error:", error);
      clearInterval(interval);
      setAiThinkingMessage("");
      setAiResponseMessage(
        "🔌 AI service is currently unavailable. Please try again in a few moments, or browse our courses below.",
      );
      setAiRecommendations([]);
    } finally {
      setIsAiSearching(false);
    }
  };

  // Fetch personalized recommendations
  const fetchPersonalizedRecommendations = async () => {
    try {
      const response = await axiosInstance.get(
        "/students/personalized-recommendations",
      );
      if (response.data.success) {
        setPersonalizedRecs(response.data.recommendations);
      }
    } catch (error) {
      console.error("Personalized recommendations error:", error);
    }
  };

  // Fetch course materials
  const fetchCourseMaterials = async (courseId, courseTitle) => {
    try {
      const response = await axiosInstance.get(
        `/students/courses/${courseId}/materials`,
      );
      if (response.data.success) {
        setCourseMaterials(response.data.materials);
        setCurrentMaterialCourse({ id: courseId, title: courseTitle });
        setShowMaterialsModal(true);
      }
    } catch (error) {
      console.error("Error fetching materials:", error);
      alert(error.response?.data?.message || "Error loading materials");
    }
  };

  // Load personalized recommendations on mount
  useEffect(() => {
    fetchPersonalizedRecommendations();
  }, []);

  // Handle profile image upload
  const handleProfileImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profileImage", file);

    setUploadingImage(true);
    try {
      const response = await axiosInstance.post(
        "/students/upload-profile-image",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
      if (response.data.success) {
        setProfileImagePreview(
          `http://localhost:5000${response.data.profileImage}`,
        );
        alert("Profile image updated successfully!");
        await fetchCompleteProfile();
      }
    } catch (error) {
      alert(error.response?.data?.message || "Error uploading image");
    } finally {
      setUploadingImage(false);
    }
  };

  // Handle complete profile update
  const handleUpdateCompleteProfile = async () => {
    try {
      const response = await axiosInstance.put(
        "/students/complete-profile",
        profileFormData,
      );
      if (response.data.success) {
        alert("Profile updated successfully!");
        setShowProfileEditModal(false);
        await fetchCompleteProfile();
        fetchPersonalizedRecommendations();
      }
    } catch (error) {
      alert(error.response?.data?.message || "Error updating profile");
    }
  };

  // Handle payment request submission
  const handleSubmitPaymentRequest = async () => {
    if (
      !paymentForm.bankName ||
      !paymentForm.accountName ||
      !paymentForm.accountNumber
    ) {
      alert("Please fill in all bank details");
      return;
    }

    try {
      setPaymentProcessing(true);
      const response = await axiosInstance.post("/student-payments/initiate", {
        courseId: selectedPayCourse._id,
        amount: selectedPayCourse.studentPrice || selectedPayCourse.price || 0,
        bankName: paymentForm.bankName,
        accountName: paymentForm.accountName,
        accountNumber: paymentForm.accountNumber,
        transactionId: paymentForm.transactionId,
      });

      if (response.data.success) {
        const paymentId = response.data.paymentRequest._id;

        if (screenshotFile) {
          const screenshotFormData = new FormData();
          screenshotFormData.append("screenshot", screenshotFile);
          await axiosInstance.post(
            `/student-payments/${paymentId}/screenshot`,
            screenshotFormData,
            {
              headers: { "Content-Type": "multipart/form-data" },
            },
          );
        }

        alert(
          "Payment request submitted successfully! Please wait for admin approval.",
        );
        setShowPaymentRequestModal(false);
        setSelectedPayCourse(null);
        setPaymentForm({
          bankName: "",
          accountName: "",
          accountNumber: "",
          transactionId: "",
        });
        setScreenshotFile(null);
        setScreenshotPreview("");
        await fetchMyPaymentRequests();
      }
    } catch (error) {
      console.error("Error submitting payment request:", error);
      alert(
        error.response?.data?.message || "Error submitting payment request",
      );
    } finally {
      setPaymentProcessing(false);
    }
  };

  // Handle screenshot upload
  const handleScreenshotUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setScreenshotFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshotPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // View material
  const handleViewMaterial = (material) => {
    if (material.type === "video") {
      setSelectedVideo(material);
      setShowVideoPlayerModal(true);
    } else if (material.url) {
      window.open(`http://localhost:5000${material.url}`, "_blank");
    } else {
      alert("Preview not available");
    }
  };

  // Download material
  const handleDownloadMaterial = (material) => {
    if (material.url) {
      const link = document.createElement("a");
      link.href = `http://localhost:5000${material.url}`;
      link.download = material.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert("Download not available");
    }
  };

  // Change password
  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New passwords do not match");
      return;
    }
    try {
      const response = await axiosInstance.put("/students/change-password", {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });
      if (response.data.success) {
        alert("Password changed successfully!");
        setShowChangePasswordModal(false);
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      }
    } catch (error) {
      alert(error.response?.data?.message || "Error changing password");
    }
  };

  // Open learning modal for a course
  const handleOpenLearning = (course) => {
    setSelectedLearningCourse(course);

    if (course.sections && course.sections.length > 0) {
      const newExpanded = {};
      newExpanded[course.sections[0]._id] = true;
      setExpandedSections(newExpanded);
    }

    setShowLearningModal(true);
  };

  // Toggle section expansion
  const toggleSection = (sectionId) => {
    setExpandedSections((prev) => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  // Open quiz modal
  const handleOpenQuiz = (section) => {
    setCurrentSection(section);
    setCurrentQuiz(section.quiz);
    setQuizAnswers({});
    setQuizResult(null);
    setShowQuizModal(true);
  };

  // Handle answer selection
  const handleAnswerSelect = (questionIndex, optionIndex) => {
    setQuizAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  };

  // Handle quiz submission
  const handleSubmitQuiz = async () => {
    if (!currentQuiz) return;

    const totalQuestions = currentQuiz.questions.length;
    const answeredCount = Object.keys(quizAnswers).length;

    if (answeredCount !== totalQuestions) {
      alert(
        `Please answer all ${totalQuestions} questions before submitting. You have answered ${answeredCount} of ${totalQuestions}.`,
      );
      return;
    }

    setQuizSubmitting(true);

    try {
      let correctCount = 0;
      const results = currentQuiz.questions.map((question, idx) => {
        const isCorrect = quizAnswers[idx] === question.correctAnswer;
        if (isCorrect) correctCount++;
        return {
          questionId: idx,
          selectedOption: quizAnswers[idx],
          isCorrect,
          correctAnswer: question.correctAnswer,
          explanation: question.explanation,
        };
      });

      const percentage = (correctCount / currentQuiz.questions.length) * 100;
      const passed = percentage >= currentQuiz.passingScore;

      const answersArray = [];
      for (let i = 0; i < currentQuiz.questions.length; i++) {
        answersArray.push(quizAnswers[i] !== undefined ? quizAnswers[i] : -1);
      }

      const submitData = {
        courseId: selectedLearningCourse._id,
        sectionId: currentSection._id,
        quizId: currentQuiz._id || "quiz",
        answers: answersArray,
        score: correctCount,
        percentage: percentage,
        passed: passed,
      };

      const response = await axiosInstance.post(
        "/students/quiz/submit",
        submitData,
      );

      if (response.data.success) {
        setQuizResult({
          correctCount,
          totalQuestions: currentQuiz.questions.length,
          percentage,
          passed,
          passingScore: currentQuiz.passingScore,
          results,
        });

        await fetchStudentProgress(selectedLearningCourse._id);
        await fetchMyCourses();

        if (passed) {
          alert("Congratulations! You passed the quiz!");
        } else {
          alert(
            `You scored ${Math.round(percentage)}%. ${currentQuiz.passingScore}% required to pass. Please review and try again.`,
          );
        }
      } else {
        alert(response.data.message || "Error submitting quiz");
      }
    } catch (error) {
      console.error("Error saving quiz results:", error);
      alert(
        error.response?.data?.message ||
          "Error submitting quiz. Please try again.",
      );
    } finally {
      setQuizSubmitting(false);
    }
  };

  // Close quiz
  const handleCloseQuiz = () => {
    if (quizResult && quizResult.passed) {
      fetchMyCourses();
      if (selectedLearningCourse) {
        fetchStudentProgress(selectedLearningCourse._id);
      }
    }
    setShowQuizModal(false);
    setCurrentQuiz(null);
    setCurrentSection(null);
    setQuizAnswers({});
    setQuizResult(null);
  };

  // Get progress for a course
  const getCourseProgress = (courseId) => {
    const progress = studentProgress[courseId];
    if (progress) {
      return progress.overallProgress || 0;
    }
    return 0;
  };

  // Check if section is unlocked
  const isSectionUnlocked = (course, sectionIndex, progress) => {
    if (sectionIndex === 0) return true;
    const prevSection = course.sections[sectionIndex - 1];
    if (!prevSection) return true;

    if (prevSection.quiz && progress) {
      const prevSectionProgress = progress.sections?.find(
        (s) => s.sectionId === prevSection._id,
      );
      if (prevSectionProgress) {
        return prevSectionProgress.lastQuizPassed === true;
      }
      return false;
    }
    return true;
  };

  // Render legacy materials for courses without sections
  const renderLegacyMaterials = () => {
    if (!selectedLearningCourse) return null;

    const legacyMaterials = selectedLearningCourse.materials || [];

    if (legacyMaterials.length === 0) {
      return (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-700">
            No course materials available
          </h3>
          <p className="text-gray-500 mt-2">
            This course doesn't have any materials or sections yet.
          </p>
        </div>
      );
    }

    return (
      <div>
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <FileText className="h-5 w-5 mr-2 text-indigo-600" />
          Course Materials
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {legacyMaterials.map((material, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all bg-white"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-indigo-100 rounded-lg">
                    {material.type === "pdf" && (
                      <FileText className="h-6 w-6 text-red-500" />
                    )}
                    {material.type === "ppt" && (
                      <FileText className="h-6 w-6 text-orange-500" />
                    )}
                    {material.type === "image" && (
                      <Image className="h-6 w-6 text-green-500" />
                    )}
                    {material.type === "video" && (
                      <Video className="h-6 w-6 text-purple-500" />
                    )}
                    {!material.type && (
                      <File className="h-6 w-6 text-gray-500" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{material.name}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {material.type?.toUpperCase() || "FILE"}
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  {material.url && (
                    <>
                      <button
                        onClick={() => handleViewMaterial(material)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View"
                      >
                        <Eye className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleDownloadMaterial(material)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Download"
                      >
                        <Download className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("studentToken");
        const storedStudent = localStorage.getItem("student");
        if (!token || !storedStudent) {
          navigate("/login/student");
          return;
        }
        setStudent(JSON.parse(storedStudent));
        await Promise.all([
          fetchCompleteProfile(),
          fetchAllCourses(),
          fetchMyCourses(),
          fetchPaymentHistory(),
          fetchMyPaymentRequests(),
          fetchAdminBankDetails(),
          fetchMessages(),
          fetchUnreadCount(),
          fetchRecipients(),
        ]);
      } catch (error) {
        console.error("Error:", error);
        navigate("/login/student");
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("studentToken");
    localStorage.removeItem("student");
    navigate("/login/student");
  };

  const handleEnrollCourse = async (course) => {
    if (course.pricingType === "free") {
      try {
        const response = await axiosInstance.post("/students/enroll", {
          courseId: course._id,
        });
        if (response.data.success) {
          alert("Successfully enrolled in course!");
          await Promise.all([
            fetchCompleteProfile(),
            fetchMyCourses(),
            fetchAllCourses(),
          ]);
        }
      } catch (error) {
        alert(error.response?.data?.message || "Error enrolling in course");
      }
    } else {
      setSelectedPayCourse(course);
      setPaymentForm({
        bankName: "",
        accountName: "",
        accountNumber: "",
        transactionId: "",
      });
      setScreenshotFile(null);
      setScreenshotPreview("");
      setShowPaymentRequestModal(true);
    }
  };

  const handleViewCourse = (course) => {
    setSelectedCourse(course);
    setShowCourseModal(true);
  };

  const getPriceString = (course) => {
    if (course.pricingType === "free") return "Free";
    return `$${course.studentPrice || course.price || 0}`;
  };

  const getPriceDisplay = (course) => {
    if (course.pricingType === "free") {
      return <span className="text-green-600 font-semibold">Free</span>;
    }
    const price = course.studentPrice || course.price || 0;
    return <span className="text-indigo-600 font-semibold">${price}</span>;
  };

  const getPaymentStatusBadge = (status) => {
    switch (status) {
      case "completed":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-600">
            Completed
          </span>
        );
      case "approved":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-600">
            Approved
          </span>
        );
      case "pending":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-600">
            Pending
          </span>
        );
      case "rejected":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-600">
            Rejected
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
            Unknown
          </span>
        );
    }
  };

  const getFilteredCourses = () => {
    let filtered = allCourses;
    if (searchTerm) {
      filtered = filtered.filter(
        (course) =>
          course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          course.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          course.benefits?.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }
    if (selectedCategory !== "all") {
      filtered = filtered.filter((course) => course.type === selectedCategory);
    }
    return filtered;
  };

  const categories = [
    "all",
    "Programming",
    "Design",
    "Business",
    "Marketing",
    "Photography",
    "Music",
    "Language",
  ];

  const menuItems = [
    { id: "browse", icon: BookOpen, label: "Browse Courses" },
    { id: "my-courses", icon: GraduationCap, label: "My Courses" },
    {
      id: "payment-requests",
      icon: CreditCard,
      label: "My Payments",
      count: paymentRequestStats.pendingRequests || 0,
    },
    { id: "payment-history", icon: History, label: "Payment History" },
    {
      id: "messages",
      icon: MessageCircle,
      label: "Messages",
      count: unreadCount,
    },
    { id: "profile", icon: User, label: "My Profile" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const filteredCourses = getFilteredCourses();

  // Course Card Component with Instructor Details Button
  const CourseCard = ({
    course,
    isEnrolled,
    showScore = false,
    score = 0,
    reason = "",
    learningOutcomes = [],
  }) => (
    <div className="bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 group animate-fadeInUp">
      <div className="relative h-52 overflow-hidden">
        {course.coverPhoto ? (
          <img
            src={`http://localhost:5000${course.coverPhoto}`}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <div className="text-center">
              {getCategoryIcon(course.type)}
              <BookOpen className="h-12 w-12 text-white opacity-50 mx-auto mt-2" />
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        {course.pricingType === "paid" && (
          <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            ${course.studentPrice || course.price || 0}
          </div>
        )}
        {course.pricingType === "free" && (
          <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            Free
          </div>
        )}
        {isEnrolled && (
          <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg flex items-center space-x-1">
            <CheckCircle className="h-4 w-4" />
            <span>Enrolled</span>
          </div>
        )}
        {showScore && !isEnrolled && score > 0 && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg flex items-center space-x-1">
            <Zap className="h-3 w-3" />
            <span>{Math.round(score)}% Match</span>
          </div>
        )}
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-indigo-600 flex items-center space-x-1 shadow-lg">
          {getCategoryIcon(course.type)}
          <span>{course.type}</span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center text-yellow-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm text-gray-600 ml-1">
              {course.rating || 4.5}
            </span>
          </div>
          {course.sections?.length > 0 && (
            <div className="flex items-center text-xs text-gray-500">
              <Layers className="h-3 w-3 mr-1" />
              {course.sections.length} sections
            </div>
          )}
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1 hover:text-indigo-600 transition-colors">
          {course.title}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {course.benefits}
        </p>

        {/* Instructor Info with View Details Button */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center text-xs text-gray-400">
            <User className="h-3 w-3 mr-1" />
            <span>By {course.instructorId?.name || "Expert Instructor"}</span>
          </div>
          <button
            onClick={() => fetchInstructorDetails(course.instructorId?._id)}
            className="text-xs text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-colors"
          >
            <Info className="h-3 w-3" />
            View Instructor
          </button>
        </div>

        {/* Enhanced AI Recommendation Message */}
        {reason && !isEnrolled && (
          <div className="mb-3 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-l-4 border-indigo-500 shadow-sm">
            <div className="flex items-start gap-2">
              <div className="flex-shrink-0">
                <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                  <Sparkles className="h-3 w-3 text-indigo-600" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-indigo-700 mb-1 flex items-center gap-1">
                  🤖 AI RECOMMENDATION
                </p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {reason}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Learning Outcomes */}
        {learningOutcomes && learningOutcomes.length > 0 && !isEnrolled && (
          <div className="mb-3">
            <p className="text-xs font-semibold text-gray-700 flex items-center gap-1 mb-2">
              <Target className="h-3 w-3 text-indigo-600" />
              <span>What you'll learn in this course:</span>
            </p>
            <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside pl-1">
              {learningOutcomes.slice(0, 2).map((outcome, idx) => (
                <li key={idx} className="leading-relaxed">
                  {outcome.length > 80
                    ? outcome.substring(0, 80) + "…"
                    : outcome}
                </li>
              ))}
              {learningOutcomes.length > 2 && (
                <li className="text-indigo-500 text-xs font-medium">
                  +{learningOutcomes.length - 2} more learning outcomes
                </li>
              )}
            </ul>
          </div>
        )}

        <div className="flex space-x-2">
          <button
            onClick={() => handleViewCourse(course)}
            className="flex-1 px-4 py-2 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-all text-sm font-medium"
          >
            View Details
          </button>
          {!isEnrolled && (
            <button
              onClick={() => handleEnrollCourse(course)}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all text-sm font-medium shadow-md hover:shadow-lg"
            >
              {course.pricingType === "free" ? "Enroll Now" : "Buy Now"}
            </button>
          )}
          {isEnrolled && (
            <button
              onClick={() => handleOpenLearning(course)}
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all text-sm font-medium shadow-md"
            >
              Continue Learning
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
          20%, 40%, 60%, 80% { transform: translateX(2px); }
        }
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(0%); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        .animate-fadeInUp { animation: fadeInUp 0.5s ease-out forwards; opacity: 0; }
        .animate-slideUp { animation: slideUp 0.4s ease-out; }
        .animate-shake { animation: shake 0.3s ease-in-out; }
        .animate-progress { animation: progress 1.5s ease-in-out infinite; }
        .animate-bounce { animation: bounce 0.5s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse 2s ease-in-out infinite; }
        .animate-spin-slow { animation: spin 3s linear infinite; }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
      `}</style>

      {/* Sidebar */}
      <div
        className={`${sidebarOpen ? "w-64" : "w-20"} bg-gradient-to-b from-indigo-900 to-indigo-800 text-white transition-all duration-300 fixed h-full left-0 top-0 z-30 hidden md:block`}
      >
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <GraduationCap className="h-8 w-8 text-indigo-300" />
            {sidebarOpen && (
              <span className="font-bold text-xl">
                <span className="text-indigo-300">AI</span>Learn
              </span>
            )}
          </div>
          <div className="mb-8">
            <div
              className={`flex items-center ${sidebarOpen ? "space-x-3 p-3" : "justify-center p-2"} bg-indigo-800/50 rounded-lg`}
            >
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                <span className="font-bold text-lg">
                  {student?.name?.charAt(0) || "S"}
                </span>
              </div>
              {sidebarOpen && (
                <div className="overflow-hidden">
                  <p className="font-semibold truncate">
                    {student?.name || "Student"}
                  </p>
                  <p className="text-xs text-indigo-300 truncate">Learner</p>
                </div>
              )}
            </div>
          </div>
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center ${sidebarOpen ? "space-x-3 px-4" : "justify-center px-2"} py-3 rounded-lg transition-colors ${activeTab === item.id ? "bg-indigo-600 text-white" : "text-indigo-100 hover:bg-indigo-800"}`}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
                {item.count > 0 && sidebarOpen && (
                  <span className="ml-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
          <button
            onClick={handleLogout}
            className={`absolute bottom-6 left-0 right-0 mx-auto w-[calc(100%-3rem)] flex items-center ${sidebarOpen ? "space-x-3 px-4" : "justify-center px-2"} py-3 text-indigo-100 hover:bg-red-600/20 rounded-lg transition-colors`}
          >
            <LogOut className="h-5 w-5 flex-shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-20 bg-indigo-600 text-white p-1 rounded-full hidden md:block"
        >
          <ChevronRight
            className={`h-4 w-4 transform transition-transform ${!sidebarOpen && "rotate-180"}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-indigo-600 text-white p-2 rounded-lg"
      >
        {mobileMenuOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Menu className="h-6 w-6" />
        )}
      </button>
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-64 bg-gradient-to-b from-indigo-900 to-indigo-800 text-white h-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center space-x-2 mb-8">
              <GraduationCap className="h-8 w-8 text-indigo-300" />
              <span className="font-bold text-xl">
                <span className="text-indigo-300">AI</span>Learn
              </span>
            </div>
            <div className="mb-8 p-3 bg-indigo-800/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                  <span className="font-bold text-lg">
                    {student?.name?.charAt(0) || "S"}
                  </span>
                </div>
                <div>
                  <p className="font-semibold">{student?.name || "Student"}</p>
                  <p className="text-xs text-indigo-300">Learner</p>
                </div>
              </div>
            </div>
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 ${activeTab === item.id ? "bg-indigo-600" : "hover:bg-indigo-800"}`}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            ))}
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 text-indigo-100 hover:bg-red-600/20 rounded-lg mt-8"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div
        className={`flex-1 ${sidebarOpen ? "md:ml-64" : "md:ml-20"} transition-all duration-300`}
      >
        <header className="bg-white border-b border-indigo-100 p-4 md:p-6 sticky top-0 z-20">
          <div className="flex justify-between items-center ml-12 md:ml-0">
            <h1 className="text-xl md:text-2xl font-bold text-gray-800">
              {activeTab === "browse" && "Browse Courses"}
              {activeTab === "my-courses" && "My Learning"}
              {activeTab === "payment-requests" && "My Payment Requests"}
              {activeTab === "payment-history" && "Payment History"}
              {activeTab === "messages" && "Messages"}
              {activeTab === "profile" && "My Profile"}
            </h1>
            {activeTab === "browse" && !showAISearch && (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border rounded-lg w-64 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            )}
          </div>
        </header>

        <div className="p-4 md:p-6">
          {/* Browse Courses Tab */}
          {activeTab === "browse" && (
            <>
              {/* Welcome Hero Section */}
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 mb-8 text-white animate-fadeIn">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-2">
                      Welcome back, {student?.name}!
                    </h2>
                    <p className="text-indigo-100 mb-4">
                      Continue your learning journey with our top courses
                    </p>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5" />
                        <span>{myCourses.length} Courses Enrolled</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-5 w-5" />
                        <span>15+ Hours Learned</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 animate-bounce">
                    <Award className="h-24 w-24 text-indigo-300 opacity-50" />
                  </div>
                </div>
              </div>

              {/* AI Search Section */}
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 mb-8 border border-indigo-100 relative overflow-hidden animate-fadeIn">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-200/20 to-purple-200/20 rounded-full blur-3xl -mr-32 -mt-32 animate-pulse-slow"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-indigo-200/20 to-purple-200/20 rounded-full blur-3xl -ml-32 -mb-32 animate-pulse-slow"></div>

                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="relative">
                          <Sparkles className="h-7 w-7 text-indigo-600 animate-pulse" />
                          <div className="absolute inset-0 bg-indigo-400 rounded-full blur-md opacity-50 animate-ping"></div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">
                          AI-Powered Course Search
                        </h3>
                        <span className="px-2 py-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs rounded-full animate-pulse">
                          LIVE
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">
                        Describe what you want to learn naturally. Our AI will
                        find the perfect courses for you.
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        Examples: "I need a programming course", "Learn music
                        for beginners", "Best business courses"
                      </p>
                    </div>
                    <div className="flex-1 w-full">
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Sparkles className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-indigo-400" />
                          <input
                            type="text"
                            placeholder="Ask AI anything about courses..."
                            value={aiSearchQuery}
                            onChange={(e) => setAiSearchQuery(e.target.value)}
                            onKeyPress={(e) =>
                              e.key === "Enter" &&
                              fetchAIRecommendations(aiSearchQuery)
                            }
                            className="w-full pl-10 pr-4 py-3 border-2 border-indigo-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all bg-white/80 backdrop-blur-sm"
                            disabled={isAiSearching}
                          />
                        </div>
                        <button
                          onClick={() => fetchAIRecommendations(aiSearchQuery)}
                          disabled={!aiSearchQuery.trim() || isAiSearching}
                          className={`px-6 py-3 rounded-xl transition-all font-medium shadow-md flex items-center gap-2 relative overflow-hidden ${
                            isAiSearching
                              ? "bg-indigo-400 cursor-not-allowed"
                              : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 hover:scale-105"
                          } text-white`}
                        >
                          {isAiSearching ? (
                            <>
                              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 animate-pulse"></div>
                              <RefreshCw className="h-4 w-4 animate-spin relative z-10" />
                              <span className="relative z-10">Thinking...</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="h-4 w-4" />
                              <span>Search with AI</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {[
                      "learn Python for beginners",
                      "I need a music course",
                      "best web development course",
                      "digital marketing basics",
                      "graphic design tutorial",
                    ].map((tip, idx) => (
                      <button
                        key={idx}
                        onClick={() => setAiSearchQuery(tip)}
                        className="px-3 py-1 text-xs bg-white rounded-full text-indigo-600 hover:bg-indigo-100 transition-all shadow-sm hover:shadow-md hover:scale-105 transform duration-200"
                      >
                        {tip.includes("Python") && "🐍"}{" "}
                        {tip.includes("music") && "🎵"} {tip}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* AI Search Results */}
              {showAISearch && (
                <div className="mb-8 animate-fadeIn">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-indigo-600" />
                        AI Recommendations
                        {aiSearchQuery && (
                          <span className="text-sm font-normal text-gray-500">
                            for "{aiSearchQuery}"
                          </span>
                        )}
                      </h2>
                      {(aiRecommendations?.length > 0 || aiResponseMessage) && (
                        <div className="mt-2">
                          <p className="text-sm text-gray-600">
                            {aiResponseMessage ||
                              `Found ${aiRecommendations?.length || 0} courses`}
                          </p>
                          {aiRecommendations?.length > 0 && (
                            <p className="text-xs text-indigo-600 mt-1 flex items-center gap-1">
                              <Sparkles className="h-3 w-3" />
                              Based on your search, our AI selected these
                              courses because they match your learning goals
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        setShowAISearch(false);
                        setAiSearchQuery("");
                        setAiRecommendations([]);
                        setAiSearchError("");
                        setAiResponseMessage("");
                      }}
                      className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-all flex items-center gap-2"
                    >
                      <X className="h-4 w-4" />
                      Clear Results
                    </button>
                  </div>

                  {/* Animated Loading State */}
                  {isAiSearching && (
                    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-12 border-2 border-indigo-200 animate-fadeIn">
                      <div className="flex flex-col items-center justify-center space-y-6">
                        <div className="relative">
                          <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center animate-bounce">
                            <Sparkles className="h-12 w-12 text-white animate-pulse" />
                          </div>
                          <div className="absolute inset-0 bg-indigo-400 rounded-full blur-xl opacity-30 animate-ping"></div>
                          <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-spin-slow">
                            <span className="text-sm">⚡</span>
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center gap-2 justify-center mb-2">
                            <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></div>
                            <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse delay-100"></div>
                            <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse delay-200"></div>
                          </div>
                          <p className="text-lg font-medium text-indigo-700">
                            {aiThinkingMessage || "🧠 AI is thinking..."}
                          </p>
                          <p className="text-sm text-gray-500 mt-2">
                            Analyzing your request with real-world
                            understanding...
                          </p>
                        </div>
                        <div className="w-64 h-1 bg-indigo-100 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-progress"></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* AI Smart Response Message */}
                  {!isAiSearching &&
                    aiResponseMessage &&
                    !aiSearchError &&
                    aiRecommendations.length === 0 && (
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200 animate-slideUp">
                        <div className="flex items-start gap-4">
                          <div className="text-4xl animate-bounce">🤖</div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
                              <Sparkles className="h-4 w-4 text-indigo-600" />
                              AI Assistant Says:
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                              {aiResponseMessage}
                            </p>
                            <div className="flex gap-3 mt-4">
                              <button
                                onClick={() => {
                                  setShowAISearch(false);
                                  setAiSearchQuery("");
                                }}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all text-sm"
                              >
                                Browse All Courses
                              </button>
                              <button
                                onClick={() => {
                                  setAiSearchQuery("");
                                  setShowAISearch(false);
                                }}
                                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all text-sm"
                              >
                                Try Another Search
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                  {/* Error Message */}
                  {aiSearchError && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 animate-shake">
                      <p className="text-red-700 text-sm flex items-center gap-2">
                        <AlertCircle className="h-4 w-4" />
                        {aiSearchError}
                      </p>
                    </div>
                  )}

                  {/* Course Results Grid */}
                  {!isAiSearching &&
                    aiRecommendations &&
                    aiRecommendations.length > 0 && (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slideUp">
                          {aiRecommendations.map((course, idx) => {
                            if (!course || !course._id) return null;
                            const isEnrolled = enrolledCourseIds.includes(
                              course._id,
                            );
                            return (
                              <div
                                key={course._id}
                                className="animate-fadeInUp"
                                style={{ animationDelay: `${idx * 0.1}s` }}
                              >
                                <CourseCard
                                  course={course}
                                  isEnrolled={isEnrolled}
                                  showScore={true}
                                  score={course.aiScore || 70}
                                  reason={course.aiReason}
                                  learningOutcomes={
                                    course.learning_outcomes || []
                                  }
                                />
                              </div>
                            );
                          })}
                        </div>
                      </>
                    )}
                </div>
              )}

              {/* Personalized Recommendations */}
              {personalizedRecs.length > 0 && !showAISearch && (
                <div className="mb-8 animate-fadeInUp">
                  <div className="flex items-center mb-4">
                    <User className="h-5 w-5 text-indigo-600 mr-2" />
                    <h2 className="text-xl font-bold text-gray-800">
                      Recommended For You
                    </h2>
                    <span className="ml-2 text-xs text-gray-400">
                      Based on your profile
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {personalizedRecs.slice(0, 3).map((course, idx) => (
                      <div
                        key={course._id}
                        className="animate-fadeInUp"
                        style={{ animationDelay: `${idx * 0.1}s` }}
                      >
                        <CourseCard
                          course={course}
                          isEnrolled={enrolledCourseIds.includes(course._id)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Category Filters */}
              {!showAISearch && (
                <div className="flex flex-wrap gap-2 mb-6 animate-fadeInUp">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-lg capitalize transition-all flex items-center space-x-2 hover:scale-105 ${
                        selectedCategory === cat
                          ? "bg-indigo-600 text-white shadow-lg"
                          : "bg-white text-gray-600 hover:bg-gray-50 border border-indigo-100"
                      }`}
                    >
                      {cat !== "all" && getCategoryIcon(cat)}
                      <span>{cat === "all" ? "All Categories" : cat}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* All Courses Grid */}
              {!showAISearch && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCourses.map((course, idx) => (
                    <div
                      key={course._id}
                      className="animate-fadeInUp"
                      style={{ animationDelay: `${idx * 0.05}s` }}
                    >
                      <CourseCard
                        course={course}
                        isEnrolled={enrolledCourseIds.includes(course._id)}
                      />
                    </div>
                  ))}
                </div>
              )}

              {!showAISearch && filteredCourses.length === 0 && (
                <div className="text-center py-12 bg-white rounded-xl border border-indigo-100 animate-fadeIn">
                  <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900">
                    No courses found
                  </h3>
                  <p className="text-gray-500">
                    No published courses available yet. Please check back later.
                  </p>
                </div>
              )}
            </>
          )}

          {/* My Courses Tab */}
          {activeTab === "my-courses" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myCourses.map((course, idx) => {
                const progress = getCourseProgress(course._id);
                return (
                  <div
                    key={course._id}
                    className="bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 group animate-fadeInUp"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className="relative h-44 overflow-hidden">
                      {course.coverPhoto ? (
                        <img
                          src={`http://localhost:5000${course.coverPhoto}`}
                          alt={course.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                          <BookOpen className="h-12 w-12 text-white opacity-50" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center space-x-1 shadow-lg">
                        <CheckCircle className="h-3 w-3" />
                        <span>Enrolled</span>
                      </div>
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-indigo-600 flex items-center space-x-1 shadow-lg">
                        {getCategoryIcon(course.type)}
                        <span>{course.type}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-bold text-gray-800 line-clamp-1">
                          {course.title}
                        </h3>
                        {course.sections?.length > 0 && (
                          <div className="flex items-center text-xs text-gray-500">
                            <Layers className="h-3 w-3 mr-1" />
                            {course.sections.length} sections
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {course.benefits}
                      </p>
                      <div className="mb-3">
                        <div className="flex justify-between text-xs mb-1">
                          <span>Progress</span>
                          <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleOpenLearning(course)}
                          className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all text-sm font-medium shadow-md"
                        >
                          Continue Learning
                        </button>
                        <button
                          onClick={() =>
                            fetchCourseMaterials(course._id, course.title)
                          }
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all text-sm font-medium shadow-md"
                          title="View Materials"
                        >
                          <FileText className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
              {myCourses.length === 0 && (
                <div className="text-center py-12 bg-white rounded-xl border border-indigo-100 animate-fadeIn">
                  <GraduationCap className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900">
                    No courses enrolled yet
                  </h3>
                  <p className="text-gray-500">
                    Browse courses and start your learning journey
                  </p>
                  <button
                    onClick={() => setActiveTab("browse")}
                    className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all"
                  >
                    Browse Courses
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Messages Tab */}
          {activeTab === "messages" && (
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
                <div className="p-6 border-b flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                      Messages
                    </h2>
                    {unreadCount > 0 && (
                      <p className="text-sm text-red-500 mt-1">
                        {unreadCount} unread messages
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      setShowNewMessageModal(true);
                      fetchRecipients();
                    }}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center space-x-2"
                  >
                    <SendIcon className="h-4 w-4" />
                    <span>New Message</span>
                  </button>
                </div>

                <div className="flex h-[600px]">
                  {/* Conversations List */}
                  <div className="w-1/3 border-r overflow-y-auto">
                    {conversations.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <Mail className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                        <p>No messages yet</p>
                      </div>
                    ) : (
                      conversations.map((conv, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleViewConversation(conv)}
                          className={`w-full p-4 text-left border-b hover:bg-gray-50 transition-colors ${
                            selectedConversation?.otherPartyId ===
                            conv.otherPartyId
                              ? "bg-indigo-50"
                              : ""
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-gray-800">
                                {conv.otherPartyName}
                              </p>
                              <p className="text-xs text-gray-500">
                                {conv.otherPartyModel}
                              </p>
                              <p className="text-sm text-gray-600 mt-1 line-clamp-1">
                                {conv.lastMessage?.subject}
                              </p>
                            </div>
                            {conv.lastMessage && (
                              <p className="text-xs text-gray-400">
                                {new Date(
                                  conv.lastMessage.createdAt,
                                ).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                          {conv.messages.some(
                            (m) => !m.isRead && m.receiverId === student?._id,
                          ) && (
                            <div className="mt-2">
                              <span className="inline-block w-2 h-2 bg-red-500 rounded-full"></span>
                            </div>
                          )}
                        </button>
                      ))
                    )}
                  </div>

                  {/* Conversation View */}
                  <div className="flex-1 flex flex-col">
                    {selectedConversation ? (
                      <>
                        {/* Conversation Header */}
                        <div className="p-4 border-b bg-gray-50">
                          <p className="font-semibold text-gray-800">
                            {selectedConversation.otherPartyName}
                          </p>
                          <p className="text-xs text-gray-500">
                            {selectedConversation.otherPartyModel}
                          </p>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                          {selectedConversation.messages.map((msg, idx) => (
                            <div
                              key={idx}
                              className={`flex ${msg.senderId === student?._id ? "justify-end" : "justify-start"}`}
                            >
                              <div
                                className={`max-w-[70%] rounded-lg p-3 ${
                                  msg.senderId === student?._id
                                    ? "bg-indigo-600 text-white"
                                    : "bg-gray-100 text-gray-800"
                                }`}
                              >
                                <p className="text-xs font-medium mb-1">
                                  {msg.senderId === student?._id
                                    ? "You"
                                    : msg.senderName}
                                </p>
                                <p className="text-sm font-semibold mb-1">
                                  {msg.subject}
                                </p>
                                <p className="text-sm">{msg.message}</p>
                                <p className="text-xs mt-1 opacity-75">
                                  {new Date(msg.createdAt).toLocaleString()}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Reply Input */}
                        <div className="p-4 border-t">
                          <div className="flex gap-2">
                            <textarea
                              value={messageText}
                              onChange={(e) => setMessageText(e.target.value)}
                              placeholder="Type your reply..."
                              className="flex-1 px-4 py-2 border rounded-lg resize-none"
                              rows="3"
                            />
                            <button
                              onClick={handleReply}
                              disabled={!messageText.trim() || apiLoading}
                              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 self-end"
                            >
                              <SendIcon className="h-5 w-5" />
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="flex-1 flex items-center justify-center text-gray-400">
                        <div className="text-center">
                          <Inbox className="h-16 w-16 mx-auto mb-4" />
                          <p>Select a conversation to start messaging</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Payment Requests Tab */}
          {activeTab === "payment-requests" && (
            <div className="animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white transform hover:scale-105 transition-all">
                  <p className="text-sm opacity-90">Total Requests</p>
                  <p className="text-2xl font-bold">
                    {paymentRequestStats.totalRequests || 0}
                  </p>
                </div>
                <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-4 text-white transform hover:scale-105 transition-all">
                  <p className="text-sm opacity-90">Pending</p>
                  <p className="text-2xl font-bold">
                    {paymentRequestStats.pendingRequests || 0}
                  </p>
                </div>
                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white transform hover:scale-105 transition-all">
                  <p className="text-sm opacity-90">Completed</p>
                  <p className="text-2xl font-bold">
                    {paymentRequestStats.completedRequests || 0}
                  </p>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 text-white transform hover:scale-105 transition-all">
                  <p className="text-sm opacity-90">Total Amount</p>
                  <p className="text-2xl font-bold">
                    ${paymentRequestStats.totalAmount || 0}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
                <div className="p-6 border-b">
                  <h2 className="text-lg font-semibold">My Payment Requests</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="p-4 text-left">Date</th>
                        <th className="p-4 text-left">Course</th>
                        <th className="p-4 text-left">Amount</th>
                        <th className="p-4 text-left">Bank</th>
                        <th className="p-4 text-left">Status</th>
                        <th className="p-4 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myPaymentRequests.map((payment) => (
                        <tr
                          key={payment._id}
                          className="border-b hover:bg-gray-50 transition-colors"
                        >
                          <td className="p-4">
                            {new Date(payment.createdAt).toLocaleDateString()}
                          </td>
                          <td className="p-4 font-medium">
                            {payment.courseId?.title}
                          </td>
                          <td className="p-4 font-semibold text-green-600">
                            ${payment.amount}
                          </td>
                          <td className="p-4">{payment.bankName}</td>
                          <td className="p-4">
                            {getPaymentStatusBadge(payment.status)}
                          </td>
                          <td className="p-4">
                            {payment.status === "pending" &&
                              payment.screenshotUrl && (
                                <button
                                  onClick={() =>
                                    window.open(
                                      `http://localhost:5000${payment.screenshotUrl}`,
                                      "_blank",
                                    )
                                  }
                                  className="text-blue-600 text-sm hover:underline"
                                >
                                  View Screenshot
                                </button>
                              )}
                          </td>
                        </tr>
                      ))}
                      {myPaymentRequests.length === 0 && (
                        <tr>
                          <td
                            colSpan="6"
                            className="text-center py-8 text-gray-500"
                          >
                            No payment requests found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Payment History Tab */}
          {activeTab === "payment-history" && (
            <div className="animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white transform hover:scale-105 transition-all">
                  <p className="text-sm opacity-90">Total Spent</p>
                  <p className="text-2xl font-bold">
                    ${paymentStats.totalSpent}
                  </p>
                </div>
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white transform hover:scale-105 transition-all">
                  <p className="text-sm opacity-90">Courses Purchased</p>
                  <p className="text-2xl font-bold">
                    {paymentStats.totalCourses}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
                <div className="p-6 border-b">
                  <h2 className="text-lg font-semibold">Payment History</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="p-4 text-left">Date</th>
                        <th className="p-4 text-left">Course</th>
                        <th className="p-4 text-left">Amount</th>
                        <th className="p-4 text-left">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paymentHistory.map((payment) => (
                        <tr
                          key={payment._id}
                          className="border-b hover:bg-gray-50 transition-colors"
                        >
                          <td className="p-4">
                            {new Date(payment.createdAt).toLocaleDateString()}
                          </td>
                          <td className="p-4 font-medium">
                            {payment.courseId?.title}
                          </td>
                          <td className="p-4 font-semibold text-green-600">
                            ${payment.amount}
                          </td>
                          <td className="p-4">
                            <span className="px-2 py-1 text-xs bg-green-100 text-green-600 rounded-full">
                              Completed
                            </span>
                          </td>
                        </tr>
                      ))}
                      {paymentHistory.length === 0 && (
                        <tr>
                          <td
                            colSpan="4"
                            className="text-center py-8 text-gray-500"
                          >
                            No payment history found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="max-w-3xl mx-auto animate-fadeInUp">
              <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
                <div className="relative h-32 bg-gradient-to-r from-indigo-600 to-purple-600">
                  <button
                    onClick={() => setShowProfileEditModal(true)}
                    className="absolute bottom-4 right-4 bg-white text-indigo-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-all shadow-md z-10 cursor-pointer"
                  >
                    <Edit2 className="h-4 w-4 inline mr-1" /> Edit Profile
                  </button>
                </div>
                <div className="relative px-6">
                  <div className="flex justify-center -mt-12 mb-4">
                    <div className="relative group">
                      <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg bg-indigo-100">
                        {profileImagePreview ? (
                          <img
                            src={profileImagePreview}
                            alt="Profile"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-3xl font-bold text-indigo-600">
                              {student?.name?.charAt(0)}
                            </span>
                          </div>
                        )}
                      </div>
                      <label className="absolute bottom-0 right-0 bg-indigo-600 text-white p-1.5 rounded-full cursor-pointer hover:bg-indigo-700 transition-colors shadow-md z-10">
                        <CameraIcon className="h-3 w-3" />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleProfileImageUpload}
                          className="hidden"
                          disabled={uploadingImage}
                        />
                      </label>
                      {uploadingImage && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                      {student?.name}
                    </h2>
                    <p className="text-gray-500">{student?.email}</p>
                    <span className="inline-block mt-2 px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm">
                      Student
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <BookOpen className="h-6 w-6 text-indigo-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-gray-800">
                        {myCourses.length}
                      </p>
                      <p className="text-sm text-gray-500">Courses Enrolled</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Clock className="h-6 w-6 text-indigo-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-gray-800">15</p>
                      <p className="text-sm text-gray-500">Hours Learned</p>
                    </div>
                  </div>
                  <div className="border-t pt-4 space-y-3">
                    {student?.educationStatus && (
                      <div className="flex items-start space-x-3">
                        <GraduationCap className="h-5 w-5 text-indigo-600 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">
                            Education Status
                          </p>
                          <p className="text-sm text-gray-600">
                            {student.educationStatus}
                          </p>
                        </div>
                      </div>
                    )}
                    {student?.major && (
                      <div className="flex items-start space-x-3">
                        <Target className="h-5 w-5 text-indigo-600 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">
                            Major/Field of Study
                          </p>
                          <p className="text-sm text-gray-600">
                            {student.major}
                          </p>
                        </div>
                      </div>
                    )}
                    {student?.interestedCourseType && (
                      <div className="flex items-start space-x-3">
                        <Zap className="h-5 w-5 text-indigo-600 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">
                            Interested In
                          </p>
                          <p className="text-sm text-gray-600">
                            {student.interestedCourseType}
                          </p>
                        </div>
                      </div>
                    )}
                    {student?.bio && (
                      <div className="flex items-start space-x-3">
                        <FileText className="h-5 w-5 text-indigo-600 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">
                            Bio
                          </p>
                          <p className="text-sm text-gray-600">{student.bio}</p>
                        </div>
                      </div>
                    )}
                    <div className="flex items-start space-x-3">
                      <Calendar className="h-5 w-5 text-indigo-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-700">
                          Member Since
                        </p>
                        <p className="text-sm text-gray-600">
                          {new Date(student?.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Course Details Modal */}
      {showCourseModal && selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative h-64 overflow-hidden">
              {selectedCourse.coverPhoto ? (
                <img
                  src={`http://localhost:5000${selectedCourse.coverPhoto}`}
                  alt={selectedCourse.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
                  <BookOpen className="h-16 w-16 text-white opacity-50" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <button
                onClick={() => {
                  setShowCourseModal(false);
                  setSelectedCourse(null);
                }}
                className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-6 left-6">
                <h2 className="text-3xl font-bold text-white mb-2">
                  {selectedCourse.title}
                </h2>
                <div className="flex items-center space-x-3">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm flex items-center space-x-1">
                    {getCategoryIcon(selectedCourse.type)}{" "}
                    <span>{selectedCourse.type}</span>
                  </span>
                  {selectedCourse.pricingType === "paid" ? (
                    <span className="px-3 py-1 bg-yellow-500 text-white rounded-full text-sm font-semibold">
                      $
                      {selectedCourse.studentPrice || selectedCourse.price || 0}
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm font-semibold">
                      Free
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {selectedCourse.ageLimit && (
                <p className="text-sm text-gray-500">
                  Age: {selectedCourse.ageLimit}
                </p>
              )}
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">
                  Description
                </h3>
                <p className="text-gray-700 whitespace-pre-wrap">
                  {selectedCourse.benefits}
                </p>
              </div>
              {selectedCourse.whatStudentsAchieve && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2 flex items-center">
                    <Target className="h-4 w-4 mr-2" /> What You'll Learn
                  </h3>
                  <p className="text-blue-700 whitespace-pre-wrap">
                    {selectedCourse.whatStudentsAchieve}
                  </p>
                </div>
              )}
              {selectedCourse.sections &&
                selectedCourse.sections.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <Layers className="h-4 w-4 mr-2 text-indigo-600" /> Course
                      Content ({selectedCourse.sections.length} sections)
                    </h3>
                    <div className="space-y-2">
                      {selectedCourse.sections.map((section, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                        >
                          <div>
                            <p className="font-medium">
                              {idx + 1}. {section.title}
                            </p>
                            <p className="text-xs text-gray-500">
                              {section.materials?.length || 0} materials
                            </p>
                          </div>
                          {section.quiz && (
                            <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
                              Has Quiz
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              <div className="border-t pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">
                      Instructor:{" "}
                      {selectedCourse.instructorId?.name || "Expert Instructor"}
                    </p>
                    <p className="text-sm text-gray-500">
                      Students Enrolled:{" "}
                      {selectedCourse.enrolledStudents?.length || 0}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      fetchInstructorDetails(selectedCourse.instructorId?._id)
                    }
                    className="px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-lg text-sm hover:bg-indigo-200 transition-colors flex items-center gap-1"
                  >
                    <Info className="h-3 w-3" />
                    View Instructor Profile
                  </button>
                </div>
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowCourseModal(false);
                  setSelectedCourse(null);
                }}
                className="px-4 py-2 border rounded-lg"
              >
                Close
              </button>
              {!enrolledCourseIds.includes(selectedCourse._id) && (
                <button
                  onClick={() => {
                    setShowCourseModal(false);
                    handleEnrollCourse(selectedCourse);
                  }}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  {selectedCourse.pricingType === "free"
                    ? "Enroll Now"
                    : `Buy $${selectedCourse.studentPrice || selectedCourse.price || 0}`}
                </button>
              )}
              {enrolledCourseIds.includes(selectedCourse._id) && (
                <button
                  onClick={() => {
                    setShowCourseModal(false);
                    handleOpenLearning(selectedCourse);
                  }}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg"
                >
                  Start Learning
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Instructor Details Modal */}
      {showInstructorModal && instructorDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b sticky top-0 bg-white z-10">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">
                  Instructor Profile
                </h2>
                <button
                  onClick={() => {
                    setShowInstructorModal(false);
                    setInstructorDetails(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              {/* Profile Header */}
              <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg">
                {instructorDetails.profileImage ? (
                  <img
                    src={`http://localhost:5000${instructorDetails.profileImage}`}
                    alt={instructorDetails.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-indigo-200"
                  />
                ) : (
                  <div className="w-24 h-24 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">
                      {instructorDetails.name?.charAt(0) || "I"}
                    </span>
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800">
                    {instructorDetails.name}
                  </h3>
                  <p className="text-gray-600">{instructorDetails.email}</p>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <p className="text-sm text-gray-500">
                      <span className="font-medium">Expertise:</span>{" "}
                      {instructorDetails.expertise || "Not specified"}
                    </p>
                    <p className="text-sm text-gray-500">
                      <span className="font-medium">Joined:</span>{" "}
                      {new Date(
                        instructorDetails.createdAt,
                      ).toLocaleDateString()}
                    </p>
                    {instructorDetails.contactNumber && (
                      <p className="text-sm text-gray-500">
                        <span className="font-medium">Contact:</span>{" "}
                        {instructorDetails.contactNumber}
                      </p>
                    )}
                    {instructorDetails.address && (
                      <p className="text-sm text-gray-500">
                        <span className="font-medium">Address:</span>{" "}
                        {instructorDetails.address}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Bio */}
              {instructorDetails.bio && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <FileText className="h-4 w-4 mr-2 text-indigo-600" />
                    Bio
                  </h4>
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {instructorDetails.bio}
                  </p>
                </div>
              )}

              {/* Teaching Areas */}
              {instructorDetails.teachingAreas &&
                instructorDetails.teachingAreas.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <BriefcaseIcon className="h-4 w-4 mr-2 text-indigo-600" />
                      Teaching Areas
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {instructorDetails.teachingAreas.map((area, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              {/* Education */}
              {instructorDetails.education &&
                instructorDetails.education.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <EducationIcon className="h-4 w-4 mr-2 text-indigo-600" />
                      Education
                    </h4>
                    <div className="space-y-3">
                      {instructorDetails.education.map((edu, idx) => (
                        <div
                          key={idx}
                          className="border rounded-lg p-3 bg-white"
                        >
                          <p className="font-semibold text-gray-800">
                            {edu.degree}
                          </p>
                          <p className="text-sm text-gray-600">
                            {edu.institution}
                          </p>
                          {edu.year && (
                            <p className="text-xs text-gray-500">{edu.year}</p>
                          )}
                          {edu.description && (
                            <p className="text-sm text-gray-600 mt-1">
                              {edu.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* Awards */}
              {instructorDetails.awards &&
                instructorDetails.awards.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <Award className="h-4 w-4 mr-2 text-indigo-600" />
                      Awards & Recognition
                    </h4>
                    <div className="space-y-3">
                      {instructorDetails.awards.map((award, idx) => (
                        <div
                          key={idx}
                          className="border rounded-lg p-3 bg-white"
                        >
                          <p className="font-semibold text-gray-800">
                            {award.title}
                          </p>
                          <p className="text-sm text-gray-600">
                            {award.organization}
                          </p>
                          {award.year && (
                            <p className="text-xs text-gray-500">
                              {award.year}
                            </p>
                          )}
                          {award.description && (
                            <p className="text-sm text-gray-600 mt-1">
                              {award.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* Social Links */}
              {instructorDetails.socialLinks && (
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <Globe className="h-4 w-4 mr-2 text-indigo-600" />
                    Social Links
                  </h4>
                  <div className="space-y-2">
                    {instructorDetails.socialLinks.linkedin && (
                      <a
                        href={instructorDetails.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 text-sm"
                      >
                        <Linkedin className="h-4 w-4" />
                        LinkedIn Profile
                      </a>
                    )}
                    {instructorDetails.socialLinks.twitter && (
                      <a
                        href={instructorDetails.socialLinks.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 text-sm"
                      >
                        <Twitter className="h-4 w-4" />
                        Twitter/X Profile
                      </a>
                    )}
                    {instructorDetails.socialLinks.website && (
                      <a
                        href={instructorDetails.socialLinks.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 text-sm"
                      >
                        <Globe className="h-4 w-4" />
                        Personal Website
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Message Button */}
              <div className="border-t pt-4 flex justify-end">
                <button
                  onClick={() => {
                    setShowInstructorModal(false);
                    setSelectedRecipient({
                      id: instructorDetails._id,
                      name: instructorDetails.name,
                      model: "Instructor",
                    });
                    setMessageSubject("");
                    setMessageText("");
                    setShowNewMessageModal(true);
                  }}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
                >
                  <SendIcon className="h-4 w-4" />
                  Message Instructor
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Learning Modal */}
      {showLearningModal && selectedLearningCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white z-10 p-4 border-b flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {selectedLearningCourse.title}
                </h2>
                <p className="text-sm text-gray-500">
                  {selectedLearningCourse.sections?.length > 0
                    ? "Course Content"
                    : "Course Materials"}
                </p>
              </div>
              <button
                onClick={() => {
                  setShowLearningModal(false);
                  setSelectedLearningCourse(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6">
              {selectedLearningCourse.sections &&
              selectedLearningCourse.sections.length > 0 ? (
                <div className="space-y-4">
                  {selectedLearningCourse.sections.map((section, idx) => {
                    const progress =
                      studentProgress[selectedLearningCourse._id];
                    const isUnlocked = isSectionUnlocked(
                      selectedLearningCourse,
                      idx,
                      progress,
                    );
                    const sectionProgress = progress?.sections?.find(
                      (s) => s.sectionId === section._id,
                    );
                    const isCompleted = sectionProgress?.isCompleted || false;
                    const quizPassed = sectionProgress?.lastQuizPassed || false;
                    return (
                      <div
                        key={section._id}
                        className="border rounded-lg overflow-hidden"
                      >
                        <div
                          className={`p-4 flex justify-between items-center cursor-pointer ${!isUnlocked ? "bg-gray-100 opacity-75" : "bg-gray-50 hover:bg-gray-100"}`}
                          onClick={() =>
                            isUnlocked && toggleSection(section._id)
                          }
                        >
                          <div className="flex items-center space-x-3">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center ${isCompleted ? "bg-green-500 text-white" : isUnlocked ? "bg-indigo-100 text-indigo-600" : "bg-gray-300 text-gray-500"}`}
                            >
                              {isCompleted ? (
                                <CheckCircle className="h-4 w-4" />
                              ) : (
                                idx + 1
                              )}
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-800">
                                {section.title}
                              </h3>
                              {section.description && (
                                <p className="text-sm text-gray-500">
                                  {section.description}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            {section.materials?.length > 0 && (
                              <span className="text-xs text-gray-500">
                                {section.materials.length} materials
                              </span>
                            )}
                            {section.quiz && (
                              <span
                                className={`text-xs px-2 py-1 rounded-full ${quizPassed ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"}`}
                              >
                                {quizPassed ? "Quiz Passed" : "Quiz Available"}
                              </span>
                            )}
                            {!isUnlocked && (
                              <Lock className="h-4 w-4 text-gray-400" />
                            )}
                            {expandedSections[section._id] ? (
                              <ChevronUp className="h-5 w-5 text-gray-400" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-gray-400" />
                            )}
                          </div>
                        </div>
                        {expandedSections[section._id] && isUnlocked && (
                          <div className="p-4 border-t space-y-4">
                            {section.materials &&
                              section.materials.length > 0 && (
                                <div>
                                  <h4 className="font-medium text-gray-700 mb-2">
                                    Materials
                                  </h4>
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {section.materials.map((material, mIdx) => (
                                      <div
                                        key={mIdx}
                                        className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                                      >
                                        <div className="flex items-center space-x-2">
                                          {material.type === "pdf" && (
                                            <FileText className="h-4 w-4 text-red-500" />
                                          )}
                                          {material.type === "ppt" && (
                                            <FileText className="h-4 w-4 text-orange-500" />
                                          )}
                                          {material.type === "image" && (
                                            <Image className="h-4 w-4 text-green-500" />
                                          )}
                                          {material.type === "video" && (
                                            <Video className="h-4 w-4 text-purple-500" />
                                          )}
                                          <span className="text-sm">
                                            {material.name}
                                          </span>
                                        </div>
                                        <button
                                          onClick={() =>
                                            handleViewMaterial(material)
                                          }
                                          className="px-2 py-1 bg-indigo-600 text-white rounded text-xs hover:bg-indigo-700"
                                        >
                                          View
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            {section.quiz && !quizPassed && (
                              <div className="bg-yellow-50 rounded-lg p-4">
                                <div className="flex justify-between items-center">
                                  <div>
                                    <h4 className="font-semibold text-yellow-800 flex items-center">
                                      <HelpCircle className="h-4 w-4 mr-1" />{" "}
                                      {section.quiz.title}
                                    </h4>
                                    <p className="text-sm text-yellow-700">
                                      {section.quiz.description}
                                    </p>
                                    <p className="text-xs text-yellow-600 mt-1">
                                      Passing Score: {section.quiz.passingScore}
                                      % | Questions:{" "}
                                      {section.quiz.questions?.length || 0}
                                    </p>
                                  </div>
                                  <button
                                    onClick={() => handleOpenQuiz(section)}
                                    className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 text-sm"
                                  >
                                    Take Quiz
                                  </button>
                                </div>
                              </div>
                            )}
                            {section.quiz && quizPassed && (
                              <div className="bg-green-50 rounded-lg p-4">
                                <div className="flex justify-between items-center">
                                  <div>
                                    <h4 className="font-semibold text-green-800 flex items-center">
                                      <CheckCircle className="h-4 w-4 mr-1" />{" "}
                                      {section.quiz.title}
                                    </h4>
                                    <p className="text-sm text-green-700">
                                      You have successfully completed this quiz!
                                    </p>
                                  </div>
                                  <Trophy className="h-8 w-8 text-green-500" />
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                        {!isUnlocked && (
                          <div className="p-4 border-t bg-gray-50">
                            <p className="text-sm text-gray-500 flex items-center">
                              <Lock className="h-4 w-4 mr-2" /> Complete the
                              previous section's quiz to unlock this section.
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                renderLegacyMaterials()
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quiz Modal */}
      {showQuizModal && currentQuiz && currentSection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white z-10 p-4 border-b">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    {currentQuiz.title}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {currentSection.title}
                  </p>
                </div>
                <button
                  onClick={handleCloseQuiz}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            {!quizResult ? (
              <div className="p-6 space-y-6">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm text-blue-700">
                    Passing Score: {currentQuiz.passingScore}% | Total
                    Questions: {currentQuiz.questions.length}
                  </p>
                  {currentQuiz.timeLimit > 0 && (
                    <p className="text-sm text-blue-700">
                      Time Limit: {currentQuiz.timeLimit} minutes
                    </p>
                  )}
                </div>
                {currentQuiz.questions.map((question, qIdx) => (
                  <div key={qIdx} className="border rounded-lg p-4">
                    <p className="font-medium text-gray-800 mb-3">
                      {qIdx + 1}. {question.questionText}
                    </p>
                    <div className="space-y-2 ml-4">
                      {question.options.map((option, optIdx) => (
                        <label
                          key={optIdx}
                          className="flex items-center space-x-3 cursor-pointer p-2 rounded-lg hover:bg-gray-50"
                        >
                          <input
                            type="radio"
                            name={`question_${qIdx}`}
                            value={optIdx}
                            checked={quizAnswers[qIdx] === optIdx}
                            onChange={() => handleAnswerSelect(qIdx, optIdx)}
                            className="h-4 w-4 text-indigo-600"
                          />
                          <span className="text-gray-700">
                            {String.fromCharCode(65 + optIdx)}. {option}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="flex justify-end">
                  <button
                    onClick={handleSubmitQuiz}
                    disabled={quizSubmitting}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center space-x-2"
                  >
                    {quizSubmitting ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-4 w-4" />
                        <span>Submit Quiz</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6">
                <div
                  className={`rounded-lg p-6 text-center ${quizResult.passed ? "bg-green-50" : "bg-red-50"}`}
                >
                  {quizResult.passed ? (
                    <Trophy className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  ) : (
                    <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
                  )}
                  <h3
                    className={`text-2xl font-bold ${quizResult.passed ? "text-green-700" : "text-red-700"}`}
                  >
                    {quizResult.passed
                      ? "Congratulations! You Passed!"
                      : "Not This Time!"}
                  </h3>
                  <p className="mt-2 text-gray-600">
                    You scored {quizResult.correctCount} out of{" "}
                    {quizResult.totalQuestions} (
                    {Math.round(quizResult.percentage)}%)
                  </p>
                  <p className="text-sm">
                    Passing score required: {quizResult.passingScore}%
                  </p>
                  {!quizResult.passed && (
                    <p className="text-sm text-red-600 mt-2">
                      Please review the material and try again.
                    </p>
                  )}
                </div>
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-800 mb-3">
                    Review Answers
                  </h4>
                  <div className="space-y-3">
                    {quizResult.results.map((result, idx) => (
                      <div
                        key={idx}
                        className={`border rounded-lg p-3 ${result.isCorrect ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}
                      >
                        <p className="font-medium text-gray-800">
                          {idx + 1}. {currentQuiz.questions[idx].questionText}
                        </p>
                        <p className="text-sm mt-1">
                          Your answer:{" "}
                          {String.fromCharCode(65 + result.selectedOption)}.{" "}
                          {
                            currentQuiz.questions[idx].options[
                              result.selectedOption
                            ]
                          }
                        </p>
                        {!result.isCorrect && (
                          <p className="text-sm text-green-600 mt-1">
                            Correct answer:{" "}
                            {String.fromCharCode(65 + result.correctAnswer)}.{" "}
                            {
                              currentQuiz.questions[idx].options[
                                result.correctAnswer
                              ]
                            }
                          </p>
                        )}
                        {result.explanation && (
                          <p className="text-xs text-gray-500 mt-1">
                            Explanation: {result.explanation}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <button
                    onClick={handleCloseQuiz}
                    className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    Continue Learning
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Materials Modal */}
      {showMaterialsModal && currentMaterialCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Course Materials
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {currentMaterialCourse.title}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowMaterialsModal(false);
                    setCourseMaterials([]);
                    setCurrentMaterialCourse(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="p-6">
              {courseMaterials.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900">
                    No materials available
                  </h3>
                  <p className="text-gray-500 mt-2">
                    This course doesn't have any materials yet.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {courseMaterials.map((material, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="p-3 bg-indigo-100 rounded-lg">
                            {material.type === "pdf" && (
                              <FileText className="h-6 w-6 text-red-500" />
                            )}
                            {material.type === "ppt" && (
                              <FileText className="h-6 w-6 text-orange-500" />
                            )}
                            {material.type === "image" && (
                              <Image className="h-6 w-6 text-green-500" />
                            )}
                            {material.type === "video" && (
                              <Video className="h-6 w-6 text-purple-500" />
                            )}
                            {!material.type && (
                              <File className="h-6 w-6 text-gray-500" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">
                              {material.name}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {material.type?.toUpperCase() || "FILE"}
                            </p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          {material.url && (
                            <>
                              <button
                                onClick={() => handleViewMaterial(material)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                title="View"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDownloadMaterial(material)}
                                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                title="Download"
                              >
                                <Download className="h-4 w-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => {
                  setShowMaterialsModal(false);
                  setCourseMaterials([]);
                  setCurrentMaterialCourse(null);
                }}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {showVideoPlayerModal && selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => {
                setShowVideoPlayerModal(false);
                setSelectedVideo(null);
              }}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X className="h-8 w-8" />
            </button>
            <div className="bg-black rounded-xl overflow-hidden">
              <video
                controls
                autoPlay
                className="w-full"
                controlsList="nodownload"
              >
                <source src={`http://localhost:5000${selectedVideo.url}`} />
              </video>
            </div>
            <div className="mt-4 text-white">
              <h3 className="text-lg font-semibold">{selectedVideo.name}</h3>
              <p className="text-sm text-gray-400">
                {selectedVideo.type?.toUpperCase()} Video
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Payment Request Modal */}
      {showPaymentRequestModal && selectedPayCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Complete Payment</h2>
                <button
                  onClick={() => setShowPaymentRequestModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Course: {selectedPayCourse.title}
              </p>
              <p className="text-lg font-bold text-indigo-600 mt-2">
                Amount: $
                {selectedPayCourse.studentPrice || selectedPayCourse.price || 0}
              </p>
            </div>
            <div className="p-6 space-y-4">
              {adminBankDetails.length > 0 && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2 flex items-center">
                    <Building2 className="h-4 w-4 mr-2" /> Bank Transfer Details
                  </h3>
                  {adminBankDetails.map((bank, idx) => (
                    <div key={idx} className="mt-2 p-2 bg-white rounded">
                      <p>
                        <span className="font-medium">Bank:</span>{" "}
                        {bank.bankName}
                      </p>
                      <p>
                        <span className="font-medium">Account Name:</span>{" "}
                        {bank.accountName}
                      </p>
                      <p>
                        <span className="font-medium">Account Number:</span>{" "}
                        {bank.accountNumber}
                      </p>
                      <p>
                        <span className="font-medium">Branch:</span>{" "}
                        {bank.branch}
                      </p>
                      {bank.ifscCode && (
                        <p>
                          <span className="font-medium">IFSC Code:</span>{" "}
                          {bank.ifscCode}
                        </p>
                      )}
                      {bank.instructions && (
                        <p className="text-sm mt-2 text-blue-600">
                          {bank.instructions}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
              <div className="border-t pt-4">
                <h3 className="font-semibold text-gray-800 mb-3">
                  Your Bank Details for Verification
                </h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Bank Name *"
                    value={paymentForm.bankName}
                    onChange={(e) =>
                      setPaymentForm({
                        ...paymentForm,
                        bankName: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Account Holder Name *"
                    value={paymentForm.accountName}
                    onChange={(e) =>
                      setPaymentForm({
                        ...paymentForm,
                        accountName: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Account Number *"
                    value={paymentForm.accountNumber}
                    onChange={(e) =>
                      setPaymentForm({
                        ...paymentForm,
                        accountNumber: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Transaction ID / Reference Number"
                    value={paymentForm.transactionId}
                    onChange={(e) =>
                      setPaymentForm({
                        ...paymentForm,
                        transactionId: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>
              <div className="border-t pt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Screenshot (Optional)
                </label>
                <div className="flex items-center space-x-4">
                  {screenshotPreview ? (
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden border">
                      <img
                        src={screenshotPreview}
                        alt="Screenshot preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => {
                          setScreenshotFile(null);
                          setScreenshotPreview("");
                        }}
                        className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-0.5"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-indigo-500">
                      <Upload className="h-6 w-6 text-gray-400" />
                      <span className="text-xs text-gray-500 mt-1">Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleScreenshotUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                  <p className="text-xs text-gray-500">
                    Upload payment screenshot for faster verification
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => setShowPaymentRequestModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitPaymentRequest}
                disabled={paymentProcessing}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {paymentProcessing ? "Submitting..." : "Submit Payment Request"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {showProfileEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Edit Profile</h2>
                <button
                  onClick={() => setShowProfileEditModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profileFormData.name}
                  onChange={(e) =>
                    setProfileFormData({
                      ...profileFormData,
                      name: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Education Status
                </label>
                <select
                  value={profileFormData.educationStatus}
                  onChange={(e) =>
                    setProfileFormData({
                      ...profileFormData,
                      educationStatus: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  <option value="">Select</option>
                  <option value="High School">High School</option>
                  <option value="Undergraduate">Undergraduate</option>
                  <option value="Graduate">Graduate</option>
                  <option value="Post Graduate">Post Graduate</option>
                  <option value="Working Professional">
                    Working Professional
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Major/Field of Study
                </label>
                <input
                  type="text"
                  value={profileFormData.major}
                  onChange={(e) =>
                    setProfileFormData({
                      ...profileFormData,
                      major: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="e.g., Computer Science, Business, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Interested Course Type
                </label>
                <select
                  value={profileFormData.interestedCourseType}
                  onChange={(e) =>
                    setProfileFormData({
                      ...profileFormData,
                      interestedCourseType: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  <option value="All">All Categories</option>
                  <option value="Programming">Programming</option>
                  <option value="Design">Design</option>
                  <option value="Business">Business</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Photography">Photography</option>
                  <option value="Music">Music</option>
                  <option value="Language">Language</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Bio
                </label>
                <textarea
                  rows="3"
                  value={profileFormData.bio}
                  onChange={(e) =>
                    setProfileFormData({
                      ...profileFormData,
                      bio: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Tell us about yourself..."
                />
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => setShowProfileEditModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateCompleteProfile}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showChangePasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">Change Password</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      currentPassword: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      newPassword: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => setShowChangePasswordModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleChangePassword}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
              >
                Change Password
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Message Modal */}
      {showNewMessageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">New Message</h2>
                <button
                  onClick={() => {
                    setShowNewMessageModal(false);
                    setSelectedRecipient(null);
                    setMessageSubject("");
                    setMessageText("");
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Recipient
                </label>
                <select
                  value={selectedRecipient?.id || ""}
                  onChange={(e) => {
                    const recipient = recipients.find(
                      (r) => r.id === e.target.value,
                    );
                    setSelectedRecipient(recipient);
                  }}
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  <option value="">Select recipient</option>
                  {recipients.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} ({r.model})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  value={messageSubject}
                  onChange={(e) => setMessageSubject(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Enter subject"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  rows="5"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Type your message here..."
                />
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowNewMessageModal(false);
                  setSelectedRecipient(null);
                  setMessageSubject("");
                  setMessageText("");
                }}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleSendMessage}
                disabled={
                  !selectedRecipient ||
                  !messageSubject ||
                  !messageText ||
                  apiLoading
                }
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50"
              >
                {apiLoading ? "Sending..." : "Send Message"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
