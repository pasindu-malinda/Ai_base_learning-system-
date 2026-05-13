import { Link } from "react-router-dom";
import {
  GraduationCap,
  Users,
  Target,
  Heart,
  ChevronRight,
  Award,
  Globe,
  Clock,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const AboutPage = () => {
  const teamValues = [
    {
      icon: <Target className="h-8 w-8 text-blue-600" />,
      title: "Our Mission",
      description:
        "To democratize education by providing AI-powered, personalized learning experiences accessible to everyone, everywhere.",
    },
    {
      icon: <Heart className="h-8 w-8 text-blue-600" />,
      title: "Our Vision",
      description:
        "To create a global learning ecosystem where technology and human expertise combine to unlock every learner's full potential.",
    },
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Our Community",
      description:
        "A diverse community of 10,000+ learners and 50+ expert instructors collaborating to create meaningful educational experiences.",
    },
  ];

  const instructorInfo = {
    benefits: [
      "Create and sell your own courses",
      "Reach a global student base",
      "Get detailed analytics and insights",
      "Competitive revenue sharing (up to 70%)",
      "Dedicated instructor support",
      "Marketing and promotion assistance",
    ],
    requirements: [
      "Expertise in your field (minimum 2 years experience)",
      "Passion for teaching and mentoring",
      "Ability to create engaging content",
      "Good communication skills",
      "Commitment to quality education",
    ],
  };

  const studentInfo = {
    benefits: [
      "Access to 500+ expert-led courses",
      "AI-powered personalized recommendations",
      "Learn at your own pace",
      "Earn certificates upon completion",
      "Community discussion forums",
      "Progress tracking and analytics",
    ],
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            About <span className="text-blue-600">AILearn</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're on a mission to transform education through AI-powered
            personalized learning, connecting passionate instructors with eager
            learners worldwide.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {teamValues.map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Students Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                For <span className="text-blue-600">Students</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Join our platform and unlock a world of learning opportunities
                designed just for you.
              </p>
              <div className="space-y-3">
                {studentInfo.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/courses"
                className="inline-block mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Browse Courses
                <ChevronRight className="inline ml-2 h-5 w-5" />
              </Link>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                alt="Students learning together"
                className="rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* For Instructors Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80"
                alt="Instructor teaching"
                className="rounded-2xl shadow-lg"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                For <span className="text-blue-600">Instructors</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Share your expertise and build a successful teaching career with
                us.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Benefits:
                  </h3>
                  <div className="space-y-2">
                    {instructorInfo.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Requirements:
                  </h3>
                  <div className="space-y-2">
                    {instructorInfo.requirements.map((req, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-gray-700">{req}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-block mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Join Our Team
                <ChevronRight className="inline ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">
                10,000+
              </div>
              <div className="text-gray-600">Active Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">Courses</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-600">Expert Instructors</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Get in <span className="text-blue-600">Touch</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Reach out to us
              anytime.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600">support@ailearn.com</p>
              <p className="text-gray-600">instructors@ailearn.com</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600">+1 (555) 123-4567</p>
              <p className="text-gray-600">Mon-Fri, 9am-6pm EST</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600">123 Learning Lane</p>
              <p className="text-gray-600">Education City, EC 12345</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
