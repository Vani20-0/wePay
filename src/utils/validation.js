import { Alert } from 'react-native';

export const isValidPhoneNumber=phoneNumber=>{
  // Remove any non-digit characters
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  if (cleanPhone.length < 10 || cleanPhone.length > 10) {
    Alert.alert('Error', 'Please enter a valid phone number');
    return false;
  }
  return true;
}

export const isValidEmail=email=>{
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    Alert.alert('Error', 'Please enter a valid email address');
    return false;
  }
  return true;
}

export const isValidDOB = (dob) => {
  //YYYY-MM-DD format
  const dobRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dobRegex.test(dob)) return false;

  //in Js date months are 0-indexed so we subtract 1 from month
  const [year, month, day] = dob.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  // Check real date
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return false;
  }

  const today = new Date();

  // DOB cannot be in future
  if (date > today) return false;

  // Age calculation
  let age = today.getFullYear() - year;
  const hasBirthdayPassed =
    today.getMonth() > month - 1 ||
    (today.getMonth() === month - 1 && today.getDate() >= day);

  if (!hasBirthdayPassed) age--;

  // Minimum age requirement: 18 years
  return age >= 18;
};

export const isValidName = (name) => {
  const trimmed = name.trim();

  //letters and spaces only
  const nameRegex = /^[A-Za-z ]+$/;

  if(!(nameRegex.test(trimmed))) {
    return false;
  }
  return true;
};


