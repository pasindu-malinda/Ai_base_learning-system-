import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Users,
  BookOpen,
  DollarSign,
  CheckCircle,
  XCircle,
  Clock,
  LogOut,
  Menu,
  X,
  ChevronRight,
  GraduationCap,
  Search,
  ThumbsUp,
  ThumbsDown,
  TrendingUp,
  FileText,
  Eye,
  Send,
  Award,
  Calendar,
  Send as SendIcon,
  Video,
  Image as ImageIcon,
  File as FileIcon,
  BarChart3,
  PieChart,
  UserPlus,
  CreditCard,
  Building2,
  Plus,
  Edit2,
  Trash2,
  Layers,
  HelpCircle,
  Target,
  Trophy,
  MessageSquare,
  Mail,
  Phone,
  MoreVertical,
  Reply,
  Archive,
  Trash,
  Check,
  AlertCircle,
  Inbox,
  MessageCircle,
  Briefcase,
  MapPin,
  Linkedin,
  Twitter,
  Globe,
  GraduationCap as EducationIcon,
  History,
} from "lucide-react";
import Chart from "chart.js/auto";

const AdminDashboard = () => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("pending-courses");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showCourseViewModal, setShowCourseViewModal] = useState(false);
  const [selectedViewCourse, setSelectedViewCourse] = useState(null);
  const [showPaymentRequestModal, setShowPaymentRequestModal] = useState(false);
  const [selectedPaymentRequest, setSelectedPaymentRequest] = useState(null);
  const [showInstructorDetailsModal, setShowInstructorDetailsModal] =
    useState(false);
  const [selectedInstructor, setSelectedInstructor] = useState(null);
  const [instructorPaymentSummary, setInstructorPaymentSummary] = useState({});
  const [showMaterialPreview, setShowMaterialPreview] = useState(false);
  const [previewMaterial, setPreviewMaterial] = useState(null);
  const [apiLoading, setApiLoading] = useState(false);

  // Messaging states
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messageText, setMessageText] = useState("");
  const [messageSubject, setMessageSubject] = useState("");
  const [selectedRecipient, setSelectedRecipient] = useState(null);
  const [recipients, setRecipients] = useState([]);
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Contact Messages states
  const [contactMessages, setContactMessages] = useState([]);
  const [contactStats, setContactStats] = useState({
    total: 0,
    pending: 0,
    read: 0,
    replied: 0,
    archived: 0,
  });
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showMessageDetailModal, setShowMessageDetailModal] = useState(false);
  const [messageReply, setMessageReply] = useState("");
  const [contactFilter, setContactFilter] = useState("all");
  const [contactSearch, setContactSearch] = useState("");
  const [contactPage, setContactPage] = useState(1);
  const [contactTotalPages, setContactTotalPages] = useState(1);

  // Student analytics states
  const [studentAnalytics, setStudentAnalytics] = useState(null);
  const [allStudents, setAllStudents] = useState([]);
  const [selectedStudentDetail, setSelectedStudentDetail] = useState(null);
  const [showStudentDetailModal, setShowStudentDetailModal] = useState(false);

  // Payment management states
  const [paymentRequests, setPaymentRequests] = useState([]);
  const [paymentStats, setPaymentStats] = useState({});
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [adminBankDetails, setAdminBankDetails] = useState([]);
  const [showBankModal, setShowBankModal] = useState(false);
  const [editingBank, setEditingBank] = useState(null);
  const [bankForm, setBankForm] = useState({
    bankName: "",
    accountName: "",
    accountNumber: "",
    branch: "",
    ifscCode: "",
    instructions: "",
  });

  // Publishing states
  const [readyToPublishCourses, setReadyToPublishCourses] = useState([]);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [selectedPublishCourse, setSelectedPublishCourse] = useState(null);
  const [publishPrice, setPublishPrice] = useState("");

  // Revenue Analytics states
  const [revenueStats, setRevenueStats] = useState({
    totalPlatformRevenue: 0,
    totalSales: 0,
    totalInstructorPayouts: 0,
    totalProfit: 0,
    paidCoursesRevenue: 0,
    paidCoursesProfit: 0,
    freeCoursesRevenue: 0,
    freeCoursesProfit: 0,
    categoryBreakdown: [],
    monthlyData: [],
  });
  const [allTransactions, setAllTransactions] = useState([]);
  const [revenueSearchTerm, setRevenueSearchTerm] = useState("");
  const [revenueSortBy, setRevenueSortBy] = useState("revenue");
  const [topInstructors, setTopInstructors] = useState([]);

  // Chart refs
  const revenueChartRef = useRef(null);
  const topCoursesChartRef = useRef(null);
  const revenueChartInstance = useRef(null);
  const topCoursesChartInstance = useRef(null);

  const navigate = useNavigate();

  // State for data
  const [pendingCourses, setPendingCourses] = useState([]);
  const [approvedCourses, setApprovedCourses] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [students, setStudents] = useState([]);
  const [instructorPaymentRequests, setInstructorPaymentRequests] = useState(
    [],
  );
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalInstructors: 0,
    totalStudents: 0,
    totalRevenue: 0,
    pendingApprovals: 0,
  });

  // Configure axios with token
  const axiosInstance = axios.create({
    baseURL: "http://localhost:5000/api",
  });

  axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("adminToken");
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

  // ==================== CONTACT MESSAGES FUNCTIONS ====================

  const fetchContactMessages = async () => {
    try {
      const response = await axiosInstance.get(
        `/contact/admin/all?page=${contactPage}&status=${contactFilter}&search=${contactSearch}`,
      );
      if (response.data.success) {
        setContactMessages(response.data.messages);
        setContactStats(response.data.stats);
        setContactTotalPages(response.data.pagination.totalPages);
      }
    } catch (error) {
      console.error("Error fetching contact messages:", error);
    }
  };

  const fetchContactStats = async () => {
    try {
      const response = await axiosInstance.get("/contact/admin/stats");
      if (response.data.success) {
        setContactStats(response.data.stats);
      }
    } catch (error) {
      console.error("Error fetching contact stats:", error);
    }
  };

  const handleUpdateMessageStatus = async (
    messageId,
    status,
    adminNotes = "",
  ) => {
    try {
      const response = await axiosInstance.put(
        `/contact/admin/${messageId}/status`,
        { status, adminNotes },
      );
      if (response.data.success) {
        alert(`Message marked as ${status}`);
        fetchContactMessages();
        fetchContactStats();
        if (showMessageDetailModal) {
          setShowMessageDetailModal(false);
          setSelectedMessage(null);
          setMessageReply("");
        }
      }
    } catch (error) {
      console.error("Error updating message status:", error);
      alert("Failed to update message status");
    }
  };

  const handleDeleteMessage = async (messageId) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      try {
        const response = await axiosInstance.delete(
          `/contact/admin/${messageId}`,
        );
        if (response.data.success) {
          alert("Message deleted successfully");
          fetchContactMessages();
          fetchContactStats();
          if (showMessageDetailModal) {
            setShowMessageDetailModal(false);
            setSelectedMessage(null);
          }
        }
      } catch (error) {
        console.error("Error deleting message:", error);
        alert("Failed to delete message");
      }
    }
  };

  const handleViewMessage = async (message) => {
    try {
      const response = await axiosInstance.get(`/contact/admin/${message._id}`);
      if (response.data.success) {
        setSelectedMessage(response.data.message);
        setShowMessageDetailModal(true);
        fetchContactMessages();
        fetchContactStats();
      }
    } catch (error) {
      console.error("Error fetching message details:", error);
      alert("Failed to load message details");
    }
  };

  const getContactStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-600">
            Pending
          </span>
        );
      case "read":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-600">
            Read
          </span>
        );
      case "replied":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-600">
            Replied
          </span>
        );
      case "archived":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
            Archived
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
            {status}
          </span>
        );
    }
  };

  // ==================== PAYMENT FUNCTIONS ====================

  const fetchPaymentRequests = async () => {
    try {
      const response = await axiosInstance.get("/student-payments/admin/all");
      if (response.data.success) {
        setPaymentRequests(response.data.payments);
        setPaymentStats(response.data.stats);
      }
    } catch (error) {
      console.error("Error fetching payment requests:", error);
    }
  };

  const fetchBankDetails = async () => {
    try {
      const response = await axiosInstance.get(
        "/student-payments/admin/bank-details",
      );
      if (response.data.success) {
        setAdminBankDetails(response.data.bankDetails);
      }
    } catch (error) {
      console.error("Error fetching bank details:", error);
    }
  };

  const handleApprovePayment = async (paymentId, notes) => {
    if (window.confirm("Approve this payment and enroll the student?")) {
      try {
        const response = await axiosInstance.put(
          `/student-payments/admin/${paymentId}/approve`,
          { adminNotes: notes },
        );
        if (response.data.success) {
          alert("Payment approved! Student has been enrolled.");
          fetchPaymentRequests();
          setShowPaymentModal(false);
        }
      } catch (error) {
        alert(error.response?.data?.message || "Error approving payment");
      }
    }
  };

  const handleRejectPayment = async (paymentId, notes) => {
    if (window.confirm("Reject this payment request?")) {
      try {
        const response = await axiosInstance.put(
          `/student-payments/admin/${paymentId}/reject`,
          { adminNotes: notes },
        );
        if (response.data.success) {
          alert("Payment rejected!");
          fetchPaymentRequests();
          setShowPaymentModal(false);
        }
      } catch (error) {
        alert(error.response?.data?.message || "Error rejecting payment");
      }
    }
  };

  const handleCreateBankDetails = async () => {
    if (
      !bankForm.bankName ||
      !bankForm.accountName ||
      !bankForm.accountNumber ||
      !bankForm.branch
    ) {
      alert("Please fill all required fields");
      return;
    }
    try {
      const response = await axiosInstance.post(
        "/student-payments/admin/bank-details",
        bankForm,
      );
      if (response.data.success) {
        alert("Bank details added successfully!");
        setShowBankModal(false);
        setBankForm({
          bankName: "",
          accountName: "",
          accountNumber: "",
          branch: "",
          ifscCode: "",
          instructions: "",
        });
        fetchBankDetails();
      }
    } catch (error) {
      alert(error.response?.data?.message || "Error adding bank details");
    }
  };

  const handleUpdateBankDetails = async () => {
    try {
      const response = await axiosInstance.put(
        `/student-payments/admin/bank-details/${editingBank._id}`,
        bankForm,
      );
      if (response.data.success) {
        alert("Bank details updated successfully!");
        setShowBankModal(false);
        setEditingBank(null);
        setBankForm({
          bankName: "",
          accountName: "",
          accountNumber: "",
          branch: "",
          ifscCode: "",
          instructions: "",
        });
        fetchBankDetails();
      }
    } catch (error) {
      alert(error.response?.data?.message || "Error updating bank details");
    }
  };

  const handleDeleteBankDetails = async (id) => {
    if (window.confirm("Delete this bank account?")) {
      try {
        const response = await axiosInstance.delete(
          `/student-payments/admin/bank-details/${id}`,
        );
        if (response.data.success) {
          alert("Bank details deleted successfully!");
          fetchBankDetails();
        }
      } catch (error) {
        alert(error.response?.data?.message || "Error deleting bank details");
      }
    }
  };

  // ==================== CHART FUNCTIONS ====================

  const initializeCharts = (monthlyData, categoryBreakdown) => {
    if (!monthlyData || monthlyData.length === 0) return;

    if (revenueChartInstance.current) revenueChartInstance.current.destroy();
    if (topCoursesChartInstance.current)
      topCoursesChartInstance.current.destroy();

    if (revenueChartRef.current) {
      const ctx = revenueChartRef.current.getContext("2d");
      revenueChartInstance.current = new Chart(ctx, {
        type: "line",
        data: {
          labels: monthlyData.map((d) => d.month),
          datasets: [
            {
              label: "Platform Revenue ($)",
              data: monthlyData.map((d) => d.revenue),
              borderColor: "rgb(34, 197, 94)",
              backgroundColor: "rgba(34, 197, 94, 0.1)",
              tension: 0.4,
              fill: true,
            },
            {
              label: "Platform Profit ($)",
              data: monthlyData.map((d) => d.profit),
              borderColor: "rgb(168, 85, 247)",
              backgroundColor: "rgba(168, 85, 247, 0.1)",
              tension: 0.4,
              fill: true,
            },
            {
              label: "Sales",
              data: monthlyData.map((d) => d.sales),
              borderColor: "rgb(59, 130, 246)",
              backgroundColor: "rgba(59, 130, 246, 0.1)",
              tension: 0.4,
              fill: true,
              yAxisID: "y1",
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: "index", intersect: false },
          plugins: { legend: { position: "top" } },
          scales: {
            y: {
              title: { display: true, text: "Amount ($)" },
              beginAtZero: true,
            },
            y1: {
              position: "right",
              title: { display: true, text: "Sales" },
              grid: { drawOnChartArea: false },
              beginAtZero: true,
            },
          },
        },
      });
    }

    if (topCoursesChartRef.current && allTransactions.length > 0) {
      const ctx = topCoursesChartRef.current.getContext("2d");
      const courseRevenueMap = {};
      for (const transaction of allTransactions) {
        if (transaction.type === "student_purchase") {
          const title = transaction.courseTitle;
          if (!courseRevenueMap[title]) courseRevenueMap[title] = 0;
          courseRevenueMap[title] += transaction.studentPrice;
        }
      }
      const topCourses = Object.entries(courseRevenueMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
      if (topCourses.length > 0) {
        topCoursesChartInstance.current = new Chart(ctx, {
          type: "bar",
          data: {
            labels: topCourses.map((c) =>
              c[0].length > 20 ? c[0].substring(0, 20) + "..." : c[0],
            ),
            datasets: [
              {
                label: "Revenue ($)",
                data: topCourses.map((c) => c[1]),
                backgroundColor: "rgba(99, 102, 241, 0.7)",
                borderRadius: 8,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: "top" } },
            scales: {
              y: {
                beginAtZero: true,
                title: { display: true, text: "Revenue ($)" },
              },
            },
          },
        });
      }
    }
  };

  const fetchRevenueAnalytics = async () => {
    try {
      const paymentsRes = await axiosInstance.get(
        "/student-payments/admin/all",
      );
      const studentPayments =
        paymentsRes.data.payments?.filter(
          (p) => p.status === "approved" || p.status === "completed",
        ) || [];
      const transactions = [];
      const courseStudentRevenue = {};
      const courseInstructorPaid = {};

      for (const payment of studentPayments) {
        const course = payment.courseId;
        const student = payment.studentId;
        if (!course) continue;
        const studentPrice =
          payment.amount || course.studentPrice || course.price || 0;
        const instructorPrice = course.instructorPrice || course.price || 0;
        const courseId = course._id;
        const instructorName = course.instructorId?.name || "Unknown";
        const studentName = student?.name || "Unknown Student";
        if (courseId) {
          if (!courseStudentRevenue[courseId])
            courseStudentRevenue[courseId] = 0;
          if (!courseInstructorPaid[courseId])
            courseInstructorPaid[courseId] = instructorPrice;
          courseStudentRevenue[courseId] += studentPrice;
        }
        transactions.push({
          date: payment.approvedAt || payment.createdAt || new Date(),
          courseTitle: course.title || "Unknown Course",
          courseType: course.type || "Unknown",
          studentName,
          instructorName,
          instructorId: course.instructorId?._id,
          studentPrice,
          instructorPrice,
          type: "student_purchase",
        });
      }

      let totalPlatformRevenue = 0,
        totalInstructorPayouts = 0,
        totalProfit = 0;
      for (const [courseId, revenue] of Object.entries(courseStudentRevenue)) {
        totalPlatformRevenue += revenue;
        const instructorPayout = courseInstructorPaid[courseId] || 0;
        totalInstructorPayouts += instructorPayout;
        totalProfit += revenue - instructorPayout;
      }

      setAllTransactions(transactions);
      const totalSales = transactions.length;

      const categoryMap = {};
      for (const t of transactions) {
        const cat = t.courseType;
        if (!categoryMap[cat]) categoryMap[cat] = { revenue: 0, sales: 0 };
        categoryMap[cat].revenue += t.studentPrice;
        categoryMap[cat].sales += 1;
      }
      const categoryBreakdown = Object.entries(categoryMap).map(
        ([cat, data]) => ({
          category: cat,
          revenue: data.revenue,
          sales: data.sales,
        }),
      );

      const monthlyMap = {};
      for (const t of transactions) {
        const date = new Date(t.date);
        const monthYear = `${date.toLocaleString("default", { month: "short" })} ${date.getFullYear()}`;
        if (!monthlyMap[monthYear])
          monthlyMap[monthYear] = { revenue: 0, sales: 0 };
        monthlyMap[monthYear].revenue += t.studentPrice;
        monthlyMap[monthYear].sales += 1;
      }
      const monthlyData = Object.entries(monthlyMap).map(([month, data]) => ({
        month,
        revenue: data.revenue,
        profit: (data.revenue / totalPlatformRevenue) * totalProfit || 0,
        sales: data.sales,
      }));

      setRevenueStats({
        totalPlatformRevenue,
        totalSales,
        totalInstructorPayouts,
        totalProfit,
        paidCoursesRevenue: totalPlatformRevenue,
        paidCoursesProfit: totalProfit,
        freeCoursesRevenue: 0,
        freeCoursesProfit: 0,
        categoryBreakdown,
        monthlyData,
      });

      const instructorStatsMap = {};
      for (const t of transactions) {
        if (t.instructorId) {
          if (!instructorStatsMap[t.instructorId])
            instructorStatsMap[t.instructorId] = {
              id: t.instructorId,
              name: t.instructorName,
              email: "",
              expertise: "",
              totalRevenue: 0,
              totalSales: 0,
              courses: new Set(),
            };
          instructorStatsMap[t.instructorId].totalRevenue += t.studentPrice;
          instructorStatsMap[t.instructorId].totalSales += 1;
          if (t.courseTitle !== "Unknown Course")
            instructorStatsMap[t.instructorId].courses.add(t.courseTitle);
        }
      }
      const topInstructorsData = Object.values(instructorStatsMap)
        .map((inst) => ({ ...inst, totalCourses: inst.courses.size }))
        .sort((a, b) => b.totalRevenue - a.totalRevenue)
        .slice(0, 10);
      setTopInstructors(topInstructorsData);
      setTimeout(() => initializeCharts(monthlyData, categoryBreakdown), 100);
    } catch (error) {
      console.error("Error fetching revenue analytics:", error);
    }
  };

  const filteredRevenueTransactions = allTransactions
    .filter((t) => {
      const matchesSearch =
        revenueSearchTerm === "" ||
        t.courseTitle
          ?.toLowerCase()
          .includes(revenueSearchTerm.toLowerCase()) ||
        t.studentName
          ?.toLowerCase()
          .includes(revenueSearchTerm.toLowerCase()) ||
        t.instructorName
          ?.toLowerCase()
          .includes(revenueSearchTerm.toLowerCase());
      return matchesSearch && t.type === "student_purchase";
    })
    .sort((a, b) => {
      if (revenueSortBy === "revenue") return b.studentPrice - a.studentPrice;
      if (revenueSortBy === "date") return new Date(b.date) - new Date(a.date);
      return 0;
    });

  // ==================== MAIN DATA FETCHING ====================

  const fetchData = async () => {
    try {
      setLoading(true);
      const [
        coursesRes,
        approvedRes,
        instructorsRes,
        studentsRes,
        statsRes,
        paymentRes,
        readyRes,
        studentAnalyticsRes,
        instructorPaymentRes,
      ] = await Promise.all([
        axiosInstance.get("/admin/courses/pending"),
        axiosInstance.get("/admin/courses/approved"),
        axiosInstance.get("/admin/instructors"),
        axiosInstance.get("/admin/students"),
        axiosInstance.get("/admin/stats"),
        axiosInstance.get("/admin/payment-requests"),
        axiosInstance.get("/admin/courses/ready-to-publish"),
        axiosInstance.get("/students/admin/all"),
        axiosInstance.get("/student-payments/admin/all"),
      ]);
      if (coursesRes.data.success) setPendingCourses(coursesRes.data.courses);
      if (approvedRes.data.success)
        setApprovedCourses(approvedRes.data.courses);
      if (instructorsRes.data.success)
        setInstructors(instructorsRes.data.instructors);
      if (studentsRes.data.success) setStudents(studentsRes.data.students);
      if (statsRes.data.success) setStats(statsRes.data.stats);
      if (paymentRes.data.success)
        setInstructorPaymentRequests(paymentRes.data.requests);
      if (readyRes.data.success)
        setReadyToPublishCourses(readyRes.data.courses);
      if (studentAnalyticsRes.data.success) {
        setAllStudents(studentAnalyticsRes.data.students);
        setStudentAnalytics(studentAnalyticsRes.data.stats);
      }
      if (instructorPaymentRes.data.success) {
        setPaymentRequests(instructorPaymentRes.data.payments);
        setPaymentStats(instructorPaymentRes.data.stats);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      if (error.response?.status === 401) navigate("/login/admin");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const storedAdmin = localStorage.getItem("admin");
    if (!storedAdmin) {
      navigate("/login/admin");
      return;
    }
    setAdmin(JSON.parse(storedAdmin));
    fetchData();
    fetchBankDetails();
    fetchRevenueAnalytics();
    fetchContactMessages();
    fetchContactStats();
    fetchMessages();
    fetchUnreadCount();
    fetchRecipients();
  }, []);

  useEffect(() => {
    fetchContactMessages();
  }, [contactPage, contactFilter, contactSearch]);

  useEffect(() => {
    if (activeTab === "analytics" && revenueStats.monthlyData?.length > 0) {
      setTimeout(
        () =>
          initializeCharts(
            revenueStats.monthlyData,
            revenueStats.categoryBreakdown,
          ),
        200,
      );
    }
  }, [activeTab, revenueStats.monthlyData]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");
    navigate("/login/admin");
  };

  const handleViewCourse = async (courseId) => {
    try {
      const response = await axiosInstance.get(`/admin/courses/${courseId}`);
      if (response.data.success) {
        setSelectedViewCourse(response.data.course);
        setShowCourseViewModal(true);
      }
    } catch (error) {
      console.error("Error fetching course details:", error);
      alert("Error loading course details");
    }
  };

  const handleViewMaterial = (material) => {
    setPreviewMaterial(material);
    setShowMaterialPreview(true);
  };

  // const handleViewInstructorDetails = async (instructor) => {
  //   try {
  //     // Fetch full instructor details including profile fields
  //     const response = await axiosInstance.get(`/instructors/me`);
  //     if (response.data.success) {
  //       setSelectedInstructor(response.data.instructor);
  //     } else {
  //       // Fallback to the instructor data we already have
  //       setSelectedInstructor(instructor);
  //     }

  //     const instructorPayments = instructorPaymentRequests.filter(
  //       (r) => r.instructorId?._id === instructor._id,
  //     );
  //     const totalEarned = instructorPayments
  //       .filter((r) => r.status === "completed")
  //       .reduce((sum, r) => sum + r.totalAmount, 0);
  //     const pendingAmount = instructorPayments
  //       .filter((r) => r.status === "pending" || r.status === "processing")
  //       .reduce((sum, r) => sum + r.totalAmount, 0);
  //     const completedRequests = instructorPayments.filter(
  //       (r) => r.status === "completed",
  //     ).length;
  //     const totalRequests = instructorPayments.length;
  //     setInstructorPaymentSummary({
  //       totalEarned,
  //       pendingAmount,
  //       completedRequests,
  //       totalRequests,
  //       payments: instructorPayments,
  //     });
  //     setShowInstructorDetailsModal(true);
  //   } catch (error) {
  //     console.error("Error fetching instructor details:", error);
  //     // Fallback to basic instructor data
  //     setSelectedInstructor(instructor);
  //     setShowInstructorDetailsModal(true);
  //   }
  // };

  const handleViewInstructorDetails = async (instructor) => {
    try {
      // Fetch full instructor details from admin endpoint
      const response = await axiosInstance.get(
        `/admin/instructors/${instructor._id}`,
      );
      if (response.data.success) {
        setSelectedInstructor(response.data.instructor);
      } else {
        // Fallback to the instructor data we already have
        setSelectedInstructor(instructor);
      }

      const instructorPayments = instructorPaymentRequests.filter(
        (r) => r.instructorId?._id === instructor._id,
      );
      const totalEarned = instructorPayments
        .filter((r) => r.status === "completed")
        .reduce((sum, r) => sum + (r.totalAmount || 0), 0);
      const pendingAmount = instructorPayments
        .filter((r) => r.status === "pending" || r.status === "processing")
        .reduce((sum, r) => sum + (r.totalAmount || 0), 0);
      const completedRequests = instructorPayments.filter(
        (r) => r.status === "completed",
      ).length;
      const totalRequests = instructorPayments.length;

      // Also get detailed course payment info
      const coursePaymentDetails = [];
      for (const payment of instructorPayments) {
        for (const course of payment.courses) {
          coursePaymentDetails.push({
            courseTitle: course.title,
            amount: course.price || 0,
            month: payment.month,
            year: payment.year,
            status: payment.status,
            requestNumber: payment.requestNumber,
          });
        }
      }

      setInstructorPaymentSummary({
        totalEarned,
        pendingAmount,
        completedRequests,
        totalRequests,
        payments: instructorPayments,
        coursePayments: coursePaymentDetails,
      });
      setShowInstructorDetailsModal(true);
    } catch (error) {
      console.error("Error fetching instructor details:", error);
      // Fallback to basic instructor data
      setSelectedInstructor(instructor);

      const instructorPayments = instructorPaymentRequests.filter(
        (r) => r.instructorId?._id === instructor._id,
      );
      const totalEarned = instructorPayments
        .filter((r) => r.status === "completed")
        .reduce((sum, r) => sum + (r.totalAmount || 0), 0);
      const pendingAmount = instructorPayments
        .filter((r) => r.status === "pending" || r.status === "processing")
        .reduce((sum, r) => sum + (r.totalAmount || 0), 0);
      const completedRequests = instructorPayments.filter(
        (r) => r.status === "completed",
      ).length;
      const totalRequests = instructorPayments.length;

      setInstructorPaymentSummary({
        totalEarned,
        pendingAmount,
        completedRequests,
        totalRequests,
        payments: instructorPayments,
      });
      setShowInstructorDetailsModal(true);
    }
  };

  const handleViewPaymentRequest = async (requestId) => {
    try {
      const response = await axiosInstance.get(
        `/admin/payment-requests/${requestId}`,
      );
      if (response.data.success) {
        setSelectedPaymentRequest(response.data.request);
        setShowPaymentRequestModal(true);
      }
    } catch (error) {
      console.error("Error fetching payment request:", error);
      alert("Error loading payment request details");
    }
  };

  const handleViewStudentDetails = async (studentId) => {
    try {
      const response = await axiosInstance.get(`/students/admin/${studentId}`);
      if (response.data.success) {
        setSelectedStudentDetail(response.data);
        setShowStudentDetailModal(true);
      }
    } catch (error) {
      console.error("Error fetching student details:", error);
      alert("Error loading student details");
    }
  };

  const handleApproveCourse = async (courseId) => {
    try {
      const response = await axiosInstance.put(
        `/admin/courses/${courseId}/approve`,
      );
      if (response.data.success) {
        alert("Course approved successfully!");
        fetchData();
        setShowApproveModal(false);
        setSelectedCourse(null);
      }
    } catch (error) {
      console.error("Error approving course:", error);
      alert(error.response?.data?.message || "Error approving course");
    }
  };

  const handleRejectCourse = async (courseId) => {
    if (!rejectReason.trim()) {
      alert("Please provide a reason for rejection");
      return;
    }
    try {
      const response = await axiosInstance.put(
        `/admin/courses/${courseId}/reject`,
        { reason: rejectReason },
      );
      if (response.data.success) {
        alert("Course rejected successfully!");
        fetchData();
        setShowRejectModal(false);
        setSelectedCourse(null);
        setRejectReason("");
      }
    } catch (error) {
      console.error("Error rejecting course:", error);
      alert(error.response?.data?.message || "Error rejecting course");
    }
  };

  const handleUpdatePaymentStatus = async (requestId, status) => {
    if (window.confirm(`Mark this payment request as ${status}?`)) {
      try {
        const response = await axiosInstance.put(
          `/admin/payment-requests/${requestId}/status`,
          { status },
        );
        if (response.data.success) {
          alert(`Payment request ${status} successfully!`);
          fetchData();
          setShowPaymentRequestModal(false);
          setSelectedPaymentRequest(null);
        }
      } catch (error) {
        console.error("Error updating payment status:", error);
        alert(error.response?.data?.message || "Error updating payment status");
      }
    }
  };

  // const handlePublishCourse = async () => {
  //   if (!publishPrice || publishPrice <= 0) {
  //     alert("Please enter a valid price for students");
  //     return;
  //   }
  //   try {
  //     const response = await axiosInstance.put(
  //       `/admin/courses/${selectedPublishCourse._id}/publish`,
  //       { studentPrice: parseFloat(publishPrice) },
  //     );
  //     if (response.data.success) {
  //       alert("Course published to students successfully!");
  //       setShowPublishModal(false);
  //       setSelectedPublishCourse(null);
  //       setPublishPrice("");
  //       fetchData();
  //     }
  //   } catch (error) {
  //     console.error("Error publishing course:", error);
  //     alert(error.response?.data?.message || "Error publishing course");
  //   }
  // };

  const handlePublishCourse = async () => {
    // Allow price 0 for free courses
    if (publishPrice === "" || publishPrice === null) {
      alert("Please enter a price for students (0 for free)");
      return;
    }

    const priceNum = parseFloat(publishPrice);
    if (isNaN(priceNum) || priceNum < 0) {
      alert("Please enter a valid price (0 or greater)");
      return;
    }

    try {
      const response = await axiosInstance.put(
        `/admin/courses/${selectedPublishCourse._id}/publish`,
        { studentPrice: priceNum },
      );
      if (response.data.success) {
        alert(
          priceNum === 0
            ? "Course published as FREE to students successfully!"
            : "Course published to students successfully!",
        );
        setShowPublishModal(false);
        setSelectedPublishCourse(null);
        setPublishPrice("");
        fetchData();
      }
    } catch (error) {
      console.error("Error publishing course:", error);
      alert(error.response?.data?.message || "Error publishing course");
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

  const getPaymentStatusBadge = (status) => {
    switch (status) {
      case "completed":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-600">
            Completed
          </span>
        );
      case "processing":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-600">
            Processing
          </span>
        );
      case "pending":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-600">
            Pending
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

  const getStudentPaymentStatusBadge = (status) => {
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
            {status || "Unknown"}
          </span>
        );
    }
  };

  const getPriceDisplay = (course) => {
    if (course.pricingType === "free")
      return <span className="text-green-600 font-semibold">Free</span>;
    const displayPrice = course.price || course.instructorPrice || 0;
    return (
      <span className="text-indigo-600 font-semibold">${displayPrice}</span>
    );
  };

  const getMaterialIcon = (type) => {
    switch (type) {
      case "pdf":
        return <FileText className="h-4 w-4 text-red-500" />;
      case "ppt":
        return <FileIcon className="h-4 w-4 text-orange-500" />;
      case "image":
        return <ImageIcon className="h-4 w-4 text-green-500" />;
      case "video":
        return <Video className="h-4 w-4 text-purple-500" />;
      default:
        return <FileIcon className="h-4 w-4 text-gray-500" />;
    }
  };

  const formatAchievements = (text) => {
    if (!text) return null;
    return text
      .split("\n")
      .filter((line) => line.trim())
      .map((line, idx) => {
        const cleanLine = line.replace(/^[•\-*]\s*/, "").trim();
        if (cleanLine)
          return (
            <li key={idx} className="flex items-start space-x-2 text-xs mb-1">
              <span className="text-indigo-500 mt-0.5">•</span>
              <span className="text-gray-600">{cleanLine}</span>
            </li>
          );
        return null;
      });
  };

  const menuItems = [
    {
      id: "pending-courses",
      icon: Clock,
      label: "Pending Approvals",
      count: stats.pendingApprovals,
    },
    { id: "approved-courses", icon: CheckCircle, label: "Approved Courses" },
    {
      id: "publish-courses",
      icon: SendIcon,
      label: "Publish to Students",
      count: readyToPublishCourses.length,
    },
    {
      id: "instructor-payments",
      icon: DollarSign,
      label: "Instructor Payments",
      count: instructorPaymentRequests.filter(
        (r) => r.status === "pending" || r.status === "processing",
      ).length,
    },
    {
      id: "instructor-payment-history",
      icon: FileText,
      label: "Instructor Payment History",
    },
    {
      id: "student-payments",
      icon: CreditCard,
      label: "Student Payments",
      count: paymentStats.pending || 0,
    },
    { id: "bank-details", icon: Building2, label: "Bank Details" },
    {
      id: "messages",
      icon: MessageCircle,
      label: "Messages",
      count: unreadCount,
    },
    {
      id: "contact-messages",
      icon: MessageSquare,
      label: "Contact Messages",
      count: contactStats.pending,
    },
    { id: "instructors", icon: Users, label: "Instructors" },
    { id: "students", icon: GraduationCap, label: "Students" },
    { id: "student-analytics", icon: TrendingUp, label: "Student Analytics" },
    { id: "analytics", icon: BarChart3, label: "Revenue Analytics" },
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
                <span className="text-xs block">Admin Portal</span>
              </span>
            )}
          </div>
          <div className="mb-8">
            <div
              className={`flex items-center ${sidebarOpen ? "space-x-3 p-3" : "justify-center p-2"} bg-indigo-800/50 rounded-lg`}
            >
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                <span className="font-bold text-lg">
                  {admin?.name?.charAt(0) || "A"}
                </span>
              </div>
              {sidebarOpen && (
                <div>
                  <p className="font-semibold">{admin?.name || "Admin"}</p>
                  <p className="text-xs text-indigo-300">System Admin</p>
                </div>
              )}
            </div>
          </div>
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center ${sidebarOpen ? "space-x-3 px-4" : "justify-center px-2"} py-3 rounded-lg relative ${activeTab === item.id ? "bg-indigo-600" : "text-indigo-100 hover:bg-indigo-800"}`}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {sidebarOpen && (
                  <span className="flex-1 text-left">{item.label}</span>
                )}
                {item.count > 0 && sidebarOpen && (
                  <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full ml-2">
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

      {/* Mobile Menu Button */}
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
                    {admin?.name?.charAt(0) || "A"}
                  </span>
                </div>
                <div>
                  <p className="font-semibold">{admin?.name || "Admin"}</p>
                  <p className="text-xs text-indigo-300">Admin</p>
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
        <header className="bg-white border-b p-4 md:p-6 sticky top-0 z-20">
          <div className="flex justify-between items-center ml-12 md:ml-0">
            <h1 className="text-xl md:text-2xl font-bold text-gray-800">
              {activeTab === "pending-courses" && "Pending Course Approvals"}
              {activeTab === "approved-courses" && "Approved Courses"}
              {activeTab === "publish-courses" && "Publish Courses to Students"}
              {activeTab === "instructor-payments" &&
                "Instructor Payment Requests"}
              {activeTab === "instructor-payment-history" &&
                "Instructor Payment History"}
              {activeTab === "student-payments" && "Student Payment Requests"}
              {activeTab === "bank-details" && "Bank Account Management"}
              {activeTab === "messages" && "Messaging"}
              {activeTab === "contact-messages" && "Contact Form Messages"}
              {activeTab === "instructors" && "Instructor Management"}
              {activeTab === "students" && "Student Management"}
              {activeTab === "student-analytics" && "Student Analytics"}
              {activeTab === "analytics" && "Revenue Analytics"}
            </h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border rounded-lg w-64"
              />
            </div>
          </div>
        </header>

        <div className="p-4 md:p-6">
          {/* Stats Cards */}
          {activeTab !== "messages" &&
            activeTab !== "contact-messages" &&
            activeTab !== "bank-details" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
                <div className="bg-white rounded-xl border p-4">
                  <p className="text-gray-500 text-sm">Total Courses</p>
                  <p className="text-2xl font-bold">{stats.totalCourses}</p>
                </div>
                <div className="bg-white rounded-xl border p-4">
                  <p className="text-gray-500 text-sm">Instructors</p>
                  <p className="text-2xl font-bold">{stats.totalInstructors}</p>
                </div>
                <div className="bg-white rounded-xl border p-4">
                  <p className="text-gray-500 text-sm">Students</p>
                  <p className="text-2xl font-bold">{stats.totalStudents}</p>
                </div>
                <div className="bg-white rounded-xl border p-4">
                  <p className="text-gray-500 text-sm">Pending Approvals</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {stats.pendingApprovals}
                  </p>
                </div>
              </div>
            )}

          {/* Pending Courses Tab */}
          {activeTab === "pending-courses" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {pendingCourses.map((course) => (
                <div
                  key={course._id}
                  className="bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-all"
                >
                  <div className="relative h-40 bg-gradient-to-r from-indigo-500 to-purple-600">
                    {course.coverPhoto ? (
                      <img
                        src={`http://localhost:5000${course.coverPhoto}`}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <BookOpen className="h-12 w-12 text-white opacity-50" />
                      </div>
                    )}
                    <div className="absolute top-2 right-2">
                      {getStatusBadge(course.status)}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-lg font-semibold">
                          {course.title}
                        </h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="px-2 py-1 text-xs bg-indigo-100 text-indigo-600 rounded-full">
                            {course.type}
                          </span>
                          {getPriceDisplay(course)}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {course.benefits}
                    </p>
                    <div className="mb-3">
                      <p className="text-xs font-semibold text-gray-500">
                        Instructor:
                      </p>
                      <p className="text-sm">
                        {course.instructorId?.name} (
                        {course.instructorId?.email})
                      </p>
                    </div>
                    {course.materials && course.materials.length > 0 && (
                      <div className="mb-3">
                        <p className="text-xs font-semibold text-gray-500">
                          Materials:
                        </p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {course.materials.slice(0, 3).map((material, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleViewMaterial(material)}
                              className="flex items-center space-x-1 px-2 py-1 bg-gray-100 rounded-lg text-xs hover:bg-gray-200"
                            >
                              {getMaterialIcon(material.type)}
                              <span>{material.type}</span>
                            </button>
                          ))}
                          {course.materials.length > 3 && (
                            <span className="text-xs text-gray-500">
                              +{course.materials.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                    <div className="flex gap-3 pt-4 border-t">
                      <button
                        onClick={() => handleViewCourse(course._id)}
                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center justify-center space-x-2"
                      >
                        <Eye className="h-4 w-4" />
                        <span>View Details</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedCourse(course);
                          setShowApproveModal(true);
                        }}
                        className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg flex items-center justify-center space-x-2"
                      >
                        <ThumbsUp className="h-4 w-4" />
                        <span>Approve</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedCourse(course);
                          setShowRejectModal(true);
                        }}
                        className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg flex items-center justify-center space-x-2"
                      >
                        <ThumbsDown className="h-4 w-4" />
                        <span>Reject</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {pendingCourses.length === 0 && (
                <div className="col-span-2 text-center py-12 bg-white rounded-xl">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-medium">No Pending Courses</h3>
                </div>
              )}
            </div>
          )}

          {/* Approved Courses Tab */}
          {activeTab === "approved-courses" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {approvedCourses.map((course) => (
                <div
                  key={course._id}
                  className="bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-all"
                >
                  <div className="relative h-40 bg-gradient-to-r from-indigo-500 to-purple-600">
                    {course.coverPhoto ? (
                      <img
                        src={`http://localhost:5000${course.coverPhoto}`}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <BookOpen className="h-12 w-12 text-white opacity-50" />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold">{course.title}</h3>
                    <div className="flex items-center space-x-2 mt-2">
                      <span className="px-2 py-1 text-xs bg-indigo-100 text-indigo-600 rounded-full">
                        {course.type}
                      </span>
                      {getPriceDisplay(course)}
                    </div>
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                      {course.benefits}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                      Instructor: {course.instructorId?.name}
                    </p>
                    <p className="text-xs text-gray-400">
                      Instructor Price: $
                      {course.instructorPrice || course.price || 0}
                    </p>
                    <button
                      onClick={() => handleViewCourse(course._id)}
                      className="mt-3 text-indigo-600 text-sm flex items-center space-x-1"
                    >
                      <Eye className="h-3 w-3" />
                      <span>View Details</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Publish Courses Tab */}
          {activeTab === "publish-courses" && (
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Courses Ready to Publish ({readyToPublishCourses.length})
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {readyToPublishCourses.map((course) => (
                  <div
                    key={course._id}
                    className="bg-white rounded-xl border border-indigo-100 overflow-hidden hover:shadow-lg"
                  >
                    <div className="relative h-40 bg-gradient-to-r from-indigo-500 to-purple-600">
                      {course.coverPhoto ? (
                        <img
                          src={`http://localhost:5000${course.coverPhoto}`}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <BookOpen className="h-12 w-12 text-white opacity-50" />
                        </div>
                      )}
                      <div className="absolute top-2 right-2">
                        <span className="px-2 py-1 text-xs bg-green-100 text-green-600 rounded-full">
                          Approved
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-lg font-semibold">
                            {course.title}
                          </h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="px-2 py-1 text-xs bg-indigo-100 text-indigo-600 rounded-full">
                              {course.type}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {course.benefits}
                      </p>
                      <div className="mb-3">
                        <p className="text-xs font-semibold text-gray-500">
                          Instructor:
                        </p>
                        <p className="text-sm">{course.instructorId?.name}</p>
                      </div>
                      <div className="mb-3">
                        <p className="text-xs font-semibold text-gray-500">
                          Instructor's Price (what they get paid):
                        </p>
                        <p className="text-sm font-semibold text-green-600">
                          ${course.instructorPrice || course.price || 0}
                        </p>
                      </div>
                      <div className="flex gap-3 pt-4 border-t">
                        <button
                          onClick={() => handleViewCourse(course._id)}
                          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center justify-center space-x-2"
                        >
                          <Eye className="h-4 w-4" />
                          <span>View Details</span>
                        </button>
                        <button
                          onClick={() => {
                            setSelectedPublishCourse(course);
                            setPublishPrice(
                              course.instructorPrice || course.price || 0,
                            );
                            setShowPublishModal(true);
                          }}
                          className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg flex items-center justify-center space-x-2"
                        >
                          <SendIcon className="h-4 w-4" />
                          <span>Set Student Price & Publish</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {readyToPublishCourses.length === 0 && (
                  <div className="col-span-2 text-center py-12 bg-white rounded-xl border border-indigo-100">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">
                      No courses ready to publish
                    </h3>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Instructor Payment Requests Tab */}
          {activeTab === "instructor-payments" && (
            <div className="space-y-4">
              {instructorPaymentRequests
                .filter(
                  (r) => r.status === "pending" || r.status === "processing",
                )
                .map((req) => (
                  <div key={req._id} className="bg-white rounded-xl border p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm text-gray-500">
                          Request #{req.requestNumber}
                        </p>
                        <h3 className="text-lg font-semibold">
                          {req.instructorId?.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {req.instructorId?.email}
                        </p>
                        <p className="text-sm mt-2">
                          {req.courses.length} courses selected for {req.month}{" "}
                          {req.year}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">
                          ${req.totalAmount || 0}
                        </p>
                        {getPaymentStatusBadge(req.status)}
                        <button
                          onClick={() => handleViewPaymentRequest(req._id)}
                          className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded-lg flex items-center space-x-2"
                        >
                          <Eye className="h-4 w-4" />
                          <span>View Details</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              {instructorPaymentRequests.filter(
                (r) => r.status === "pending" || r.status === "processing",
              ).length === 0 && (
                <div className="text-center py-12 bg-white rounded-xl">
                  <DollarSign className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium">
                    No Pending Payment Requests
                  </h3>
                </div>
              )}
            </div>
          )}

          {/* Instructor Payment History Tab */}
          {activeTab === "instructor-payment-history" && (
            <div className="bg-white rounded-xl border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-4 text-left">Request #</th>
                      <th className="p-4 text-left">Instructor</th>
                      <th className="p-4 text-left">Date</th>
                      <th className="p-4 text-left">Courses</th>
                      <th className="p-4 text-left">Amount</th>
                      <th className="p-4 text-left">Status</th>
                      <th className="p-4 text-left">Processed</th>
                      <th className="p-4 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {instructorPaymentRequests.map((req) => (
                      <tr key={req._id} className="border-b hover:bg-gray-50">
                        <td className="p-4 font-mono text-sm">
                          {req.requestNumber}
                        </td>
                        <td className="p-4">{req.instructorId?.name}</td>
                        <td className="p-4">
                          {new Date(req.requestDate).toLocaleDateString()}
                        </td>
                        <td className="p-4">{req.courses.length}</td>
                        <td className="p-4 font-semibold text-green-600">
                          ${req.totalAmount || 0}
                        </td>
                        <td className="p-4">
                          {getPaymentStatusBadge(req.status)}
                        </td>
                        <td className="p-4">
                          {req.processedDate
                            ? new Date(req.processedDate).toLocaleDateString()
                            : "-"}
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => handleViewPaymentRequest(req._id)}
                            className="p-1 text-blue-600 hover:text-blue-800"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Student Payments Tab */}
          {activeTab === "student-payments" && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                <div className="bg-white rounded-xl border p-4">
                  <p className="text-gray-500 text-sm">Total Requests</p>
                  <p className="text-2xl font-bold">
                    {paymentStats.total || 0}
                  </p>
                </div>
                <div className="bg-white rounded-xl border p-4">
                  <p className="text-gray-500 text-sm">Pending</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {paymentStats.pending || 0}
                  </p>
                </div>
                <div className="bg-white rounded-xl border p-4">
                  <p className="text-gray-500 text-sm">Approved</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {paymentStats.approved || 0}
                  </p>
                </div>
                <div className="bg-white rounded-xl border p-4">
                  <p className="text-gray-500 text-sm">Completed</p>
                  <p className="text-2xl font-bold text-green-600">
                    {paymentStats.completed || 0}
                  </p>
                </div>
                <div className="bg-white rounded-xl border p-4">
                  <p className="text-gray-500 text-sm">Total Amount</p>
                  <p className="text-2xl font-bold text-indigo-600">
                    ${paymentStats.totalAmount || 0}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
                <div className="p-6 border-b">
                  <h2 className="text-lg font-semibold">
                    Student Payment Requests
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="p-4 text-left">Student</th>
                        <th className="p-4 text-left">Course</th>
                        <th className="p-4 text-left">Amount</th>
                        <th className="p-4 text-left">Bank</th>
                        <th className="p-4 text-left">Date</th>
                        <th className="p-4 text-left">Status</th>
                        <th className="p-4 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paymentRequests.map((payment) => (
                        <tr
                          key={payment._id}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                                {payment.studentId?.profileImage ? (
                                  <img
                                    src={`http://localhost:5000${payment.studentId.profileImage}`}
                                    className="w-full h-full rounded-full object-cover"
                                  />
                                ) : (
                                  <span className="text-sm font-bold">
                                    {payment.studentId?.name?.charAt(0)}
                                  </span>
                                )}
                              </div>
                              <div>
                                <p className="font-medium">
                                  {payment.studentId?.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {payment.studentId?.email}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <p className="font-medium">
                              {payment.courseId?.title || "Unknown Course"}
                            </p>
                            <p className="text-xs text-gray-500">
                              {payment.courseId?.type || "N/A"}
                            </p>
                          </td>
                          <td className="p-4 font-semibold text-green-600">
                            ${payment.amount}
                          </td>
                          <td className="p-4">
                            <p className="text-sm">{payment.bankName}</p>
                            <p className="text-xs text-gray-500">
                              AC: {payment.accountNumber}
                            </p>
                          </td>
                          <td className="p-4">
                            {new Date(payment.createdAt).toLocaleDateString()}
                          </td>
                          <td className="p-4">
                            {getStudentPaymentStatusBadge(payment.status)}
                          </td>
                          <td className="p-4">
                            <button
                              onClick={() => {
                                setSelectedPayment(payment);
                                setShowPaymentModal(true);
                              }}
                              className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700"
                            >
                              Review
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Bank Details Tab */}
          {activeTab === "bank-details" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold">Admin Bank Accounts</h2>
                <button
                  onClick={() => {
                    setEditingBank(null);
                    setBankForm({
                      bankName: "",
                      accountName: "",
                      accountNumber: "",
                      branch: "",
                      ifscCode: "",
                      instructions: "",
                    });
                    setShowBankModal(true);
                  }}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Bank Account</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {adminBankDetails.map((bank) => (
                  <div
                    key={bank._id}
                    className="bg-white rounded-xl border border-indigo-100 p-6"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold">
                          {bank.bankName}
                        </h3>
                        <p className="text-sm text-gray-500">{bank.branch}</p>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${bank.isActive ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-600"}`}
                      >
                        {bank.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm">
                        <span className="font-medium">Account Name:</span>{" "}
                        {bank.accountName}
                      </p>
                      <p className="text-sm">
                        <span className="font-medium">Account Number:</span>{" "}
                        {bank.accountNumber}
                      </p>
                      {bank.ifscCode && (
                        <p className="text-sm">
                          <span className="font-medium">IFSC Code:</span>{" "}
                          {bank.ifscCode}
                        </p>
                      )}
                      {bank.instructions && (
                        <p className="text-sm text-gray-600 mt-2">
                          {bank.instructions}
                        </p>
                      )}
                    </div>
                    <div className="flex space-x-2 mt-4 pt-4 border-t">
                      <button
                        onClick={() => {
                          setEditingBank(bank);
                          setBankForm({
                            bankName: bank.bankName,
                            accountName: bank.accountName,
                            accountNumber: bank.accountNumber,
                            branch: bank.branch,
                            ifscCode: bank.ifscCode || "",
                            instructions: bank.instructions || "",
                          });
                          setShowBankModal(true);
                        }}
                        className="flex-1 px-3 py-1 text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteBankDetails(bank._id)}
                        className="flex-1 px-3 py-1 text-red-600 border border-red-600 rounded-lg hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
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
                            (m) => !m.isRead && m.receiverId === admin?.id,
                          ) && (
                            <div className="mt-2">
                              <span className="inline-block w-2 h-2 bg-red-500 rounded-full"></span>
                            </div>
                          )}
                        </button>
                      ))
                    )}
                  </div>
                  <div className="flex-1 flex flex-col">
                    {selectedConversation ? (
                      <>
                        <div className="p-4 border-b bg-gray-50">
                          <p className="font-semibold text-gray-800">
                            {selectedConversation.otherPartyName}
                          </p>
                          <p className="text-xs text-gray-500">
                            {selectedConversation.otherPartyModel}
                          </p>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                          {selectedConversation.messages.map((msg, idx) => (
                            <div
                              key={idx}
                              className={`flex ${msg.senderId === admin?.id ? "justify-end" : "justify-start"}`}
                            >
                              <div
                                className={`max-w-[70%] rounded-lg p-3 ${msg.senderId === admin?.id ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-800"}`}
                              >
                                <p className="text-xs font-medium mb-1">
                                  {msg.senderId === admin?.id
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

          {/* Contact Messages Tab */}
          {activeTab === "contact-messages" && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Total Messages</p>
                  <p className="text-2xl font-bold">{contactStats.total}</p>
                </div>
                <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Pending</p>
                  <p className="text-2xl font-bold">{contactStats.pending}</p>
                </div>
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Read</p>
                  <p className="text-2xl font-bold">{contactStats.read}</p>
                </div>
                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Replied</p>
                  <p className="text-2xl font-bold">{contactStats.replied}</p>
                </div>
                <div className="bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Archived</p>
                  <p className="text-2xl font-bold">{contactStats.archived}</p>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 p-4 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex gap-2">
                    {["all", "pending", "read", "replied", "archived"].map(
                      (filter) => (
                        <button
                          key={filter}
                          onClick={() => setContactFilter(filter)}
                          className={`px-4 py-2 rounded-lg capitalize ${contactFilter === filter ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                        >
                          {filter}
                        </button>
                      ),
                    )}
                  </div>
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search by name, email, or message..."
                      value={contactSearch}
                      onChange={(e) => setContactSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="p-4 text-left">Date</th>
                        <th className="p-4 text-left">Name</th>
                        <th className="p-4 text-left">Email</th>
                        <th className="p-4 text-left">Category</th>
                        <th className="p-4 text-left">Message Preview</th>
                        <th className="p-4 text-left">Status</th>
                        <th className="p-4 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {contactMessages.map((message) => (
                        <tr
                          key={message._id}
                          className="border-b hover:bg-gray-50 cursor-pointer"
                          onClick={() => handleViewMessage(message)}
                        >
                          <td className="p-4 text-sm">
                            {new Date(message.createdAt).toLocaleDateString()}
                          </td>
                          <td className="p-4 font-medium">{message.name}</td>
                          <td className="p-4 text-gray-600">{message.email}</td>
                          <td className="p-4">
                            <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 text-indigo-600 capitalize">
                              {message.category}
                            </span>
                          </td>
                          <td className="p-4 text-gray-500 max-w-xs truncate">
                            {message.message.substring(0, 60)}...
                          </td>
                          <td className="p-4">
                            {getContactStatusBadge(message.status)}
                          </td>
                          <td className="p-4">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleViewMessage(message);
                              }}
                              className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                      {contactMessages.length === 0 && (
                        <tr>
                          <td
                            colSpan="7"
                            className="text-center py-12 text-gray-500"
                          >
                            No messages found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {contactTotalPages > 1 && (
                  <div className="p-4 border-t flex justify-center gap-2">
                    {Array.from(
                      { length: contactTotalPages },
                      (_, i) => i + 1,
                    ).map((page) => (
                      <button
                        key={page}
                        onClick={() => setContactPage(page)}
                        className={`px-3 py-1 rounded-lg ${contactPage === page ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Instructors Tab */}
          {activeTab === "instructors" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {instructors
                .filter(
                  (i) =>
                    i.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    i.email?.toLowerCase().includes(searchTerm.toLowerCase()),
                )
                .map((inst) => {
                  const instructorPayments = instructorPaymentRequests.filter(
                    (r) => r.instructorId?._id === inst._id,
                  );
                  const totalEarned = instructorPayments
                    .filter((r) => r.status === "completed")
                    .reduce((sum, r) => sum + (r.totalAmount || 0), 0);
                  return (
                    <div
                      key={inst._id}
                      className="bg-white rounded-xl border p-6 hover:shadow-lg transition-all"
                    >
                      <div className="flex items-center space-x-4 mb-4">
                        {inst.profileImage ? (
                          <img
                            src={`http://localhost:5000${inst.profileImage}`}
                            alt={inst.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                            <span className="text-xl font-bold text-indigo-600">
                              {inst.name?.charAt(0)}
                            </span>
                          </div>
                        )}
                        <div>
                          <h3 className="font-semibold text-lg">{inst.name}</h3>
                          <p className="text-sm text-gray-500">{inst.email}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm">
                          <span className="font-medium">Expertise:</span>{" "}
                          {inst.expertise || "Not specified"}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Courses:</span>{" "}
                          {inst.courses?.length || 0}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Total Earned:</span>{" "}
                          <span className="text-green-600 font-semibold">
                            ${totalEarned}
                          </span>
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Payment Requests:</span>{" "}
                          {instructorPayments.length} (
                          {
                            instructorPayments.filter(
                              (r) => r.status === "completed",
                            ).length
                          }{" "}
                          completed)
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Joined:</span>{" "}
                          {new Date(inst.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        onClick={() => handleViewInstructorDetails(inst)}
                        className="mt-4 w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center justify-center space-x-2"
                      >
                        <Eye className="h-4 w-4" />
                        <span>View Full Details</span>
                      </button>
                    </div>
                  );
                })}
            </div>
          )}

          {/* Students Tab */}
          {activeTab === "students" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {students
                .filter(
                  (s) =>
                    s.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    s.email?.toLowerCase().includes(searchTerm.toLowerCase()),
                )
                .map((student) => (
                  <div
                    key={student._id}
                    className="bg-white rounded-xl border p-6"
                  >
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-xl font-bold text-green-600">
                          {student.name?.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold">{student.name}</h3>
                        <p className="text-sm text-gray-500">{student.email}</p>
                      </div>
                    </div>
                    <p className="text-sm">
                      <span className="font-medium">Courses Enrolled:</span>{" "}
                      {student.enrolledCourses?.length || 0}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Joined:</span>{" "}
                      {new Date(student.createdAt).toLocaleDateString()}
                    </p>
                    <button
                      onClick={() => handleViewStudentDetails(student._id)}
                      className="mt-3 w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm"
                    >
                      View Full Details
                    </button>
                  </div>
                ))}
            </div>
          )}

          {/* Student Analytics Tab */}
          {activeTab === "student-analytics" && studentAnalytics && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Total Students</p>
                  <p className="text-3xl font-bold">
                    {studentAnalytics.totalStudents}
                  </p>
                </div>
                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Total Enrollments</p>
                  <p className="text-3xl font-bold">
                    {allStudents.reduce(
                      (sum, s) => sum + (s.enrolledCourses?.length || 0),
                      0,
                    )}
                  </p>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Average per Student</p>
                  <p className="text-3xl font-bold">
                    {(
                      allStudents.reduce(
                        (sum, s) => sum + (s.enrolledCourses?.length || 0),
                        0,
                      ) / (studentAnalytics.totalStudents || 1)
                    ).toFixed(1)}
                  </p>
                </div>
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">New This Month</p>
                  <p className="text-3xl font-bold">
                    {Object.values(studentAnalytics.studentsByMonth).pop() || 0}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-xl border border-indigo-100 p-6">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Students by Education Status
                  </h3>
                  <div className="space-y-3">
                    {Object.entries(studentAnalytics.studentsByEducation).map(
                      ([status, count]) =>
                        count > 0 && (
                          <div key={status}>
                            <div className="flex justify-between text-sm mb-1">
                              <span>{status}</span>
                              <span className="font-semibold">{count}</span>
                            </div>
                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-indigo-600 rounded-full"
                                style={{
                                  width: `${(count / studentAnalytics.totalStudents) * 100}%`,
                                }}
                              ></div>
                            </div>
                          </div>
                        ),
                    )}
                  </div>
                </div>
                <div className="bg-white rounded-xl border border-indigo-100 p-6">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Students by Interest
                  </h3>
                  <div className="space-y-3">
                    {Object.entries(studentAnalytics.studentsByInterest).map(
                      ([interest, count]) =>
                        count > 0 && (
                          <div key={interest}>
                            <div className="flex justify-between text-sm mb-1">
                              <span>{interest}</span>
                              <span className="font-semibold">{count}</span>
                            </div>
                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-green-600 rounded-full"
                                style={{
                                  width: `${(count / studentAnalytics.totalStudents) * 100}%`,
                                }}
                              ></div>
                            </div>
                          </div>
                        ),
                    )}
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 p-6 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">
                  Student Growth (Monthly)
                </h3>
                <div className="flex items-end space-x-2 h-48">
                  {Object.entries(studentAnalytics.studentsByMonth).map(
                    ([month, count], idx) => (
                      <div
                        key={idx}
                        className="flex-1 flex flex-col items-center"
                      >
                        <div
                          className="w-full bg-indigo-600 rounded-t-lg transition-all hover:bg-indigo-700"
                          style={{
                            height: `${(count / Math.max(...Object.values(studentAnalytics.studentsByMonth))) * 100}%`,
                            minHeight: "4px",
                          }}
                        ></div>
                        <span className="text-xs text-gray-500 mt-2">
                          {month}
                        </span>
                        <span className="text-xs font-semibold">{count}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
                <div className="p-6 border-b">
                  <h3 className="font-semibold text-gray-800">
                    All Students ({allStudents.length})
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="p-4 text-left">Student</th>
                        <th className="p-4 text-left">Email</th>
                        <th className="p-4 text-left">Education</th>
                        <th className="p-4 text-left">Interested In</th>
                        <th className="p-4 text-left">Courses</th>
                        <th className="p-4 text-left">Joined</th>
                        <th className="p-4 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allStudents.map((student) => (
                        <tr
                          key={student._id}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="p-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                                {student.profileImage ? (
                                  <img
                                    src={`http://localhost:5000${student.profileImage}`}
                                    alt=""
                                    className="w-full h-full rounded-full object-cover"
                                  />
                                ) : (
                                  <span className="text-sm font-bold text-indigo-600">
                                    {student.name?.charAt(0)}
                                  </span>
                                )}
                              </div>
                              <span className="font-medium">
                                {student.name}
                              </span>
                            </div>
                          </td>
                          <td className="p-4 text-gray-600">{student.email}</td>
                          <td className="p-4 text-gray-600">
                            {student.educationStatus || "-"}
                          </td>
                          <td className="p-4 text-gray-600">
                            {student.interestedCourseType || "-"}
                          </td>
                          <td className="p-4 text-gray-600">
                            {student.enrolledCourses?.length || 0}
                          </td>
                          <td className="p-4 text-gray-600">
                            {new Date(student.createdAt).toLocaleDateString()}
                          </td>
                          <td className="p-4">
                            <button
                              onClick={() =>
                                handleViewStudentDetails(student._id)
                              }
                              className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700"
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Revenue Analytics Tab */}
          {activeTab === "analytics" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Platform Revenue</p>
                  <p className="text-3xl font-bold">
                    ${revenueStats.totalPlatformRevenue?.toFixed(2) || 0}
                  </p>
                  <p className="text-xs opacity-75 mt-1">
                    Total from student purchases
                  </p>
                </div>
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Instructor Payouts</p>
                  <p className="text-3xl font-bold">
                    ${revenueStats.totalInstructorPayouts?.toFixed(2) || 0}
                  </p>
                  <p className="text-xs opacity-75 mt-1">Paid to instructors</p>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Platform Profit</p>
                  <p className="text-3xl font-bold">
                    ${revenueStats.totalProfit?.toFixed(2) || 0}
                  </p>
                  <p className="text-xs opacity-75 mt-1">Revenue - Payouts</p>
                </div>
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Total Sales</p>
                  <p className="text-3xl font-bold">
                    {revenueStats.totalSales || 0}
                  </p>
                  <p className="text-xs opacity-75 mt-1">Courses purchased</p>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-indigo-100 p-6">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Revenue & Profit Over Time
                  </h3>
                  <div className="h-80 w-full">
                    <canvas
                      ref={revenueChartRef}
                      style={{ width: "100%", height: "100%" }}
                    ></canvas>
                  </div>
                  <div className="mt-4 flex justify-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">
                        Platform Revenue
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">
                        Platform Profit
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Sales</span>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-xl border border-indigo-100 p-6">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Top Performing Courses
                  </h3>
                  <div className="h-80 w-full">
                    <canvas
                      ref={topCoursesChartRef}
                      style={{ width: "100%", height: "100%" }}
                    ></canvas>
                  </div>
                  <p className="text-xs text-gray-500 text-center mt-4">
                    Based on total revenue generated
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-indigo-100 p-6">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Revenue by Course Category
                  </h3>
                  <div className="space-y-3">
                    {revenueStats.categoryBreakdown?.map((cat, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between text-sm mb-1">
                          <span>{cat.category}</span>
                          <span className="font-semibold text-green-600">
                            ${cat.revenue?.toFixed(2)}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-600 rounded-full"
                            style={{
                              width: `${(cat.revenue / (revenueStats.totalPlatformRevenue || 1)) * 100}%`,
                            }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                          <span>{cat.sales} sales</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-xl border border-indigo-100 p-6">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Revenue Summary
                  </h3>
                  <div className="space-y-4">
                    <div className="bg-indigo-50 rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm text-gray-600">
                            Total Platform Revenue
                          </p>
                          <p className="text-2xl font-bold text-indigo-600">
                            $
                            {revenueStats.totalPlatformRevenue?.toFixed(2) || 0}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Total Profit</p>
                          <p className="text-2xl font-bold text-purple-600">
                            ${revenueStats.totalProfit?.toFixed(2) || 0}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 pt-2 border-t border-indigo-200">
                        <p className="text-xs text-gray-500">
                          Instructor Payouts: $
                          {revenueStats.totalInstructorPayouts?.toFixed(2) || 0}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 p-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search by course title, instructor name, or student name..."
                      value={revenueSearchTerm}
                      onChange={(e) => setRevenueSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="flex gap-3">
                    <select
                      value={revenueSortBy}
                      onChange={(e) => setRevenueSortBy(e.target.value)}
                      className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="revenue">Sort by Revenue</option>
                      <option value="date">Sort by Date</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
                <div className="p-6 border-b bg-gray-50">
                  <h3 className="font-semibold text-gray-800">
                    Detailed Transaction History
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Complete breakdown of all course purchases
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="p-4 text-left">Date</th>
                        <th className="p-4 text-left">Course</th>
                        <th className="p-4 text-left">Student</th>
                        <th className="p-4 text-left">Instructor</th>
                        <th className="p-4 text-left">Student Price</th>
                        <th className="p-4 text-left">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRevenueTransactions.map((transaction, idx) => (
                        <tr
                          key={idx}
                          className="border-b hover:bg-gray-50 transition-colors"
                        >
                          <td className="p-4 text-sm">
                            {new Date(transaction.date).toLocaleDateString()}
                          </td>
                          <td className="p-4">
                            <div>
                              <p className="font-medium text-gray-800">
                                {transaction.courseTitle}
                              </p>
                              <p className="text-xs text-gray-500">
                                {transaction.courseType}
                              </p>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                                <span className="text-xs font-bold text-indigo-600">
                                  {transaction.studentName?.charAt(0)}
                                </span>
                              </div>
                              <span className="text-sm">
                                {transaction.studentName}
                              </span>
                            </div>
                          </td>
                          <td className="p-4 text-sm">
                            {transaction.instructorName}
                          </td>
                          <td className="p-4 font-semibold text-green-600">
                            ${transaction.studentPrice?.toFixed(2)}
                          </td>
                          <td className="p-4">
                            <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-600">
                              Completed
                            </span>
                          </td>
                        </tr>
                      ))}
                      {filteredRevenueTransactions.length === 0 && (
                        <tr>
                          <td
                            colSpan="6"
                            className="text-center py-12 text-gray-500"
                          >
                            No transaction data available
                          </td>
                        </tr>
                      )}
                    </tbody>
                    <tfoot className="bg-gray-50 border-t">
                      <tr>
                        <td
                          colSpan="4"
                          className="p-4 font-semibold text-right"
                        >
                          Total Platform Revenue:
                        </td>
                        <td className="p-4 font-bold text-green-600">
                          $
                          {filteredRevenueTransactions
                            .reduce((sum, t) => sum + t.studentPrice, 0)
                            .toFixed(2)}
                        </td>
                        <td className="p-4"></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-indigo-100 overflow-hidden">
                <div className="p-6 border-b bg-gray-50">
                  <h3 className="font-semibold text-gray-800">
                    Top Performing Instructors
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Instructors ranked by total revenue generated
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="p-4 text-left">Rank</th>
                        <th className="p-4 text-left">Instructor</th>
                        <th className="p-4 text-left">Expertise</th>
                        <th className="p-4 text-left">Courses</th>
                        <th className="p-4 text-left">Total Sales</th>
                        <th className="p-4 text-left">Revenue Generated</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topInstructors.map((instructor, idx) => (
                        <tr
                          key={idx}
                          className="border-b hover:bg-gray-50 transition-colors"
                        >
                          <td className="p-4">
                            {idx === 0 && (
                              <Trophy className="h-5 w-5 text-yellow-500" />
                            )}
                            {idx === 1 && (
                              <Award className="h-5 w-5 text-gray-400" />
                            )}
                            {idx === 2 && (
                              <Award className="h-5 w-5 text-orange-400" />
                            )}
                            {idx > 2 && (
                              <span className="text-gray-500">#{idx + 1}</span>
                            )}
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                                <span className="text-sm font-bold text-indigo-600">
                                  {instructor.name?.charAt(0)}
                                </span>
                              </div>
                              <div>
                                <p className="font-medium text-gray-800">
                                  {instructor.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {instructor.email}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-sm">
                            {instructor.expertise || "General"}
                          </td>
                          <td className="p-4 text-sm">
                            {instructor.totalCourses}
                          </td>
                          <td className="p-4 text-sm">
                            {instructor.totalSales}
                          </td>
                          <td className="p-4 font-semibold text-green-600">
                            ${instructor.totalRevenue?.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                      {topInstructors.length === 0 && (
                        <tr>
                          <td
                            colSpan="6"
                            className="text-center py-12 text-gray-500"
                          >
                            No instructor data available
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ==================== MODALS ==================== */}

      {/* Course View Modal */}
      {showCourseViewModal && selectedViewCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative h-64 bg-gradient-to-r from-indigo-500 to-purple-600">
              {selectedViewCourse.coverPhoto ? (
                <img
                  src={`http://localhost:5000${selectedViewCourse.coverPhoto}`}
                  alt={selectedViewCourse.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <BookOpen className="h-16 w-16 text-white opacity-50" />
                </div>
              )}
              <button
                onClick={() => setShowCourseViewModal(false)}
                className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-6 left-6">
                <h2 className="text-3xl font-bold text-white mb-2">
                  {selectedViewCourse.title}
                </h2>
                <div className="flex items-center space-x-3">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm flex items-center space-x-1">
                    <BookOpen className="h-3 w-3" />
                    <span>{selectedViewCourse.type}</span>
                  </span>
                  {getPriceDisplay(selectedViewCourse)}
                  {getStatusBadge(selectedViewCourse.status)}
                </div>
              </div>
            </div>
            <div className="p-6 space-y-6">
              {/* Course stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-indigo-50 rounded-lg p-3 text-center">
                  <Layers className="h-5 w-5 text-indigo-600 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-indigo-600">
                    {selectedViewCourse.sections?.length || 0}
                  </p>
                  <p className="text-xs text-gray-600">Sections</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3 text-center">
                  <HelpCircle className="h-5 w-5 text-green-600 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-green-600">
                    {selectedViewCourse.sections?.filter((s) => s.quiz)
                      .length || 0}
                  </p>
                  <p className="text-xs text-gray-600">Quizzes</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-3 text-center">
                  <FileText className="h-5 w-5 text-purple-600 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-purple-600">
                    {selectedViewCourse.sections?.reduce(
                      (total, s) => total + (s.materials?.length || 0),
                      0,
                    ) || 0}
                  </p>
                  <p className="text-xs text-gray-600">Total Materials</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-3 text-center">
                  <Video className="h-5 w-5 text-orange-600 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-orange-600">
                    {selectedViewCourse.sections?.reduce(
                      (total, s) =>
                        total +
                        (s.materials?.filter((m) => m.type === "video")
                          .length || 0),
                      0,
                    ) || 0}
                  </p>
                  <p className="text-xs text-gray-600">Videos</p>
                </div>
              </div>

              {selectedViewCourse.ageLimit && (
                <div className="flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                  <Calendar className="h-4 w-4" />
                  <span>Age: {selectedViewCourse.ageLimit}</span>
                </div>
              )}
              {selectedViewCourse.rejectionReason && (
                <div className="p-3 bg-red-50 rounded-lg">
                  <p className="text-sm font-semibold text-red-700">
                    Rejection Reason:
                  </p>
                  <p className="text-sm text-red-600">
                    {selectedViewCourse.rejectionReason}
                  </p>
                </div>
              )}

              <div>
                <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                  <FileText className="h-4 w-4 mr-2 text-indigo-600" />
                  Description
                </h3>
                <p className="text-gray-700 whitespace-pre-wrap bg-gray-50 p-4 rounded-lg">
                  {selectedViewCourse.benefits}
                </p>
              </div>

              {selectedViewCourse.whatStudentsAchieve && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2 flex items-center">
                    <Target className="h-4 w-4 mr-2" />
                    What Students Will Achieve
                  </h3>
                  <div className="mt-1 space-y-1">
                    {formatAchievements(selectedViewCourse.whatStudentsAchieve)}
                  </div>
                </div>
              )}

              {selectedViewCourse.sections &&
                selectedViewCourse.sections.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                      <Layers className="h-4 w-4 mr-2 text-indigo-600" />
                      Course Content ({selectedViewCourse.sections.length}{" "}
                      sections)
                    </h3>
                    <div className="space-y-4">
                      {selectedViewCourse.sections.map((section, idx) => (
                        <div
                          key={idx}
                          className="border rounded-lg overflow-hidden"
                        >
                          <div className="bg-gray-50 p-4 flex justify-between items-center">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                                <span className="text-sm font-bold text-indigo-600">
                                  {idx + 1}
                                </span>
                              </div>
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
                              <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full">
                                {section.materials?.length || 0} materials
                              </span>
                              {section.quiz && (
                                <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full flex items-center">
                                  <HelpCircle className="h-3 w-3 mr-1" />
                                  Quiz
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="p-4 border-t space-y-3">
                            {section.materials &&
                              section.materials.length > 0 && (
                                <div>
                                  <h5 className="font-medium text-gray-700 mb-2 text-sm">
                                    Materials
                                  </h5>
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {section.materials.map((material, mIdx) => (
                                      <div
                                        key={mIdx}
                                        className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                                      >
                                        <div className="flex items-center space-x-2">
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
                                            handleViewMaterial(material)
                                          }
                                          className="px-2 py-1 bg-indigo-600 text-white rounded text-xs hover:bg-indigo-700"
                                        >
                                          Preview
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            {section.quiz && (
                              <div className="bg-green-50 rounded-lg p-3">
                                <div className="flex items-center justify-between mb-2">
                                  <h5 className="font-semibold text-green-800 flex items-center">
                                    <HelpCircle className="h-4 w-4 mr-1" />
                                    {section.quiz.title}
                                  </h5>
                                  <div className="flex items-center space-x-2">
                                    <span className="text-xs bg-green-200 text-green-700 px-2 py-0.5 rounded-full">
                                      Passing: {section.quiz.passingScore}%
                                    </span>
                                    {section.quiz.timeLimit > 0 && (
                                      <span className="text-xs bg-yellow-200 text-yellow-700 px-2 py-0.5 rounded-full">
                                        Time: {section.quiz.timeLimit} min
                                      </span>
                                    )}
                                  </div>
                                </div>
                                {section.quiz.description && (
                                  <p className="text-sm text-green-700 mb-2">
                                    {section.quiz.description}
                                  </p>
                                )}
                                <p className="text-sm font-medium text-green-800 mb-2">
                                  {section.quiz.questions?.length || 0}{" "}
                                  Questions
                                </p>
                                <div className="space-y-2 max-h-60 overflow-y-auto">
                                  {section.quiz.questions?.map((q, qIdx) => (
                                    <div
                                      key={qIdx}
                                      className="bg-white rounded-lg p-2 text-sm"
                                    >
                                      <p className="font-medium text-gray-800">
                                        {qIdx + 1}. {q.questionText}
                                      </p>
                                      <div className="mt-1 ml-4 space-y-0.5">
                                        {q.options.map((opt, optIdx) => (
                                          <p
                                            key={optIdx}
                                            className={`text-xs ${optIdx === q.correctAnswer ? "text-green-600 font-medium" : "text-gray-500"}`}
                                          >
                                            {String.fromCharCode(65 + optIdx)}.{" "}
                                            {opt}
                                            {optIdx === q.correctAnswer && (
                                              <CheckCircle className="h-3 w-3 inline ml-1 text-green-600" />
                                            )}
                                          </p>
                                        ))}
                                      </div>
                                      {q.explanation && (
                                        <p className="text-xs text-blue-600 mt-1 ml-4">
                                          Explanation: {q.explanation}
                                        </p>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              <div className="pt-3 border-t">
                <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                  <GraduationCap className="h-4 w-4 mr-2 text-indigo-600" />
                  Instructor Information
                </h3>
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-800">
                    {selectedViewCourse.instructorId?.name ||
                      "Unknown Instructor"}
                  </p>
                  <p className="text-sm text-gray-600">
                    {selectedViewCourse.instructorId?.email ||
                      "No email provided"}
                  </p>
                  <p className="text-sm text-gray-600">
                    Expertise:{" "}
                    {selectedViewCourse.instructorId?.expertise ||
                      "Not specified"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm text-gray-500 pt-2">
                <div>
                  <span className="font-medium">Created:</span>{" "}
                  {new Date(selectedViewCourse.createdAt).toLocaleDateString()}
                </div>
                <div>
                  <span className="font-medium">Last Updated:</span>{" "}
                  {new Date(selectedViewCourse.updatedAt).toLocaleDateString()}
                </div>
                <div>
                  <span className="font-medium">Students Enrolled:</span>{" "}
                  {selectedViewCourse.enrolledStudents?.length || 0}
                </div>
                <div>
                  <span className="font-medium">Pricing Type:</span>{" "}
                  <span className="capitalize">
                    {selectedViewCourse.pricingType}
                  </span>
                </div>
              </div>
            </div>
            <div className="p-6 border-t flex justify-end">
              <button
                onClick={() => setShowCourseViewModal(false)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Material Preview Modal */}
      {showMaterialPreview && previewMaterial && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Preview: {previewMaterial.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {previewMaterial.type?.toUpperCase()} File
                  </p>
                </div>
                <button
                  onClick={() => setShowMaterialPreview(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="p-6">
              {previewMaterial.type === "video" && (
                <video controls className="w-full rounded-lg">
                  <source src={`http://localhost:5000${previewMaterial.url}`} />
                  Your browser does not support the video tag.
                </video>
              )}
              {previewMaterial.type === "image" && (
                <img
                  src={`http://localhost:5000${previewMaterial.url}`}
                  alt={previewMaterial.name}
                  className="max-w-full rounded-lg mx-auto"
                />
              )}
              {previewMaterial.type === "pdf" && (
                <iframe
                  src={`http://localhost:5000${previewMaterial.url}`}
                  className="w-full h-[70vh] rounded-lg"
                  title={previewMaterial.name}
                />
              )}
              {previewMaterial.type === "ppt" && (
                <div className="text-center py-12">
                  <FileIcon className="h-16 w-16 text-orange-500 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">
                    PowerPoint files can be downloaded
                  </p>
                  <a
                    href={`http://localhost:5000${previewMaterial.url}`}
                    download
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    Download File
                  </a>
                </div>
              )}
              {(!previewMaterial.type ||
                (previewMaterial.type !== "video" &&
                  previewMaterial.type !== "image" &&
                  previewMaterial.type !== "pdf" &&
                  previewMaterial.type !== "ppt")) && (
                <div className="text-center py-12">
                  <FileIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">
                    Preview not available for this file type
                  </p>
                  <a
                    href={`http://localhost:5000${previewMaterial.url}`}
                    download
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    Download File
                  </a>
                </div>
              )}
            </div>
            <div className="p-6 border-t flex justify-end">
              <button
                onClick={() => setShowMaterialPreview(false)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Request View Modal */}
      {showPaymentRequestModal && selectedPaymentRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between">
                <h2 className="text-2xl font-bold">Payment Request Details</h2>
                <button onClick={() => setShowPaymentRequestModal(false)}>
                  <X className="h-6 w-6" />
                </button>
              </div>
              <p className="text-sm text-gray-500">
                Request #{selectedPaymentRequest.requestNumber}
              </p>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Instructor</p>
                  <p className="font-semibold">
                    {selectedPaymentRequest.instructorId?.name}
                  </p>
                  <p className="text-sm">
                    {selectedPaymentRequest.instructorId?.email}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Request Date</p>
                  <p>
                    {new Date(
                      selectedPaymentRequest.requestDate,
                    ).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Month/Year</p>
                  <p>
                    {selectedPaymentRequest.month} {selectedPaymentRequest.year}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Amount</p>
                  <p className="text-2xl font-bold text-green-600">
                    ${selectedPaymentRequest.totalAmount || 0}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500">Courses Selected</p>
                <div className="space-y-2 mt-2">
                  {selectedPaymentRequest.courses.map((c, i) => (
                    <div
                      key={i}
                      className="flex justify-between p-2 bg-gray-50 rounded"
                    >
                      <span>{c.title}</span>
                      <span className="font-semibold">${c.price || 0}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="font-semibold text-blue-800">Bank Details</p>
                <p>
                  <span className="font-medium">Bank:</span>{" "}
                  {selectedPaymentRequest.bankDetails?.bankName}
                </p>
                <p>
                  <span className="font-medium">Account Name:</span>{" "}
                  {selectedPaymentRequest.bankDetails?.accountName}
                </p>
                <p>
                  <span className="font-medium">Account Number:</span>{" "}
                  {selectedPaymentRequest.bankDetails?.accountNumber}
                </p>
                <p>
                  <span className="font-medium">Branch:</span>{" "}
                  {selectedPaymentRequest.bankDetails?.branch}
                </p>
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              {selectedPaymentRequest.status === "pending" && (
                <>
                  <button
                    onClick={() =>
                      handleUpdatePaymentStatus(
                        selectedPaymentRequest._id,
                        "processing",
                      )
                    }
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                  >
                    Mark as Processing
                  </button>
                  <button
                    onClick={() =>
                      handleUpdatePaymentStatus(
                        selectedPaymentRequest._id,
                        "completed",
                      )
                    }
                    className="px-4 py-2 bg-green-600 text-white rounded-lg"
                  >
                    Mark as Completed
                  </button>
                </>
              )}
              {selectedPaymentRequest.status === "processing" && (
                <button
                  onClick={() =>
                    handleUpdatePaymentStatus(
                      selectedPaymentRequest._id,
                      "completed",
                    )
                  }
                  className="px-4 py-2 bg-green-600 text-white rounded-lg"
                >
                  Mark as Completed
                </button>
              )}
              <button
                onClick={() => setShowPaymentRequestModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Instructor Details Modal - Enhanced with full profile */}
      {showInstructorDetailsModal && selectedInstructor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b sticky top-0 bg-white z-10">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">
                  Instructor Details
                </h2>
                <button
                  onClick={() => setShowInstructorDetailsModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              {/* Profile Header */}
              <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg">
                {selectedInstructor.profileImage ? (
                  <img
                    src={`http://localhost:5000${selectedInstructor.profileImage}`}
                    alt={selectedInstructor.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-indigo-200"
                  />
                ) : (
                  <div className="w-24 h-24 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">
                      {selectedInstructor.name?.charAt(0) || "I"}
                    </span>
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800">
                    {selectedInstructor.name}
                  </h3>
                  <p className="text-gray-600">{selectedInstructor.email}</p>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <p className="text-sm text-gray-500">
                      <span className="font-medium">Expertise:</span>{" "}
                      {selectedInstructor.expertise || "Not specified"}
                    </p>
                    <p className="text-sm text-gray-500">
                      <span className="font-medium">Joined:</span>{" "}
                      {new Date(
                        selectedInstructor.createdAt,
                      ).toLocaleDateString()}
                    </p>
                    {selectedInstructor.contactNumber && (
                      <p className="text-sm text-gray-500">
                        <span className="font-medium">Contact:</span>{" "}
                        {selectedInstructor.contactNumber}
                      </p>
                    )}
                    {selectedInstructor.address && (
                      <p className="text-sm text-gray-500">
                        <span className="font-medium">Address:</span>{" "}
                        {selectedInstructor.address}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Bio */}
              {selectedInstructor.bio && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <FileText className="h-4 w-4 mr-2 text-indigo-600" />
                    Bio
                  </h4>
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {selectedInstructor.bio}
                  </p>
                </div>
              )}

              {/* Teaching Areas */}
              {selectedInstructor.teachingAreas &&
                selectedInstructor.teachingAreas.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <Briefcase className="h-4 w-4 mr-2 text-indigo-600" />
                      Teaching Areas
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedInstructor.teachingAreas.map((area, idx) => (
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
              {selectedInstructor.education &&
                selectedInstructor.education.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <EducationIcon className="h-4 w-4 mr-2 text-indigo-600" />
                      Education
                    </h4>
                    <div className="space-y-3">
                      {selectedInstructor.education.map((edu, idx) => (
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
              {selectedInstructor.awards &&
                selectedInstructor.awards.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <Award className="h-4 w-4 mr-2 text-indigo-600" />
                      Awards & Recognition
                    </h4>
                    <div className="space-y-3">
                      {selectedInstructor.awards.map((award, idx) => (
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
              {selectedInstructor.socialLinks && (
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <Globe className="h-4 w-4 mr-2 text-indigo-600" />
                    Social Links
                  </h4>
                  <div className="space-y-1">
                    {selectedInstructor.socialLinks.linkedin && (
                      <p className="text-sm">
                        <span className="font-medium">LinkedIn:</span>{" "}
                        <a
                          href={selectedInstructor.socialLinks.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:underline"
                        >
                          {selectedInstructor.socialLinks.linkedin}
                        </a>
                      </p>
                    )}
                    {selectedInstructor.socialLinks.twitter && (
                      <p className="text-sm">
                        <span className="font-medium">Twitter:</span>{" "}
                        <a
                          href={selectedInstructor.socialLinks.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:underline"
                        >
                          {selectedInstructor.socialLinks.twitter}
                        </a>
                      </p>
                    )}
                    {selectedInstructor.socialLinks.website && (
                      <p className="text-sm">
                        <span className="font-medium">Website:</span>{" "}
                        <a
                          href={selectedInstructor.socialLinks.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:underline"
                        >
                          {selectedInstructor.socialLinks.website}
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Payment Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Total Earned</p>
                  <p className="text-2xl font-bold">
                    ${instructorPaymentSummary.totalEarned || 0}
                  </p>
                </div>
                <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Pending Amount</p>
                  <p className="text-2xl font-bold">
                    ${instructorPaymentSummary.pendingAmount || 0}
                  </p>
                </div>
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white">
                  <p className="text-sm opacity-90">Total Requests</p>
                  <p className="text-2xl font-bold">
                    {instructorPaymentSummary.totalRequests || 0}
                  </p>
                  <p className="text-xs opacity-75">
                    {instructorPaymentSummary.completedRequests || 0} completed
                  </p>
                </div>
              </div>

              {/* Courses with detailed pricing */}
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center">
                  <BookOpen className="h-5 w-5 mr-2 text-indigo-600" />
                  Courses ({selectedInstructor.courses?.length || 0})
                </h3>
                <div className="space-y-2">
                  {selectedInstructor.courses &&
                  selectedInstructor.courses.length > 0 ? (
                    selectedInstructor.courses.map((course, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex-1">
                          <p className="font-medium text-gray-800">
                            {course.title}
                          </p>
                          <div className="flex items-center gap-3 mt-1">
                            <p className="text-xs text-gray-500">
                              Status:{" "}
                              <span
                                className={`capitalize ${course.status === "published" ? "text-green-600" : course.status === "approved" ? "text-blue-600" : "text-gray-500"}`}
                              >
                                {course.status || "Unknown"}
                              </span>
                            </p>
                            <p className="text-xs text-gray-500">
                              Type: {course.type || "N/A"}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-indigo-600 font-semibold">
                            ${course.instructorPrice || course.price || 0}
                          </p>
                          {course.studentPrice && course.studentPrice > 0 && (
                            <p className="text-xs text-gray-500">
                              Student: ${course.studentPrice}
                            </p>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-4 bg-gray-50 rounded-lg">
                      No courses found
                    </p>
                  )}
                </div>
              </div>

              {/* Payment History with course details */}
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center">
                  <History className="h-5 w-5 mr-2 text-indigo-600" />
                  Payment History
                </h3>
                <div className="space-y-3">
                  {instructorPaymentSummary.payments &&
                  instructorPaymentSummary.payments.length > 0 ? (
                    instructorPaymentSummary.payments.map((payment, idx) => (
                      <div
                        key={idx}
                        className="border rounded-lg p-4 bg-white hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium text-gray-800">
                              Request #{payment.requestNumber}
                            </p>
                            <p className="text-sm text-gray-500">
                              {payment.month} {payment.year} -{" "}
                              {payment.courses?.length || 0} courses
                            </p>
                            {payment.courses && payment.courses.length > 0 && (
                              <div className="mt-2">
                                <p className="text-xs font-medium text-gray-500 mb-1">
                                  Courses:
                                </p>
                                <div className="space-y-1">
                                  {payment.courses.map((c, i) => (
                                    <div
                                      key={i}
                                      className="text-xs flex justify-between"
                                    >
                                      <span className="text-gray-600">
                                        {c.title ||
                                          c.courseId?.title ||
                                          "Unknown Course"}
                                      </span>
                                      <span className="font-semibold text-green-600">
                                        ${c.price || 0}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-bold text-green-600">
                              ${payment.totalAmount || 0}
                            </p>
                            <div className="mt-1">
                              {getPaymentStatusBadge(payment.status)}
                            </div>
                            {payment.processedDate && (
                              <p className="text-xs text-gray-400 mt-1">
                                Processed:{" "}
                                {new Date(
                                  payment.processedDate,
                                ).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-4 bg-gray-50 rounded-lg">
                      No payment history found
                    </p>
                  )}
                </div>
              </div>
            </div>
            <div className="p-6 border-t bg-gray-50 flex justify-end">
              <button
                onClick={() => setShowInstructorDetailsModal(false)}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Student Detail Modal */}
      {showStudentDetailModal && selectedStudentDetail && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
                    {selectedStudentDetail.student.profileImage ? (
                      <img
                        src={`http://localhost:5000${selectedStudentDetail.student.profileImage}`}
                        alt=""
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-2xl font-bold text-indigo-600">
                        {selectedStudentDetail.student.name?.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                      {selectedStudentDetail.student.name}
                    </h2>
                    <p className="text-gray-500">
                      {selectedStudentDetail.student.email}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowStudentDetailModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Education Status</p>
                  <p className="font-medium">
                    {selectedStudentDetail.student.educationStatus ||
                      "Not specified"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Major/Field</p>
                  <p className="font-medium">
                    {selectedStudentDetail.student.major || "Not specified"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Interested In</p>
                  <p className="font-medium">
                    {selectedStudentDetail.student.interestedCourseType ||
                      "All"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Member Since</p>
                  <p className="font-medium">
                    {new Date(
                      selectedStudentDetail.student.createdAt,
                    ).toLocaleDateString()}
                  </p>
                </div>
              </div>
              {selectedStudentDetail.student.bio && (
                <div>
                  <p className="text-sm text-gray-500">Bio</p>
                  <p className="text-gray-700">
                    {selectedStudentDetail.student.bio}
                  </p>
                </div>
              )}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">
                  Enrolled Courses (
                  {selectedStudentDetail.student.enrolledCourses?.length || 0})
                </h3>
                <div className="space-y-2">
                  {selectedStudentDetail.student.enrolledCourses?.map(
                    (course, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                      >
                        <div>
                          <p className="font-medium">{course.title}</p>
                          <p className="text-sm text-gray-500">{course.type}</p>
                        </div>
                        <span className="text-indigo-600 font-semibold">
                          {course.pricingType === "free"
                            ? "Free"
                            : `$${course.price}`}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">
                  Payment History
                </h3>
                <div className="space-y-2">
                  {selectedStudentDetail.payments?.map((payment, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{payment.courseId?.title}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(payment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="text-green-600 font-semibold">
                        ${payment.amount}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-green-50 rounded-lg text-center">
                  <p className="font-semibold text-green-700">
                    Total Spent: ${selectedStudentDetail.totalSpent}
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6 border-t flex justify-end">
              <button
                onClick={() => setShowStudentDetailModal(false)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Student Payment Review Modal */}
      {showPaymentModal && selectedPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Payment Request Review</h2>
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Student</p>
                  <p className="font-semibold">
                    {selectedPayment.studentId?.name}
                  </p>
                  <p className="text-sm">{selectedPayment.studentId?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Course</p>
                  <p className="font-semibold">
                    {selectedPayment.courseId?.title}
                  </p>
                  <p className="text-sm">{selectedPayment.courseId?.type}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Amount</p>
                  <p className="text-2xl font-bold text-green-600">
                    ${selectedPayment.amount}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  {getStudentPaymentStatusBadge(selectedPayment.status)}
                </div>
              </div>
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-2">Bank Details</h3>
                <p>
                  <span className="font-medium">Bank:</span>{" "}
                  {selectedPayment.bankName}
                </p>
                <p>
                  <span className="font-medium">Account Name:</span>{" "}
                  {selectedPayment.accountName}
                </p>
                <p>
                  <span className="font-medium">Account Number:</span>{" "}
                  {selectedPayment.accountNumber}
                </p>
                {selectedPayment.transactionId && (
                  <p>
                    <span className="font-medium">Transaction ID:</span>{" "}
                    {selectedPayment.transactionId}
                  </p>
                )}
              </div>
              {selectedPayment.screenshotUrl && (
                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-2">Payment Screenshot</h3>
                  <img
                    src={`http://localhost:5000${selectedPayment.screenshotUrl}`}
                    alt="Payment Screenshot"
                    className="max-w-full rounded-lg border cursor-pointer"
                    onClick={() =>
                      window.open(
                        `http://localhost:5000${selectedPayment.screenshotUrl}`,
                        "_blank",
                      )
                    }
                  />
                </div>
              )}
              {selectedPayment.adminNotes && (
                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-2">Admin Notes</h3>
                  <p className="text-gray-600">{selectedPayment.adminNotes}</p>
                </div>
              )}
              <div className="border-t pt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Admin Notes (Optional)
                </label>
                <textarea
                  id="adminNotes"
                  rows="3"
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Add notes about this payment..."
                />
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => setShowPaymentModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Close
              </button>
              {selectedPayment.status === "pending" && (
                <>
                  <button
                    onClick={() => {
                      const notes = document.getElementById("adminNotes").value;
                      handleRejectPayment(selectedPayment._id, notes);
                    }}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => {
                      const notes = document.getElementById("adminNotes").value;
                      handleApprovePayment(selectedPayment._id, notes);
                    }}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Approve & Enroll
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Bank Modal */}
      {showBankModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">
                  {editingBank ? "Edit Bank Details" : "Add Bank Account"}
                </h2>
                <button
                  onClick={() => setShowBankModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Bank Name *
                </label>
                <input
                  type="text"
                  value={bankForm.bankName}
                  onChange={(e) =>
                    setBankForm({ ...bankForm, bankName: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Account Name *
                </label>
                <input
                  type="text"
                  value={bankForm.accountName}
                  onChange={(e) =>
                    setBankForm({ ...bankForm, accountName: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Account Number *
                </label>
                <input
                  type="text"
                  value={bankForm.accountNumber}
                  onChange={(e) =>
                    setBankForm({ ...bankForm, accountNumber: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Branch *
                </label>
                <input
                  type="text"
                  value={bankForm.branch}
                  onChange={(e) =>
                    setBankForm({ ...bankForm, branch: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  IFSC Code
                </label>
                <input
                  type="text"
                  value={bankForm.ifscCode}
                  onChange={(e) =>
                    setBankForm({ ...bankForm, ifscCode: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Instructions
                </label>
                <textarea
                  rows="3"
                  value={bankForm.instructions}
                  onChange={(e) =>
                    setBankForm({ ...bankForm, instructions: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Payment instructions for students..."
                />
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => setShowBankModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={
                  editingBank
                    ? handleUpdateBankDetails
                    : handleCreateBankDetails
                }
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
              >
                {editingBank ? "Update" : "Add"} Bank Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Approve Modal */}
      {showApproveModal && selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">Approve Course</h2>
            </div>
            <div className="p-6">
              <p className="mb-4">
                Course:{" "}
                <span className="font-semibold">{selectedCourse.title}</span>
              </p>
              <p className="text-sm text-gray-500">
                Instructor Price: $
                {selectedCourse.instructorPrice || selectedCourse.price || 0}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                This course will be moved to "Publish to Students" section after
                approval.
              </p>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => setShowApproveModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => handleApproveCourse(selectedCourse._id)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg"
              >
                Approve Course
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">Reject Course</h2>
            </div>
            <div className="p-6">
              <p className="mb-4">
                Course:{" "}
                <span className="font-semibold">{selectedCourse.title}</span>
              </p>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                rows="4"
                className="w-full px-4 py-2 border rounded-lg"
                placeholder="Reason for rejection..."
              />
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => setShowRejectModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => handleRejectCourse(selectedCourse._id)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg"
              >
                Reject Course
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Publish Modal */}
      {/* {showPublishModal && selectedPublishCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">Publish Course to Students</h2>
              <p className="text-sm text-gray-500">
                {selectedPublishCourse.title}
              </p>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">
                  Instructor's Price (what they get paid):
                </p>
                <p className="text-lg font-semibold text-green-600">
                  $
                  {selectedPublishCourse.instructorPrice ||
                    selectedPublishCourse.price ||
                    0}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Student Price (USD)
                </label>
                <input
                  type="number"
                  value={publishPrice}
                  onChange={(e) => setPublishPrice(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Enter price for students"
                  min="0"
                  step="0.01"
                />
                <p className="text-xs text-gray-500 mt-1">
                  This is the price students will pay to enroll
                </p>
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => setShowPublishModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handlePublishCourse}
                className="px-4 py-2 bg-green-600 text-white rounded-lg"
              >
                Publish to Students
              </button>
            </div>
          </div>
        </div>
      )} */}

      {showPublishModal && selectedPublishCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">Publish Course to Students</h2>
              <p className="text-sm text-gray-500">
                {selectedPublishCourse.title}
              </p>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">
                  Instructor's Price (what they get paid):
                </p>
                <p className="text-lg font-semibold text-green-600">
                  $
                  {selectedPublishCourse.instructorPrice ||
                    selectedPublishCourse.price ||
                    0}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Student Price (USD)
                </label>
                <input
                  type="number"
                  value={publishPrice}
                  onChange={(e) => setPublishPrice(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Enter price (0 for free)"
                  min="0"
                  step="1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Enter 0 to make this course{" "}
                  <span className="text-green-600 font-semibold">FREE</span> for
                  students, or enter a price for paid enrollment
                </p>
              </div>
            </div>
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => setShowPublishModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handlePublishCourse}
                className={`px-4 py-2 rounded-lg ${publishPrice === "0" || publishPrice === 0 ? "bg-green-600 hover:bg-green-700" : "bg-indigo-600 hover:bg-indigo-700"} text-white`}
              >
                {publishPrice === "0" || publishPrice === 0
                  ? "Publish as FREE Course"
                  : "Publish to Students"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Message Detail Modal */}
      {showMessageDetailModal && selectedMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Message Details</h2>
                <button
                  onClick={() => setShowMessageDetailModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <p className="text-sm text-gray-500">
                Received on{" "}
                {new Date(selectedMessage.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="font-semibold">{selectedMessage.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-semibold">{selectedMessage.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="capitalize font-semibold">
                    {selectedMessage.category}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  {getContactStatusBadge(selectedMessage.status)}
                </div>
              </div>
              <div className="border-t pt-4">
                <p className="text-sm text-gray-500 mb-2">Message</p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {selectedMessage.message}
                  </p>
                </div>
              </div>
              {selectedMessage.adminNotes && (
                <div className="border-t pt-4">
                  <p className="text-sm text-gray-500 mb-2">Admin Notes</p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-blue-700">
                      {selectedMessage.adminNotes}
                    </p>
                  </div>
                </div>
              )}
              <div className="border-t pt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Notes / Reply
                </label>
                <textarea
                  rows="4"
                  value={messageReply}
                  onChange={(e) => setMessageReply(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="Add notes or reply message here..."
                />
              </div>
            </div>
            <div className="p-6 border-t flex justify-end gap-3">
              <button
                onClick={() =>
                  handleUpdateMessageStatus(
                    selectedMessage._id,
                    "archived",
                    messageReply,
                  )
                }
                className="px-4 py-2 border rounded-lg flex items-center gap-2"
              >
                <Archive className="h-4 w-4" />
                Archive
              </button>
              <button
                onClick={() =>
                  handleUpdateMessageStatus(
                    selectedMessage._id,
                    "replied",
                    messageReply,
                  )
                }
                className="px-4 py-2 bg-green-600 text-white rounded-lg flex items-center gap-2"
              >
                <Reply className="h-4 w-4" />
                Mark as Replied
              </button>
              <button
                onClick={() => handleDeleteMessage(selectedMessage._id)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg flex items-center gap-2"
              >
                <Trash className="h-4 w-4" />
                Delete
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

export default AdminDashboard;
