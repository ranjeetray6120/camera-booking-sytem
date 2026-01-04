import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../layouts/Navbar';
import { Button, Input, Card } from '../components/ui';
import api from '../services/api';

const ForgotPassword = () => {
    const [step, setStep] = useState(1); // 1: Email, 2: Reset
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [isOtpVerified, setIsOtpVerified] = useState(false);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        try {
            await api.post(`/api/users/send-otp?email=${encodeURIComponent(email)}`);
            setMessage('OTP sent successfully to your email.');
            setStep(2);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to send OTP. Check if email exists.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        try {
            const res = await api.post(`/api/users/verify-otp`, null, {
                params: { email, otp }
            });

            if (res.data.valid) {
                setIsOtpVerified(true);
                setMessage('OTP Verified! Please set your new password.');
            } else {
                setError('Invalid or expired OTP.');
            }
        } catch (err) {
            setError('Failed to verify OTP.');
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        try {
            await api.post(`/api/users/reset-password-with-otp`, null, {
                params: {
                    email,
                    otp,
                    newPassword
                }
            });
            setMessage('Password reset successfully! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to reset password.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            <div className="container mx-auto px-6 pt-32 pb-20 flex-1 flex items-center justify-center">
                <Card className="w-full max-w-md p-8 shadow-xl">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-900">
                            {step === 1 ? 'Forgot Password' : 'Reset Password'}
                        </h2>
                        <p className="text-gray-500 mt-2">
                            {step === 1
                                ? 'Enter your email to receive an OTP'
                                : `Enter the OTP sent to ${email}`}
                        </p>
                    </div>

                    {message && (
                        <div className="bg-green-50 text-green-600 p-4 rounded-xl mb-6 border border-green-100">
                            ✅ {message}
                        </div>
                    )}

                    {error && (
                        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 border border-red-100">
                            ⚠️ {error}
                        </div>
                    )}

                    {step === 1 ? (
                        <form onSubmit={handleSendOtp} className="space-y-6">
                            <Input
                                label="Email Address"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@example.com"
                                required
                            />
                            <Button
                                type="submit"
                                fullWidth
                                size="lg"
                                disabled={loading}
                            >
                                {loading ? 'Sending OTP...' : 'Send OTP'}
                            </Button>
                        </form>
                    ) : (
                        <div className="space-y-6">
                            {/* OTP Verification Section */}
                            <Input
                                label="Enter OTP"
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                placeholder="123456"
                                required
                                disabled={isOtpVerified} // Disable after verification
                            />

                            {!isOtpVerified && (
                                <Button
                                    onClick={handleVerifyOtp}
                                    fullWidth
                                    size="lg"
                                    disabled={loading || otp.length < 4}
                                >
                                    {loading ? 'Verifying...' : 'Verify OTP'}
                                </Button>
                            )}

                            {/* Password Reset Section - Only visible after OTP is verified */}
                            {isOtpVerified && (
                                <form onSubmit={handleResetPassword} className="space-y-6 mt-6 pt-6 border-t border-gray-100">
                                    <Input
                                        label="New Password"
                                        type="password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        required
                                    />
                                    <Input
                                        label="Confirm Password"
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                    />
                                    <Button
                                        type="submit"
                                        fullWidth
                                        size="lg"
                                        disabled={loading}
                                    >
                                        {loading ? 'Resetting...' : 'Reset Password'}
                                    </Button>
                                </form>
                            )}

                            <button
                                type="button"
                                onClick={() => {
                                    setStep(1);
                                    setIsOtpVerified(false);
                                    setOtp('');
                                }}
                                className="w-full text-sm text-gray-500 hover:text-gray-700 mt-4"
                            >
                                Change Email
                            </button>
                        </div>
                    )}

                    <div className="mt-6 text-center">
                        <a href="/login" className="text-primary-600 hover:text-primary-700 font-medium">
                            Back to Login
                        </a>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default ForgotPassword;
