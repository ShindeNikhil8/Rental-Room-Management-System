import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { login } from '../store/authSlice';

const schema = z.object({
  phoneNumber: z.string().min(10, 'Phone number is required'),
  password: z.string().min(6, 'Password is required')
});

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);

  const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (auth.status === 'succeeded') {
      navigate('/dashboard', { replace: true });
    }
    if (auth.status === 'failed') {
      toast.error(auth.error || 'Unable to login');
    }
  }, [auth.status, auth.error, navigate]);

  const onSubmit = (values) => {
    dispatch(login(values));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-xl">
        <h1 className="text-3xl font-semibold text-slate-900">Owner Login</h1>
        <p className="mt-2 text-slate-500">Secure access for rental management administration.</p>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block text-sm font-medium text-slate-700">Phone Number</label>
            <input
              type="text"
              {...register('phoneNumber')}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900"
            />
            <p className="mt-1 text-sm text-rose-600">{formState.errors.phoneNumber?.message}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              {...register('password')}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900"
            />
            <p className="mt-1 text-sm text-rose-600">{formState.errors.password?.message}</p>
          </div>
          <button
            type="submit"
            disabled={auth.status === 'loading'}
            className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:opacity-60"
          >
            {auth.status === 'loading' ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
