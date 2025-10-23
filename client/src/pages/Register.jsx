import React, { useState } from 'react';
import { register } from '../services/authService.js';
import {
  Card,
  Input,
  Button,
  Typography,
  Alert,
} from "@material-tailwind/react";

// ✅ Biểu tượng Alert
function Icon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6"
    >
      <path
        fillRule="evenodd"
        d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showAlert, setShowAlert] = useState(false); // ✅ thêm trạng thái alert

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register({ username, password, email, phone });
      setSuccess('Đăng ký thành công!');
      setError('');
      setUsername('');
      setPassword('');
      setEmail('');
      setPhone('');
      setShowAlert(true); // ✅ bật alert
    } catch (err) {
      setError(err.response?.data?.error || 'Đăng ký thất bại');
      setSuccess('');
      setShowAlert(false);
    }
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gray-100">
      <Card color="transparent" shadow={true} className='px-20 py-12'>
        <Typography variant="h4" color="blue-gray">
          Sign Up
        </Typography>
        <Typography color="gray" className="mt-1 font-normal">
          Enter your details to register.
        </Typography>

        {/* ✅ ALERT THÀNH CÔNG */}
        {showAlert && (
          <Alert
            open={showAlert}
            onClose={() => setShowAlert(false)}
            icon={<Icon />}
            className="my-4 bg-green-500 text-white"
          >
            <Typography variant="h5" color="white">
              Đăng ký thành công!
            </Typography>
            <Typography color="white" className="mt-2 font-normal">
              Cảm ơn bạn đã đăng ký. Hãy đăng nhập để bắt đầu.
            </Typography>
          </Alert>
        )}

        <form className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96" onSubmit={handleSubmit}>
          <div className="mb-4 flex flex-col gap-6">
            <Input
              label="Username"
              size="lg"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <Input
              label="Email"
              size="lg"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Phone"
              size="lg"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <Input
              label="Password"
              size="lg"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* ❌ KHÔNG hiển thị success text nếu đã có alert */}
          {error && <Typography color="red" className="mt-2">{error}</Typography>}

          <Button type="submit" className="mt-6" fullWidth>
            Sign Up
          </Button>

          <Typography color="gray" className="mt-4 text-center font-normal">
            Already have an account?{" "}
            <a href="/login" className="font-medium text-gray-900">
              Login
            </a>
          </Typography>
        </form>
      </Card>
    </div>
  );
}
