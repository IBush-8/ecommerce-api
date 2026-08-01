const generateSKU = (prefix = "VAR") => {
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();

  return `${prefix}-${Date.now()}-${random}`;
};

module.exports = generateSKU;
