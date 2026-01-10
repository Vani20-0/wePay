import axios from 'axios';
import {API_URL} from '../config';
const api = axios.create({
      baseURL: `${API_URL}/api/`,
      headers: {
      // 'ngrok-skip-browser-warning': 'true',
      'Content-Type': 'application/json',
  }
});

export const sendOtp = phoneNumber => {
  console.log('otp');
  return api.post('send-otp', JSON.stringify({phone_number: phoneNumber}), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};

export const verifyOtp = (phoneNumber, otp) => {
  return api.post(
    'verify-otp',
    JSON.stringify({phone_number: phoneNumber, otp}),
    {
      headers: {
        'Content-Type': 'application/json',
      },
    },
  );
};

export const createUserProfile = (profileData: any, token: string) => {
  return api.post('profile/', profileData, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
};

export const login = (identifier: string, password: string) => {
  return api.post('login/', {
    identifier,
    password,
  });
};

export const loginbiometric = (identifier: string) => {
  return api.post('login/biometric', {
    identifier,
  });
};

export const getUserProfile = (token: string) => {
  return api.get(
    'profile/get-profile',
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );
};
