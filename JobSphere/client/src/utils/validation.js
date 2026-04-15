// Validation utility functions

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validateCGPA = (cgpa) => {
  const numCgpa = parseFloat(cgpa);
  return !isNaN(numCgpa) && numCgpa >= 0 && numCgpa <= 10;
};

export const validateRequired = (value) => {
  return value && value.trim() !== '';
};

export const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const getPasswordStrength = (password) => {
  if (password.length < 6) return { strength: 'weak', color: 'red' };
  if (password.length < 10) return { strength: 'medium', color: 'yellow' };
  if (password.length >= 10 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
    return { strength: 'strong', color: 'green' };
  }
  return { strength: 'medium', color: 'yellow' };
};
