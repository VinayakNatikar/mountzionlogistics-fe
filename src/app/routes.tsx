import { Routes, Route } from "react-router-dom";

function HomePage() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="rounded-xl bg-white p-10 shadow-xl">
        <h1 className="text-5xl font-bold text-blue-600">
          Tailwind is Working 🚀
        </h1>

        <button className="mt-6 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700">
          Test Button
        </button>
      </div>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
}
