const generateOrderId = () => {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `REC-${digits}`;
};

module.exports = generateOrderId;

