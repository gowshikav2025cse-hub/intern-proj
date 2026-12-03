
import Progress from "../models/Progress.js";
import Lesson from "../models/Lesson.js";

export const getMyProgress = async (req, res) => {
  try {
    const progress = await Progress.find({
      student: req.user._id
    })
      .populate("course", "title")
      .populate("completedLessons", "title");

    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllProgress = async (req, res) => {
  try {
    const progress = await Progress.find()
      .populate("student", "name email")
      .populate("course", "title");

    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const completeLesson = async (req, res) => {
  try {
    const { courseId, lessonId } = req.body;

    const lesson = await Lesson.findOne({
      _id: lessonId,
      course: courseId
    });

    if (!lesson) {
      return res.status(404).json({
        message: "Lesson not found in this course"
      });
    }

    const totalLessons = await Lesson.countDocuments({
      course: courseId
    });

    if (totalLessons === 0) {
      return res.status(400).json({
        message: "This course has no lessons"
      });
    }

    let progress = await Progress.findOne({
      student: req.user._id,
      course: courseId
    });

    if (!progress) {
      progress = new Progress({
        student: req.user._id,
        course: courseId
      });
    }

    if (!progress.completedLessons.some(
      id => id.toString() === lessonId
    )) {
      progress.completedLessons.push(lessonId);
    }

    progress.percentage = Math.round(
      progress.completedLessons.length / totalLessons * 100
    );

    progress.completed = progress.percentage === 100;

    await progress.save();

    res.json({
      message: "Progress updated",
      progress
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
