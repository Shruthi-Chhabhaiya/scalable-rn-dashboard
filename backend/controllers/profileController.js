const User = require('../models/User');
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    res.json({ username: user.username });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
