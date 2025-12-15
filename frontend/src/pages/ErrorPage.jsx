import { Link, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
    console.log(error);
    
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap 4">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="text-sm text-gray-600">
        {error.statusText || error.message || "Unexpected Error"}
      </p>
      <Link to="/" className="underline text-blue-600">
        Go Back to Login
      </Link>
    </div>
  );
};

export default ErrorPage;
