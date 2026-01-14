import { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useLogin } from '../features/auth/hooks/useAuth';
import { Button, Input, Card } from '../components/ui';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [companyCode, setCompanyCode] = useState('');
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const loginMutation = useLogin();

    const handleSubmit = (e) => {
        e.preventDefault();
        const redirectTo = searchParams.get('redirect');

        if (companyCode) {
            sessionStorage.setItem('X-TENANT', companyCode);
        } else {
            sessionStorage.removeItem('X-TENANT');
        }

        loginMutation.mutate({ email, password, companyCode }, {
            onSuccess: (data) => {
                if (redirectTo) {
                    navigate(redirectTo);
                } else if (data.role === 'DEVELOPER') {
                    navigate('/developer');
                } else if (data.role === 'ADMIN') {
                    navigate('/admin');
                } else if (data.role === 'PHOTOGRAPHER') {
                    navigate('/photographer');
                } else {
                    navigate('/dashboard');
                }
            }
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-200/40 rounded-full blur-3xl opacity-60"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200/40 rounded-full blur-3xl opacity-60"></div>
            </div>

            <Card className="w-full max-w-md p-8 relative z-10 backdrop-blur-sm bg-white/80">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
                    <p className="text-gray-500">Sign in to access your camera bookings</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <Input
                        label="Email Address"
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                    />

                    <Input
                        label="Studio Code"
                        type="text"
                        id="companyCode"
                        value={companyCode}
                        onChange={(e) => setCompanyCode(e.target.value)}
                        placeholder="e.g. zen_studios (Required for Admins)"
                    />

                    <div className="space-y-1">
                        <Input
                            label="Password"
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                        <div className="flex justify-end">
                            <Link to="/forgot-password" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                                Forgot password?
                            </Link>
                        </div>
                    </div>

                    {loginMutation.isError && (
                        <div className="p-3 rounded-lg bg-red-50 border border-red-100 text-red-600 text-sm text-center">
                            {loginMutation.error?.response?.data?.message || loginMutation.error?.message || "Login failed. Please check your credentials."}
                        </div>
                    )}

                    <Button
                        type="submit"
                        fullWidth
                        size="lg"
                        disabled={loginMutation.isPending}
                    >
                        {loginMutation.isPending ? 'Logging in...' : 'Sign In'}
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-600">
                    Don't have an account?{' '}
                    <Link
                        to={searchParams.get('redirect') ? `/register?redirect=${encodeURIComponent(searchParams.get('redirect'))}` : "/register"}
                        className="font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                    >
                        Create account
                    </Link>
                </div>
            </Card>
        </div>
    );
};

export default Login;
