export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export const validateEmployeeId = (id) =>
  /^PICA\d{4}$/.test(id.trim().toUpperCase());

export const validatePassword = (pwd) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(pwd);

export const validatePhone = (phone) =>
  /^\+?\d{10,15}$/.test(phone.replace(/[\s-]/g, ''));

export const formatCurrency = (amount) =>
  `₦${Number(amount || 0).toLocaleString('en-NG')}`;