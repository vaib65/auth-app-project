import { useAuth } from "../context/AuthContext"


const Dashboard = () => {
  const {user}=useAuth()
  return (
    <div className="min-h-[70vh] flex flex-col  justify-center items-center">
      <h1 className="text-2xl font-semibold mb-3">
        Welcome, <span className="text-indigo-600">{user?.name}</span> 👋
      </h1>

      <p className="text-slate-700 text-sm mb-6">
        You're logged in successfully.
      </p>

      <div className="bg-white shadow-md rounded-lg p-4 w-full max-w-md">
        <h2 className="text-lg font-semibold mb-3 text-slate-800">
          Your Details
        </h2>

        <p>
          <span className="font-medium">Name:</span>{user?.name}
        </p>
        <p>
          <span className="font-medium">Email:</span>{user?.email}
        </p>
        <p>
          <span className="font-medium">User Id:</span>{user?.id}
        </p>
      </div>
    </div>
  );
}

export default Dashboard