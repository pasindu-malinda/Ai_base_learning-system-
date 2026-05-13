// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import {
//   BookOpen,
//   Plus,
//   Edit2,
//   Trash2,
//   Eye,
//   X,
//   Upload,
//   FileText,
//   Image,
//   File,
//   GraduationCap,
//   LogOut,
//   Menu,
//   ChevronRight,
//   Target,
//   DollarSign,
//   Send,
//   CheckCircle,
//   Clock,
//   XCircle,
//   TrendingUp,
//   CreditCard,
//   History,
//   Building2,
//   Calendar,
//   Video,
//   Play,
//   ImageIcon,
//   Layers,
//   HelpCircle,
//   Check,
//   Radio,
//   PlusCircle,
//   Save,
//   RefreshCw,
//   List,
//   ChevronDown,
//   ChevronUp,
//   MoreVertical,
//   Copy,
//   Trash,
//   Edit,
//   Lock,
//   Unlock,
// } from "lucide-react";

// const InstructorDashboard = () => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [showForm, setShowForm] = useState(false);
//   const [editingCourse, setEditingCourse] = useState(null);
//   const [viewingCourse, setViewingCourse] = useState(null);
//   const [showViewModal, setShowViewModal] = useState(false);
//   const [showPaymentRequestModal, setShowPaymentRequestModal] = useState(false);
//   const [activeMainTab, setActiveMainTab] = useState("courses");
//   const navigate = useNavigate();

//   // Course state
//   const [courses, setCourses] = useState([]);
//   const [formData, setFormData] = useState({
//     title: "",
//     type: "",
//     benefits: "",
//     ageLimit: "",
//     materials: [],
//     sections: [],
//     whatStudentsAchieve: "",
//     pricingType: "free",
//     price: "",
//     status: "draft",
//     coverPhoto: "",
//     _id: null,
//   });
//   const [materialType, setMaterialType] = useState("pdf");
//   const [materialFile, setMaterialFile] = useState(null);
//   const [coverPhotoFile, setCoverPhotoFile] = useState(null);
//   const [coverPhotoPreview, setCoverPhotoPreview] = useState("");
//   const [uploading, setUploading] = useState(false);
//   const [apiLoading, setApiLoading] = useState(false);
//   const [activeFilter, setActiveFilter] = useState("all");

//   // Section and Quiz states
//   const [showSectionModal, setShowSectionModal] = useState(false);
//   const [editingSection, setEditingSection] = useState(null);
//   const [sectionForm, setSectionForm] = useState({
//     title: "",
//     description: "",
//   });
//   const [showMaterialModal, setShowMaterialModal] = useState(false);
//   const [selectedSection, setSelectedSection] = useState(null);
//   const [uploadingMaterial, setUploadingMaterial] = useState(false);
//   const [showQuizModal, setShowQuizModal] = useState(false);
//   const [quizForm, setQuizForm] = useState({
//     title: "",
//     description: "",
//     passingScore: 70,
//     timeLimit: 0,
//     questions: [],
//   });
//   const [editingQuestion, setEditingQuestion] = useState(null);
//   const [showQuestionModal, setShowQuestionModal] = useState(false);
//   const [questionForm, setQuestionForm] = useState({
//     questionText: "",
//     options: ["", "", "", ""],
//     correctAnswer: 0,
//     explanation: "",
//   });
//   const [expandedSections, setExpandedSections] = useState({});

//   // Payment request state
//   const [paymentRequests, setPaymentRequests] = useState([]);
//   const [paymentRequestStats, setPaymentRequestStats] = useState({
//     totalRequested: 0,
//     pendingAmount: 0,
//     completedAmount: 0,
//     totalRequests: 0,
//     pendingRequests: 0,
//     completedRequests: 0,
//   });
//   const [selectedCoursesForRequest, setSelectedCoursesForRequest] = useState(
//     [],
//   );
//   const [requestBankDetails, setRequestBankDetails] = useState({
//     bankName: "",
//     accountName: "",
//     accountNumber: "",
//     branch: "",
//   });
//   const [selectedMonth, setSelectedMonth] = useState(
//     new Date().toLocaleString("default", { month: "long" }),
//   );
//   const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
//   const [approvedCourses, setApprovedCourses] = useState([]);

//   const months = [
//     "January",
//     "February",
//     "March",
//     "April",
//     "May",
//     "June",
//     "July",
//     "August",
//     "September",
//     "October",
//     "November",
//     "December",
//   ];
//   const years = [2024, 2025, 2026];

//   // Configure axios with token
//   const axiosInstance = axios.create({
//     baseURL: "http://localhost:5000/api",
//   });

//   axiosInstance.interceptors.request.use((config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   });

//   // Toggle section expansion
//   const toggleSection = (sectionId) => {
//     setExpandedSections((prev) => ({ ...prev, [sectionId]: !prev[sectionId] }));
//   };

//   // Upload file to server
//   const uploadFile = async (file, type) => {
//     const formData = new FormData();
//     formData.append(type, file);
//     try {
//       const response = await axiosInstance.post("/upload/material", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       return response.data;
//     } catch (error) {
//       console.error("Upload error:", error);
//       throw error;
//     }
//   };

//   const uploadCoverPhoto = async (file) => {
//     const formData = new FormData();
//     formData.append("coverPhoto", file);
//     try {
//       const response = await axiosInstance.post(
//         "/upload/cover-photo",
//         formData,
//         {
//           headers: { "Content-Type": "multipart/form-data" },
//         },
//       );
//       return response.data;
//     } catch (error) {
//       console.error("Upload cover error:", error);
//       throw error;
//     }
//   };

//   // Fetch courses
//   const fetchCourses = async () => {
//     try {
//       setApiLoading(true);
//       const response = await axiosInstance.get("/courses");
//       if (response.data.success) {
//         setCourses(response.data.courses);
//         const approved = response.data.courses.filter(
//           (c) => c.status === "approved",
//         );
//         setApprovedCourses(approved);
//       }
//     } catch (error) {
//       console.error("Error fetching courses:", error);
//       if (error.response?.status === 401) navigate("/login/instructor");
//     } finally {
//       setApiLoading(false);
//     }
//   };

//   // Fetch payment requests
//   const fetchPaymentRequests = async () => {
//     try {
//       const response = await axiosInstance.get("/payments/my-requests");
//       if (response.data.success) {
//         setPaymentRequests(response.data.requests);
//         setPaymentRequestStats(response.data.stats);
//       }
//     } catch (error) {
//       console.error("Error fetching payment requests:", error);
//     }
//   };

//   useEffect(() => {
//     const fetchUserData = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const storedUser = localStorage.getItem("user");
//         if (!token || !storedUser) {
//           navigate("/login/instructor");
//           return;
//         }
//         setUser(JSON.parse(storedUser));
//         await fetchCourses();
//         await fetchPaymentRequests();
//       } catch (error) {
//         console.error("Error:", error);
//         navigate("/login/instructor");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchUserData();
//   }, [navigate]);

