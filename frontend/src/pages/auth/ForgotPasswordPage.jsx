import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import AuthHeading from '../../components/auth/AuthHeading';
import Alert from '../../components/common/Alert';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { forgotPassword } from '../../api/authApi';
import { validateEmail } from '../../utils/validators';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const problem = validateEmail(email);
    setError(problem);
    setApiError('');
    setSuccess('');
    if (problem) return;

    setLoading(true);
    try {
      const res = await forgotPassword(email.trim());
      setSuccess(res?.message || 'If that email has an account, a reset link is on its way.');
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthHeading title="Reset your password" subtitle="Enter your email and we’ll send you a reset link." />
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Alert type="success">{success}</Alert>
        <Alert>{apiError}</Alert>
        <Input label="Email" name="email" type="email" autoComplete="email" icon={Mail} value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} error={error} placeholder="you@example.com" />
        <Button type="submit" loading={loading} size="lg" className="w-full">
          Send reset link
        </Button>
      </form>
      <Link to="/login" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:underline dark:text-primary-300">
        <ArrowLeft className="h-4 w-4" /> Back to login
      </Link>
    </>
  );
}
