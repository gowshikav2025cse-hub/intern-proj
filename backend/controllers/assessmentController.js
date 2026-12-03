
import Assessment from "../models/Assessment.js";

export const getAssessments = async (req, res) => {
  try {
    const assessments = await Assessment.find()
      .select("-questions.correctAnswer")
      .populate("course", "title")
      .sort({ createdAt: -1 });

    res.json(assessments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAssessment = async (req, res) => {
  try {
    const assessment = await Assessment.findById(req.params.id)
      .select("-questions.correctAnswer")
      .populate("course", "title");

    if (!assessment) {
      return res.status(404).json({ message: "Assessment not found" });
    }

    res.json(assessment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createAssessment = async (req, res) => {
  try {
    const questions = req.body.questions || [];

    const totalMarks = questions.reduce(
      (total, question) => total + Number(question.marks || 1),
      0
    );

    const assessment = await Assessment.create({
      ...req.body,
      totalMarks
    });

    res.status(201).json({
      message: "Assessment created",
      assessment
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateAssessment = async (req, res) => {
  try {
    const updates = { ...req.body };

    if (updates.questions) {
      updates.totalMarks = updates.questions.reduce(
        (total, question) => total + Number(question.marks || 1),
        0
      );
    }

    const assessment = await Assessment.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!assessment) {
      return res.status(404).json({ message: "Assessment not found" });
    }

    res.json({ message: "Assessment updated", assessment });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteAssessment = async (req, res) => {
  try {
    const assessment = await Assessment.findByIdAndDelete(req.params.id);

    if (!assessment) {
      return res.status(404).json({ message: "Assessment not found" });
    }

    res.json({ message: "Assessment deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
