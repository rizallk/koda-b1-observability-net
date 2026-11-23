import Button from '../components/Button';
import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Haloo ini dashboard!</h1>
      <br />
      <Button onClick={handleLogout}>Logout</Button>
    </div>
  );
}
