
"use client";

import { useEffect, useState } from "react";

interface AdminDashboardData {
  success: boolean;
  message: string;
  statistics: {
    totalStudents: number;
    totalQuestions: number;
    solvedQuestions: number;
    pendingReview: number;
  };
  recentQuestions: {
    _id: string;
    questionText?: string;
    status: string;
    createdAt: string;
    studentId?: {
      fullName: string;
      email: string;
    };
  }[];
}

export default function AdminDashboard() {
  const [dashboard, setDashboard] =
    useState<AdminDashboardData | null>(null);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        window.location.href = "/admin/login";
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/dashboard/admin",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load dashboard");
        }

        setDashboard(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/admin/login";
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-green-50">
        <p className="text-lg font-medium text-green-800">
          Loading admin dashboard...
        </p>
      </main>
    );
  }

  if (error || !dashboard) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-green-50 px-4">
        <div className="rounded-xl bg-white p-8 text-center shadow">
          <p className="text-red-600">
            {error || "Dashboard could not be loaded"}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-5 rounded-lg bg-green-700 px-5 py-2 text-white hover:bg-green-800"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-green-50">

      {/* Navigation Bar */}
      <nav className="flex items-center justify-between bg-white px-6 py-5 shadow-sm md:px-10">
        <h1 className="text-2xl font-bold text-green-800">
          EDUVEDA
        </h1>

        <div className="flex items-center gap-4">
          <span className="hidden font-medium text-gray-600 sm:block">
            Admin Panel
          </span>

          <button
            onClick={logout}
            className="rounded-lg bg-green-700 px-5 py-2 text-sm font-semibold text-white hover:bg-green-800"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <section className="mx-auto max-w-6xl px-6 py-10">

        <div>
          <p className="font-semibold text-green-700">
            ADMINISTRATION
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-800">
            Admin Dashboard
          </h2>

          <p className="mt-2 text-gray-600">
            Monitor students and manage platform activity.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Total Students
            </p>

            <h3 className="mt-3 text-3xl font-bold text-green-700">
              {dashboard.statistics.totalStudents}
            </h3>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Total Questions
            </p>

            <h3 className="mt-3 text-3xl font-bold text-green-700">
              {dashboard.statistics.totalQuestions}
            </h3>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Solved Questions
            </p>

            <h3 className="mt-3 text-3xl font-bold text-green-700">
              {dashboard.statistics.solvedQuestions}
            </h3>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Pending Review
            </p>

            <h3 className="mt-3 text-3xl font-bold text-green-700">
              {dashboard.statistics.pendingReview}
            </h3>
          </div>

        </div>

        {/* Recent Questions */}
        <div className="mt-10 rounded-xl bg-white p-6 shadow-sm">

          <h3 className="text-xl font-bold text-gray-800">
            Recent Questions
          </h3>

          {dashboard.recentQuestions.length === 0 ? (
            <p className="mt-4 rounded-lg bg-green-50 p-5 text-gray-600">
              No questions have been submitted yet.
            </p>
          ) : (
            <div className="mt-5 space-y-4">

              {dashboard.recentQuestions.map((question) => (
                <div
                  key={question._id}
                  className="rounded-lg border border-green-100 p-4"
                >
                  <p className="font-medium text-gray-800">
                    {question.questionText || "Image-based question"}
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    Student: {question.studentId?.fullName || "Unknown"}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Status: {question.status}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    {new Date(question.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}

            </div>
          )}

        </div>

      </section>
    </main>
  );
}
