import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="w-full min-h-[60vh] flex flex-col items-center justify-center px-auto py-24 text-center">
      <p className="text-6xl font-bold tracking-tight text-black">404</p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight text-black">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-zinc-500 max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 bg-black text-white text-xs font-semibold px-6 py-3 rounded-lg hover:bg-zinc-800 transition"
      >
        Back to Home
      </Link>
    </section>
  );
};

export default NotFound;
