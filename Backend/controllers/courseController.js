


// const Course = require("../models/Course");
// const Instructor = require("../models/Instructor");

// // @desc    Create a new course
// exports.createCourse = async (req, res) => {
//   try {
//     const instructorId = req.user.id;
//     const {
//       title,
//       type,
//       benefits,
//       ageLimit,
//       whatStudentsAchieve,
//       materials,
//       pricingType,
//       price,
//       coverPhoto,
//       videos,
//     } = req.body;

//     if (!title || !type || !benefits) {
//       return res.status(400).json({
//         success: false,
//         message: "Please provide title, type, and benefits",
//       });
//     }

//     const coursePrice = pricingType === "paid" ? (parseFloat(price) || 0) : 0;

//     const course = await Course.create({
//       instructorId,
//       title,
//       type,
//       benefits,
//       ageLimit: ageLimit || "All ages",
//       whatStudentsAchieve: whatStudentsAchieve || "",
//       materials: materials || [],
//       pricingType: pricingType || "free",
//       instructorPrice: coursePrice,
//       price: coursePrice,
//       studentPrice: coursePrice,
//       coverPhoto: coverPhoto || "",
//       videos: videos || [],
//       status: "draft",
//     });

//     await Instructor.findByIdAndUpdate(
//       instructorId,
//       { $push: { courses: course._id } },
//       { new: true }
//     );

//     res.status(201).json({
//       success: true,
//       message: "Course created successfully",
//       course,
//     });
//   } catch (error) {
//     console.error("Create course error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // @desc    Get all courses for logged in instructor
// exports.getInstructorCourses = async (req, res) => {
//   try {
//     const instructorId = req.user.id;
//     const courses = await Course.find({ instructorId }).sort({ createdAt: -1 });
//     res.status(200).json({
//       success: true,
//       count: courses.length,
//       courses,
//     });
//   } catch (error) {
//     console.error("Get courses error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // @desc    Get single course by ID
// exports.getCourseById = async (req, res) => {
//   try {
//     const courseId = req.params.id;
//     const course = await Course.findById(courseId);
//     if (!course) {
//       return res.status(404).json({
//         success: false,
//         message: "Course not found",
//       });
//     }
//     res.status(200).json({
//       success: true,
//       course,
//     });
//   } catch (error) {
//     console.error("Get course error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // @desc    Update course
// exports.updateCourse = async (req, res) => {
//   try {
//     const courseId = req.params.id;
//     const instructorId = req.user.id;
//     const updateData = req.body;

//     const course = await Course.findOne({ _id: courseId, instructorId });
//     if (!course) {
//       return res.status(404).json({
//         success: false,
//         message: "Course not found",
//       });
//     }

//     if (updateData.price !== undefined) {
//       updateData.instructorPrice = parseFloat(updateData.price);
//     }

//     Object.assign(course, updateData);
//     await course.save();

//     res.status(200).json({
//       success: true,
//       message: "Course updated successfully",
//       course,
//     });
//   } catch (error) {
//     console.error("Update course error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // @desc    Delete course
// exports.deleteCourse = async (req, res) => {
//   try {
//     const courseId = req.params.id;
//     const instructorId = req.user.id;

//     const course = await Course.findOneAndDelete({ _id: courseId, instructorId });
//     if (!course) {
//       return res.status(404).json({
//         success: false,
//         message: "Course not found",
//       });
//     }

//     await Instructor.findByIdAndUpdate(instructorId, { $pull: { courses: courseId } });

//     res.status(200).json({
//       success: true,
//       message: "Course deleted successfully",
//     });
//   } catch (error) {
//     console.error("Delete course error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // @desc    Get enrolled students for a course
// exports.getCourseStudents = async (req, res) => {
//   try {
//     const courseId = req.params.id;
//     const instructorId = req.user.id;

//     const course = await Course.findOne({
//       _id: courseId,
//       instructorId,
//     }).populate("enrolledStudents", "name email progress avgScore status");

//     if (!course) {
//       return res.status(404).json({
//         success: false,
//         message: "Course not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       students: course.enrolledStudents,
//     });
//   } catch (error) {
//     console.error("Get course students error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // @desc    Upload cover photo
// exports.uploadCoverPhoto = async (req, res) => {
//   try {
//     const { courseId } = req.params;
//     const { coverPhoto } = req.body;
    
//     const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
//     if (!course) {
//       return res.status(404).json({
//         success: false,
//         message: "Course not found",
//       });
//     }
    
//     course.coverPhoto = coverPhoto;
//     await course.save();
    
//     res.json({
//       success: true,
//       message: "Cover photo uploaded successfully",
//       coverPhoto,
//     });
//   } catch (error) {
//     console.error("Upload cover photo error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // @desc    Add video to course
// exports.addVideo = async (req, res) => {
//   try {
//     const { courseId } = req.params;
//     const { title, url, duration } = req.body;
    
