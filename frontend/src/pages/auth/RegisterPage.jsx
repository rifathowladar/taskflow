import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User } from 'lucide-react';
import AuthHeading from '../../components/auth/AuthHeading';
import Alert from '../../components/common/Alert';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import { hasErrors, validateEmail, validateNewPassword } from '../../utils/validators';

export default function RegisterPage() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((er) => ({ ...er, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = {
      name: values.name.trim().length < 2 ? 'Enter your full name.' : '',
      email: validateEmail(values.email),
      password: validateNewPassword(values.password),
      confirmPassword: values.confirmPassword !== values.password ? 'Passwords do not match.' : '',
    };
    setErrors(found);
    if (hasErrors(found)) return;

    setLoading(true);
    setApiError('');
    try {
      const signedIn = await register({ name: values.name.trim(), email: values.email.trim(), password: values.password });
      // If the backend returned a token we are signed in and PublicRoute redirects us.
      // Otherwise send the person to the login page.
      if (!signedIn) {
        toast.success('Account created. Log in to continue.');
        navigate('/login', { replace: true });
      }
    } catch (err) {
      setApiError(err.message);
      if (err.errors) setErrors((er) => ({ ...er, ...err.errors }));
      setLoading(false);
    }
  };

  return (
    <>
      <AuthHeading title="Create your account" subtitle="It takes less than a minute." />
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Alert>{apiError}</Alert>
        <Input label="Full name" name="name" autoComplete="name" icon={User} value={values.name} onChange={handleChange} error={errors.name} />
        <Input label="Email" name="email" type="email" autoComplete="email" icon={Mail} value={values.email} onChange={handleChange} error={errors.email} placeholder="you@example.com" />
        <Input label="Password" name="password" type="password" revealable autoComplete="new-password" icon={Lock} value={values.password} onChange={handleChange} error={errors.password} hint="At least 8 characters, with a letter and a number." />
        <Input label="Confirm password" name="confirmPassword" type="password" revealable autoComplete="new-password" icon={Lock} value={values.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
        <Button type="submit" loading={loading} size="lg" className="w-full">
          Create account
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-primary-600 hover:underline dark:text-primary-300">
          Log in
        </Link>
      </p>
    </>
  );
}
