
import Assessment from "../models/Assessment.js";
import Submission from "../models/Submission.js";

export const submitAssessment = async (req, res) => {
  try {
    const { assessmentId, answers } = req.body;

    if (!assessmentId || !Array.isArray(answers)) {
      return res.status(400).json({
        message: "Assessment ID and answers are required"
      });
    }

    const assessment = await Assessment.findById(assessmentId);

    if (!assessment) {
      return res.status(404).json({
        message: "Assessment not found"
      });
    }

    let score = 0;

    assessment.questions.forEach((question, index) => {
      const answer = answers.find(
        item => Number(item.questionIndex) === index
      );

      if (
        answer &&
        Number(answer.selectedAnswer) === question.correctAnswer
      ) {
        score += question.marks || 1;
      }
    });

    const totalMarks = assessment.totalMarks;
    const passed = score >= assessment.passingMarks;

    const submission = await Submission.create({
      student: req.user._id,
      assessment: assessment._id,
      answers,
      score,
      totalMarks,
      passed
    });

    res.status(201).json({
      message: "Assessment submitted successfully",
      submission: {
        id: submission._id,
        score,
        totalMarks,
        passed
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMySubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({
      student: req.user._id
    })
      .populate("assessment", "title")
      .sort({ createdAt: -1 });

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find()
      .populate("student", "name email")
      .populate("assessment", "title")
      .sort({ createdAt: -1 });

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
