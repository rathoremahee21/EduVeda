
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface DashboardData {
  student: {
    fullName: string;
    email: string;
    classLevel: number;
  };
  statistics: {
    totalQuestions: number;
    solvedQuestions: number;
    pendingQuestions: number;
  };
  recentQuestions: {
    _id: string;
    questionText?: string;
    status: string;
    createdAt: string;
  }[];
}

export default function StudentDashboard() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        window.location.href = "/student/login";
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/dashboard/student",
          {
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
    window.location.href = "/student/login";
  };

  if (loading) {
    return <main className="p-10 text-center">Loading dashboard...</main>;
  }

  if (error || !dashboard) {
    return (
      <main className="p-10 text-center text-red-600">
        {error || "Dashboard could not be loaded"}
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-green-50">
      <nav className="flex items-center justify-between bg-white px-8 py-5 shadow-sm">
        <h1 className="text-2xl font-bold text-green-800">EDUVEDA</h1>

        <button
          onClick={logout}
          className="rounded-lg bg-green-700 px-5 py-2 text-white hover:bg-green-800"
        >
          Logout
        </button>
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="text-3xl font-bold text-gray-800">
          Welcome, {dashboard.student.fullName}!
        </h2>

        <p className="mt-2 text-gray-600">
          Class {dashboard.student.classLevel} · {dashboard.student.email}
        </p>

        <div className="mt-6">
  <Link
    href="/student/questions"
    className="inline-block rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800 transition"
  >
    + Ask a Question
  </Link>
</div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-gray-500">Total Questions</p>
            <h3 className="mt-2 text-3xl font-bold text-green-700">
              {dashboard.statistics.totalQuestions}
            </h3>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-gray-500">Solved Questions</p>
            <h3 className="mt-2 text-3xl font-bold text-green-700">
              {dashboard.statistics.solvedQuestions}
            </h3>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-gray-500">Pending Questions</p>
            <h3 className="mt-2 text-3xl font-bold text-green-700">
              {dashboard.statistics.pendingQuestions}
            </h3>
          </div>
        </div>

        <div className="mt-10 rounded-xl bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800">
            Recent Questions
          </h3>

          {dashboard.recentQuestions.length === 0 ? (
            <p className="mt-4 text-gray-500">
              You haven't submitted any questions yet.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {dashboard.recentQuestions.map((question) => (
                <div
                  key={question._id}
                  className="rounded-lg border border-green-100 p-4"
                >
                  <p className="font-medium text-gray-800">
                    {question.questionText || "Image-based question"}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Status: {question.status}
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
