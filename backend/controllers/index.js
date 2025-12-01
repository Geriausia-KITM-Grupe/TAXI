/// Example for controller
const getIndex = (req, res) => {
  res.status(200).json({ message: "Welcome to the Taxi backend API!" });
};

module.exports = {
  getIndex,
};