//   // Expand first section when sections load
//   useEffect(() => {
//     if (formData?.sections?.length > 0) {
//       const sections = formData.sections || [];
//       const newExpanded = {};
//       sections.forEach((section, idx) => {
//         if (section._id) {
//           newExpanded[section._id] = idx === 0;
//         }
//       });
//       setExpandedSections(newExpanded);
//     }
//   }, [formData?.sections]);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     navigate("/login/instructor");
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleCoverPhotoChange = async (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setCoverPhotoFile(file);
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setCoverPhotoPreview(reader.result);
//       };
//       reader.readAsDataURL(file);

//       setUploading(true);
//       try {
//         const result = await uploadCoverPhoto(file);
//         setFormData({ ...formData, coverPhoto: result.url });
//         alert("Cover photo uploaded successfully!");
//       } catch (error) {
//         alert("Error uploading cover photo");
//       } finally {
//         setUploading(false);
//       }
//     }
//   };

//   const handleAddMaterial = async () => {
//     if (materialFile) {
//       setUploading(true);
//       try {
//         const result = await uploadFile(materialFile, "material");
//         const newMaterial = {
//           type: result.type,
//           name: result.name,
//           url: result.url,
//         };
//         setFormData({
//           ...formData,
//           materials: [...formData.materials, newMaterial],
//         });
//         setMaterialFile(null);
//         alert("File uploaded successfully!");
//       } catch (error) {
//         alert("Error uploading file");
//       } finally {
//         setUploading(false);
//       }
//     }
//   };

//   const handleRemoveMaterial = (index) => {
//     const updatedMaterials = formData.materials.filter((_, i) => i !== index);
//     setFormData({ ...formData, materials: updatedMaterials });
//   };

//   // Section functions - Now working locally without saving course first
//   const handleAddSection = () => {
//     if (!sectionForm.title) {
//       alert("Please enter section title");
//       return;
//     }

//     const newSection = {
//       _id: `temp-${Date.now()}-${Math.random()}`,
//       title: sectionForm.title,
//       description: sectionForm.description || "",
//       order: (formData.sections || []).length,
//       materials: [],
//       quiz: null,
//       isLocked: (formData.sections || []).length === 0 ? false : true,
//     };

//     setFormData({
//       ...formData,
//       sections: [...(formData.sections || []), newSection],
//     });

//     // Auto-expand new section
//     setExpandedSections((prev) => ({ ...prev, [newSection._id]: true }));

//     setShowSectionModal(false);
//     setSectionForm({ title: "", description: "" });
//     alert("Section added successfully!");
//   };

//   const handleUpdateSection = () => {
//     if (!sectionForm.title) {
//       alert("Please enter section title");
//       return;
//     }

//     const updatedSections = (formData.sections || []).map((s) =>
//       s._id === editingSection._id
//         ? {
//             ...s,
//             title: sectionForm.title,
//             description: sectionForm.description || "",
//           }
//         : s,
//     );

//     setFormData({ ...formData, sections: updatedSections });
//     setShowSectionModal(false);
//     setEditingSection(null);
//     setSectionForm({ title: "", description: "" });
//     alert("Section updated successfully!");
//   };

//   const handleDeleteSection = (sectionId) => {
//     if (
//       window.confirm(
//         "Delete this section? All materials and quizzes will be lost.",
//       )
//     ) {
//       const updatedSections = (formData.sections || []).filter(
//         (s) => s._id !== sectionId,
//       );
//       setFormData({ ...formData, sections: updatedSections });

//       // Remove from expanded state
//       const newExpanded = { ...expandedSections };
//       delete newExpanded[sectionId];
//       setExpandedSections(newExpanded);

//       alert("Section deleted successfully!");
//     }
//   };

//   // Handle editing existing course sections (from database)
//   const handleEditExistingSection = async () => {
//     if (!sectionForm.title) {
//       alert("Please enter section title");
//       return;
//     }

//     const courseId = editingCourse?._id;
//     if (
//       courseId &&
//       editingSection._id &&
//       !editingSection._id.toString().startsWith("temp-")
//     ) {
//       // This is a real database section, update via API
//       try {
//         setApiLoading(true);
//         const response = await axiosInstance.put(
//           `/courses/${courseId}/sections/${editingSection._id}`,
//           {
//             title: sectionForm.title,
//             description: sectionForm.description,
//           },
//         );
//         if (response.data.success) {
//           const updatedSections = (formData.sections || []).map((s) =>
//             s._id === editingSection._id ? response.data.section : s,
//           );
//           setFormData({ ...formData, sections: updatedSections });

//           // Also update editingCourse if it exists
//           if (editingCourse) {
//             setEditingCourse({ ...editingCourse, sections: updatedSections });
//           }

//           setShowSectionModal(false);
//           setEditingSection(null);
//           setSectionForm({ title: "", description: "" });
//           alert("Section updated successfully!");
//         }
//       } catch (error) {
//         console.error("Error updating section:", error);
//         alert(error.response?.data?.message || "Error updating section");
//       } finally {
//         setApiLoading(false);
//       }
//     } else {
//       // This is a temporary section, update locally
//       handleUpdateSection();
//     }
//   };

//   // Material functions - Working locally
//   const handleUploadSectionMaterial = async () => {
//     if (!materialFile) {
//       alert("Please select a file");
//       return;
//     }
//     if (!selectedSection || !selectedSection._id) {
//       alert("Section not selected or invalid section ID");
//       return;
//     }

//     try {
//       setUploadingMaterial(true);
//       const formDataUpload = new FormData();
//       formDataUpload.append("material", materialFile);
//       const uploadResponse = await axiosInstance.post(
//         "/upload/material",
//         formDataUpload,
//         {
//           headers: { "Content-Type": "multipart/form-data" },
//         },
//       );

//       if (uploadResponse.data.success) {
//         const newMaterial = {
//           _id: `temp-material-${Date.now()}-${Math.random()}`,
//           type: uploadResponse.data.type,
//           name: uploadResponse.data.name,
//           url: uploadResponse.data.url,
//         };

//         const updatedSections = (formData.sections || []).map((s) =>
//           s._id === selectedSection._id
//             ? { ...s, materials: [...(s.materials || []), newMaterial] }
//             : s,
//         );

//         setFormData({ ...formData, sections: updatedSections });

//         // Also update editingCourse if it exists
//         if (editingCourse) {
//           setEditingCourse({ ...editingCourse, sections: updatedSections });
//         }

//         setShowMaterialModal(false);
//         setMaterialFile(null);
//         alert("Material added successfully!");
//       }
//     } catch (error) {
//       console.error("Error uploading material:", error);
//       alert(error.response?.data?.message || "Error uploading material");
//     } finally {
//       setUploadingMaterial(false);
//     }
//   };

//   const handleRemoveSectionMaterial = (sectionId, materialId) => {
//     if (!sectionId || !materialId) {
//       alert("Invalid section or material ID");
//       return;
//     }
//     if (window.confirm("Remove this material?")) {
//       const updatedSections = (formData.sections || []).map((s) =>
//         s._id === sectionId
//           ? { ...s, materials: s.materials.filter((m) => m._id !== materialId) }
//           : s,
//       );
//       setFormData({ ...formData, sections: updatedSections });

//       // Also update editingCourse if it exists
//       if (editingCourse) {
//         setEditingCourse({ ...editingCourse, sections: updatedSections });
//       }

//       alert("Material removed successfully!");
//     }
//   };

//   // Quiz functions - Working locally
//   const handleAddQuestion = () => {
//     if (!questionForm.questionText) {
//       alert("Please enter question text");
//       return;
//     }
//     const emptyOptions = questionForm.options.some((opt) => !opt.trim());
//     if (emptyOptions) {
//       alert("Please fill all options");
//       return;
//     }

//     const newQuestion = {
//       _id: `temp-question-${Date.now()}-${Math.random()}`,
//       questionText: questionForm.questionText,
//       options: [...questionForm.options],
//       correctAnswer: questionForm.correctAnswer,
//       explanation: questionForm.explanation,
//     };

//     if (editingQuestion) {
//       const updatedQuestions = quizForm.questions.map((q) =>
//         q._id === editingQuestion._id ? newQuestion : q,
//       );
//       setQuizForm({ ...quizForm, questions: updatedQuestions });
//     } else {
//       setQuizForm({
//         ...quizForm,
//         questions: [...quizForm.questions, newQuestion],
//       });
//     }

//     setShowQuestionModal(false);
//     setEditingQuestion(null);
//     setQuestionForm({
//       questionText: "",
//       options: ["", "", "", ""],
//       correctAnswer: 0,
//       explanation: "",
//     });
//   };

//   const handleRemoveQuestion = (questionId) => {
//     if (window.confirm("Remove this question?")) {
//       setQuizForm({
//         ...quizForm,
//         questions: quizForm.questions.filter((q) => q._id !== questionId),
//       });
//     }
//   };

//   const handleEditQuestion = (question) => {
//     setEditingQuestion(question);
//     setQuestionForm({
//       questionText: question.questionText,
//       options: [...question.options],
//       correctAnswer: question.correctAnswer,
//       explanation: question.explanation || "",
//     });
//     setShowQuestionModal(true);
//   };

//   const handleSaveQuiz = () => {
//     if (!quizForm.title) {
//       alert("Please enter quiz title");
//       return;
//     }
//     if (quizForm.questions.length === 0) {
//       alert("Please add at least one question");
//       return;
//     }
//     if (!selectedSection || !selectedSection._id) {
//       alert("Section not selected or invalid section ID");
//       return;
//     }

//     // Clean up questions - remove temporary _ids for storage
//     const cleanedQuestions = quizForm.questions.map((q) => {
//       const { _id, ...rest } = q;
//       return rest;
//     });

//     const newQuiz = {
//       title: quizForm.title,
//       description: quizForm.description || "",
//       questions: cleanedQuestions,
//       passingScore: quizForm.passingScore,
//       timeLimit: quizForm.timeLimit,
//       createdAt: new Date(),
//     };

//     const updatedSections = (formData.sections || []).map((s) =>
//       s._id === selectedSection._id ? { ...s, quiz: newQuiz } : s,
//     );

//     setFormData({ ...formData, sections: updatedSections });

//     // Also update editingCourse if it exists
//     if (editingCourse) {
//       setEditingCourse({ ...editingCourse, sections: updatedSections });
//     }

//     setShowQuizModal(false);
//     setSelectedSection(null);
//     setQuizForm({
//       title: "",
//       description: "",
//       passingScore: 70,
//       timeLimit: 0,
//       questions: [],
//     });
//     alert("Quiz saved successfully!");
//   };

//   const handleRemoveQuiz = (sectionId) => {
//     if (!sectionId) {
//       alert("Invalid section ID");
//       return;
//     }
//     if (window.confirm("Remove quiz from this section?")) {
//       const updatedSections = (formData.sections || []).map((s) =>
//         s._id === sectionId ? { ...s, quiz: null } : s,
//       );
//       setFormData({ ...formData, sections: updatedSections });

//       // Also update editingCourse if it exists
//       if (editingCourse) {
//         setEditingCourse({ ...editingCourse, sections: updatedSections });
//       }

//       alert("Quiz removed successfully!");
//     }
//   };

//   // Course CRUD

//   // const handleCreateCourse = async () => {
//   //   if (!formData.title || !formData.type || !formData.benefits) {
//   //     alert("Please fill in the course title, type, and benefits");
//   //     return;
//   //   }
//   //   if (
//   //     formData.pricingType === "paid" &&
//   //     (!formData.price || formData.price <= 0)
//   //   ) {
//   //     alert("Please enter a valid course price");
//   //     return;
//   //   }

//   //   try {
//   //     setApiLoading(true);

//   //     // Prepare sections data - remove temporary IDs
//   //     const sectionsToSave = (formData.sections || []).map((section) => {
//   //       const { _id, ...sectionWithoutTempId } = section;
//   //       // Clean up materials temporary IDs
//   //       const cleanedMaterials = (section.materials || []).map((material) => {
//   //         const { _id: materialId, ...materialWithoutId } = material;
//   //         return materialWithoutId;
//   //       });
//   //       // Clean up quiz questions temporary IDs if quiz exists
//   //       let cleanedQuiz = null;
//   //       if (section.quiz) {
//   //         const cleanedQuestions = (section.quiz.questions || []).map(
//   //           (question) => {
//   //             const { _id: questionId, ...questionWithoutId } = question;
//   //             return questionWithoutId;
//   //           },
//   //         );
//   //         cleanedQuiz = {
//   //           ...section.quiz,
//   //           questions: cleanedQuestions,
//   //         };
//   //       }

//   //       return {
//   //         title: section.title,
//   //         description: section.description || "",
//   //         order: section.order || 0,
//   //         materials: cleanedMaterials,
//   //         quiz: cleanedQuiz,
//   //         isLocked: section.isLocked || false,
//   //       };
//   //     });

//   //     const courseData = {
//   //       title: formData.title,
//   //       type: formData.type,
//   //       benefits: formData.benefits,
//   //       ageLimit: formData.ageLimit || "All ages",
//   //       whatStudentsAchieve: formData.whatStudentsAchieve || "",
//   //       materials: formData.materials || [],
//   //       sections: sectionsToSave,
//   //       pricingType: formData.pricingType,
//   //       price: formData.pricingType === "paid" ? parseFloat(formData.price) : 0,
//   //       coverPhoto: formData.coverPhoto,
//   //       status: "draft",
//   //     };

//   //     const response = await axiosInstance.post("/courses", courseData);

//   //     if (response.data.success) {
//   //       await fetchCourses();
//   //       resetForm();
//   //       setShowForm(false);
//   //       alert("Course created successfully!");
//   //     }
//   //   } catch (error) {
//   //     console.error("Error creating course:", error);
//   //     alert(error.response?.data?.message || "Error creating course");
//   //   } finally {
//   //     setApiLoading(false);
//   //   }
//   // };

//   const handleCreateCourse = async () => {
//     if (!formData.title || !formData.type || !formData.benefits) {
//       alert("Please fill in the course title, type, and benefits");
//       return;
//     }
//     if (
//       formData.pricingType === "paid" &&
//       (!formData.price || formData.price <= 0)
//     ) {
//       alert("Please enter a valid course price");
//       return;
//     }

//     try {
//       setApiLoading(true);

//       // Use the same cleaning function
//       const cleanSectionForCreate = (section, index) => {
//         const { _id, ...sectionWithoutId } = section;

//         // Clean materials
//         const cleanedMaterials = (section.materials || []).map((material) => {
//           const { _id: materialId, ...materialWithoutId } = material;
//           return materialWithoutId;
//         });

//         // Clean quiz
//         let cleanedQuiz = null;
//         if (section.quiz) {
//           const cleanedQuestions = (section.quiz.questions || []).map(
//             (question) => {
//               const { _id: questionId, ...questionWithoutId } = question;
//               return questionWithoutId;
//             },
//           );
//           cleanedQuiz = {
//             ...section.quiz,
//             questions: cleanedQuestions,
//           };
//         }

//         return {
//           title: section.title,
//           description: section.description || "",
//           order: index,
//           materials: cleanedMaterials,
//           quiz: cleanedQuiz,
//           isLocked: section.isLocked || false,
//         };
//       };

//       const sectionsToSave = (formData.sections || []).map(
//         cleanSectionForCreate,
//       );

//       const courseData = {
//         title: formData.title,
//         type: formData.type,
//         benefits: formData.benefits,
//         ageLimit: formData.ageLimit || "All ages",
//         whatStudentsAchieve: formData.whatStudentsAchieve || "",
//         materials: formData.materials || [],
//         sections: sectionsToSave,
//         pricingType: formData.pricingType,
//         price: formData.pricingType === "paid" ? parseFloat(formData.price) : 0,
//         coverPhoto: formData.coverPhoto,
//         status: "draft",
//       };

//       const response = await axiosInstance.post("/courses", courseData);

//       if (response.data.success) {
//         await fetchCourses();
//         resetForm();
//         setShowForm(false);
//         alert("Course created successfully!");
//       }
//     } catch (error) {
//       console.error("Error creating course:", error);
//       alert(error.response?.data?.message || "Error creating course");
//     } finally {
//       setApiLoading(false);
//     }
//   };

//   const resetForm = () => {
//     setFormData({
//       title: "",
//       type: "",
//       benefits: "",
//       ageLimit: "",
//       materials: [],
//       sections: [],
//       whatStudentsAchieve: "",
//       pricingType: "free",
//       price: "",
//       status: "draft",
//       coverPhoto: "",
//       _id: null,
//     });
//     setCoverPhotoPreview("");
//     setExpandedSections({});
//   };

//   const handleEditCourse = (course) => {
//     setEditingCourse(course);
//     setFormData({
//       title: course.title,
//       type: course.type,
//       benefits: course.benefits || "",
//       ageLimit: course.ageLimit || "",
//       materials: course.materials || [],
//       sections: course.sections || [],
//       whatStudentsAchieve: course.whatStudentsAchieve || "",
//       pricingType: course.pricingType || "free",
//       price: course.price || course.instructorPrice || 0,
//       status: course.status || "draft",
//       coverPhoto: course.coverPhoto || "",
//       _id: course._id,
//     });
//     setCoverPhotoPreview(course.coverPhoto || "");
//     setShowForm(true);
//   };

//   // const handleUpdateCourse = async () => {
//   //   try {
//   //     setApiLoading(true);

//   //     // Prepare sections data for update
//   //     const sectionsToUpdate = (formData.sections || []).map((section) => {
//   //       // Check if this is a new section (has temp ID)
//   //       const isNewSection = section._id?.toString().startsWith("temp-");

//   //       if (isNewSection) {
//   //         // New section - remove temp ID
//   //         const { _id, ...sectionWithoutId } = section;
//   //         // Clean up materials
//   //         const cleanedMaterials = (section.materials || []).map((material) => {
//   //           if (material._id?.toString().startsWith("temp-")) {
//   //             const { _id, ...materialWithoutId } = material;
//   //             return materialWithoutId;
//   //           }
//   //           return material;
//   //         });
//   //         // Clean up quiz
//   //         let cleanedQuiz = section.quiz;
//   //         if (section.quiz && section.quiz.questions) {
//   //           const cleanedQuestions = section.quiz.questions.map((question) => {
//   //             if (question._id?.toString().startsWith("temp-")) {
//   //               const { _id, ...questionWithoutId } = question;
//   //               return questionWithoutId;
//   //             }
//   //             return question;
//   //           });
//   //           cleanedQuiz = { ...section.quiz, questions: cleanedQuestions };
//   //         }
//   //         return {
//   //           ...sectionWithoutId,
//   //           materials: cleanedMaterials,
//   //           quiz: cleanedQuiz,
//   //         };
//   //       }

//   //       // Existing section - keep as is
//   //       return section;
//   //     });

//   //     const response = await axiosInstance.put(
//   //       `/courses/${editingCourse._id}`,
//   //       {
//   //         title: formData.title,
//   //         type: formData.type,
//   //         benefits: formData.benefits,
//   //         ageLimit: formData.ageLimit,
//   //         whatStudentsAchieve: formData.whatStudentsAchieve,
//   //         materials: formData.materials,
//   //         sections: sectionsToUpdate,
//   //         pricingType: formData.pricingType,
//   //         price:
//   //           formData.pricingType === "paid" ? parseFloat(formData.price) : 0,
//   //         coverPhoto: formData.coverPhoto,
//   //       },
//   //     );
//   //     if (response.data.success) {
//   //       await fetchCourses();
//   //       setShowForm(false);
//   //       setEditingCourse(null);
//   //       resetForm();
//   //       alert("Course updated successfully!");
//   //     }
//   //   } catch (error) {
//   //     console.error("Error updating course:", error);
//   //     alert(error.response?.data?.message || "Error updating course");
//   //   } finally {
//   //     setApiLoading(false);
//   //   }
//   // };

//   const handleUpdateCourse = async () => {
//     try {
//       setApiLoading(true);

//       // Deep clean function to remove all temporary _id fields
//       const cleanSection = (section) => {
//         // Create a new object without the _id if it's temporary
//         const cleanedSection = { ...section };

//         // Remove _id if it starts with "temp-"
//         if (
//           cleanedSection._id &&
//           cleanedSection._id.toString().startsWith("temp-")
//         ) {
//           delete cleanedSection._id;
//         }

//         // Clean materials array - remove temporary _id from each material
//         if (cleanedSection.materials && cleanedSection.materials.length > 0) {
//           cleanedSection.materials = cleanedSection.materials.map(
//             (material) => {
//               const cleanedMaterial = { ...material };
//               if (
//                 cleanedMaterial._id &&
//                 cleanedMaterial._id.toString().startsWith("temp-")
//               ) {
//                 delete cleanedMaterial._id;
//               }
//               return cleanedMaterial;
//             },
//           );
//         }

//         // Clean quiz if it exists
//         if (cleanedSection.quiz && cleanedSection.quiz.questions) {
//           cleanedSection.quiz = {
//             ...cleanedSection.quiz,
//             questions: cleanedSection.quiz.questions.map((question) => {
//               const cleanedQuestion = { ...question };
//               if (
//                 cleanedQuestion._id &&
//                 cleanedQuestion._id.toString().startsWith("temp-")
//               ) {
//                 delete cleanedQuestion._id;
//               }
//               return cleanedQuestion;
//             }),
//           };
//         }

//         return cleanedSection;
//       };

//       // Clean all sections
//       const sectionsToUpdate = (formData.sections || []).map(cleanSection);

//       const response = await axiosInstance.put(
//         `/courses/${editingCourse._id}`,
//         {
//           title: formData.title,
//           type: formData.type,
//           benefits: formData.benefits,
//           ageLimit: formData.ageLimit,
//           whatStudentsAchieve: formData.whatStudentsAchieve,
//           materials: formData.materials,
//           sections: sectionsToUpdate,
//           pricingType: formData.pricingType,
//           price:
//             formData.pricingType === "paid" ? parseFloat(formData.price) : 0,
//           coverPhoto: formData.coverPhoto,
//         },
//       );

//       if (response.data.success) {
//         await fetchCourses();
//         setShowForm(false);
//         setEditingCourse(null);
//         resetForm();
//         alert("Course updated successfully!");
//       }
//     } catch (error) {
//       console.error("Error updating course:", error);
//       alert(error.response?.data?.message || "Error updating course");
//     } finally {
//       setApiLoading(false);
//     }
//   };

//   const handleDeleteCourse = async (courseId) => {
//     if (window.confirm("Are you sure you want to delete this course?")) {
//       try {
//         setApiLoading(true);
//         const response = await axiosInstance.delete(`/courses/${courseId}`);
//         if (response.data.success) {
//           await fetchCourses();
//           alert("Course deleted successfully!");
//         }
//       } catch (error) {
//         console.error("Error deleting course:", error);
//         alert(error.response?.data?.message || "Error deleting course");
//       } finally {
//         setApiLoading(false);
//       }
//     }
//   };

//   const handleSendForApproval = async (courseId) => {
//     if (window.confirm("Send this course for admin approval?")) {
//       try {
//         setApiLoading(true);
//         const response = await axiosInstance.put(`/courses/${courseId}`, {
//           status: "pending",
//         });
//         if (response.data.success) {
//           await fetchCourses();
//           alert("Course sent for approval successfully!");
//         }
//       } catch (error) {
//         console.error("Error sending for approval:", error);
//         alert(error.response?.data?.message || "Error sending for approval");
//       } finally {
//         setApiLoading(false);
//       }
//     }
//   };

//   const handleViewCourse = (course) => {
//     setViewingCourse(course);
//     setShowViewModal(true);
//   };

//   const handleSubmitPaymentRequest = async () => {
//     if (selectedCoursesForRequest.length === 0) {
//       alert("Please select at least one course");
//       return;
//     }
//     if (
//       !requestBankDetails.bankName ||
//       !requestBankDetails.accountName ||
//       !requestBankDetails.accountNumber ||
//       !requestBankDetails.branch
//     ) {
//       alert("Please fill in all bank details");
//       return;
//     }

//     try {
//       setApiLoading(true);
//       const response = await axiosInstance.post("/payments/request", {
//         courseIds: selectedCoursesForRequest,
//         month: selectedMonth,
//         year: selectedYear,
//         bankDetails: requestBankDetails,
//       });
//       if (response.data.success) {
//         alert("Payment request sent to admin successfully!");
//         setShowPaymentRequestModal(false);
//         setSelectedCoursesForRequest([]);
//         setRequestBankDetails({
//           bankName: "",
//           accountName: "",
//           accountNumber: "",
//           branch: "",
//         });
//         await fetchPaymentRequests();
//       }
//     } catch (error) {
//       console.error("Error submitting payment request:", error);
//       alert(
//         error.response?.data?.message || "Error submitting payment request",
//       );
//     } finally {
//       setApiLoading(false);
//     }
//   };

//   const getStatusBadge = (status) => {
//     switch (status) {
//       case "approved":
//         return (
//           <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-600">
//             <CheckCircle className="h-3 w-3 inline mr-1" />
//             Approved
//           </span>
//         );
//       case "pending":
//         return (
//           <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-600">
//             <Clock className="h-3 w-3 inline mr-1" />
//             Pending
//           </span>
//         );
//       case "rejected":
//         return (
//           <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-600">
//             <XCircle className="h-3 w-3 inline mr-1" />
//             Rejected
//           </span>
//         );
//       default:
//         return (
//           <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
//             Draft
//           </span>
//         );
//     }
//   };

//   const getPriceDisplay = (course) => {
//     const displayPrice = course.price || course.instructorPrice || 0;
//     if (course.pricingType === "free" || displayPrice === 0) {
//       return <span className="text-green-600 font-semibold">Free</span>;
//     }
//     return (
//       <span className="text-indigo-600 font-semibold">${displayPrice}</span>
//     );
//   };

//   const getFilteredCourses = () => {
//     if (activeFilter === "all") return courses;
//     return courses.filter((course) => course.status === activeFilter);
//   };

//   const getMaterialIcon = (type) => {
//     switch (type) {
//       case "pdf":
//         return <FileText className="h-4 w-4" />;
//       case "ppt":
//         return <File className="h-4 w-4" />;
//       case "image":
//         return <Image className="h-4 w-4" />;
//       case "video":
//         return <Video className="h-4 w-4" />;
//       default:
//         return <File className="h-4 w-4" />;
//     }
//   };

//   const formatAchievements = (text) => {
//     if (!text) return null;
//     return text
//       .split("\n")
//       .filter((line) => line.trim())
//       .map((line, idx) => {
//         const cleanLine = line.replace(/^[•\-*]\s*/, "").trim();
//         if (cleanLine) {
//           return (
//             <li key={idx} className="flex items-start space-x-2 text-xs mb-1">
//               <span className="text-indigo-500 mt-0.5">•</span>
//               <span className="text-gray-600">{cleanLine}</span>
//             </li>
//           );
//         }
//         return null;
//       });
//   };

//   const menuItems = [
//     { id: "courses", icon: BookOpen, label: "My Courses" },
//     { id: "payment-request", icon: Send, label: "Request Payment" },
//     { id: "payment-history", icon: History, label: "Payment History" },
//     { id: "earnings", icon: TrendingUp, label: "Earnings" },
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
//   const stats = {
//     total: courses.length,
//     pending: courses.filter((c) => c.status === "pending").length,
//     approved: courses.filter((c) => c.status === "approved").length,
//     draft: courses.filter((c) => c.status === "draft").length,
//     rejected: courses.filter((c) => c.status === "rejected").length,
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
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
//                   {user?.name?.charAt(0) || "I"}
//                 </span>
//               </div>
//               {sidebarOpen && (
//                 <div>
//                   <p className="font-semibold truncate">
//                     {user?.name || "Instructor"}
//                   </p>
//                   <p className="text-xs text-indigo-300 truncate">
//                     Course Creator
//                   </p>
//                 </div>
//               )}
//             </div>
//           </div>
//           <nav className="space-y-2">
//             {menuItems.map((item) => (
//               <button
//                 key={item.id}
//                 onClick={() => setActiveMainTab(item.id)}
//                 className={`w-full flex items-center ${sidebarOpen ? "space-x-3 px-4" : "justify-center px-2"} py-3 rounded-lg transition-colors ${activeMainTab === item.id ? "bg-indigo-600 text-white" : "text-indigo-100 hover:bg-indigo-800"}`}
//               >
//                 <item.icon className="h-5 w-5 flex-shrink-0" />
//                 {sidebarOpen && <span>{item.label}</span>}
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
//                     {user?.name?.charAt(0) || "I"}
//                   </span>
//                 </div>
//                 <div>
//                   <p className="font-semibold">{user?.name || "Instructor"}</p>
//                   <p className="text-xs text-indigo-300">Course Creator</p>
//                 </div>
//               </div>
//             </div>
//             {menuItems.map((item) => (
//               <button
//                 key={item.id}
//                 onClick={() => {
//                   setActiveMainTab(item.id);
//                   setMobileMenuOpen(false);
//                 }}
//                 className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 ${activeMainTab === item.id ? "bg-indigo-600" : "hover:bg-indigo-800"}`}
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
//               {activeMainTab === "courses" && "Course Management"}
//               {activeMainTab === "payment-request" && "Request Payment"}
//               {activeMainTab === "payment-history" && "Payment History"}
//               {activeMainTab === "earnings" && "Earnings Overview"}
//             </h1>
//             {activeMainTab === "earnings" && (
//               <div className="bg-green-100 px-4 py-2 rounded-lg">
//                 <span className="text-green-700 font-semibold">
//                   Total Earned: ${paymentRequestStats.completedAmount}
//                 </span>
//               </div>
//             )}
//           </div>
//         </header>

//         {/* Courses Tab Content */}
//         {activeMainTab === "courses" && (
//           <div className="p-4 md:p-6">
//             {apiLoading && (
//               <div className="fixed top-4 right-4 z-50 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-lg">
//                 Processing...
//               </div>
//             )}

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
//               <div className="bg-white rounded-xl border border-indigo-100 p-4">
//                 <p className="text-gray-500 text-sm">Total Courses</p>
//                 <p className="text-2xl font-bold text-gray-800">
//                   {stats.total}
//                 </p>
//               </div>
//               <div className="bg-white rounded-xl border border-indigo-100 p-4">
//                 <p className="text-gray-500 text-sm">Draft</p>
//                 <p className="text-2xl font-bold text-gray-600">
//                   {stats.draft}
//                 </p>
//               </div>
//               <div className="bg-white rounded-xl border border-indigo-100 p-4">
//                 <p className="text-gray-500 text-sm">Pending Approval</p>
//                 <p className="text-2xl font-bold text-yellow-600">
//                   {stats.pending}
//                 </p>
//               </div>
//               <div className="bg-white rounded-xl border border-indigo-100 p-4">
//                 <p className="text-gray-500 text-sm">Approved</p>
//                 <p className="text-2xl font-bold text-green-600">
//                   {stats.approved}
//                 </p>
//               </div>
//               <div className="bg-white rounded-xl border border-indigo-100 p-4">
//                 <p className="text-gray-500 text-sm">Rejected</p>
//                 <p className="text-2xl font-bold text-red-600">
//                   {stats.rejected}
//                 </p>
//               </div>
//             </div>

//             <div className="flex flex-wrap gap-2 mb-6">
//               <button
//                 onClick={() => setActiveFilter("all")}
//                 className={`px-4 py-2 rounded-lg ${activeFilter === "all" ? "bg-indigo-600 text-white" : "bg-white text-gray-600 border border-indigo-100"}`}
//               >
//                 All ({stats.total})
//               </button>
//               <button
//                 onClick={() => setActiveFilter("draft")}
//                 className={`px-4 py-2 rounded-lg ${activeFilter === "draft" ? "bg-gray-600 text-white" : "bg-white text-gray-600 border border-indigo-100"}`}
//               >
//                 Draft ({stats.draft})
//               </button>
//               <button
//                 onClick={() => setActiveFilter("pending")}
//                 className={`px-4 py-2 rounded-lg ${activeFilter === "pending" ? "bg-yellow-600 text-white" : "bg-white text-gray-600 border border-indigo-100"}`}
//               >
//                 Pending ({stats.pending})
//               </button>
//               <button
//                 onClick={() => setActiveFilter("approved")}
//                 className={`px-4 py-2 rounded-lg ${activeFilter === "approved" ? "bg-green-600 text-white" : "bg-white text-gray-600 border border-indigo-100"}`}
//               >
//                 Approved ({stats.approved})
//               </button>
//               <button
//                 onClick={() => setActiveFilter("rejected")}
//                 className={`px-4 py-2 rounded-lg ${activeFilter === "rejected" ? "bg-red-600 text-white" : "bg-white text-gray-600 border border-indigo-100"}`}
//               >
//                 Rejected ({stats.rejected})
//               </button>
//             </div>

//             <div className="mb-6">
//               <button
//                 onClick={() => {
//                   setShowForm(!showForm);
//                   if (!showForm) {
//                     setEditingCourse(null);
//                     resetForm();
//                   }
//                 }}
//                 className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
//               >
//                 <Plus className="h-5 w-5" />
//                 <span>{showForm ? "Cancel" : "Create New Course"}</span>
//               </button>
//             </div>

//             {showForm && (
//               <div className="bg-white rounded-xl border border-indigo-100 p-6 mb-8">
//                 <h2 className="text-xl font-bold text-gray-800 mb-6">
//                   {editingCourse ? "Edit Course" : "Create New Course"}
//                 </h2>
//                 <div className="space-y-6">
//                   {/* Cover Photo Upload */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Course Cover Photo
//                     </label>
//                     <div className="flex items-center space-x-4">
//                       {coverPhotoPreview ? (
//                         <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-gray-300">
//                           <img
//                             src={coverPhotoPreview}
//                             alt="Cover preview"
//                             className="w-full h-full object-cover"
//                           />
//                           <button
//                             onClick={() => {
//                               setCoverPhotoPreview("");
//                               setFormData({ ...formData, coverPhoto: "" });
//                             }}
//                             className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1"
//                           >
//                             <X className="h-3 w-3" />
//                           </button>
//                         </div>
//                       ) : (
//                         <label className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 transition-colors">
//                           <ImageIcon className="h-8 w-8 text-gray-400" />
//                           <span className="text-xs text-gray-500 mt-1">
//                             Upload
//                           </span>
//                           <input
//                             type="file"
//                             accept="image/*"
//                             onChange={handleCoverPhotoChange}
//                             className="hidden"
//                             disabled={uploading}
//                           />
//                         </label>
//                       )}
//                       {uploading && (
//                         <div className="text-sm text-gray-500">
//                           Uploading...
//                         </div>
//                       )}
//                       <p className="text-xs text-gray-500">
//                         Recommended: 1280x720 pixels. JPG, PNG or GIF.
//                       </p>
//                     </div>
//                   </div>

//                   {/* Basic Information */}
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">
//                         Course Title *
//                       </label>
//                       <input
//                         type="text"
//                         name="title"
//                         value={formData.title}
//                         onChange={handleInputChange}
//                         className="w-full px-4 py-2 border border-gray-300 rounded-lg"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">
//                         Course Type *
//                       </label>
//                       <select
//                         name="type"
//                         value={formData.type}
//                         onChange={handleInputChange}
//                         className="w-full px-4 py-2 border border-gray-300 rounded-lg"
//                       >
//                         <option value="">Select</option>
//                         <option value="Programming">Programming</option>
//                         <option value="Design">Design</option>
//                         <option value="Business">Business</option>
//                         <option value="Marketing">Marketing</option>
//                         <option value="Photography">Photography</option>
//                         <option value="Music">Music</option>
//                         <option value="Language">Language</option>
//                       </select>
//                     </div>
//                   </div>

//                   {/* Pricing Section */}
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">
//                         Pricing Type
//                       </label>
//                       <select
//                         name="pricingType"
//                         value={formData.pricingType}
//                         onChange={handleInputChange}
//                         className="w-full px-4 py-2 border border-gray-300 rounded-lg"
//                       >
//                         <option value="free">Free</option>
//                         <option value="paid">Paid</option>
//                       </select>
//                     </div>
//                     {formData.pricingType === "paid" && (
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Price (USD)
//                         </label>
//                         <input
//                           type="number"
//                           name="price"
//                           value={formData.price}
//                           onChange={handleInputChange}
//                           className="w-full px-4 py-2 border border-gray-300 rounded-lg"
//                           min="0"
//                           step="0.01"
//                           placeholder="Enter course price"
//                         />
//                       </div>
//                     )}
//                   </div>

//                   {/* Age Limit */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Age Limit
//                     </label>
//                     <input
//                       type="text"
//                       name="ageLimit"
//                       value={formData.ageLimit}
//                       onChange={handleInputChange}
//                       className="w-full px-4 py-2 border border-gray-300 rounded-lg"
//                     />
//                   </div>

//                   {/* Course Description */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Course Description
//                     </label>
//                     <textarea
//                       name="benefits"
//                       value={formData.benefits}
//                       onChange={handleInputChange}
//                       rows="4"
//                       className="w-full px-4 py-2 border border-gray-300 rounded-lg"
//                     />
//                   </div>

//                   {/* What Students Will Achieve */}
//                   <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
//                     <div className="flex items-center space-x-2 mb-4">
//                       <Target className="h-6 w-6 text-indigo-600" />
//                       <h3 className="text-lg font-semibold">
//                         What Students Will Achieve
//                       </h3>
//                     </div>
//                     <textarea
//                       name="whatStudentsAchieve"
//                       value={formData.whatStudentsAchieve}
//                       onChange={handleInputChange}
//                       rows="6"
//                       className="w-full px-4 py-2 border border-gray-300 rounded-lg"
//                       placeholder="List achievements..."
//                     />
//                   </div>

//                   {/* Legacy Materials */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Legacy Materials (Optional - PDF, PPT, Images, Videos)
//                     </label>
//                     <div className="flex gap-3 mb-3">
//                       <select
//                         value={materialType}
//                         onChange={(e) => setMaterialType(e.target.value)}
//                         className="px-4 py-2 border rounded-lg"
//                       >
//                         <option value="pdf">PDF Document</option>
//                         <option value="ppt">PowerPoint</option>
//                         <option value="image">Image</option>
//                         <option value="video">Video</option>
//                       </select>
//                       <input
//                         type="file"
//                         onChange={(e) => setMaterialFile(e.target.files[0])}
//                         className="flex-1"
//                         accept=".pdf,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.mp4,.webm,.mov"
//                       />
//                       <button
//                         onClick={handleAddMaterial}
//                         disabled={!materialFile || uploading}
//                         className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50"
//                       >
//                         {uploading ? "Uploading..." : "Add"}
//                       </button>
//                     </div>
//                     {formData.materials.length > 0 && (
//                       <div className="space-y-2 mt-3">
//                         <p className="text-sm font-medium text-gray-700">
//                           Uploaded Materials:
//                         </p>
//                         {formData.materials.map((m, idx) => (
//                           <div
//                             key={idx}
//                             className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
//                           >
//                             <div className="flex items-center space-x-3">
//                               {getMaterialIcon(m.type)}
//                               <div>
//                                 <p className="font-medium">{m.name}</p>
//                                 <p className="text-xs text-gray-500">
//                                   {m.type?.toUpperCase()}
//                                 </p>
//                               </div>
//                             </div>
//                             <button
//                               onClick={() => handleRemoveMaterial(idx)}
//                               className="text-red-500 hover:text-red-700"
//                             >
//                               <Trash2 className="h-4 w-4" />
//                             </button>
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </div>

//                   {/* Course Sections with Materials and Quizzes */}
//                   <div className="border-t pt-6">
//                     <div className="flex justify-between items-center mb-4">
//                       <h3 className="text-lg font-semibold flex items-center">
//                         <Layers className="h-5 w-5 mr-2 text-indigo-600" />
//                         Course Sections & Content
//                       </h3>
//                       <button
//                         onClick={() => {
//                           setEditingSection(null);
//                           setSectionForm({ title: "", description: "" });
//                           setShowSectionModal(true);
//                         }}
//                         className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 flex items-center space-x-1"
//                       >
//                         <Plus className="h-4 w-4" />
//                         <span>Add Section</span>
//                       </button>
//                     </div>
//                     <p className="text-sm text-gray-500 mb-4">
//                       Create sections/modules for your course. Each section can
//                       contain materials (videos, PDFs, PPTs, images) and
//                       optional quizzes.
//                     </p>

//                     {(formData.sections || []).length === 0 ? (
//                       <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
//                         <Layers className="h-12 w-12 text-gray-400 mx-auto mb-2" />
//                         <p className="text-gray-500">
//                           No sections yet. Click "Add Section" to start building
//                           your course content.
//                         </p>
//                       </div>
//                     ) : (
//                       <div className="space-y-4">
//                         {(formData.sections || []).map((section, idx) => {
//                           const sectionId = section._id;
//                           const isUnsaved = sectionId
//                             ?.toString()
//                             .startsWith("temp-");
//                           return (
//                             <div
//                               key={sectionId}
//                               className="border rounded-lg overflow-hidden"
//                             >
//                               <div
//                                 className="bg-gray-50 p-4 flex justify-between items-center cursor-pointer"
//                                 onClick={() => toggleSection(sectionId)}
//                               >
//                                 <div className="flex items-center space-x-3">
//                                   {expandedSections[sectionId] ? (
//                                     <ChevronUp className="h-5 w-5 text-gray-500" />
//                                   ) : (
//                                     <ChevronDown className="h-5 w-5 text-gray-500" />
//                                   )}
//                                   <div>
//                                     <h4 className="font-semibold text-gray-800">
//                                       {section.title}
//                                     </h4>
//                                     {section.description && (
//                                       <p className="text-sm text-gray-500">
//                                         {section.description}
//                                       </p>
//                                     )}
//                                   </div>
//                                 </div>
//                                 <div className="flex items-center space-x-2">
//                                   {isUnsaved && (
//                                     <span className="text-xs bg-yellow-100 text-yellow-600 px-2 py-1 rounded-full">
//                                       Unsaved
//                                     </span>
//                                   )}
//                                   <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full">
//                                     {section.materials?.length || 0} materials
//                                   </span>
//                                   {section.quiz && (
//                                     <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
//                                       Quiz
//                                     </span>
//                                   )}
//                                   <button
//                                     onClick={(e) => {
//                                       e.stopPropagation();
//                                       setEditingSection(section);
//                                       setSectionForm({
//                                         title: section.title,
//                                         description: section.description || "",
//                                       });
//                                       setShowSectionModal(true);
//                                     }}
//                                     className="p-1 text-blue-600 hover:bg-blue-50 rounded"
//                                   >
//                                     <Edit2 className="h-4 w-4" />
//                                   </button>
//                                   <button
//                                     onClick={(e) => {
//                                       e.stopPropagation();
//                                       handleDeleteSection(section._id);
//                                     }}
//                                     className="p-1 text-red-600 hover:bg-red-50 rounded"
//                                   >
//                                     <Trash2 className="h-4 w-4" />
//                                   </button>
//                                 </div>
//                               </div>

//                               {expandedSections[sectionId] && (
//                                 <div className="p-4 border-t space-y-4">
//                                   {/* Materials */}
//                                   <div>
//                                     <div className="flex justify-between items-center mb-2">
//                                       <h5 className="font-medium text-gray-700">
//                                         Materials
//                                       </h5>
//                                       <button
//                                         onClick={() => {
//                                           setSelectedSection(section);
//                                           setMaterialFile(null);
//                                           setShowMaterialModal(true);
//                                         }}
//                                         className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center space-x-1"
//                                       >
//                                         <Plus className="h-3 w-3" />
//                                         <span>Add Material</span>
//                                       </button>
//                                     </div>
//                                     {section.materials?.length === 0 ? (
//                                       <p className="text-sm text-gray-400">
//                                         No materials added yet.
//                                       </p>
//                                     ) : (
//                                       <div className="space-y-2">
//                                         {section.materials.map(
//                                           (material, mIdx) => (
//                                             <div
//                                               key={mIdx}
//                                               className="flex justify-between items-center p-2 bg-gray-50 rounded-lg"
//                                             >
//                                               <div className="flex items-center space-x-3">
//                                                 {getMaterialIcon(material.type)}
//                                                 <div>
//                                                   <p className="font-medium text-sm">
//                                                     {material.name}
//                                                   </p>
//                                                   <p className="text-xs text-gray-500">
//                                                     {material.type?.toUpperCase()}
//                                                   </p>
//                                                 </div>
//                                               </div>
//                                               <button
//                                                 onClick={() =>
//                                                   handleRemoveSectionMaterial(
//                                                     section._id,
//                                                     material._id,
//                                                   )
//                                                 }
//                                                 className="p-1 text-red-500 hover:bg-red-50 rounded"
//                                               >
//                                                 <Trash2 className="h-4 w-4" />
//                                               </button>
//                                             </div>
//                                           ),
//                                         )}
//                                       </div>
//                                     )}
//                                   </div>

//                                   {/* Quiz Section */}
//                                   <div className="border-t pt-3">
//                                     <div className="flex justify-between items-center">
//                                       <h5 className="font-medium text-gray-700 flex items-center">
//                                         <HelpCircle className="h-4 w-4 mr-1 text-indigo-600" />
//                                         Quiz
//                                       </h5>
//                                       {!section.quiz ? (
//                                         <button
//                                           onClick={() => {
//                                             setSelectedSection(section);
//                                             setQuizForm({
//                                               title: "",
//                                               description: "",
//                                               passingScore: 70,
//                                               timeLimit: 0,
//                                               questions: [],
//                                             });
//                                             setShowQuizModal(true);
//                                           }}
//                                           className="text-sm text-green-600 hover:text-green-700 flex items-center space-x-1"
//                                         >
//                                           <Plus className="h-3 w-3" />
//                                           <span>Add Quiz</span>
//                                         </button>
//                                       ) : (
//                                         <button
//                                           onClick={() =>
//                                             handleRemoveQuiz(section._id)
//                                           }
//                                           className="text-sm text-red-600 hover:text-red-700"
//                                         >
//                                           Remove Quiz
//                                         </button>
//                                       )}
//                                     </div>
//                                     {section.quiz && (
//                                       <div className="mt-2 p-3 bg-green-50 rounded-lg">
//                                         <p className="font-medium">
//                                           {section.quiz.title}
//                                         </p>
//                                         <p className="text-sm text-gray-600">
//                                           {section.quiz.questions?.length || 0}{" "}
//                                           questions
//                                         </p>
//                                         <p className="text-xs text-gray-500">
//                                           Passing Score:{" "}
//                                           {section.quiz.passingScore}%
//                                         </p>
//                                         <button
//                                           onClick={() => {
//                                             setSelectedSection(section);
//                                             setQuizForm({
//                                               title: section.quiz.title,
//                                               description:
//                                                 section.quiz.description || "",
//                                               passingScore:
//                                                 section.quiz.passingScore,
//                                               timeLimit: section.quiz.timeLimit,
//                                               questions:
//                                                 section.quiz.questions || [],
//                                             });
//                                             setShowQuizModal(true);
//                                           }}
//                                           className="mt-2 text-sm text-indigo-600 hover:text-indigo-700"
//                                         >
//                                           Edit Quiz
//                                         </button>
//                                       </div>
//                                     )}
//                                   </div>
//                                 </div>
//                               )}
//                             </div>
//                           );
//                         })}
//                       </div>
//                     )}
//                   </div>

//                   {/* Save/Cancel Buttons */}
//                   <div className="flex justify-end space-x-3">
//                     <button
//                       onClick={() => {
//                         setShowForm(false);
//                         setEditingCourse(null);
//                         resetForm();
//                       }}
//                       className="px-4 py-2 border rounded-lg"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       onClick={
//                         editingCourse ? handleUpdateCourse : handleCreateCourse
//                       }
//                       disabled={apiLoading}
//                       className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50"
//                     >
//                       {apiLoading
//                         ? "Processing..."
//                         : editingCourse
//                           ? "Update Course"
//                           : "Create Course"}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Courses Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {filteredCourses.map((course) => (
//                 <div
//                   key={course._id}
//                   className="bg-white rounded-xl border border-indigo-100 overflow-hidden hover:shadow-lg transition-all"
//                 >
//                   <div className="relative h-48 bg-gradient-to-r from-indigo-500 to-purple-600">
//                     {course.coverPhoto ? (
//                       <img
//                         src={`http://localhost:5000${course.coverPhoto}`}
//                         alt={course.title}
//                         className="w-full h-full object-cover"
//                       />
//                     ) : (
//                       <div className="flex items-center justify-center h-full">
//                         <BookOpen className="h-16 w-16 text-white opacity-50" />
//                       </div>
//                     )}
//                     <div className="absolute top-2 right-2">
//                       {getStatusBadge(course.status)}
//                     </div>
//                     {course.pricingType === "paid" && (
//                       <div className="absolute bottom-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
//                         ${course.price || course.instructorPrice || 0}
//                       </div>
//                     )}
//                     {course.pricingType === "free" && (
//                       <div className="absolute bottom-2 right-2 bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
//                         Free
//                       </div>
//                     )}
//                   </div>
//                   <div className="p-4">
//                     <div className="flex items-center justify-between mb-2">
//                       <span className="px-2 py-1 text-xs bg-indigo-100 text-indigo-600 rounded-full">
//                         {course.type}
//                       </span>
//                       {course.sections?.length > 0 && (
//                         <div className="flex items-center text-xs text-gray-500">
//                           <Layers className="h-3 w-3 mr-1" />
//                           {course.sections.length} sections
//                         </div>
//                       )}
//                     </div>
//                     <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
//                       {course.title}
//                     </h3>
//                     <p className="text-sm text-gray-600 mb-3 line-clamp-2">
//                       {course.benefits}
//                     </p>
//                     <div className="flex space-x-2 pt-2 border-t">
//                       <button
//                         onClick={() => handleViewCourse(course)}
//                         className="flex-1 px-3 py-2 text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors text-sm font-medium"
//                       >
//                         <Eye className="h-4 w-4 inline mr-1" />
//                         View
//                       </button>
//                       {(course.status === "draft" ||
//                         course.status === "rejected") && (
//                         <>
//                           <button
//                             onClick={() => handleEditCourse(course)}
//                             className="flex-1 px-3 py-2 text-green-600 border border-green-600 rounded-lg hover:bg-green-50 transition-colors text-sm font-medium"
//                           >
//                             <Edit2 className="h-4 w-4 inline mr-1" />
//                             Edit
//                           </button>
//                           <button
//                             onClick={() => handleDeleteCourse(course._id)}
//                             className="flex-1 px-3 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm font-medium"
//                           >
//                             <Trash2 className="h-4 w-4 inline mr-1" />
//                             Del
//                           </button>
//                           <button
//                             onClick={() => handleSendForApproval(course._id)}
//                             className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
//                           >
//                             <Send className="h-4 w-4 inline mr-1" />
//                             Send
//                           </button>
//                         </>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Payment Request Tab */}
//         {activeMainTab === "payment-request" && (
//           <div className="p-4 md:p-6">
//             <div className="bg-white rounded-xl border border-indigo-100 p-6 max-w-2xl mx-auto">
//               <div className="text-center mb-6">
//                 <Send className="h-16 w-16 text-indigo-600 mx-auto mb-4" />
//                 <h2 className="text-2xl font-bold text-gray-800">
//                   Request Payment
//                 </h2>
//                 <p className="text-gray-600">
//                   Select approved courses and add bank details to request
//                   payment
//                 </p>
//               </div>
//               <div className="space-y-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Select Courses
//                   </label>
//                   <div className="space-y-2 max-h-60 overflow-y-auto border rounded-lg p-3">
//                     {approvedCourses.length === 0 ? (
//                       <p className="text-center text-gray-500 py-4">
//                         No approved courses available
//                       </p>
//                     ) : (
//                       approvedCourses.map((course) => (
//                         <label
//                           key={course._id}
//                           className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer"
//                         >
//                           <input
//                             type="checkbox"
//                             value={course._id}
//                             checked={selectedCoursesForRequest.includes(
//                               course._id,
//                             )}
//                             onChange={(e) => {
//                               if (e.target.checked) {
//                                 setSelectedCoursesForRequest([
//                                   ...selectedCoursesForRequest,
//                                   course._id,
//                                 ]);
//                               } else {
//                                 setSelectedCoursesForRequest(
//                                   selectedCoursesForRequest.filter(
//                                     (id) => id !== course._id,
//                                   ),
//                                 );
//                               }
//                             }}
//                             className="h-4 w-4 text-indigo-600 rounded"
//                           />
//                           <div>
//                             <p className="font-medium">{course.title}</p>
//                             <p className="text-sm text-gray-500">
//                               ${course.price || course.instructorPrice || 0}
//                             </p>
//                           </div>
//                         </label>
//                       ))
//                     )}
//                   </div>
//                 </div>
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Month
//                     </label>
//                     <select
//                       value={selectedMonth}
//                       onChange={(e) => setSelectedMonth(e.target.value)}
//                       className="w-full px-4 py-2 border rounded-lg"
//                     >
//                       {months.map((m) => (
//                         <option key={m}>{m}</option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Year
//                     </label>
//                     <select
//                       value={selectedYear}
//                       onChange={(e) =>
//                         setSelectedYear(parseInt(e.target.value))
//                       }
//                       className="w-full px-4 py-2 border rounded-lg"
//                     >
//                       {years.map((y) => (
//                         <option key={y}>{y}</option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//                 <div className="border-t pt-4">
//                   <h3 className="font-semibold text-gray-800 mb-3">
//                     Bank Details
//                   </h3>
//                   <div className="space-y-3">
//                     <input
//                       type="text"
//                       placeholder="Bank Name"
//                       value={requestBankDetails.bankName}
//                       onChange={(e) =>
//                         setRequestBankDetails({
//                           ...requestBankDetails,
//                           bankName: e.target.value,
//                         })
//                       }
//                       className="w-full px-4 py-2 border rounded-lg"
//                     />
//                     <input
//                       type="text"
//                       placeholder="Account Holder Name"
//                       value={requestBankDetails.accountName}
//                       onChange={(e) =>
//                         setRequestBankDetails({
//                           ...requestBankDetails,
//                           accountName: e.target.value,
//                         })
//                       }
//                       className="w-full px-4 py-2 border rounded-lg"
//                     />
//                     <input
//                       type="text"
//                       placeholder="Account Number"
//                       value={requestBankDetails.accountNumber}
//                       onChange={(e) =>
//                         setRequestBankDetails({
//                           ...requestBankDetails,
//                           accountNumber: e.target.value,
//                         })
//                       }
//                       className="w-full px-4 py-2 border rounded-lg"
//                     />
//                     <input
//                       type="text"
//                       placeholder="Branch"
//                       value={requestBankDetails.branch}
//                       onChange={(e) =>
//                         setRequestBankDetails({
//                           ...requestBankDetails,
//                           branch: e.target.value,
//                         })
//                       }
//                       className="w-full px-4 py-2 border rounded-lg"
//                     />
//                   </div>
//                 </div>
//                 {selectedCoursesForRequest.length > 0 && (
//                   <div className="p-3 bg-green-50 rounded-lg">
//                     <p className="font-semibold text-green-700">
//                       Total Amount: $
//                       {approvedCourses
//                         .filter((c) =>
//                           selectedCoursesForRequest.includes(c._id),
//                         )
//                         .reduce(
//                           (sum, c) => sum + (c.price || c.instructorPrice || 0),
//                           0,
//                         )}
//                     </p>
//                   </div>
//                 )}
//                 <button
//                   onClick={handleSubmitPaymentRequest}
//                   disabled={
//                     selectedCoursesForRequest.length === 0 || apiLoading
//                   }
//                   className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50"
//                 >
//                   {apiLoading ? "Sending..." : "Send Payment Request"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Payment History Tab */}
//         {activeMainTab === "payment-history" && (
//           <div className="p-4 md:p-6">
//             <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
//               <div className="p-6 border-b">
//                 <h2 className="text-lg font-semibold">My Payment Requests</h2>
//               </div>
//               <div className="overflow-x-auto">
//                 <table className="w-full">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="p-4 text-left">Request #</th>
//                       <th className="p-4 text-left">Date</th>
//                       <th className="p-4 text-left">Courses</th>
//                       <th className="p-4 text-left">Amount</th>
//                       <th className="p-4 text-left">Status</th>
//                       <th className="p-4 text-left">Month/Year</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {paymentRequests.map((req) => (
//                       <tr key={req._id} className="border-b hover:bg-gray-50">
//                         <td className="p-4 font-mono text-sm">
//                           {req.requestNumber}
//                         </td>
//                         <td className="p-4">
//                           {new Date(req.requestDate).toLocaleDateString()}
//                         </td>
//                         <td className="p-4">{req.courses.length} course(s)</td>
//                         <td className="p-4 font-semibold text-indigo-600">
//                           ${req.totalAmount}
//                         </td>
//                         <td className="p-4">
//                           {req.status === "completed" ? (
//                             <span className="text-green-600">Completed</span>
//                           ) : req.status === "processing" ? (
//                             <span className="text-blue-600">Processing</span>
//                           ) : (
//                             <span className="text-yellow-600">Pending</span>
//                           )}
//                         </td>
//                         <td className="p-4">
//                           {req.month} {req.year}
//                         </td>
//                       </tr>
//                     ))}
//                     {paymentRequests.length === 0 && (
//                       <tr>
//                         <td
//                           colSpan="6"
//                           className="text-center py-8 text-gray-500"
//                         >
//                           No payment requests yet
//                         </td>
//                       </tr>
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Earnings Tab */}
//         {activeMainTab === "earnings" && (
//           <div className="p-4 md:p-6">
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//               <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
//                 <p className="text-sm opacity-90">Total Earned</p>
//                 <p className="text-3xl font-bold">
//                   ${paymentRequestStats.completedAmount}
//                 </p>
//                 <p className="text-xs opacity-75 mt-2">
//                   From completed payments
//                 </p>
//               </div>
//               <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
//                 <p className="text-sm opacity-90">Pending Amount</p>
//                 <p className="text-3xl font-bold">
//                   ${paymentRequestStats.pendingAmount}
//                 </p>
//                 <p className="text-xs opacity-75 mt-2">Awaiting processing</p>
//               </div>
//               <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
//                 <p className="text-sm opacity-90">Total Requests</p>
//                 <p className="text-3xl font-bold">
//                   {paymentRequestStats.totalRequests}
//                 </p>
//                 <p className="text-xs opacity-75 mt-2">
//                   {paymentRequestStats.completedRequests} completed,{" "}
//                   {paymentRequestStats.pendingRequests} pending
//                 </p>
//               </div>
//             </div>
//             <div className="bg-white rounded-xl border border-indigo-100 p-6">
//               <h3 className="font-semibold text-gray-800 mb-4">
//                 Recent Payment Activity
//               </h3>
//               {paymentRequests
//                 .filter((r) => r.status === "completed")
//                 .slice(0, 5)
//                 .map((req) => (
//                   <div
//                     key={req._id}
//                     className="flex justify-between items-center p-3 border-b last:border-0"
//                   >
//                     <div>
//                       <p className="font-medium">{req.requestNumber}</p>
//                       <p className="text-sm text-gray-500">
//                         {new Date(req.processedDate).toLocaleDateString()}
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <p className="font-semibold text-green-600">
//                         ${req.totalAmount}
//                       </p>
//                       <p className="text-xs text-gray-500">
//                         {req.month} {req.year}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               {paymentRequests.filter((r) => r.status === "completed")
//                 .length === 0 && (
//                 <p className="text-center text-gray-500 py-4">
//                   No completed payments yet
//                 </p>
//               )}
//             </div>
//           </div>
//         )}
//       </div>

