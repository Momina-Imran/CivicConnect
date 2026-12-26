const fs = require('fs');
const path = require('path');

// Waits RESPONSE_DELAY seconds before serving the home page
module.exports = (req, res, next) => {
  if (req.path !== '/') return next();
  const seconds = parseFloat(fs.readFileSync(path.join(__dirname, 'RESPONSE_DELAY'), 'utf8')) || 0;
  setTimeout(next, seconds * 1000);
};
