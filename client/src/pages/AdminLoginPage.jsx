import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../contexts/AuthContext';
import InputField from '../components/InputField';
import PasswordInput from '../components/PasswordInput';
import Toast from '../components/Toast';

const AdminLoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      const response = await api.post('/auth/login', { 
        email: formData.email, 
        password: formData.password, 
        admin: true 
      });

      // Check if user is admin
      if (response.data.user.role !== 'admin') {
        setErrors({ submit: 'Access denied. Admin privileges required.' });
        setToast({ message: 'Access denied', type: 'error' });
        setLoading(false);
        return;
      }

      // Save token and login
      localStorage.setItem('token', response.data.token);
      login(response.data.token, response.data.user);

      setToast({ message: '✅ Admin access granted!', type: 'success' });

      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 1000);

    } catch (err) {
      console.error(err);
      const errorMessage = err.response?.data?.message || 'Admin login failed';
      setErrors({ submit: errorMessage });
      setToast({ message: errorMessage, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="min-h-screen bg-gradient-to-br from-[#FFF7F9] via-[#FFD6DF]/30 to-[#FFF7F9] flex items-center justify-center p-4 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#F78CA2]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#FFD6DF]/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

        <div className="relative w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden backdrop-blur-sm border border-[#FFD6DF]/50 animate-fadeIn">
            <div className="p-8 md:p-10">
              {/* Admin Badge */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#4A2C2A] to-[#6B4C4A] rounded-full mb-4 shadow-lg">
                  <span className="text-3xl">🔐</span>
                </div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#4A2C2A]/60 font-['DM Sans',sans-serif]">
                  Admin Access
                </p>
                <h1 className="text-3xl font-bold text-[#4A2C2A] font-['Pacifico',cursive] mt-2">
                  Admin Portal
                </h1>
                <p className="text-sm text-[#4A2C2A]/60 mt-2 font-['Poppins',sans-serif]">
                  Sign in to manage your bakery
                </p>
              </div>

              <div className="w-full max-w-[380px] mx-auto">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <InputField
                    label="Admin Email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    error={errors.email}
                    icon="👤"
                    required
                  />

                  <PasswordInput
                    label="Admin Password"
                    value={formData.password}
                    onChange={handleChange('password')}
                    error={errors.password}
                    required
                  />

                  {errors.submit && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-['Poppins',sans-serif] animate-fadeIn">
                      {errors.submit}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="
                      w-full py-4 rounded-2xl font-semibold font-['Poppins',sans-serif]
                      bg-gradient-to-r from-[#4A2C2A] to-[#6B4C4A]
                      text-white shadow-lg shadow-[#4A2C2A]/30
                      hover:shadow-xl hover:shadow-[#4A2C2A]/40 hover:scale-[1.02]
                      active:scale-[0.98]
                      disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                      transition-all duration-300
                      flex items-center justify-center gap-2
                    "
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Authenticating...</span>
                      </>
                    ) : (
                      <>
                        <span>Access Admin Panel</span>
                        <span>→</span>
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <Link
                    to="/"
                    className="text-sm text-[#4A2C2A]/60 hover:text-[#F78CA2] transition-colors font-['Poppins',sans-serif] inline-flex items-center gap-1"
                  >
                    <span>←</span>
                    <span>Back to website</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="mt-4 text-center">
            <p className="text-xs text-[#4A2C2A]/50 font-['Poppins',sans-serif]">
              🔒 Secure admin access · Protected area
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLoginPage;
