// src/utils/validators.js

export const validateEmail = (email) =>
  /^[^\s@]+@pica\.com$/.test(email);

export const validateEmployeeId = (id) =>
  /^PICA\d{4}$/.test(id);

export const validatePassword = (pwd) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(pwd);

export const validatePhone = (phone) =>
  /^\+\d{10,15}$/.test(phone);