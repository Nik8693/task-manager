import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FDFDFC] px-4 text-center">
      <p className="text-sm font-medium text-[#706f6c]">404</p>
      <h1 className="mt-1 text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm text-[#706f6c]">The page you are looking for does not exist.</p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-[#1b1b18] px-4 py-2 text-sm font-medium text-white hover:bg-black"
      >
        Go to Dashboard
      </Link>
    </div>
  );
}
