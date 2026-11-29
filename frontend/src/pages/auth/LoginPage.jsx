import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import AuthHeading from '../../components/auth/AuthHeading';
import Alert from '../../components/common/Alert';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import useAuth from '../../hooks/useAuth';
import { hasErrors, validateEmail } from '../../utils/validators';

export default function LoginPage() {
  const { login } = useAuth();
  const [values, setValues] = useState({ email: '', password: '', remember: true });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }));
    setErrors((er) => ({ ...er, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = {
      email: validateEmail(values.email),
      password: values.password ? '' : 'Enter your password.',
    };
    setErrors(found);
    if (hasErrors(found)) return;

    setLoading(true);
    setApiError('');
    try {
      // On success AuthContext sets the user and PublicRoute redirects to the dashboard.
      await login({ ...values, email: values.email.trim() });
    } catch (err) {
      setApiError(err.message);
      setLoading(false);
    }
  };

  return (
    <>
      <AuthHeading title="Welcome back" subtitle="Sign in to see your tasks." />
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Alert>{apiError}</Alert>
        <Input label="Email" name="email" type="email" autoComplete="email" icon={Mail} value={values.email} onChange={handleChange} error={errors.email} placeholder="you@example.com" />
        <Input label="Password" name="password" type="password" revealable autoComplete="current-password" icon={Lock} value={values.password} onChange={handleChange} error={errors.password} />
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <input type="checkbox" name="remember" checked={values.remember} onChange={handleChange} className="h-4 w-4 rounded border-slate-300 text-primary-500 focus:ring-primary-500" />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-300">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" loading={loading} size="lg" className="w-full">
          Log in
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
        New to TaskFlow?{' '}
        <Link to="/register" className="font-medium text-primary-600 hover:underline dark:text-primary-300">
          Create an account
        </Link>
      </p>
    </>
  );
}
