import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginValidation } from '../utils/loginValidation';
import { Link, Navigate, useNavigate } from 'react-router';
import Card from '../components/Card';
import Button from '../components/Button';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const { login, isAuthenticated } = useAuth();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValue: {
      email: '',
      password: '',
    },
    resolver: yupResolver(loginValidation),
  });

  const onSubmit = async ({ email, password }) => {
    try {
      await login({ email, password });

      navigate('/admin/dashboard', { replace: true });
    } catch (error) {
      console.log(error);
    }
  };

  if (isAuthenticated) return <Navigate to="/admin/dashboard" replace />;

  return (
    <div className="flex justify-center">
      <Card className="w-75 position-relative">
        <h1 className="text-3xl font-bold text-center mb-4">Login</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col mb-5">
            <label htmlFor="email" className="mb-3">
              Email
            </label>
            <input
              id="email"
              type="text"
              className="form-input"
              placeholder="Masukkan Email"
              {...register('email')}
            />
            {errors.email?.message && (
              <p role="alert" className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="flex flex-col mb-5">
            <label htmlFor="password" className="mb-3">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="form-input"
              placeholder="Masukkan Password"
              {...register('password')}
            />
            {errors.password?.message && (
              <p role="alert" className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>
          <p className="text-sm text-gray-700 mt-5">
            Belum punya akun?{' '}
            <Link to="/register" className="underline hover:text-blue-600">
              Daftar disini!
            </Link>
          </p>
          <div className="flex justify-center">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Loading...' : 'Masuk'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
