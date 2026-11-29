import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE } from './constants';

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEmail = (email) => {
  if (!email.trim()) return 'Enter your email address.';
  if (!EMAIL_RE.test(email.trim())) return 'Enter a valid email address.';
  return '';
};

export const validateNewPassword = (password) => {
  if (!password) return 'Enter a password.';
  if (password.length < 8) return 'Use at least 8 characters.';
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) return 'Include at least one letter and one number.';
  return '';
};

export const validateImage = (file) => {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) return 'Use a JPG, PNG, WEBP or GIF image.';
  if (file.size > MAX_IMAGE_SIZE) return `Image must be ${MAX_IMAGE_SIZE / 1024 / 1024} MB or smaller.`;
  return '';
};

export const hasErrors = (errors) => Object.values(errors).some(Boolean);
