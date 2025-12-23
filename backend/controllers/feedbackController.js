// backend/controllers/feedbackController.js
import Feedback from "../models/Feedback.js";

export const submitFeedback = async (req, res) => {
  try {
    const { message, name, email } = req.body;
    if (!message) return res.status(400).json({ message: "Message required" });
    const fb = new Feedback({
      user: req.user ? req.user._id : undefined,
      name: name || (req.user && req.user.name),
      email: email || (req.user && req.user.email),
      message
    });
    await fb.save();
    res.status(201).json(fb);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const listFeedback = async (req, res) => {
  try {
    const all = await Feedback.find().sort({ createdAt: -1 });
    res.json(all);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
