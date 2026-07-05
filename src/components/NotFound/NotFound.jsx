import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mt-24 min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-7xl font-extrabold text-orange-600">404</h1>
      <h2 className="text-2xl font-bold text-gray-900 mt-4">Page Not Found</h2>
      <p className="text-gray-500 mt-2 max-w-md">
        Sorry, we couldn't find the page you're looking for. It may have been
        moved or no longer exists.
      </p>
      <Link
        to="/home"
        className="mt-8 bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
