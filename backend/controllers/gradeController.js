const Grade = require('../models/Grade');

exports.addGrade = async (req, res) => {
  try {
    const grade = await Grade.create({
      ...req.body,
      enteredBy: req.user.id,
      percentage: (req.body.marks.obtained / req.body.marks.total) * 100
    });
    res.status(201).json({ success: true, data: grade });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStudentGrades = async (req, res) => {
  try {
    const grades = await Grade.find({ student: req.params.id })
      .populate('subject')
      .populate('enteredBy', 'name')
      .sort('-createdAt');
    res.json({ success: true, count: grades.length, data: grades });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateGrade = async (req, res) => {
  try {
    const grade = await Grade.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!grade) {
      return res.status(404).json({ message: 'Grade not found' });
    }
    res.json({ success: true, data: grade });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
