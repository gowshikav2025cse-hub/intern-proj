
import Certificate from "../models/Certificate.js";
import Progress from "../models/Progress.js";

export const getMyCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find({
      student: req.user._id
    })
      .populate("course", "title")
      .populate("student", "name");

    res.json(certificates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find()
      .populate("student", "name email")
      .populate("course", "title");

    res.json(certificates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createCertificate = async (req, res) => {
  try {
    const { studentId, courseId } = req.body;

    const progress = await Progress.findOne({
      student: studentId,
      course: courseId
    });

    if (!progress || !progress.completed) {
      return res.status(400).json({
        message: "Student must complete the course first"
      });
    }

    const existing = await Certificate.findOne({
      student: studentId,
      course: courseId
    });

    if (existing) {
      return res.status(409).json({
        message: "Certificate already exists"
      });
    }

    const certificate = await Certificate.create({
      student: studentId,
      course: courseId,
      certificateId: `ORBIT-${Date.now()}`
    });

    res.status(201).json({
      message: "Certificate issued successfully",
      certificate
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
