const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9]{10}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const validateEmail = (email) => emailRegex.test(email);
const validatePhone = (phone) => phoneRegex.test(phone);
const validatePassword = (password) => password.length >= 8;

const validateStudent = (data) => {
  const errors = [];
  if (!data.firstName || data.firstName.trim() === '') errors.push('First name is required');
  if (!data.lastName || data.lastName.trim() === '') errors.push('Last name is required');
  if (!data.email || !validateEmail(data.email)) errors.push('Valid email is required');
  if (!data.phone || !validatePhone(data.phone)) errors.push('Valid 10-digit phone is required');
  if (!data.dateOfBirth) errors.push('Date of birth is required');
  return errors;
};

const validateCoach = (data) => {
  const errors = [];
  if (!data.firstName || data.firstName.trim() === '') errors.push('First name is required');
  if (!data.lastName || data.lastName.trim() === '') errors.push('Last name is required');
  if (!data.email || !validateEmail(data.email)) errors.push('Valid email is required');
  if (!data.phone || !validatePhone(data.phone)) errors.push('Valid 10-digit phone is required');
  if (!data.specialization) errors.push('Specialization is required');
  return errors;
};

const validateBatch = (data) => {
  const errors = [];
  if (!data.batchName || data.batchName.trim() === '') errors.push('Batch name is required');
  if (!data.level) errors.push('Level is required');
  if (!data.startTime) errors.push('Start time is required');
  if (!data.endTime) errors.push('End time is required');
  if (!data.daysOfWeek || data.daysOfWeek.length === 0) errors.push('Days of week are required');
  return errors;
};

module.exports = {
  validateEmail,
  validatePhone,
  validatePassword,
  validateStudent,
  validateCoach,
  validateBatch,
};
