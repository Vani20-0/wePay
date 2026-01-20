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

export const createUserProfile = (profileData, token) => {
  return api.post('user/create', profileData, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
};

export const login = (identifier, password) => {
  return api.post('login/', {
    identifier,
    password,
  });
};

export const ForgotPasswordsendOtp = email => {
  console.log(email);
  return api.post('forgotPassword/send-otp', JSON.stringify({email}), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};

export const ForgotPasswordverifyOtp = (email, otp,password) => {
  return api.post(
    'forgotPassword/reset-password',
    JSON.stringify({email, otp, newPassword: password}),
    {
      headers: {
        'Content-Type': 'application/json',
      },
    });
};

export const refreshAccessToken = (refreshToken: string) => {
  return api.post('login/refresh', {
    refreshToken,
  });
};

export const getBalance = (walletId: string) => {
  return api.get(`/user/balance/${walletId}`);
};

export const getUserProfile = (token: string) => {
  return api.get(
    'user/get-profile',
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );
};
