import { Link } from "react-router-dom";
import { GraduationCap, ArrowLeft } from "lucide-react";

const LoginLayout = ({
  userType,
  children,
  bgColor = "from-blue-50 to-white",
}) => {
  return (
    <div className={`min-h-screen bg-gradient-to-br ${bgColor} pt-20`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back to Home */}
        <Link
          to="/"
          className="inline-flex items-center text-gray-600 hover:text-blue-600 mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Branding */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-12 w-12 text-blue-600" />
              <span className="font-bold text-3xl text-gray-800">
                <span className="text-blue-600">AI</span>Learn
              </span>
            </div>

            <h1 className="text-4xl font-bold text-gray-900">
              {userType === "student" && "Student Portal"}
              {userType === "instructor" && "Instructor Portal"}
              {userType === "admin" && "Admin Portal"}
            </h1>

            <p className="text-xl text-gray-600">
              {userType === "student" &&
                "Access your personalized learning dashboard and continue your educational journey with AI-powered recommendations."}
              {userType === "instructor" &&
                "Manage your courses, track student progress, and leverage AI insights to enhance your teaching."}
              {userType === "admin" &&
                "Oversee platform operations, manage users, courses, and analyze system performance."}
            </p>

            {/* Features List */}
            <div className="space-y-4">
              {userType === "student" && (
                <>
                  <FeatureItem text="AI-powered course recommendations" />
                  <FeatureItem text="Personalized learning paths" />
                  <FeatureItem text="Performance analytics & quiz feedback" />
                  <FeatureItem text="Track your progress" />
                </>
              )}
              {userType === "instructor" && (
                <>
                  <FeatureItem text="Create and manage courses" />
                  <FeatureItem text="AI-generated student insights" />
                  <FeatureItem text="Track class performance" />
                  <FeatureItem text="Revenue analytics" />
                </>
              )}
              {userType === "admin" && (
                <>
                  <FeatureItem text="User management & roles" />
                  <FeatureItem text="Course approval system" />
                  <FeatureItem text="Payment & revenue tracking" />
                  <FeatureItem text="Platform analytics" />
                </>
              )}
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureItem = ({ text }) => (
  <div className="flex items-center space-x-3">
    <div className="flex-shrink-0 h-2 w-2 bg-blue-600 rounded-full"></div>
    <span className="text-gray-600">{text}</span>
  </div>
);

export default LoginLayout;
