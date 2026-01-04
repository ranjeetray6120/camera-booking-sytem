import { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useRegister } from '../features/auth/hooks/useAuth';
import { Button, Input, Card, ErrorPopup } from '../components/ui';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobileNumber: '',
        password: '',
        confirmPassword: '',
        role: 'CUSTOMER' // Default role
    });
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const registerMutation = useRegister();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match");
            return;
        }
        // Prepare data for API (match User model)
        const { confirmPassword, ...apiData } = formData;
        const redirectTo = searchParams.get('redirect');

        registerMutation.mutate(apiData, {
            onSuccess: () => {
                if (redirectTo) {
                    navigate(`/login?redirect=${encodeURIComponent(redirectTo)}`);
                } else {
                    navigate('/login');
                }
            }
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary-200/40 rounded-full blur-3xl opacity-60"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-200/40 rounded-full blur-3xl opacity-60"></div>
            </div>

            <Card className="w-full max-w-md p-8 relative z-10 backdrop-blur-sm bg-white/80">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
                    <p className="text-gray-500">Join us to book your perfect cameraman</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <Input
                        label="Full Name"
                        type="text"
                        id="name"
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                    />

                    <Input
                        label="Email Address"
                        type="email"
                        id="email"
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                    />

                    <Input
                        label="Mobile Number"
                        type="tel"
                        id="mobileNumber"
                        onChange={handleChange}
                        placeholder="1234567890"
                        required
                    />

                    <Input
                        label="Password"
                        type="password"
                        id="password"
                        onChange={handleChange}
                        placeholder="Min. 8 characters"
                        required
                    />

                    <Input
                        label="Confirm Password"
                        type="password"
                        id="confirmPassword"
                        onChange={handleChange}
                        placeholder="Confirm your password"
                        required
                    />

                    <Button
                        type="submit"
                        fullWidth
                        size="lg"
                        className="mt-2"
                        disabled={registerMutation.isPending}
                    >
                        {registerMutation.isPending ? 'Creating Account...' : 'Get Started'}
                    </Button>
                </form>

                {/* Error Popup for duplicate email or other API errors */}
                {registerMutation.isError && (
                    <ErrorPopup
                        message={registerMutation.error?.response?.data?.error || registerMutation.error?.message || "Registration failed. Please try again."}
                        onClose={() => registerMutation.reset()}
                    />
                )}

                <div className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link
                        to={searchParams.get('redirect') ? `/login?redirect=${encodeURIComponent(searchParams.get('redirect'))}` : "/login"}
                        className="font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                    >
                        Sign in
                    </Link>
                </div>
            </Card>
        </div>
    );
};

export default Register;
