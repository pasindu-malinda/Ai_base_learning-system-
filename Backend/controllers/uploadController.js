const path = require("path");
const fs = require("fs");

// Upload cover photo
exports.uploadCoverPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    
    const fileUrl = `/uploads/covers/${req.file.filename}`;
    res.json({
      success: true,
      message: "Cover photo uploaded successfully",
      url: fileUrl,
    });
  } catch (error) {
    console.error("Upload cover photo error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Upload course material (video, pdf, ppt, image)
exports.uploadMaterial = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    
    const fileUrl = `/uploads/materials/${req.file.filename}`;
    const fileType = req.file.mimetype.split("/")[0];
    
    let type = "file";
    if (fileType === "video") type = "video";
    else if (fileType === "image") type = "image";
    else if (req.file.mimetype === "application/pdf") type = "pdf";
    else if (req.file.mimetype.includes("presentation")) type = "ppt";
    
    res.json({
      success: true,
      message: "File uploaded successfully",
      url: fileUrl,
      type: type,
      name: req.file.originalname,
    });
  } catch (error) {
    console.error("Upload material error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};