//     const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
//     if (!course) {
//       return res.status(404).json({
//         success: false,
//         message: "Course not found",
//       });
//     }
    
//     const newVideo = {
//       title,
//       url,
//       duration: duration || "",
//       order: course.videos.length,
//     };
    
//     course.videos.push(newVideo);
//     await course.save();
    
//     res.json({
//       success: true,
//       message: "Video added successfully",
//       video: newVideo,
//     });
//   } catch (error) {
//     console.error("Add video error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // @desc    Remove video from course
// exports.removeVideo = async (req, res) => {
//   try {
//     const { courseId, videoId } = req.params;
    
//     const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
//     if (!course) {
//       return res.status(404).json({
//         success: false,
//         message: "Course not found",
//       });
//     }
    
//     course.videos = course.videos.filter(v => v._id.toString() !== videoId);
//     await course.save();
    
//     res.json({
//       success: true,
//       message: "Video removed successfully",
//     });
//   } catch (error) {
//     console.error("Remove video error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

const Course = require("../models/Course");
const Instructor = require("../models/Instructor");

// @desc    Create a new course
exports.createCourse = async (req, res) => {
  try {
    const instructorId = req.user.id;
    const {
      title,
      type,
      benefits,
      ageLimit,
      whatStudentsAchieve,
      materials,
      pricingType,
      price,
      coverPhoto,
      sections,
    } = req.body;

    if (!title || !type || !benefits) {
      return res.status(400).json({
        success: false,
        message: "Please provide title, type, and benefits",
      });
    }

    const coursePrice = pricingType === "paid" ? (parseFloat(price) || 0) : 0;

    const course = await Course.create({
      instructorId,
      title,
      type,
      benefits,
      ageLimit: ageLimit || "All ages",
      whatStudentsAchieve: whatStudentsAchieve || "",
      materials: materials || [],
      sections: sections || [],
      pricingType: pricingType || "free",
      instructorPrice: coursePrice,
      price: coursePrice,
      studentPrice: coursePrice,
      coverPhoto: coverPhoto || "",
      status: "draft",
    });

    await Instructor.findByIdAndUpdate(
      instructorId,
      { $push: { courses: course._id } },
      { new: true }
    );

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      course,
    });
  } catch (error) {
    console.error("Create course error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all courses for logged in instructor
exports.getInstructorCourses = async (req, res) => {
  try {
    const instructorId = req.user.id;
    const courses = await Course.find({ instructorId }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    console.error("Get courses error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single course by ID
exports.getCourseById = async (req, res) => {
  try {
    const courseId = req.params.id;
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    console.error("Get course error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update course
exports.updateCourse = async (req, res) => {
  try {
    const courseId = req.params.id;
    const instructorId = req.user.id;
    const updateData = req.body;

    const course = await Course.findOne({ _id: courseId, instructorId });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    if (updateData.price !== undefined) {
      updateData.instructorPrice = parseFloat(updateData.price);
    }

    Object.assign(course, updateData);
    await course.save();

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      course,
    });
  } catch (error) {
    console.error("Update course error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete course
exports.deleteCourse = async (req, res) => {
  try {
    const courseId = req.params.id;
    const instructorId = req.user.id;

    const course = await Course.findOneAndDelete({ _id: courseId, instructorId });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    await Instructor.findByIdAndUpdate(instructorId, { $pull: { courses: courseId } });

    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    console.error("Delete course error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get enrolled students for a course
exports.getCourseStudents = async (req, res) => {
  try {
    const courseId = req.params.id;
    const instructorId = req.user.id;

    const course = await Course.findOne({
      _id: courseId,
      instructorId,
    }).populate("enrolledStudents", "name email");

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      students: course.enrolledStudents,
    });
  } catch (error) {
    console.error("Get course students error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Upload cover photo
exports.uploadCoverPhoto = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { coverPhoto } = req.body;
    
    const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    
    course.coverPhoto = coverPhoto;
    await course.save();
    
    res.json({
      success: true,
      message: "Cover photo uploaded successfully",
      coverPhoto,
    });
  } catch (error) {
    console.error("Upload cover photo error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Add video to course (legacy)
exports.addVideo = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { title, url, duration } = req.body;
    
    const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    
    const newVideo = {
      title,
      url,
      duration: duration || "",
    };
    
    course.materials.push({
      type: "video",
      name: title,
      url: url,
    });
    await course.save();
    
    res.json({
      success: true,
      message: "Video added successfully",
      video: newVideo,
    });
  } catch (error) {
    console.error("Add video error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Remove video from course (legacy)
exports.removeVideo = async (req, res) => {
  try {
    const { courseId, videoId } = req.params;
    
    const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    
    course.materials = course.materials.filter(m => m._id.toString() !== videoId);
    await course.save();
    
    res.json({
      success: true,
      message: "Video removed successfully",
    });
  } catch (error) {
    console.error("Remove video error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==================== SECTION FUNCTIONS ====================

// @desc    Add section to course
exports.addSection = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { title, description, order } = req.body;
    
    const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    
    const newSection = {
      title,
      description: description || "",
      order: order !== undefined ? order : course.sections.length,
      materials: [],
      quiz: null,
      isLocked: course.sections.length === 0 ? false : true,
    };
    
    course.sections.push(newSection);
    await course.save();
    
    res.json({
      success: true,
      message: "Section added successfully",
      section: newSection,
    });
  } catch (error) {
    console.error("Add section error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update section
exports.updateSection = async (req, res) => {
  try {
    const { courseId, sectionId } = req.params;
    const { title, description, order } = req.body;
    
    const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    
    const section = course.sections.id(sectionId);
    if (!section) {
      return res.status(404).json({
        success: false,
        message: "Section not found",
      });
    }
    
    if (title !== undefined) section.title = title;
    if (description !== undefined) section.description = description;
    if (order !== undefined) section.order = order;
    
    await course.save();
    
    res.json({
      success: true,
      message: "Section updated successfully",
      section,
    });
  } catch (error) {
    console.error("Update section error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete section
exports.deleteSection = async (req, res) => {
  try {
    const { courseId, sectionId } = req.params;
    
    const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    
    course.sections = course.sections.filter(s => s._id.toString() !== sectionId);
    await course.save();
    
    res.json({
      success: true,
      message: "Section deleted successfully",
    });
  } catch (error) {
    console.error("Delete section error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==================== MATERIAL FUNCTIONS ====================

// @desc    Add material to section
exports.addSectionMaterial = async (req, res) => {
  try {
    const { courseId, sectionId } = req.params;
    const { type, name, url, duration } = req.body;
    
    const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    
    const section = course.sections.id(sectionId);
    if (!section) {
      return res.status(404).json({
        success: false,
        message: "Section not found",
      });
    }
    
    const newMaterial = {
      type,
      name,
      url,
      duration: duration || "",
    };
    
    section.materials.push(newMaterial);
    await course.save();
    
    res.json({
      success: true,
      message: "Material added successfully",
      material: newMaterial,
    });
  } catch (error) {
    console.error("Add material error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Remove material from section
exports.removeSectionMaterial = async (req, res) => {
  try {
    const { courseId, sectionId, materialId } = req.params;
    
    const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    
    const section = course.sections.id(sectionId);
    if (!section) {
      return res.status(404).json({
        success: false,
        message: "Section not found",
      });
    }
    
    section.materials = section.materials.filter(m => m._id.toString() !== materialId);
    await course.save();
    
    res.json({
      success: true,
      message: "Material removed successfully",
    });
  } catch (error) {
    console.error("Remove material error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==================== QUIZ FUNCTIONS ====================

// @desc    Add quiz to section
exports.addQuizToSection = async (req, res) => {
  try {
    const { courseId, sectionId } = req.params;
    const { title, description, questions, passingScore, timeLimit } = req.body;
    
    const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    
    const section = course.sections.id(sectionId);
    if (!section) {
      return res.status(404).json({
        success: false,
        message: "Section not found",
      });
    }
    
    const quiz = {
      title,
      description: description || "",
      questions: questions || [],
      passingScore: passingScore || 70,
      timeLimit: timeLimit || 0,
      createdAt: new Date(),
    };
    
    section.quiz = quiz;
    await course.save();
    
    res.json({
      success: true,
      message: "Quiz added to section successfully",
      quiz,
    });
  } catch (error) {
    console.error("Add quiz error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update quiz
exports.updateQuiz = async (req, res) => {
  try {
    const { courseId, sectionId } = req.params;
    const { title, description, questions, passingScore, timeLimit } = req.body;
    
    const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    
    const section = course.sections.id(sectionId);
    if (!section || !section.quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }
    
    if (title !== undefined) section.quiz.title = title;
    if (description !== undefined) section.quiz.description = description;
    if (questions !== undefined) section.quiz.questions = questions;
    if (passingScore !== undefined) section.quiz.passingScore = passingScore;
    if (timeLimit !== undefined) section.quiz.timeLimit = timeLimit;
    
    await course.save();
    
    res.json({
      success: true,
      message: "Quiz updated successfully",
      quiz: section.quiz,
    });
  } catch (error) {
    console.error("Update quiz error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Remove quiz from section
exports.removeQuizFromSection = async (req, res) => {
  try {
    const { courseId, sectionId } = req.params;
    
    const course = await Course.findOne({ _id: courseId, instructorId: req.user.id });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    
    const section = course.sections.id(sectionId);
    if (!section) {
      return res.status(404).json({
        success: false,
        message: "Section not found",
      });
    }
    
    section.quiz = null;
    await course.save();
    
    res.json({
      success: true,
      message: "Quiz removed from section",
    });
  } catch (error) {
    console.error("Remove quiz error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};