//       {/* View Course Modal */}
//       {showViewModal && viewingCourse && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="relative h-64 bg-gradient-to-r from-indigo-500 to-purple-600">
//               {viewingCourse.coverPhoto ? (
//                 <img
//                   src={`http://localhost:5000${viewingCourse.coverPhoto}`}
//                   alt={viewingCourse.title}
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex items-center justify-center h-full">
//                   <BookOpen className="h-16 w-16 text-white opacity-50" />
//                 </div>
//               )}
//               <button
//                 onClick={() => setShowViewModal(false)}
//                 className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
//               >
//                 <X className="h-5 w-5" />
//               </button>
//             </div>
//             <div className="p-6">
//               <div className="flex justify-between items-start mb-4">
//                 <div>
//                   <h2 className="text-2xl font-bold text-gray-800">
//                     {viewingCourse.title}
//                   </h2>
//                   <div className="flex items-center space-x-2 mt-2">
//                     <span className="px-2 py-1 text-xs bg-indigo-100 text-indigo-600 rounded-full">
//                       {viewingCourse.type}
//                     </span>
//                     {getPriceDisplay(viewingCourse)}
//                     {getStatusBadge(viewingCourse.status)}
//                   </div>
//                 </div>
//               </div>
//               {viewingCourse.ageLimit && (
//                 <p className="text-sm text-gray-500 mb-3">
//                   Age: {viewingCourse.ageLimit}
//                 </p>
//               )}
//               <div className="mb-4">
//                 <h3 className="font-semibold text-gray-800 mb-2">
//                   Description
//                 </h3>
//                 <p className="text-gray-600 whitespace-pre-wrap">
//                   {viewingCourse.benefits}
//                 </p>
//               </div>
//               {viewingCourse.whatStudentsAchieve && (
//                 <div className="mb-4">
//                   <h3 className="font-semibold text-gray-800 mb-2">
//                     What Students Will Achieve
//                   </h3>
//                   <div className="mt-1 space-y-1">
//                     {formatAchievements(viewingCourse.whatStudentsAchieve)}
//                   </div>
//                 </div>
//               )}
//               {viewingCourse.sections && viewingCourse.sections.length > 0 && (
//                 <div className="mb-4">
//                   <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
//                     <Layers className="h-4 w-4 mr-2 text-indigo-600" />
//                     Course Sections ({viewingCourse.sections.length})
//                   </h3>
//                   <div className="space-y-3">
//                     {viewingCourse.sections.map((section, idx) => (
//                       <div key={idx} className="border rounded-lg p-3">
//                         <h4 className="font-medium text-gray-800">
//                           {section.title}
//                         </h4>
//                         {section.description && (
//                           <p className="text-sm text-gray-500">
//                             {section.description}
//                           </p>
//                         )}
//                         <p className="text-xs text-gray-400 mt-1">
//                           {section.materials?.length || 0} materials
//                         </p>
//                         {section.quiz && (
//                           <p className="text-xs text-green-600 mt-1">
//                             Has Quiz
//                           </p>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//               {viewingCourse.materials &&
//                 viewingCourse.materials.length > 0 && (
//                   <div className="mb-4">
//                     <h3 className="font-semibold text-gray-800 mb-3">
//                       Course Materials
//                     </h3>
//                     <div className="space-y-2">
//                       {viewingCourse.materials.map((material, idx) => (
//                         <div
//                           key={idx}
//                           className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
//                         >
//                           <div className="flex items-center space-x-3">
//                             {getMaterialIcon(material.type)}
//                             <div>
//                               <p className="font-medium">{material.name}</p>
//                               <p className="text-xs text-gray-500">
//                                 {material.type?.toUpperCase()}
//                               </p>
//                             </div>
//                           </div>
//                           {material.url && (
//                             <a
//                               href={`http://localhost:5000${material.url}`}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700"
//                             >
//                               View
//                             </a>
//                           )}
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               {viewingCourse.rejectionReason && (
//                 <div className="p-3 bg-red-50 rounded-lg">
//                   <p className="text-sm font-semibold text-red-700">
//                     Rejection Reason:
//                   </p>
//                   <p className="text-sm text-red-600">
//                     {viewingCourse.rejectionReason}
//                   </p>
//                 </div>
//               )}
//             </div>
//             <div className="p-6 border-t flex justify-end">
//               <button
//                 onClick={() => setShowViewModal(false)}
//                 className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Section Modal */}
//       {showSectionModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-md w-full">
//             <div className="p-6 border-b">
//               <div className="flex justify-between items-center">
//                 <h2 className="text-xl font-bold">
//                   {editingSection ? "Edit Section" : "Add Section"}
//                 </h2>
//                 <button
//                   onClick={() => {
//                     setShowSectionModal(false);
//                     setEditingSection(null);
//                     setSectionForm({ title: "", description: "" });
//                   }}
//                   className="text-gray-400 hover:text-gray-600"
//                 >
//                   <X className="h-6 w-6" />
//                 </button>
//               </div>
//             </div>
//             <div className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Section Title *
//                 </label>
//                 <input
//                   type="text"
//                   value={sectionForm.title}
//                   onChange={(e) =>
//                     setSectionForm({ ...sectionForm, title: e.target.value })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg"
//                   placeholder="e.g., Introduction, Chapter 1, etc."
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Description (Optional)
//                 </label>
//                 <textarea
//                   rows="3"
//                   value={sectionForm.description}
//                   onChange={(e) =>
//                     setSectionForm({
//                       ...sectionForm,
//                       description: e.target.value,
//                     })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg"
//                   placeholder="Brief description of this section..."
//                 />
//               </div>
//             </div>
//             <div className="p-6 border-t flex justify-end space-x-3">
//               <button
//                 onClick={() => {
//                   setShowSectionModal(false);
//                   setEditingSection(null);
//                   setSectionForm({ title: "", description: "" });
//                 }}
//                 className="px-4 py-2 border rounded-lg"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={
//                   editingSection
//                     ? editingSection._id?.toString().startsWith("temp-")
//                       ? handleUpdateSection
//                       : handleEditExistingSection
//                     : handleAddSection
//                 }
//                 className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
//               >
//                 {editingSection ? "Update" : "Add"} Section
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Material Upload Modal */}
//       {showMaterialModal && selectedSection && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-md w-full">
//             <div className="p-6 border-b">
//               <div className="flex justify-between items-center">
//                 <h2 className="text-xl font-bold">
//                   Add Material to "{selectedSection.title}"
//                 </h2>
//                 <button
//                   onClick={() => {
//                     setShowMaterialModal(false);
//                     setSelectedSection(null);
//                     setMaterialFile(null);
//                   }}
//                   className="text-gray-400 hover:text-gray-600"
//                 >
//                   <X className="h-6 w-6" />
//                 </button>
//               </div>
//             </div>
//             <div className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Material Type
//                 </label>
//                 <select
//                   value={materialType}
//                   onChange={(e) => setMaterialType(e.target.value)}
//                   className="w-full px-4 py-2 border rounded-lg"
//                 >
//                   <option value="pdf">PDF Document</option>
//                   <option value="ppt">PowerPoint</option>
//                   <option value="image">Image</option>
//                   <option value="video">Video</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Upload File
//                 </label>
//                 <input
//                   type="file"
//                   onChange={(e) => setMaterialFile(e.target.files[0])}
//                   className="w-full"
//                   accept=".pdf,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.mp4,.webm,.mov"
//                 />
//               </div>
//             </div>
//             <div className="p-6 border-t flex justify-end space-x-3">
//               <button
//                 onClick={() => {
//                   setShowMaterialModal(false);
//                   setSelectedSection(null);
//                   setMaterialFile(null);
//                 }}
//                 className="px-4 py-2 border rounded-lg"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleUploadSectionMaterial}
//                 disabled={!materialFile || uploadingMaterial}
//                 className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50"
//               >
//                 {uploadingMaterial ? "Uploading..." : "Upload"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Quiz Modal */}
//       {showQuizModal && selectedSection && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="p-6 border-b">
//               <div className="flex justify-between items-center">
//                 <h2 className="text-xl font-bold">
//                   Quiz for "{selectedSection.title}"
//                 </h2>
//                 <button
//                   onClick={() => {
//                     setShowQuizModal(false);
//                     setSelectedSection(null);
//                   }}
//                   className="text-gray-400 hover:text-gray-600"
//                 >
//                   <X className="h-6 w-6" />
//                 </button>
//               </div>
//             </div>
//             <div className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Quiz Title *
//                 </label>
//                 <input
//                   type="text"
//                   value={quizForm.title}
//                   onChange={(e) =>
//                     setQuizForm({ ...quizForm, title: e.target.value })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                   placeholder="e.g., Chapter 1 Quiz, Final Assessment, etc."
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Description (Optional)
//                 </label>
//                 <textarea
//                   rows="2"
//                   value={quizForm.description}
//                   onChange={(e) =>
//                     setQuizForm({ ...quizForm, description: e.target.value })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                   placeholder="Instructions for students..."
//                 />
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Passing Score (%)
//                   </label>
//                   <input
//                     type="number"
//                     value={quizForm.passingScore}
//                     onChange={(e) =>
//                       setQuizForm({
//                         ...quizForm,
//                         passingScore: parseInt(e.target.value) || 0,
//                       })
//                     }
//                     className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                     min="0"
//                     max="100"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Time Limit (minutes)
//                   </label>
//                   <input
//                     type="number"
//                     value={quizForm.timeLimit}
//                     onChange={(e) =>
//                       setQuizForm({
//                         ...quizForm,
//                         timeLimit: parseInt(e.target.value) || 0,
//                       })
//                     }
//                     className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                     min="0"
//                   />
//                   <p className="text-xs text-gray-500 mt-1">
//                     0 = no time limit
//                   </p>
//                 </div>
//               </div>

//               {/* Questions Section */}
//               <div className="border-t pt-4">
//                 <div className="flex justify-between items-center mb-3">
//                   <h3 className="font-semibold text-gray-800">
//                     Questions ({quizForm.questions.length})
//                   </h3>
//                   <button
//                     onClick={() => {
//                       setEditingQuestion(null);
//                       setQuestionForm({
//                         questionText: "",
//                         options: ["", "", "", ""],
//                         correctAnswer: 0,
//                         explanation: "",
//                       });
//                       setShowQuestionModal(true);
//                     }}
//                     className="text-sm bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 flex items-center space-x-1 transition-colors"
//                   >
//                     <Plus className="h-3 w-3" />
//                     <span>Add Question</span>
//                   </button>
//                 </div>
//                 {quizForm.questions.length === 0 ? (
//                   <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
//                     <HelpCircle className="h-12 w-12 text-gray-400 mx-auto mb-2" />
//                     <p className="text-gray-500">No questions added yet.</p>
//                     <p className="text-sm text-gray-400">
//                       Click "Add Question" to create quiz questions.
//                     </p>
//                   </div>
//                 ) : (
//                   <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
//                     {quizForm.questions.map((q, idx) => (
//                       <div
//                         key={idx}
//                         className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
//                       >
//                         <div className="flex justify-between items-start">
//                           <div className="flex-1">
//                             <div className="flex items-center gap-2 mb-2">
//                               <span className="inline-flex items-center justify-center w-6 h-6 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold">
//                                 {idx + 1}
//                               </span>
//                               <p className="font-medium text-gray-800">
//                                 {q.questionText}
//                               </p>
//                             </div>
//                             <div className="ml-8 mt-2 space-y-1">
//                               {q.options.map((opt, optIdx) => (
//                                 <div
//                                   key={optIdx}
//                                   className={`flex items-center space-x-2 p-2 rounded-lg ${
//                                     optIdx === q.correctAnswer
//                                       ? "bg-green-50 border border-green-200"
//                                       : "bg-gray-50"
//                                   }`}
//                                 >
//                                   <div
//                                     className={`w-5 h-5 rounded-full flex items-center justify-center ${
//                                       optIdx === q.correctAnswer
//                                         ? "bg-green-500 text-white"
//                                         : "bg-gray-300"
//                                     }`}
//                                   >
//                                     {optIdx === q.correctAnswer && (
//                                       <Check className="h-3 w-3" />
//                                     )}
//                                   </div>
//                                   <span
//                                     className={`text-sm ${
//                                       optIdx === q.correctAnswer
//                                         ? "text-green-700 font-medium"
//                                         : "text-gray-600"
//                                     }`}
//                                   >
//                                     {String.fromCharCode(65 + optIdx)}. {opt}
//                                   </span>
//                                 </div>
//                               ))}
//                             </div>
//                             {q.explanation && (
//                               <div className="ml-8 mt-3 p-2 bg-blue-50 rounded-lg">
//                                 <p className="text-xs text-blue-700">
//                                   <span className="font-semibold">
//                                     Explanation:
//                                   </span>{" "}
//                                   {q.explanation}
//                                 </p>
//                               </div>
//                             )}
//                           </div>
//                           <div className="flex space-x-1 ml-2">
//                             <button
//                               onClick={() => handleEditQuestion(q)}
//                               className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
//                               title="Edit Question"
//                             >
//                               <Edit2 className="h-4 w-4" />
//                             </button>
//                             <button
//                               onClick={() => handleRemoveQuestion(q._id || idx)}
//                               className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
//                               title="Delete Question"
//                             >
//                               <Trash2 className="h-4 w-4" />
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>
//             <div className="p-6 border-t flex justify-end space-x-3 bg-gray-50 rounded-b-xl">
//               <button
//                 onClick={() => {
//                   setShowQuizModal(false);
//                   setSelectedSection(null);
//                 }}
//                 className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSaveQuiz}
//                 className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
//               >
//                 <Save className="h-4 w-4" />
//                 <span>Save Quiz</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Question Modal */}
//       {showQuestionModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
//             <div className="p-6 border-b">
//               <div className="flex justify-between items-center">
//                 <h2 className="text-xl font-bold">
//                   {editingQuestion ? "Edit Question" : "Add Question"}
//                 </h2>
//                 <button
//                   onClick={() => {
//                     setShowQuestionModal(false);
//                     setEditingQuestion(null);
//                   }}
//                   className="text-gray-400 hover:text-gray-600"
//                 >
//                   <X className="h-6 w-6" />
//                 </button>
//               </div>
//             </div>
//             <div className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Question Text *
//                 </label>
//                 <textarea
//                   rows="3"
//                   value={questionForm.questionText}
//                   onChange={(e) =>
//                     setQuestionForm({
//                       ...questionForm,
//                       questionText: e.target.value,
//                     })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                   placeholder="Enter your question..."
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Options *
//                 </label>
//                 <div className="space-y-3">
//                   {questionForm.options.map((opt, idx) => (
//                     <div key={idx} className="flex items-center space-x-3">
//                       <div
//                         className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
//                           idx === questionForm.correctAnswer
//                             ? "bg-green-500 text-white"
//                             : "bg-gray-200 text-gray-500"
//                         }`}
//                       >
//                         {String.fromCharCode(65 + idx)}
//                       </div>
//                       <input
//                         type="text"
//                         value={opt}
//                         onChange={(e) => {
//                           const newOpts = [...questionForm.options];
//                           newOpts[idx] = e.target.value;
//                           setQuestionForm({
//                             ...questionForm,
//                             options: newOpts,
//                           });
//                         }}
//                         className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                         placeholder={`Option ${String.fromCharCode(65 + idx)}`}
//                       />
//                       <button
//                         onClick={() =>
//                           setQuestionForm({
//                             ...questionForm,
//                             correctAnswer: idx,
//                           })
//                         }
//                         className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
//                           idx === questionForm.correctAnswer
//                             ? "bg-green-600 text-white"
//                             : "bg-gray-200 text-gray-600 hover:bg-gray-300"
//                         }`}
//                       >
//                         {idx === questionForm.correctAnswer
//                           ? "Correct Answer"
//                           : "Set as Correct"}
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Explanation (Optional)
//                 </label>
//                 <textarea
//                   rows="2"
//                   value={questionForm.explanation}
//                   onChange={(e) =>
//                     setQuestionForm({
//                       ...questionForm,
//                       explanation: e.target.value,
//                     })
//                   }
//                   className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//                   placeholder="Explain why this answer is correct..."
//                 />
//                 <p className="text-xs text-gray-500 mt-1">
//                   Students will see this explanation after answering
//                 </p>
//               </div>
//             </div>
//             <div className="p-6 border-t flex justify-end space-x-3 bg-gray-50 rounded-b-xl">
//               <button
//                 onClick={() => {
//                   setShowQuestionModal(false);
//                   setEditingQuestion(null);
//                 }}
//                 className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAddQuestion}
//                 className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
//               >
//                 <Plus className="h-4 w-4" />
//                 <span>
//                   {editingQuestion ? "Update Question" : "Add Question"}
//                 </span>
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default InstructorDashboard;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  BookOpen,
  Plus,
  Edit2,
  Trash2,
  Eye,
  X,
  Upload,
  FileText,
  Image,
  File,
  GraduationCap,
  LogOut,
  Menu,
  ChevronRight,
  Target,
  DollarSign,
  Send,
  CheckCircle,
  Clock,
  XCircle,
  TrendingUp,
  CreditCard,
  History,
  Building2,
  Calendar,
  Video,
  Play,
  ImageIcon,
  Layers,
  HelpCircle,
  Check,
  Radio,
  PlusCircle,
  Save,
  RefreshCw,
  List,
  ChevronDown,
  ChevronUp,
  MoreVertical,
  Copy,
  Trash,
  Edit,
  Lock,
  Unlock,
  User,
  MessageCircle,
  Mail,
  Inbox,
  Reply,
  Paperclip,
  Send as SendIcon,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Twitter,
  Award,
  GraduationCap as EducationIcon,
  Briefcase,
  Camera,
} from "lucide-react";

const InstructorDashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [viewingCourse, setViewingCourse] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showPaymentRequestModal, setShowPaymentRequestModal] = useState(false);
  const [activeMainTab, setActiveMainTab] = useState("courses");
  const navigate = useNavigate();

  // Course state
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    type: "",
    benefits: "",
    ageLimit: "",
    materials: [],
    sections: [],
    whatStudentsAchieve: "",
    pricingType: "free",
    price: "",
    status: "draft",
    coverPhoto: "",
    _id: null,
  });
  const [materialType, setMaterialType] = useState("pdf");
  const [materialFile, setMaterialFile] = useState(null);
  const [coverPhotoFile, setCoverPhotoFile] = useState(null);
  const [coverPhotoPreview, setCoverPhotoPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [apiLoading, setApiLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  // Section and Quiz states
  const [showSectionModal, setShowSectionModal] = useState(false);
  const [editingSection, setEditingSection] = useState(null);
  const [sectionForm, setSectionForm] = useState({
    title: "",
    description: "",
  });
  const [showMaterialModal, setShowMaterialModal] = useState(false);
  const [selectedSection, setSelectedSection] = useState(null);
  const [uploadingMaterial, setUploadingMaterial] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [quizForm, setQuizForm] = useState({
    title: "",
    description: "",
    passingScore: 70,
    timeLimit: 0,
    questions: [],
  });
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [questionForm, setQuestionForm] = useState({
    questionText: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    explanation: "",
  });
  const [expandedSections, setExpandedSections] = useState({});

  // Payment request state
  const [paymentRequests, setPaymentRequests] = useState([]);
  const [paymentRequestStats, setPaymentRequestStats] = useState({
    totalRequested: 0,
    pendingAmount: 0,
    completedAmount: 0,
    totalRequests: 0,
    pendingRequests: 0,
    completedRequests: 0,
  });
  const [selectedCoursesForRequest, setSelectedCoursesForRequest] = useState(
    [],
  );
  const [requestBankDetails, setRequestBankDetails] = useState({
    bankName: "",
    accountName: "",
    accountNumber: "",
    branch: "",
  });
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toLocaleString("default", { month: "long" }),
  );
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [approvedCourses, setApprovedCourses] = useState([]);

  // Profile state
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    expertise: "",
    bio: "",
    profileImage: "",
    education: [],
    teachingAreas: [],
    awards: [],
    contactNumber: "",
    address: "",
    socialLinks: {
      linkedin: "",
      twitter: "",
      website: "",
    },
  });
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileImageFile, setProfileImageFile] = useState(null);
  const [uploadingProfileImage, setUploadingProfileImage] = useState(false);
  const [newEducation, setNewEducation] = useState({
    degree: "",
    institution: "",
    year: "",
    description: "",
  });
  const [newAward, setNewAward] = useState({
    title: "",
    organization: "",
    year: "",
    description: "",
  });
  const [newTeachingArea, setNewTeachingArea] = useState("");

  // Communication state
  const [messages, setMessages] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messageText, setMessageText] = useState("");
  const [messageSubject, setMessageSubject] = useState("");
  const [selectedRecipient, setSelectedRecipient] = useState(null);
  const [recipients, setRecipients] = useState([]);
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const years = [2024, 2025, 2026];

  // Configure axios with token
  const axiosInstance = axios.create({
    baseURL: "http://localhost:5000/api",
  });

  axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Toggle section expansion
  const toggleSection = (sectionId) => {
    setExpandedSections((prev) => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  // Upload file to server
  const uploadFile = async (file, type) => {
    const formData = new FormData();
    formData.append(type, file);
    try {
      const response = await axiosInstance.post("/upload/material", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return response.data;
    } catch (error) {
      console.error("Upload error:", error);
      throw error;
    }
  };

  const uploadCoverPhoto = async (file) => {
    const formData = new FormData();
    formData.append("coverPhoto", file);
    try {
      const response = await axiosInstance.post(
        "/upload/cover-photo",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
      return response.data;
    } catch (error) {
      console.error("Upload cover error:", error);
      throw error;
    }
  };

  // Fetch courses
  const fetchCourses = async () => {
    try {
      setApiLoading(true);
      const response = await axiosInstance.get("/courses");
      if (response.data.success) {
        setCourses(response.data.courses);
        const approved = response.data.courses.filter(
          (c) => c.status === "approved",
        );
        setApprovedCourses(approved);
      }
    } catch (error) {
      console.error("Error fetching courses:", error);
      if (error.response?.status === 401) navigate("/login/instructor");
    } finally {
      setApiLoading(false);
    }
  };

  // Fetch payment requests
  const fetchPaymentRequests = async () => {
    try {
      const response = await axiosInstance.get("/payments/my-requests");
      if (response.data.success) {
        setPaymentRequests(response.data.requests);
        setPaymentRequestStats(response.data.stats);
      }
    } catch (error) {
      console.error("Error fetching payment requests:", error);
    }
  };

  // Fetch instructor profile
  // const fetchProfile = async () => {
  //   try {
  //     const response = await axiosInstance.get("/instructors/me");
  //     if (response.data.success) {
  //       setProfileData(response.data.instructor);
  //     }
  //   } catch (error) {
  //     console.error("Error fetching profile:", error);
  //   }
  // };
  // Update your fetchProfile function
  const fetchProfile = async () => {
    try {
      const response = await axiosInstance.get("/instructors/me");
      if (response.data.success) {
        const instructor = response.data.instructor;
        setProfileData({
          name: instructor.name || "",
          email: instructor.email || "",
          expertise: instructor.expertise || "",
          bio: instructor.bio || "",
          profileImage: instructor.profileImage || "",
          education: instructor.education || [],
          teachingAreas: instructor.teachingAreas || [],
          awards: instructor.awards || [],
          contactNumber: instructor.contactNumber || "", // Add fallback
          address: instructor.address || "", // Add fallback
          socialLinks: {
            linkedin: instructor.socialLinks?.linkedin || "",
            twitter: instructor.socialLinks?.twitter || "",
            website: instructor.socialLinks?.website || "",
          },
        });
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  // Update profile
  const handleUpdateProfile = async () => {
    try {
      setApiLoading(true);
      const response = await axiosInstance.put("/instructors/me/full", {
        name: profileData.name,
        expertise: profileData.expertise,
        bio: profileData.bio,
        education: profileData.education,
        teachingAreas: profileData.teachingAreas,
        awards: profileData.awards,
        contactNumber: profileData.contactNumber,
        address: profileData.address,
        socialLinks: profileData.socialLinks,
      });
      if (response.data.success) {
        setProfileData(response.data.instructor);
        setEditingProfile(false);
        alert("Profile updated successfully!");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert(error.response?.data?.message || "Error updating profile");
    } finally {
      setApiLoading(false);
    }
  };

  // Upload profile image
  const handleUploadProfileImage = async (file) => {
    const formData = new FormData();
    formData.append("profileImage", file);
    try {
      setUploadingProfileImage(true);
      const response = await axiosInstance.post(
        "/instructors/upload-profile-image",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
      if (response.data.success) {
        setProfileData({ ...profileData, profileImage: response.data.url });
        alert("Profile image updated!");
      }
    } catch (error) {
      console.error("Error uploading profile image:", error);
      alert("Error uploading image");
    } finally {
      setUploadingProfileImage(false);
    }
  };

  // Fetch messages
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

  // Fetch unread count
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

  // Fetch recipients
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

  // Send message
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

  // View conversation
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

  // Reply to message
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

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");
        if (!token || !storedUser) {
          navigate("/login/instructor");
          return;
        }
        setUser(JSON.parse(storedUser));
        await fetchCourses();
        await fetchPaymentRequests();
        await fetchProfile();
        await fetchMessages();
        await fetchUnreadCount();
        await fetchRecipients();
      } catch (error) {
        console.error("Error:", error);
        navigate("/login/instructor");
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [navigate]);

  // Expand first section when sections load
  useEffect(() => {
    if (formData?.sections?.length > 0) {
      const sections = formData.sections || [];
      const newExpanded = {};
      sections.forEach((section, idx) => {
        if (section._id) {
          newExpanded[section._id] = idx === 0;
        }
      });
      setExpandedSections(newExpanded);
    }
  }, [formData?.sections]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login/instructor");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCoverPhotoChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setCoverPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);

      setUploading(true);
      try {
        const result = await uploadCoverPhoto(file);
        setFormData({ ...formData, coverPhoto: result.url });
        alert("Cover photo uploaded successfully!");
      } catch (error) {
        alert("Error uploading cover photo");
      } finally {
        setUploading(false);
      }
    }
  };

  const handleAddMaterial = async () => {
    if (materialFile) {
      setUploading(true);
      try {
        const result = await uploadFile(materialFile, "material");
        const newMaterial = {
          type: result.type,
          name: result.name,
          url: result.url,
        };
        setFormData({
          ...formData,
          materials: [...formData.materials, newMaterial],
        });
        setMaterialFile(null);
        alert("File uploaded successfully!");
      } catch (error) {
        alert("Error uploading file");
      } finally {
        setUploading(false);
      }
    }
  };

  const handleRemoveMaterial = (index) => {
    const updatedMaterials = formData.materials.filter((_, i) => i !== index);
    setFormData({ ...formData, materials: updatedMaterials });
  };

  // Section functions
  const handleAddSection = () => {
    if (!sectionForm.title) {
      alert("Please enter section title");
      return;
    }

    const newSection = {
      _id: `temp-${Date.now()}-${Math.random()}`,
      title: sectionForm.title,
      description: sectionForm.description || "",
      order: (formData.sections || []).length,
      materials: [],
      quiz: null,
      isLocked: (formData.sections || []).length === 0 ? false : true,
    };

    setFormData({
      ...formData,
      sections: [...(formData.sections || []), newSection],
    });

    setExpandedSections((prev) => ({ ...prev, [newSection._id]: true }));

    setShowSectionModal(false);
    setSectionForm({ title: "", description: "" });
    alert("Section added successfully!");
  };

  const handleUpdateSection = () => {
    if (!sectionForm.title) {
      alert("Please enter section title");
      return;
    }

    const updatedSections = (formData.sections || []).map((s) =>
      s._id === editingSection._id
        ? {
            ...s,
            title: sectionForm.title,
            description: sectionForm.description || "",
          }
        : s,
    );

    setFormData({ ...formData, sections: updatedSections });
    setShowSectionModal(false);
    setEditingSection(null);
    setSectionForm({ title: "", description: "" });
    alert("Section updated successfully!");
  };

  const handleDeleteSection = (sectionId) => {
    if (
      window.confirm(
        "Delete this section? All materials and quizzes will be lost.",
      )
    ) {
      const updatedSections = (formData.sections || []).filter(
        (s) => s._id !== sectionId,
      );
      setFormData({ ...formData, sections: updatedSections });

      const newExpanded = { ...expandedSections };
      delete newExpanded[sectionId];
      setExpandedSections(newExpanded);

      alert("Section deleted successfully!");
    }
  };

  const handleEditExistingSection = async () => {
    if (!sectionForm.title) {
      alert("Please enter section title");
      return;
    }

    const courseId = editingCourse?._id;
    if (
      courseId &&
      editingSection._id &&
      !editingSection._id.toString().startsWith("temp-")
    ) {
      try {
        setApiLoading(true);
        const response = await axiosInstance.put(
          `/courses/${courseId}/sections/${editingSection._id}`,
          {
            title: sectionForm.title,
            description: sectionForm.description,
          },
        );
        if (response.data.success) {
          const updatedSections = (formData.sections || []).map((s) =>
            s._id === editingSection._id ? response.data.section : s,
          );
          setFormData({ ...formData, sections: updatedSections });

          if (editingCourse) {
            setEditingCourse({ ...editingCourse, sections: updatedSections });
          }

          setShowSectionModal(false);
          setEditingSection(null);
          setSectionForm({ title: "", description: "" });
          alert("Section updated successfully!");
        }
      } catch (error) {
        console.error("Error updating section:", error);
        alert(error.response?.data?.message || "Error updating section");
      } finally {
        setApiLoading(false);
      }
    } else {
      handleUpdateSection();
    }
  };

  const handleUploadSectionMaterial = async () => {
    if (!materialFile) {
      alert("Please select a file");
      return;
    }
    if (!selectedSection || !selectedSection._id) {
      alert("Section not selected or invalid section ID");
      return;
    }

    try {
      setUploadingMaterial(true);
      const formDataUpload = new FormData();
      formDataUpload.append("material", materialFile);
      const uploadResponse = await axiosInstance.post(
        "/upload/material",
        formDataUpload,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );

      if (uploadResponse.data.success) {
        const newMaterial = {
          _id: `temp-material-${Date.now()}-${Math.random()}`,
          type: uploadResponse.data.type,
          name: uploadResponse.data.name,
          url: uploadResponse.data.url,
        };

        const updatedSections = (formData.sections || []).map((s) =>
          s._id === selectedSection._id
            ? { ...s, materials: [...(s.materials || []), newMaterial] }
            : s,
        );

        setFormData({ ...formData, sections: updatedSections });

        if (editingCourse) {
          setEditingCourse({ ...editingCourse, sections: updatedSections });
        }

        setShowMaterialModal(false);
        setMaterialFile(null);
        alert("Material added successfully!");
      }
    } catch (error) {
      console.error("Error uploading material:", error);
      alert(error.response?.data?.message || "Error uploading material");
    } finally {
      setUploadingMaterial(false);
    }
  };

  const handleRemoveSectionMaterial = (sectionId, materialId) => {
    if (!sectionId || !materialId) {
      alert("Invalid section or material ID");
      return;
    }
    if (window.confirm("Remove this material?")) {
      const updatedSections = (formData.sections || []).map((s) =>
        s._id === sectionId
          ? { ...s, materials: s.materials.filter((m) => m._id !== materialId) }
          : s,
      );
      setFormData({ ...formData, sections: updatedSections });

      if (editingCourse) {
        setEditingCourse({ ...editingCourse, sections: updatedSections });
      }

      alert("Material removed successfully!");
    }
  };

  const handleAddQuestion = () => {
    if (!questionForm.questionText) {
      alert("Please enter question text");
      return;
    }
    const emptyOptions = questionForm.options.some((opt) => !opt.trim());
    if (emptyOptions) {
      alert("Please fill all options");
      return;
    }

    const newQuestion = {
      _id: `temp-question-${Date.now()}-${Math.random()}`,
      questionText: questionForm.questionText,
      options: [...questionForm.options],
      correctAnswer: questionForm.correctAnswer,
      explanation: questionForm.explanation,
    };

    if (editingQuestion) {
      const updatedQuestions = quizForm.questions.map((q) =>
        q._id === editingQuestion._id ? newQuestion : q,
      );
      setQuizForm({ ...quizForm, questions: updatedQuestions });
    } else {
      setQuizForm({
        ...quizForm,
        questions: [...quizForm.questions, newQuestion],
      });
    }

    setShowQuestionModal(false);
    setEditingQuestion(null);
    setQuestionForm({
      questionText: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      explanation: "",
    });
  };

  const handleRemoveQuestion = (questionId) => {
    if (window.confirm("Remove this question?")) {
      setQuizForm({
        ...quizForm,
        questions: quizForm.questions.filter((q) => q._id !== questionId),
      });
    }
  };

  const handleEditQuestion = (question) => {
    setEditingQuestion(question);
    setQuestionForm({
      questionText: question.questionText,
      options: [...question.options],
      correctAnswer: question.correctAnswer,
      explanation: question.explanation || "",
    });
    setShowQuestionModal(true);
  };

  const handleSaveQuiz = () => {
    if (!quizForm.title) {
      alert("Please enter quiz title");
      return;
    }
    if (quizForm.questions.length === 0) {
      alert("Please add at least one question");
      return;
    }
    if (!selectedSection || !selectedSection._id) {
      alert("Section not selected or invalid section ID");
      return;
    }

    const cleanedQuestions = quizForm.questions.map((q) => {
      const { _id, ...rest } = q;
      return rest;
    });

    const newQuiz = {
      title: quizForm.title,
      description: quizForm.description || "",
      questions: cleanedQuestions,
      passingScore: quizForm.passingScore,
      timeLimit: quizForm.timeLimit,
      createdAt: new Date(),
    };

    const updatedSections = (formData.sections || []).map((s) =>
      s._id === selectedSection._id ? { ...s, quiz: newQuiz } : s,
    );

    setFormData({ ...formData, sections: updatedSections });

    if (editingCourse) {
      setEditingCourse({ ...editingCourse, sections: updatedSections });
    }

    setShowQuizModal(false);
    setSelectedSection(null);
    setQuizForm({
      title: "",
      description: "",
      passingScore: 70,
      timeLimit: 0,
      questions: [],
    });
    alert("Quiz saved successfully!");
  };

  const handleRemoveQuiz = (sectionId) => {
    if (!sectionId) {
      alert("Invalid section ID");
      return;
    }
    if (window.confirm("Remove quiz from this section?")) {
      const updatedSections = (formData.sections || []).map((s) =>
        s._id === sectionId ? { ...s, quiz: null } : s,
      );
      setFormData({ ...formData, sections: updatedSections });

      if (editingCourse) {
        setEditingCourse({ ...editingCourse, sections: updatedSections });
      }

      alert("Quiz removed successfully!");
    }
  };

  const handleCreateCourse = async () => {
    if (!formData.title || !formData.type || !formData.benefits) {
      alert("Please fill in the course title, type, and benefits");
      return;
    }
    if (
      formData.pricingType === "paid" &&
      (!formData.price || formData.price <= 0)
    ) {
      alert("Please enter a valid course price");
      return;
    }

    try {
      setApiLoading(true);

      const cleanSectionForCreate = (section, index) => {
        const { _id, ...sectionWithoutId } = section;

        const cleanedMaterials = (section.materials || []).map((material) => {
          const { _id: materialId, ...materialWithoutId } = material;
          return materialWithoutId;
        });

        let cleanedQuiz = null;
        if (section.quiz) {
          const cleanedQuestions = (section.quiz.questions || []).map(
            (question) => {
              const { _id: questionId, ...questionWithoutId } = question;
              return questionWithoutId;
            },
          );
          cleanedQuiz = {
            ...section.quiz,
            questions: cleanedQuestions,
          };
        }

        return {
          title: section.title,
          description: section.description || "",
          order: index,
          materials: cleanedMaterials,
          quiz: cleanedQuiz,
          isLocked: section.isLocked || false,
        };
      };

      const sectionsToSave = (formData.sections || []).map(
        cleanSectionForCreate,
      );

      const courseData = {
        title: formData.title,
        type: formData.type,
        benefits: formData.benefits,
        ageLimit: formData.ageLimit || "All ages",
        whatStudentsAchieve: formData.whatStudentsAchieve || "",
        materials: formData.materials || [],
        sections: sectionsToSave,
        pricingType: formData.pricingType,
        price: formData.pricingType === "paid" ? parseFloat(formData.price) : 0,
        coverPhoto: formData.coverPhoto,
        status: "draft",
      };

      const response = await axiosInstance.post("/courses", courseData);

      if (response.data.success) {
        await fetchCourses();
        resetForm();
        setShowForm(false);
        alert("Course created successfully!");
      }
    } catch (error) {
      console.error("Error creating course:", error);
      alert(error.response?.data?.message || "Error creating course");
    } finally {
      setApiLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      type: "",
      benefits: "",
      ageLimit: "",
      materials: [],
      sections: [],
      whatStudentsAchieve: "",
      pricingType: "free",
      price: "",
      status: "draft",
      coverPhoto: "",
      _id: null,
    });
    setCoverPhotoPreview("");
    setExpandedSections({});
  };

  const handleEditCourse = (course) => {
    setEditingCourse(course);
    setFormData({
      title: course.title,
      type: course.type,
      benefits: course.benefits || "",
      ageLimit: course.ageLimit || "",
      materials: course.materials || [],
      sections: course.sections || [],
      whatStudentsAchieve: course.whatStudentsAchieve || "",
      pricingType: course.pricingType || "free",
      price: course.price || course.instructorPrice || 0,
      status: course.status || "draft",
      coverPhoto: course.coverPhoto || "",
      _id: course._id,
    });
    setCoverPhotoPreview(course.coverPhoto || "");
    setShowForm(true);
  };

  const handleUpdateCourse = async () => {
    try {
      setApiLoading(true);

      const cleanSection = (section) => {
        const cleanedSection = { ...section };

        if (
          cleanedSection._id &&
          cleanedSection._id.toString().startsWith("temp-")
        ) {
          delete cleanedSection._id;
        }

        if (cleanedSection.materials && cleanedSection.materials.length > 0) {
          cleanedSection.materials = cleanedSection.materials.map(
            (material) => {
              const cleanedMaterial = { ...material };
              if (
                cleanedMaterial._id &&
                cleanedMaterial._id.toString().startsWith("temp-")
              ) {
                delete cleanedMaterial._id;
              }
              return cleanedMaterial;
            },
          );
        }

        if (cleanedSection.quiz && cleanedSection.quiz.questions) {
          cleanedSection.quiz = {
            ...cleanedSection.quiz,
            questions: cleanedSection.quiz.questions.map((question) => {
              const cleanedQuestion = { ...question };
              if (
                cleanedQuestion._id &&
                cleanedQuestion._id.toString().startsWith("temp-")
              ) {
                delete cleanedQuestion._id;
              }
              return cleanedQuestion;
            }),
          };
        }

        return cleanedSection;
      };

      const sectionsToUpdate = (formData.sections || []).map(cleanSection);

      const response = await axiosInstance.put(
        `/courses/${editingCourse._id}`,
        {
          title: formData.title,
          type: formData.type,
          benefits: formData.benefits,
          ageLimit: formData.ageLimit,
          whatStudentsAchieve: formData.whatStudentsAchieve,
          materials: formData.materials,
          sections: sectionsToUpdate,
          pricingType: formData.pricingType,
          price:
            formData.pricingType === "paid" ? parseFloat(formData.price) : 0,
          coverPhoto: formData.coverPhoto,
        },
      );

      if (response.data.success) {
        await fetchCourses();
        setShowForm(false);
        setEditingCourse(null);
        resetForm();
        alert("Course updated successfully!");
      }
    } catch (error) {
      console.error("Error updating course:", error);
      alert(error.response?.data?.message || "Error updating course");
    } finally {
      setApiLoading(false);
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        setApiLoading(true);
        const response = await axiosInstance.delete(`/courses/${courseId}`);
        if (response.data.success) {
          await fetchCourses();
          alert("Course deleted successfully!");
        }
      } catch (error) {
        console.error("Error deleting course:", error);
        alert(error.response?.data?.message || "Error deleting course");
      } finally {
        setApiLoading(false);
      }
    }
  };

  const handleSendForApproval = async (courseId) => {
    if (window.confirm("Send this course for admin approval?")) {
      try {
        setApiLoading(true);
        const response = await axiosInstance.put(`/courses/${courseId}`, {
          status: "pending",
        });
        if (response.data.success) {
          await fetchCourses();
          alert("Course sent for approval successfully!");
        }
      } catch (error) {
        console.error("Error sending for approval:", error);
        alert(error.response?.data?.message || "Error sending for approval");
      } finally {
        setApiLoading(false);
      }
    }
  };

  const handleViewCourse = (course) => {
    setViewingCourse(course);
    setShowViewModal(true);
  };

  const handleSubmitPaymentRequest = async () => {
    if (selectedCoursesForRequest.length === 0) {
      alert("Please select at least one course");
      return;
    }
    if (
      !requestBankDetails.bankName ||
      !requestBankDetails.accountName ||
      !requestBankDetails.accountNumber ||
      !requestBankDetails.branch
    ) {
      alert("Please fill in all bank details");
      return;
    }

    try {
      setApiLoading(true);
      const response = await axiosInstance.post("/payments/request", {
        courseIds: selectedCoursesForRequest,
        month: selectedMonth,
        year: selectedYear,
        bankDetails: requestBankDetails,
      });
      if (response.data.success) {
        alert("Payment request sent to admin successfully!");
        setShowPaymentRequestModal(false);
        setSelectedCoursesForRequest([]);
        setRequestBankDetails({
          bankName: "",
          accountName: "",
          accountNumber: "",
          branch: "",
        });
        await fetchPaymentRequests();
      }
    } catch (error) {
      console.error("Error submitting payment request:", error);
      alert(
        error.response?.data?.message || "Error submitting payment request",
      );
    } finally {
      setApiLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "approved":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-600">
            <CheckCircle className="h-3 w-3 inline mr-1" />
            Approved
          </span>
        );
      case "pending":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-600">
            <Clock className="h-3 w-3 inline mr-1" />
            Pending
          </span>
        );
      case "rejected":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-600">
            <XCircle className="h-3 w-3 inline mr-1" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
            Draft
          </span>
        );
    }
  };

  const getPriceDisplay = (course) => {
    const displayPrice = course.price || course.instructorPrice || 0;
    if (course.pricingType === "free" || displayPrice === 0) {
      return <span className="text-green-600 font-semibold">Free</span>;
    }
    return (
      <span className="text-indigo-600 font-semibold">${displayPrice}</span>
    );
  };

  const getFilteredCourses = () => {
    if (activeFilter === "all") return courses;
    return courses.filter((course) => course.status === activeFilter);
  };

  const getMaterialIcon = (type) => {
    switch (type) {
      case "pdf":
        return <FileText className="h-4 w-4" />;
      case "ppt":
        return <File className="h-4 w-4" />;
      case "image":
        return <Image className="h-4 w-4" />;
      case "video":
        return <Video className="h-4 w-4" />;
      default:
        return <File className="h-4 w-4" />;
    }
  };

  const formatAchievements = (text) => {
    if (!text) return null;
    return text
      .split("\n")
      .filter((line) => line.trim())
      .map((line, idx) => {
        const cleanLine = line.replace(/^[•\-*]\s*/, "").trim();
        if (cleanLine) {
          return (
            <li key={idx} className="flex items-start space-x-2 text-xs mb-1">
              <span className="text-indigo-500 mt-0.5">•</span>
              <span className="text-gray-600">{cleanLine}</span>
            </li>
          );
        }
        return null;
      });
  };

  const menuItems = [
    { id: "courses", icon: BookOpen, label: "My Courses" },
    { id: "profile", icon: User, label: "My Profile" },
    { id: "communication", icon: MessageCircle, label: "Communication" },
    { id: "payment-request", icon: Send, label: "Request Payment" },
    { id: "payment-history", icon: History, label: "Payment History" },
    { id: "earnings", icon: TrendingUp, label: "Earnings" },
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
  const stats = {
    total: courses.length,
    pending: courses.filter((c) => c.status === "pending").length,
    approved: courses.filter((c) => c.status === "approved").length,
    draft: courses.filter((c) => c.status === "draft").length,
    rejected: courses.filter((c) => c.status === "rejected").length,
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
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
              {profileData.profileImage ? (
                <img
                  src={`http://localhost:5000${profileData.profileImage}`}
                  alt={profileData.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                  <span className="font-bold text-lg">
                    {profileData.name?.charAt(0) ||
                      user?.name?.charAt(0) ||
                      "I"}
                  </span>
                </div>
              )}
              {sidebarOpen && (
                <div>
                  <p className="font-semibold truncate">
                    {profileData.name || user?.name || "Instructor"}
                  </p>
                  <p className="text-xs text-indigo-300 truncate">
                    Course Creator
                  </p>
                </div>
              )}
            </div>
          </div>
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveMainTab(item.id)}
                className={`w-full flex items-center ${sidebarOpen ? "space-x-3 px-4" : "justify-center px-2"} py-3 rounded-lg transition-colors ${activeMainTab === item.id ? "bg-indigo-600 text-white" : "text-indigo-100 hover:bg-indigo-800"}`}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {sidebarOpen && (
                  <span className="flex-1 text-left">{item.label}</span>
                )}
                {item.id === "communication" &&
                  unreadCount > 0 &&
                  sidebarOpen && (
                    <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                      {unreadCount}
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
                {profileData.profileImage ? (
                  <img
                    src={`http://localhost:5000${profileData.profileImage}`}
                    alt={profileData.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                    <span className="font-bold text-lg">
                      {profileData.name?.charAt(0) ||
                        user?.name?.charAt(0) ||
                        "I"}
                    </span>
                  </div>
                )}
                <div>
                  <p className="font-semibold">
                    {profileData.name || user?.name || "Instructor"}
                  </p>
                  <p className="text-xs text-indigo-300">Course Creator</p>
                </div>
              </div>
            </div>
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveMainTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 ${activeMainTab === item.id ? "bg-indigo-600" : "hover:bg-indigo-800"}`}
              >
                <item.icon className="h-5 w-5" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.id === "communication" && unreadCount > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {unreadCount}
                  </span>
                )}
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
              {activeMainTab === "courses" && "Course Management"}
              {activeMainTab === "profile" && "My Profile"}
              {activeMainTab === "communication" && "Communication"}
              {activeMainTab === "payment-request" && "Request Payment"}
              {activeMainTab === "payment-history" && "Payment History"}
              {activeMainTab === "earnings" && "Earnings Overview"}
            </h1>
            {activeMainTab === "earnings" && (
              <div className="bg-green-100 px-4 py-2 rounded-lg">
                <span className="text-green-700 font-semibold">
                  Total Earned: ${paymentRequestStats.completedAmount}
                </span>
              </div>
            )}
            {activeMainTab === "communication" && unreadCount > 0 && (
              <div className="bg-red-100 px-4 py-2 rounded-lg">
                <span className="text-red-700 font-semibold">
                  {unreadCount} unread messages
                </span>
              </div>
            )}
          </div>
        </header>

        {/* Courses Tab Content */}
        {activeMainTab === "courses" && (
          <div className="p-4 md:p-6">
            {apiLoading && (
              <div className="fixed top-4 right-4 z-50 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-lg">
                Processing...
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
              <div className="bg-white rounded-xl border border-indigo-100 p-4">
                <p className="text-gray-500 text-sm">Total Courses</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.total}
                </p>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 p-4">
                <p className="text-gray-500 text-sm">Draft</p>
                <p className="text-2xl font-bold text-gray-600">
                  {stats.draft}
                </p>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 p-4">
                <p className="text-gray-500 text-sm">Pending Approval</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {stats.pending}
                </p>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 p-4">
                <p className="text-gray-500 text-sm">Approved</p>
                <p className="text-2xl font-bold text-green-600">
                  {stats.approved}
                </p>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 p-4">
                <p className="text-gray-500 text-sm">Rejected</p>
                <p className="text-2xl font-bold text-red-600">
                  {stats.rejected}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-4 py-2 rounded-lg ${activeFilter === "all" ? "bg-indigo-600 text-white" : "bg-white text-gray-600 border border-indigo-100"}`}
              >
                All ({stats.total})
              </button>
              <button
                onClick={() => setActiveFilter("draft")}
                className={`px-4 py-2 rounded-lg ${activeFilter === "draft" ? "bg-gray-600 text-white" : "bg-white text-gray-600 border border-indigo-100"}`}
              >
                Draft ({stats.draft})
              </button>
              <button
                onClick={() => setActiveFilter("pending")}
                className={`px-4 py-2 rounded-lg ${activeFilter === "pending" ? "bg-yellow-600 text-white" : "bg-white text-gray-600 border border-indigo-100"}`}
              >
                Pending ({stats.pending})
              </button>
              <button
                onClick={() => setActiveFilter("approved")}
                className={`px-4 py-2 rounded-lg ${activeFilter === "approved" ? "bg-green-600 text-white" : "bg-white text-gray-600 border border-indigo-100"}`}
              >
                Approved ({stats.approved})
              </button>
              <button
                onClick={() => setActiveFilter("rejected")}
                className={`px-4 py-2 rounded-lg ${activeFilter === "rejected" ? "bg-red-600 text-white" : "bg-white text-gray-600 border border-indigo-100"}`}
              >
                Rejected ({stats.rejected})
              </button>
            </div>

            <div className="mb-6">
              <button
                onClick={() => {
                  setShowForm(!showForm);
                  if (!showForm) {
                    setEditingCourse(null);
                    resetForm();
                  }
                }}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>{showForm ? "Cancel" : "Create New Course"}</span>
              </button>
            </div>

            {showForm && (
              <div className="bg-white rounded-xl border border-indigo-100 p-6 mb-8">
                <h2 className="text-xl font-bold text-gray-800 mb-6">
                  {editingCourse ? "Edit Course" : "Create New Course"}
                </h2>
                <div className="space-y-6">
                  {/* Cover Photo Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Course Cover Photo
                    </label>
                    <div className="flex items-center space-x-4">
                      {coverPhotoPreview ? (
                        <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-gray-300">
                          <img
                            src={coverPhotoPreview}
                            alt="Cover preview"
                            className="w-full h-full object-cover"
                          />
                          <button
                            onClick={() => {
                              setCoverPhotoPreview("");
                              setFormData({ ...formData, coverPhoto: "" });
                            }}
                            className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ) : (
                        <label className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 transition-colors">
                          <ImageIcon className="h-8 w-8 text-gray-400" />
                          <span className="text-xs text-gray-500 mt-1">
                            Upload
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleCoverPhotoChange}
                            className="hidden"
                            disabled={uploading}
                          />
                        </label>
                      )}
                      {uploading && (
                        <div className="text-sm text-gray-500">
                          Uploading...
                        </div>
                      )}
                      <p className="text-xs text-gray-500">
                        Recommended: 1280x720 pixels. JPG, PNG or GIF.
                      </p>
                    </div>
                  </div>

                  {/* Basic Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Course Title *
                      </label>
                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Course Type *
                      </label>
                      <select
                        name="type"
                        value={formData.type}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      >
                        <option value="">Select</option>
                        <option value="Programming">Programming</option>
                        <option value="Design">Design</option>
                        <option value="Business">Business</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Photography">Photography</option>
                        <option value="Music">Music</option>
                        <option value="Language">Language</option>
                      </select>
                    </div>
                  </div>

                  {/* Pricing Section */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Pricing Type
                      </label>
                      <select
                        name="pricingType"
                        value={formData.pricingType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      >
                        <option value="free">Free</option>
                        <option value="paid">Paid</option>
                      </select>
                    </div>
                    {formData.pricingType === "paid" && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Price (USD)
                        </label>
                        <input
                          type="number"
                          name="price"
                          value={formData.price}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                          min="0"
                          step="0.01"
                          placeholder="Enter course price"
                        />
                      </div>
                    )}
                  </div>

                  {/* Age Limit */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Age Limit
                    </label>
                    <input
                      type="text"
                      name="ageLimit"
                      value={formData.ageLimit}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>

                  {/* Course Description */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Course Description
                    </label>
                    <textarea
                      name="benefits"
                      value={formData.benefits}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>

                  {/* What Students Will Achieve */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
                    <div className="flex items-center space-x-2 mb-4">
                      <Target className="h-6 w-6 text-indigo-600" />
                      <h3 className="text-lg font-semibold">
                        What Students Will Achieve
                      </h3>
                    </div>
                    <textarea
                      name="whatStudentsAchieve"
                      value={formData.whatStudentsAchieve}
                      onChange={handleInputChange}
                      rows="6"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      placeholder="List achievements..."
                    />
                  </div>

                  {/* Legacy Materials */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Legacy Materials (Optional - PDF, PPT, Images, Videos)
                    </label>
                    <div className="flex gap-3 mb-3">
                      <select
                        value={materialType}
                        onChange={(e) => setMaterialType(e.target.value)}
                        className="px-4 py-2 border rounded-lg"
                      >
                        <option value="pdf">PDF Document</option>
                        <option value="ppt">PowerPoint</option>
                        <option value="image">Image</option>
                        <option value="video">Video</option>
                      </select>
                      <input
                        type="file"
                        onChange={(e) => setMaterialFile(e.target.files[0])}
                        className="flex-1"
                        accept=".pdf,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.mp4,.webm,.mov"
                      />
                      <button
                        onClick={handleAddMaterial}
                        disabled={!materialFile || uploading}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50"
                      >
                        {uploading ? "Uploading..." : "Add"}
                      </button>
                    </div>
                    {formData.materials.length > 0 && (
                      <div className="space-y-2 mt-3">
                        <p className="text-sm font-medium text-gray-700">
                          Uploaded Materials:
                        </p>
                        {formData.materials.map((m, idx) => (
                          <div
                            key={idx}
                            className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                          >
                            <div className="flex items-center space-x-3">
                              {getMaterialIcon(m.type)}
                              <div>
                                <p className="font-medium">{m.name}</p>
                                <p className="text-xs text-gray-500">
                                  {m.type?.toUpperCase()}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleRemoveMaterial(idx)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Course Sections with Materials and Quizzes */}
                  <div className="border-t pt-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold flex items-center">
                        <Layers className="h-5 w-5 mr-2 text-indigo-600" />
                        Course Sections & Content
                      </h3>
                      <button
                        onClick={() => {
                          setEditingSection(null);
                          setSectionForm({ title: "", description: "" });
                          setShowSectionModal(true);
                        }}
                        className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 flex items-center space-x-1"
                      >
                        <Plus className="h-4 w-4" />
                        <span>Add Section</span>
                      </button>
                    </div>
                    <p className="text-sm text-gray-500 mb-4">
                      Create sections/modules for your course. Each section can
                      contain materials (videos, PDFs, PPTs, images) and
                      optional quizzes.
                    </p>

                    {(formData.sections || []).length === 0 ? (
                      <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                        <Layers className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-500">
                          No sections yet. Click "Add Section" to start building
                          your course content.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {(formData.sections || []).map((section, idx) => {
                          const sectionId = section._id;
                          const isUnsaved = sectionId
                            ?.toString()
                            .startsWith("temp-");
                          return (
                            <div
                              key={sectionId}
                              className="border rounded-lg overflow-hidden"
                            >
                              <div
                                className="bg-gray-50 p-4 flex justify-between items-center cursor-pointer"
                                onClick={() => toggleSection(sectionId)}
                              >
                                <div className="flex items-center space-x-3">
                                  {expandedSections[sectionId] ? (
                                    <ChevronUp className="h-5 w-5 text-gray-500" />
                                  ) : (
                                    <ChevronDown className="h-5 w-5 text-gray-500" />
                                  )}
                                  <div>
                                    <h4 className="font-semibold text-gray-800">
                                      {section.title}
                                    </h4>
                                    {section.description && (
                                      <p className="text-sm text-gray-500">
                                        {section.description}
                                      </p>
                                    )}
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  {isUnsaved && (
                                    <span className="text-xs bg-yellow-100 text-yellow-600 px-2 py-1 rounded-full">
                                      Unsaved
                                    </span>
                                  )}
                                  <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full">
                                    {section.materials?.length || 0} materials
                                  </span>
                                  {section.quiz && (
                                    <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
                                      Quiz
                                    </span>
                                  )}
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setEditingSection(section);
                                      setSectionForm({
                                        title: section.title,
                                        description: section.description || "",
                                      });
                                      setShowSectionModal(true);
                                    }}
                                    className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                                  >
                                    <Edit2 className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteSection(section._id);
                                    }}
                                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </div>

                              {expandedSections[sectionId] && (
                                <div className="p-4 border-t space-y-4">
                                  {/* Materials */}
                                  <div>
                                    <div className="flex justify-between items-center mb-2">
                                      <h5 className="font-medium text-gray-700">
                                        Materials
                                      </h5>
                                      <button
                                        onClick={() => {
                                          setSelectedSection(section);
                                          setMaterialFile(null);
                                          setShowMaterialModal(true);
                                        }}
                                        className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center space-x-1"
                                      >
                                        <Plus className="h-3 w-3" />
                                        <span>Add Material</span>
                                      </button>
                                    </div>
                                    {section.materials?.length === 0 ? (
                                      <p className="text-sm text-gray-400">
                                        No materials added yet.
                                      </p>
                                    ) : (
                                      <div className="space-y-2">
                                        {section.materials.map(
                                          (material, mIdx) => (
                                            <div
                                              key={mIdx}
                                              className="flex justify-between items-center p-2 bg-gray-50 rounded-lg"
                                            >
                                              <div className="flex items-center space-x-3">
                                                {getMaterialIcon(material.type)}
                                                <div>
                                                  <p className="font-medium text-sm">
                                                    {material.name}
                                                  </p>
                                                  <p className="text-xs text-gray-500">
                                                    {material.type?.toUpperCase()}
                                                  </p>
                                                </div>
                                              </div>
                                              <button
                                                onClick={() =>
                                                  handleRemoveSectionMaterial(
                                                    section._id,
                                                    material._id,
                                                  )
                                                }
                                                className="p-1 text-red-500 hover:bg-red-50 rounded"
                                              >
                                                <Trash2 className="h-4 w-4" />
                                              </button>
                                            </div>
                                          ),
                                        )}
                                      </div>
                                    )}
                                  </div>

                                  {/* Quiz Section */}
                                  <div className="border-t pt-3">
                                    <div className="flex justify-between items-center">
                                      <h5 className="font-medium text-gray-700 flex items-center">
                                        <HelpCircle className="h-4 w-4 mr-1 text-indigo-600" />
                                        Quiz
                                      </h5>
                                      {!section.quiz ? (
                                        <button
                                          onClick={() => {
                                            setSelectedSection(section);
                                            setQuizForm({
                                              title: "",
                                              description: "",
                                              passingScore: 70,
                                              timeLimit: 0,
                                              questions: [],
                                            });
                                            setShowQuizModal(true);
                                          }}
                                          className="text-sm text-green-600 hover:text-green-700 flex items-center space-x-1"
                                        >
                                          <Plus className="h-3 w-3" />
                                          <span>Add Quiz</span>
                                        </button>
                                      ) : (
                                        <button
                                          onClick={() =>
                                            handleRemoveQuiz(section._id)
                                          }
                                          className="text-sm text-red-600 hover:text-red-700"
                                        >
                                          Remove Quiz
                                        </button>
                                      )}
                                    </div>
                                    {section.quiz && (
                                      <div className="mt-2 p-3 bg-green-50 rounded-lg">
                                        <p className="font-medium">
                                          {section.quiz.title}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                          {section.quiz.questions?.length || 0}{" "}
                                          questions
                                        </p>
                                        <p className="text-xs text-gray-500">
                                          Passing Score:{" "}
                                          {section.quiz.passingScore}%
                                        </p>
                                        <button
                                          onClick={() => {
                                            setSelectedSection(section);
                                            setQuizForm({
                                              title: section.quiz.title,
                                              description:
                                                section.quiz.description || "",
                                              passingScore:
                                                section.quiz.passingScore,
                                              timeLimit: section.quiz.timeLimit,
                                              questions:
                                                section.quiz.questions || [],
                                            });
                                            setShowQuizModal(true);
                                          }}
                                          className="mt-2 text-sm text-indigo-600 hover:text-indigo-700"
                                        >
                                          Edit Quiz
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Save/Cancel Buttons */}
                  <div className="flex justify-end space-x-3">
                    <button
                      onClick={() => {
                        setShowForm(false);
                        setEditingCourse(null);
                        resetForm();
                      }}
                      className="px-4 py-2 border rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={
                        editingCourse ? handleUpdateCourse : handleCreateCourse
                      }
                      disabled={apiLoading}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50"
                    >
                      {apiLoading
                        ? "Processing..."
                        : editingCourse
                          ? "Update Course"
                          : "Create Course"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <div
                  key={course._id}
                  className="bg-white rounded-xl border border-indigo-100 overflow-hidden hover:shadow-lg transition-all"
                >
                  <div className="relative h-48 bg-gradient-to-r from-indigo-500 to-purple-600">
                    {course.coverPhoto ? (
                      <img
                        src={`http://localhost:5000${course.coverPhoto}`}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <BookOpen className="h-16 w-16 text-white opacity-50" />
                      </div>
                    )}
                    <div className="absolute top-2 right-2">
                      {getStatusBadge(course.status)}
                    </div>
                    {course.pricingType === "paid" && (
                      <div className="absolute bottom-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
                        ${course.price || course.instructorPrice || 0}
                      </div>
                    )}
                    {course.pricingType === "free" && (
                      <div className="absolute bottom-2 right-2 bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
                        Free
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-1 text-xs bg-indigo-100 text-indigo-600 rounded-full">
                        {course.type}
                      </span>
                      {course.sections?.length > 0 && (
                        <div className="flex items-center text-xs text-gray-500">
                          <Layers className="h-3 w-3 mr-1" />
                          {course.sections.length} sections
                        </div>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {course.benefits}
                    </p>
                    <div className="flex space-x-2 pt-2 border-t">
                      <button
                        onClick={() => handleViewCourse(course)}
                        className="flex-1 px-3 py-2 text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors text-sm font-medium"
                      >
                        <Eye className="h-4 w-4 inline mr-1" />
                        View
                      </button>
                      {(course.status === "draft" ||
                        course.status === "rejected") && (
                        <>
                          <button
                            onClick={() => handleEditCourse(course)}
                            className="flex-1 px-3 py-2 text-green-600 border border-green-600 rounded-lg hover:bg-green-50 transition-colors text-sm font-medium"
                          >
                            <Edit2 className="h-4 w-4 inline mr-1" />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteCourse(course._id)}
                            className="flex-1 px-3 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm font-medium"
                          >
                            <Trash2 className="h-4 w-4 inline mr-1" />
                            Del
                          </button>
                          <button
                            onClick={() => handleSendForApproval(course._id)}
                            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                          >
                            <Send className="h-4 w-4 inline mr-1" />
                            Send
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeMainTab === "profile" && (
          <div className="p-4 md:p-6">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-xl border border-indigo-100 p-6 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">
                    My Profile
                  </h2>
                  <button
                    onClick={() => setEditingProfile(!editingProfile)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    {editingProfile ? "Cancel" : "Edit Profile"}
                  </button>
                </div>

                {/* Profile Image */}
                <div className="flex flex-col items-center mb-6">
                  <div className="relative">
                    {profileData.profileImage ? (
                      <img
                        src={`http://localhost:5000${profileData.profileImage}`}
                        alt={profileData.name}
                        className="w-32 h-32 rounded-full object-cover border-4 border-indigo-200"
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
                        <span className="text-4xl text-white font-bold">
                          {profileData.name?.charAt(0) || "I"}
                        </span>
                      </div>
                    )}
                    {editingProfile && (
                      <label className="absolute bottom-0 right-0 bg-indigo-600 text-white p-2 rounded-full cursor-pointer hover:bg-indigo-700">
                        <Camera className="h-4 w-4" />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handleUploadProfileImage(e.target.files[0])
                          }
                          className="hidden"
                          disabled={uploadingProfileImage}
                        />
                      </label>
                    )}
                  </div>
                  {uploadingProfileImage && (
                    <p className="text-sm text-gray-500 mt-2">Uploading...</p>
                  )}
                </div>

                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    {editingProfile ? (
                      <input
                        type="text"
                        value={profileData.name}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            name: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border rounded-lg"
                      />
                    ) : (
                      <p className="text-gray-900">{profileData.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <p className="text-gray-900">{profileData.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Expertise
                    </label>
                    {editingProfile ? (
                      <input
                        type="text"
                        value={profileData.expertise}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            expertise: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border rounded-lg"
                      />
                    ) : (
                      <p className="text-gray-900">
                        {profileData.expertise || "Not specified"}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Contact Number
                    </label>
                    {editingProfile ? (
                      <input
                        type="tel"
                        value={profileData.contactNumber}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            contactNumber: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border rounded-lg"
                      />
                    ) : (
                      <p className="text-gray-900">
                        {profileData.contactNumber || "Not specified"}
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Bio
                    </label>
                    {editingProfile ? (
                      <textarea
                        rows="3"
                        value={profileData.bio}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            bio: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border rounded-lg"
                      />
                    ) : (
                      <p className="text-gray-600">
                        {profileData.bio || "No bio added yet"}
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Address
                    </label>
                    {editingProfile ? (
                      <input
                        type="text"
                        value={profileData.address}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            address: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border rounded-lg"
                      />
                    ) : (
                      <p className="text-gray-900">
                        {profileData.address || "Not specified"}
                      </p>
                    )}
                  </div>
                </div>

                {/* Teaching Areas */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-semibold flex items-center">
                      <Briefcase className="h-5 w-5 mr-2 text-indigo-600" />
                      Teaching Areas
                    </h3>
                    {editingProfile && (
                      <button
                        onClick={() => {
                          if (newTeachingArea.trim()) {
                            setProfileData({
                              ...profileData,
                              teachingAreas: [
                                ...(profileData.teachingAreas || []),
                                newTeachingArea,
                              ],
                            });
                            setNewTeachingArea("");
                          }
                        }}
                        className="text-sm text-indigo-600 hover:text-indigo-700"
                      >
                        <PlusCircle className="h-4 w-4 inline mr-1" />
                        Add
                      </button>
                    )}
                  </div>
                  {editingProfile && (
                    <div className="flex gap-2 mb-3">
                      <input
                        type="text"
                        value={newTeachingArea}
                        onChange={(e) => setNewTeachingArea(e.target.value)}
                        placeholder="e.g., Web Development, Data Science"
                        className="flex-1 px-4 py-2 border rounded-lg"
                      />
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {(profileData.teachingAreas || []).map((area, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
                      >
                        {area}
                        {editingProfile && (
                          <button
                            onClick={() => {
                              setProfileData({
                                ...profileData,
                                teachingAreas: profileData.teachingAreas.filter(
                                  (_, i) => i !== idx,
                                ),
                              });
                            }}
                            className="ml-2 text-red-500 hover:text-red-700"
                          >
                            <X className="h-3 w-3 inline" />
                          </button>
                        )}
                      </span>
                    ))}
                    {(profileData.teachingAreas || []).length === 0 && (
                      <p className="text-gray-400 text-sm">
                        No teaching areas added
                      </p>
                    )}
                  </div>
                </div>

                {/* Education */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-semibold flex items-center">
                      <EducationIcon className="h-5 w-5 mr-2 text-indigo-600" />
                      Education
                    </h3>
                    {editingProfile && (
                      <button
                        onClick={() => {
                          if (newEducation.degree && newEducation.institution) {
                            setProfileData({
                              ...profileData,
                              education: [
                                ...(profileData.education || []),
                                { ...newEducation },
                              ],
                            });
                            setNewEducation({
                              degree: "",
                              institution: "",
                              year: "",
                              description: "",
                            });
                          } else {
                            alert("Please fill degree and institution");
                          }
                        }}
                        className="text-sm text-indigo-600 hover:text-indigo-700"
                      >
                        <PlusCircle className="h-4 w-4 inline mr-1" />
                        Add Education
                      </button>
                    )}
                  </div>
                  {editingProfile && (
                    <div className="bg-gray-50 p-4 rounded-lg mb-3">
                      <input
                        type="text"
                        placeholder="Degree"
                        value={newEducation.degree}
                        onChange={(e) =>
                          setNewEducation({
                            ...newEducation,
                            degree: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border rounded-lg mb-2"
                      />
                      <input
                        type="text"
                        placeholder="Institution"
                        value={newEducation.institution}
                        onChange={(e) =>
                          setNewEducation({
                            ...newEducation,
                            institution: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border rounded-lg mb-2"
                      />
                      <input
                        type="text"
                        placeholder="Year (e.g., 2020-2024)"
                        value={newEducation.year}
                        onChange={(e) =>
                          setNewEducation({
                            ...newEducation,
                            year: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border rounded-lg mb-2"
                      />
                      <textarea
                        placeholder="Description (optional)"
                        value={newEducation.description}
                        onChange={(e) =>
                          setNewEducation({
                            ...newEducation,
                            description: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border rounded-lg"
                        rows="2"
                      />
                    </div>
                  )}
                  <div className="space-y-3">
                    {(profileData.education || []).map((edu, idx) => (
                      <div key={idx} className="border rounded-lg p-4">
                        <div className="flex justify-between">
                          <div>
                            <h4 className="font-semibold">{edu.degree}</h4>
                            <p className="text-sm text-gray-600">
                              {edu.institution}
                            </p>
                            {edu.year && (
                              <p className="text-xs text-gray-500">
                                {edu.year}
                              </p>
                            )}
                            {edu.description && (
                              <p className="text-sm text-gray-600 mt-2">
                                {edu.description}
                              </p>
                            )}
                          </div>
                          {editingProfile && (
                            <button
                              onClick={() => {
                                setProfileData({
                                  ...profileData,
                                  education: profileData.education.filter(
                                    (_, i) => i !== idx,
                                  ),
                                });
                              }}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Awards */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-semibold flex items-center">
                      <Award className="h-5 w-5 mr-2 text-indigo-600" />
                      Awards & Recognition
                    </h3>
                    {editingProfile && (
                      <button
                        onClick={() => {
                          if (newAward.title && newAward.organization) {
                            setProfileData({
                              ...profileData,
                              awards: [
                                ...(profileData.awards || []),
                                { ...newAward },
                              ],
                            });
                            setNewAward({
                              title: "",
                              organization: "",
                              year: "",
                              description: "",
                            });
                          } else {
                            alert("Please fill title and organization");
                          }
                        }}
                        className="text-sm text-indigo-600 hover:text-indigo-700"
                      >
                        <PlusCircle className="h-4 w-4 inline mr-1" />
                        Add Award
                      </button>
                    )}
                  </div>
                  {editingProfile && (
                    <div className="bg-gray-50 p-4 rounded-lg mb-3">
                      <input
                        type="text"
                        placeholder="Award Title"
                        value={newAward.title}
                        onChange={(e) =>
                          setNewAward({ ...newAward, title: e.target.value })
                        }
                        className="w-full px-4 py-2 border rounded-lg mb-2"
                      />
                      <input
                        type="text"
                        placeholder="Organization"
                        value={newAward.organization}
                        onChange={(e) =>
                          setNewAward({
                            ...newAward,
                            organization: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border rounded-lg mb-2"
                      />
                      <input
                        type="text"
                        placeholder="Year"
                        value={newAward.year}
                        onChange={(e) =>
                          setNewAward({ ...newAward, year: e.target.value })
                        }
                        className="w-full px-4 py-2 border rounded-lg mb-2"
                      />
                      <textarea
                        placeholder="Description (optional)"
                        value={newAward.description}
                        onChange={(e) =>
                          setNewAward({
                            ...newAward,
                            description: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border rounded-lg"
                        rows="2"
                      />
                    </div>
                  )}
                  <div className="space-y-3">
                    {(profileData.awards || []).map((award, idx) => (
                      <div key={idx} className="border rounded-lg p-4">
                        <div className="flex justify-between">
                          <div>
                            <h4 className="font-semibold">{award.title}</h4>
                            <p className="text-sm text-gray-600">
                              {award.organization}
                            </p>
                            {award.year && (
                              <p className="text-xs text-gray-500">
                                {award.year}
                              </p>
                            )}
                            {award.description && (
                              <p className="text-sm text-gray-600 mt-2">
                                {award.description}
                              </p>
                            )}
                          </div>
                          {editingProfile && (
                            <button
                              onClick={() => {
                                setProfileData({
                                  ...profileData,
                                  awards: profileData.awards.filter(
                                    (_, i) => i !== idx,
                                  ),
                                });
                              }}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold flex items-center mb-3">
                    <Globe className="h-5 w-5 mr-2 text-indigo-600" />
                    Social Links
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        LinkedIn
                      </label>
                      {editingProfile ? (
                        <input
                          type="url"
                          value={profileData.socialLinks?.linkedin || ""}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              socialLinks: {
                                ...profileData.socialLinks,
                                linkedin: e.target.value,
                              },
                            })
                          }
                          className="w-full px-4 py-2 border rounded-lg"
                          placeholder="https://linkedin.com/in/username"
                        />
                      ) : profileData.socialLinks?.linkedin ? (
                        <a
                          href={profileData.socialLinks.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:underline"
                        >
                          {profileData.socialLinks.linkedin}
                        </a>
                      ) : (
                        <p className="text-gray-400">Not provided</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Twitter/X
                      </label>
                      {editingProfile ? (
                        <input
                          type="url"
                          value={profileData.socialLinks?.twitter || ""}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              socialLinks: {
                                ...profileData.socialLinks,
                                twitter: e.target.value,
                              },
                            })
                          }
                          className="w-full px-4 py-2 border rounded-lg"
                          placeholder="https://twitter.com/username"
                        />
                      ) : profileData.socialLinks?.twitter ? (
                        <a
                          href={profileData.socialLinks.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:underline"
                        >
                          {profileData.socialLinks.twitter}
                        </a>
                      ) : (
                        <p className="text-gray-400">Not provided</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Personal Website
                      </label>
                      {editingProfile ? (
                        <input
                          type="url"
                          value={profileData.socialLinks?.website || ""}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              socialLinks: {
                                ...profileData.socialLinks,
                                website: e.target.value,
                              },
                            })
                          }
                          className="w-full px-4 py-2 border rounded-lg"
                          placeholder="https://yourwebsite.com"
                        />
                      ) : profileData.socialLinks?.website ? (
                        <a
                          href={profileData.socialLinks.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:underline"
                        >
                          {profileData.socialLinks.website}
                        </a>
                      ) : (
                        <p className="text-gray-400">Not provided</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Save Button */}
                {editingProfile && (
                  <div className="flex justify-end">
                    <button
                      onClick={handleUpdateProfile}
                      disabled={apiLoading}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center space-x-2"
                    >
                      <Save className="h-4 w-4" />
                      <span>{apiLoading ? "Saving..." : "Save Changes"}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Communication Tab */}
        {activeMainTab === "communication" && (
          <div className="p-4 md:p-6">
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
                            (m) => !m.isRead && m.receiverId === user?.id,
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
                              className={`flex ${msg.senderId === user?.id ? "justify-end" : "justify-start"}`}
                            >
                              <div
                                className={`max-w-[70%] rounded-lg p-3 ${
                                  msg.senderId === user?.id
                                    ? "bg-indigo-600 text-white"
                                    : "bg-gray-100 text-gray-800"
                                }`}
                              >
                                <p className="text-xs font-medium mb-1">
                                  {msg.senderId === user?.id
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
                          <Mail className="h-16 w-16 mx-auto mb-4" />
                          <p>Select a conversation to start messaging</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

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
        )}

        {/* Payment Request Tab */}
        {activeMainTab === "payment-request" && (
          <div className="p-4 md:p-6">
            <div className="bg-white rounded-xl border border-indigo-100 p-6 max-w-2xl mx-auto">
              <div className="text-center mb-6">
                <Send className="h-16 w-16 text-indigo-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-800">
                  Request Payment
                </h2>
                <p className="text-gray-600">
                  Select approved courses and add bank details to request
                  payment
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Courses
                  </label>
                  <div className="space-y-2 max-h-60 overflow-y-auto border rounded-lg p-3">
                    {approvedCourses.length === 0 ? (
                      <p className="text-center text-gray-500 py-4">
                        No approved courses available
                      </p>
                    ) : (
                      approvedCourses.map((course) => (
                        <label
                          key={course._id}
                          className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            value={course._id}
                            checked={selectedCoursesForRequest.includes(
                              course._id,
                            )}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedCoursesForRequest([
                                  ...selectedCoursesForRequest,
                                  course._id,
                                ]);
                              } else {
                                setSelectedCoursesForRequest(
                                  selectedCoursesForRequest.filter(
                                    (id) => id !== course._id,
                                  ),
                                );
                              }
                            }}
                            className="h-4 w-4 text-indigo-600 rounded"
                          />
                          <div>
                            <p className="font-medium">{course.title}</p>
                            <p className="text-sm text-gray-500">
                              ${course.price || course.instructorPrice || 0}
                            </p>
                          </div>
                        </label>
                      ))
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Month
                    </label>
                    <select
                      value={selectedMonth}
                      onChange={(e) => setSelectedMonth(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg"
                    >
                      {months.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Year
                    </label>
                    <select
                      value={selectedYear}
                      onChange={(e) =>
                        setSelectedYear(parseInt(e.target.value))
                      }
                      className="w-full px-4 py-2 border rounded-lg"
                    >
                      {years.map((y) => (
                        <option key={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="border-t pt-4">
                  <h3 className="font-semibold text-gray-800 mb-3">
                    Bank Details
                  </h3>
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Bank Name"
                      value={requestBankDetails.bankName}
                      onChange={(e) =>
                        setRequestBankDetails({
                          ...requestBankDetails,
                          bankName: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Account Holder Name"
                      value={requestBankDetails.accountName}
                      onChange={(e) =>
                        setRequestBankDetails({
                          ...requestBankDetails,
                          accountName: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Account Number"
                      value={requestBankDetails.accountNumber}
                      onChange={(e) =>
                        setRequestBankDetails({
                          ...requestBankDetails,
                          accountNumber: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Branch"
                      value={requestBankDetails.branch}
                      onChange={(e) =>
                        setRequestBankDetails({
                          ...requestBankDetails,
                          branch: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                </div>
                {selectedCoursesForRequest.length > 0 && (
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="font-semibold text-green-700">
                      Total Amount: $
                      {approvedCourses
                        .filter((c) =>
                          selectedCoursesForRequest.includes(c._id),
                        )
                        .reduce(
                          (sum, c) => sum + (c.price || c.instructorPrice || 0),
                          0,
                        )}
                    </p>
                  </div>
                )}
                <button
                  onClick={handleSubmitPaymentRequest}
                  disabled={
                    selectedCoursesForRequest.length === 0 || apiLoading
                  }
                  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50"
                >
                  {apiLoading ? "Sending..." : "Send Payment Request"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Payment History Tab */}
        {activeMainTab === "payment-history" && (
          <div className="p-4 md:p-6">
            <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
              <div className="p-6 border-b">
                <h2 className="text-lg font-semibold">My Payment Requests</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-4 text-left">Request #</th>
                      <th className="p-4 text-left">Date</th>
                      <th className="p-4 text-left">Courses</th>
                      <th className="p-4 text-left">Amount</th>
                      <th className="p-4 text-left">Status</th>
                      <th className="p-4 text-left">Month/Year</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paymentRequests.map((req) => (
                      <tr key={req._id} className="border-b hover:bg-gray-50">
                        <td className="p-4 font-mono text-sm">
                          {req.requestNumber}
                        </td>
                        <td className="p-4">
                          {new Date(req.requestDate).toLocaleDateString()}
                        </td>
                        <td className="p-4">{req.courses.length} course(s)</td>
                        <td className="p-4 font-semibold text-indigo-600">
                          ${req.totalAmount}
                        </td>
                        <td className="p-4">
                          {req.status === "completed" ? (
                            <span className="text-green-600">Completed</span>
                          ) : req.status === "processing" ? (
                            <span className="text-blue-600">Processing</span>
                          ) : (
                            <span className="text-yellow-600">Pending</span>
                          )}
                        </td>
                        <td className="p-4">
                          {req.month} {req.year}
                        </td>
                      </tr>
                    ))}
                    {paymentRequests.length === 0 && (
                      <tr>
                        <td
                          colSpan="6"
                          className="text-center py-8 text-gray-500"
                        >
                          No payment requests yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Earnings Tab */}
        {activeMainTab === "earnings" && (
          <div className="p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                <p className="text-sm opacity-90">Total Earned</p>
                <p className="text-3xl font-bold">
                  ${paymentRequestStats.completedAmount}
                </p>
                <p className="text-xs opacity-75 mt-2">
                  From completed payments
                </p>
              </div>
              <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
                <p className="text-sm opacity-90">Pending Amount</p>
                <p className="text-3xl font-bold">
                  ${paymentRequestStats.pendingAmount}
                </p>
                <p className="text-xs opacity-75 mt-2">Awaiting processing</p>
              </div>
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                <p className="text-sm opacity-90">Total Requests</p>
                <p className="text-3xl font-bold">
                  {paymentRequestStats.totalRequests}
                </p>
                <p className="text-xs opacity-75 mt-2">
                  {paymentRequestStats.completedRequests} completed,{" "}
                  {paymentRequestStats.pendingRequests} pending
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-indigo-100 p-6">
              <h3 className="font-semibold text-gray-800 mb-4">
                Recent Payment Activity
              </h3>
              {paymentRequests
                .filter((r) => r.status === "completed")
                .slice(0, 5)
                .map((req) => (
                  <div
                    key={req._id}
                    className="flex justify-between items-center p-3 border-b last:border-0"
                  >
                    <div>
                      <p className="font-medium">{req.requestNumber}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(req.processedDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">
                        ${req.totalAmount}
                      </p>
                      <p className="text-xs text-gray-500">
                        {req.month} {req.year}
                      </p>
                    </div>
                  </div>
                ))}
              {paymentRequests.filter((r) => r.status === "completed")
                .length === 0 && (
                <p className="text-center text-gray-500 py-4">
                  No completed payments yet
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* View Course Modal */}
      {showViewModal && viewingCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative h-64 bg-gradient-to-r from-indigo-500 to-purple-600">
              {viewingCourse.coverPhoto ? (
                <img
                  src={`http://localhost:5000${viewingCourse.coverPhoto}`}
                  alt={viewingCourse.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <BookOpen className="h-16 w-16 text-white opacity-50" />
                </div>
              )}
              <button
                onClick={() => setShowViewModal(false)}
                className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {viewingCourse.title}
                  </h2>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="px-2 py-1 text-xs bg-indigo-100 text-indigo-600 rounded-full">
                      {viewingCourse.type}
                    </span>
                    {getPriceDisplay(viewingCourse)}
                    {getStatusBadge(viewingCourse.status)}
                  </div>
                </div>
              </div>
              {viewingCourse.ageLimit && (
                <p className="text-sm text-gray-500 mb-3">
                  Age: {viewingCourse.ageLimit}
                </p>
              )}
              <div className="mb-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Description
                </h3>
                <p className="text-gray-600 whitespace-pre-wrap">
                  {viewingCourse.benefits}
                </p>
              </div>
              {viewingCourse.whatStudentsAchieve && (
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-800 mb-2">
                    What Students Will Achieve
                  </h3>
                  <div className="mt-1 space-y-1">
                    {formatAchievements(viewingCourse.whatStudentsAchieve)}
                  </div>
                </div>
              )}
              {viewingCourse.sections && viewingCourse.sections.length > 0 && (
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                    <Layers className="h-4 w-4 mr-2 text-indigo-600" />
                    Course Sections ({viewingCourse.sections.length})
                  </h3>
                  <div className="space-y-3">
                    {viewingCourse.sections.map((section, idx) => (
                      <div key={idx} className="border rounded-lg p-3">
                        <h4 className="font-medium text-gray-800">
                          {section.title}
                        </h4>
                        {section.description && (
                          <p className="text-sm text-gray-500">
                            {section.description}
                          </p>
                        )}
                        <p className="text-xs text-gray-400 mt-1">
                          {section.materials?.length || 0} materials
                        </p>
                        {section.quiz && (
                          <p className="text-xs text-green-600 mt-1">
                            Has Quiz
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {viewingCourse.materials &&
                viewingCourse.materials.length > 0 && (
                  <div className="mb-4">
                    <h3 className="font-semibold text-gray-800 mb-3">
                      Course Materials
                    </h3>
                    <div className="space-y-2">
                      {viewingCourse.materials.map((material, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            {getMaterialIcon(material.type)}
                            <div>
                              <p className="font-medium">{material.name}</p>
                              <p className="text-xs text-gray-500">
                                {material.type?.toUpperCase()}
                              </p>
                            </div>
                          </div>
                          {material.url && (
                            <a
                              href={`http://localhost:5000${material.url}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700"
                            >
                              View
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              {viewingCourse.rejectionReason && (
                <div className="p-3 bg-red-50 rounded-lg">
                  <p className="text-sm font-semibold text-red-700">
                    Rejection Reason:
                  </p>
                  <p className="text-sm text-red-600">
                    {viewingCourse.rejectionReason}
                  </p>
                </div>
              )}
            </div>
            <div className="p-6 border-t flex justify-end">
              <button
                onClick={() => setShowViewModal(false)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Section Modal */}
      {showSectionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">
                  {editingSection ? "Edit Section" : "Add Section"}
                </h2>
                <button
                  onClick={() => {
                    setShowSectionModal(false);
                    setEditingSection(null);
                    setSectionForm({ title: "", description: "" });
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
                  Section Title *
                </label>
                <input
                  type="text"
                  value={sectionForm.title}
                  onChange={(e) =>
                    setSectionForm({ ...sectionForm, title: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="e.g., Introduction, Chapter 1, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description (Optional)
                </label>
                <textarea
                  rows="3"
                  value={sectionForm.description}
                  onChange={(e) =>
                    setSectionForm({
                      ...sectionForm,
                      description: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Brief description of this section..."
                />
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowSectionModal(false);
                  setEditingSection(null);
                  setSectionForm({ title: "", description: "" });
                }}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={
                  editingSection
                    ? editingSection._id?.toString().startsWith("temp-")
                      ? handleUpdateSection
                      : handleEditExistingSection
                    : handleAddSection
                }
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
              >
                {editingSection ? "Update" : "Add"} Section
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Material Upload Modal */}
      {showMaterialModal && selectedSection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">
                  Add Material to "{selectedSection.title}"
                </h2>
                <button
                  onClick={() => {
                    setShowMaterialModal(false);
                    setSelectedSection(null);
                    setMaterialFile(null);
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
                  Material Type
                </label>
                <select
                  value={materialType}
                  onChange={(e) => setMaterialType(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  <option value="pdf">PDF Document</option>
                  <option value="ppt">PowerPoint</option>
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Upload File
                </label>
                <input
                  type="file"
                  onChange={(e) => setMaterialFile(e.target.files[0])}
                  className="w-full"
                  accept=".pdf,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.mp4,.webm,.mov"
                />
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowMaterialModal(false);
                  setSelectedSection(null);
                  setMaterialFile(null);
                }}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleUploadSectionMaterial}
                disabled={!materialFile || uploadingMaterial}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50"
              >
                {uploadingMaterial ? "Uploading..." : "Upload"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quiz Modal */}
      {showQuizModal && selectedSection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">
                  Quiz for "{selectedSection.title}"
                </h2>
                <button
                  onClick={() => {
                    setShowQuizModal(false);
                    setSelectedSection(null);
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
                  Quiz Title *
                </label>
                <input
                  type="text"
                  value={quizForm.title}
                  onChange={(e) =>
                    setQuizForm({ ...quizForm, title: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="e.g., Chapter 1 Quiz, Final Assessment, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description (Optional)
                </label>
                <textarea
                  rows="2"
                  value={quizForm.description}
                  onChange={(e) =>
                    setQuizForm({ ...quizForm, description: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Instructions for students..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Passing Score (%)
                  </label>
                  <input
                    type="number"
                    value={quizForm.passingScore}
                    onChange={(e) =>
                      setQuizForm({
                        ...quizForm,
                        passingScore: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    min="0"
                    max="100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time Limit (minutes)
                  </label>
                  <input
                    type="number"
                    value={quizForm.timeLimit}
                    onChange={(e) =>
                      setQuizForm({
                        ...quizForm,
                        timeLimit: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    min="0"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    0 = no time limit
                  </p>
                </div>
              </div>

              {/* Questions Section */}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-gray-800">
                    Questions ({quizForm.questions.length})
                  </h3>
                  <button
                    onClick={() => {
                      setEditingQuestion(null);
                      setQuestionForm({
                        questionText: "",
                        options: ["", "", "", ""],
                        correctAnswer: 0,
                        explanation: "",
                      });
                      setShowQuestionModal(true);
                    }}
                    className="text-sm bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 flex items-center space-x-1 transition-colors"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Add Question</span>
                  </button>
                </div>
                {quizForm.questions.length === 0 ? (
                  <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <HelpCircle className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">No questions added yet.</p>
                    <p className="text-sm text-gray-400">
                      Click "Add Question" to create quiz questions.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                    {quizForm.questions.map((q, idx) => (
                      <div
                        key={idx}
                        className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="inline-flex items-center justify-center w-6 h-6 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold">
                                {idx + 1}
                              </span>
                              <p className="font-medium text-gray-800">
                                {q.questionText}
                              </p>
                            </div>
                            <div className="ml-8 mt-2 space-y-1">
                              {q.options.map((opt, optIdx) => (
                                <div
                                  key={optIdx}
                                  className={`flex items-center space-x-2 p-2 rounded-lg ${
                                    optIdx === q.correctAnswer
                                      ? "bg-green-50 border border-green-200"
                                      : "bg-gray-50"
                                  }`}
                                >
                                  <div
                                    className={`w-5 h-5 rounded-full flex items-center justify-center ${
                                      optIdx === q.correctAnswer
                                        ? "bg-green-500 text-white"
                                        : "bg-gray-300"
                                    }`}
                                  >
                                    {optIdx === q.correctAnswer && (
                                      <Check className="h-3 w-3" />
                                    )}
                                  </div>
                                  <span
                                    className={`text-sm ${
                                      optIdx === q.correctAnswer
                                        ? "text-green-700 font-medium"
                                        : "text-gray-600"
                                    }`}
                                  >
                                    {String.fromCharCode(65 + optIdx)}. {opt}
                                  </span>
                                </div>
                              ))}
                            </div>
                            {q.explanation && (
                              <div className="ml-8 mt-3 p-2 bg-blue-50 rounded-lg">
                                <p className="text-xs text-blue-700">
                                  <span className="font-semibold">
                                    Explanation:
                                  </span>{" "}
                                  {q.explanation}
                                </p>
                              </div>
                            )}
                          </div>
                          <div className="flex space-x-1 ml-2">
                            <button
                              onClick={() => handleEditQuestion(q)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Edit Question"
                            >
                              <Edit2 className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleRemoveQuestion(q._id || idx)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Question"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3 bg-gray-50 rounded-b-xl">
              <button
                onClick={() => {
                  setShowQuizModal(false);
                  setSelectedSection(null);
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveQuiz}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <Save className="h-4 w-4" />
                <span>Save Quiz</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Question Modal */}
      {showQuestionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">
                  {editingQuestion ? "Edit Question" : "Add Question"}
                </h2>
                <button
                  onClick={() => {
                    setShowQuestionModal(false);
                    setEditingQuestion(null);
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
                  Question Text *
                </label>
                <textarea
                  rows="3"
                  value={questionForm.questionText}
                  onChange={(e) =>
                    setQuestionForm({
                      ...questionForm,
                      questionText: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter your question..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Options *
                </label>
                <div className="space-y-3">
                  {questionForm.options.map((opt, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          idx === questionForm.correctAnswer
                            ? "bg-green-500 text-white"
                            : "bg-gray-200 text-gray-500"
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <input
                        type="text"
                        value={opt}
                        onChange={(e) => {
                          const newOpts = [...questionForm.options];
                          newOpts[idx] = e.target.value;
                          setQuestionForm({
                            ...questionForm,
                            options: newOpts,
                          });
                        }}
                        className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                      />
                      <button
                        onClick={() =>
                          setQuestionForm({
                            ...questionForm,
                            correctAnswer: idx,
                          })
                        }
                        className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                          idx === questionForm.correctAnswer
                            ? "bg-green-600 text-white"
                            : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                        }`}
                      >
                        {idx === questionForm.correctAnswer
                          ? "Correct Answer"
                          : "Set as Correct"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Explanation (Optional)
                </label>
                <textarea
                  rows="2"
                  value={questionForm.explanation}
                  onChange={(e) =>
                    setQuestionForm({
                      ...questionForm,
                      explanation: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Explain why this answer is correct..."
                />
                <p className="text-xs text-gray-500 mt-1">
                  Students will see this explanation after answering
                </p>
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3 bg-gray-50 rounded-b-xl">
              <button
                onClick={() => {
                  setShowQuestionModal(false);
                  setEditingQuestion(null);
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddQuestion}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>
                  {editingQuestion ? "Update Question" : "Add Question"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstructorDashboard;
