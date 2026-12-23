
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-green-50 text-gray-900">
      <nav className="flex items-center justify-between border-b border-green-100 bg-white px-8 py-5">
        <h1 className="text-2xl font-bold text-green-800">
          EDUVEDA
        </h1>

        <p className="text-sm text-gray-500">
          Learn. Understand. Improve.
        </p>
      </nav>

      <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 font-semibold text-green-700">
          YOUR PERSONAL MATHEMATICS LEARNING PLATFORM
        </p>

        <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
          Understand Mathematics,
          <span className="text-green-700">
            {" "}One Step at a Time.
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-lg text-gray-600">
          Upload your questions, understand step-by-step solutions,
          and improve your mathematical skills with EDUVEDA.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/student/login"
            className="rounded-lg bg-green-700 px-8 py-3 font-semibold text-white transition hover:bg-green-800"
          >
            Student Login
          </Link>

          <Link
            href="/admin/login"
            className="rounded-lg border border-green-700 px-8 py-3 font-semibold text-green-700 transition hover:bg-green-100"
          >
            Admin Login
          </Link>
        </div>
      </section>

      <footer className="border-t border-green-100 bg-white py-5 text-center text-sm text-gray-500">
        © 2026 EDUVEDA. All rights reserved.
      </footer>
    </main>
  );
}
