import { useEffect, useMemo, useRef, useState } from 'react';
import { Camera, LogOut, Lock, Mail, User } from 'lucide-react';
import Alert from '../../components/common/Alert';
import Avatar from '../../components/common/Avatar';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import PageHeader from '../../components/common/PageHeader';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import * as userApi from '../../api/userApi';
import { extractItem } from '../../utils/helpers';
import { hasErrors, validateEmail, validateImage, validateNewPassword } from '../../utils/validators';

function ProfileForm() {
  const { user, setUser } = useAuth();
  const toast = useToast();
  const fileRef = useRef(null);
  const [values, setValues] = useState({ name: user?.name || '', email: user?.email || '' });
  const [avatar, setAvatar] = useState(null);
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [saving, setSaving] = useState(false);

  // Refresh from GET /users/profile when the page opens.
  useEffect(() => {
    let cancelled = false;
    userApi
      .getProfile()
      .then((res) => {
        if (cancelled) return;
        const fresh = extractItem(res, 'user');
        if (fresh?.email) {
          setUser(fresh);
          setValues({ name: fresh.name || '', email: fresh.email || '' });
        }
      })
      .catch((err) => !cancelled && setApiError(err.message));
    return () => { cancelled = true; };
  }, [setUser]);

  const preview = useMemo(() => (avatar ? URL.createObjectURL(avatar) : null), [avatar]);
  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const currentAvatar = removeAvatar ? null : preview || user?.avatar || user?.profileImage;

  const pickFile = (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    const problem = validateImage(f);
    setErrors((er) => ({ ...er, avatar: problem }));
    if (!problem) { setAvatar(f); setRemoveAvatar(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = {
      name: values.name.trim().length < 2 ? 'Enter your full name.' : '',
      email: validateEmail(values.email),
    };
    setErrors(found);
    if (hasErrors(found)) return;
    setSaving(true);
    setApiError('');
    try {
      const res = await userApi.updateProfile({ name: values.name.trim(), email: values.email.trim(), avatar, removeAvatar });
      const updated = extractItem(res, 'user');
      setUser(updated?.email ? updated : { ...user, name: values.name.trim(), email: values.email.trim() });
      setAvatar(null);
      setRemoveAvatar(false);
      toast.success('Profile updated');
    } catch (err) {
      setApiError(err.message);
      if (err.errors) setErrors((er) => ({ ...er, ...err.errors }));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card space-y-5 p-6">
      <h2 className="font-semibold">Profile information</h2>
      <Alert>{apiError}</Alert>
      <div className="flex items-center gap-4">
        {preview || currentAvatar ? (
          preview ? <img src={preview} alt="New profile preview" className="h-24 w-24 rounded-full object-cover" /> : <Avatar src={currentAvatar} name={user?.name} size="xl" />
        ) : (
          <Avatar name={values.name || user?.name} size="xl" />
        )}
        <div className="space-y-1">
          <Button variant="secondary" size="sm" icon={Camera} onClick={() => fileRef.current?.click()}>Change photo</Button>
          {(currentAvatar || preview) && (
            <button type="button" onClick={() => { setAvatar(null); setRemoveAvatar(true); }} className="block text-xs font-medium text-danger-600 hover:underline dark:text-danger-300">
              Remove photo
            </button>
          )}
          {errors.avatar && <p role="alert" className="text-xs text-danger-500">{errors.avatar}</p>}
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={pickFile} className="sr-only" tabIndex={-1} />
        </div>
      </div>
      <Input label="Full name" name="name" icon={User} value={values.name} onChange={(e) => { setValues((v) => ({ ...v, name: e.target.value })); setErrors((er) => ({ ...er, name: '' })); }} error={errors.name} />
      <Input label="Email" name="email" type="email" icon={Mail} value={values.email} onChange={(e) => { setValues((v) => ({ ...v, email: e.target.value })); setErrors((er) => ({ ...er, email: '' })); }} error={errors.email} />
      <div className="flex justify-end">
        <Button type="submit" loading={saving}>Save changes</Button>
      </div>
    </form>
  );
}

function PasswordForm() {
  const toast = useToast();
  const empty = { currentPassword: '', newPassword: '', confirmPassword: '' };
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((er) => ({ ...er, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = {
      currentPassword: values.currentPassword ? '' : 'Enter your current password.',
      newPassword: validateNewPassword(values.newPassword),
      confirmPassword: values.confirmPassword !== values.newPassword ? 'Passwords do not match.' : '',
    };
    setErrors(found);
    if (hasErrors(found)) return;
    setSaving(true);
    setApiError('');
    try {
      await userApi.changePassword({ currentPassword: values.currentPassword, newPassword: values.newPassword });
      setValues(empty);
      toast.success('Password changed');
    } catch (err) {
      setApiError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card space-y-4 p-6">
      <h2 className="font-semibold">Change password</h2>
      <Alert>{apiError}</Alert>
      <Input label="Current password" name="currentPassword" type="password" revealable autoComplete="current-password" icon={Lock} value={values.currentPassword} onChange={handleChange} error={errors.currentPassword} />
      <Input label="New password" name="newPassword" type="password" revealable autoComplete="new-password" icon={Lock} value={values.newPassword} onChange={handleChange} error={errors.newPassword} hint="At least 8 characters, with a letter and a number." />
      <Input label="Confirm new password" name="confirmPassword" type="password" revealable autoComplete="new-password" icon={Lock} value={values.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
      <div className="flex justify-end">
        <Button type="submit" loading={saving}>Update password</Button>
      </div>
    </form>
  );
}

export default function ProfilePage() {
  const { logout } = useAuth();
  return (
    <>
      <PageHeader title="Profile" description="Manage your account details." actions={<Button variant="secondary" icon={LogOut} onClick={logout}>Log out</Button>} />
      <div className="grid max-w-5xl gap-6 lg:grid-cols-2">
        <ProfileForm />
        <PasswordForm />
      </div>
    </>
  );
}
