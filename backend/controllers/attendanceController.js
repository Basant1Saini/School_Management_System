const Attendance = require('../models/Attendance');

exports.markAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.create({
      ...req.body,
      markedBy: req.user.id
    });
    res.status(201).json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStudentAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({ student: req.params.id })
      .populate('student')
      .populate('class')
      .sort('-date');
    res.json({ success: true, count: attendance.length, data: attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getClassAttendance = async (req, res) => {
  try {
    const { date } = req.query;
    const query = { class: req.params.id };
    if (date) query.date = new Date(date);
    
    const attendance = await Attendance.find(query)
      .populate('student')
      .sort('-date');
    res.json({ success: true, count: attendance.length, data: attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
