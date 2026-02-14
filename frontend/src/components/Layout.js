import Navbar from '../components/Navbar';

export default function Layout({ children, user }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} />
      <main>
        {children}
      </main>
    </div>
  );
}