import Link from "next/link";

const features = [
  {
    title: "Question Upload",
    description:
      "Upload an image of your mathematics question or enter it manually.",
  },
  {
    title: "AI-Powered Solutions",
    description:
      "Understand mathematical problems through clear, step-by-step explanations.",
  },
  {
    title: "Solution History",
    description:
      "Revisit your previous questions and solutions for revision.",
  },
];

const steps = [
  {
    title: "Create an Account",
    description: "Register as a student to begin your learning journey.",
  },
  {
    title: "Submit a Question",
    description: "Type your question or upload an image for recognition.",
  },
  {
    title: "Understand the Solution",
    description: "Review the AI-generated steps and learn the method.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-green-50 text-gray-900">
      <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-green-100 bg-white px-6 py-5 md:px-12">
        <h1 className="text-2xl font-bold text-green-800">
          EDUVEDA
        </h1>

        <div className="flex items-center gap-4">
          <Link
            href="/student/login"
            className="font-semibold text-green-700 hover:text-green-900"
          >
            Student Login
          </Link>

          <Link
            href="/admin/login"
            className="text-sm text-gray-600 hover:text-green-700"
          >
            Admin Login
          </Link>
        </div>
      </nav>

      <section className="flex flex-col items-center px-6 py-20 text-center md:py-28">
        <p className="mb-4 text-sm font-semibold tracking-widest text-green-700">
          YOUR AI-POWERED MATHEMATICS LEARNING PLATFORM
        </p>

        <h2 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
          Understand Mathematics,
          <span className="text-green-700">
            {" "}One Step at a Time.
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg text-gray-600">
          Upload your questions, review recognised
          mathematical expressions, and learn through
          personalised, step-by-step AI explanations.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/student/register"
            className="rounded-lg bg-green-700 px-8 py-3 font-semibold text-white transition hover:bg-green-800"
          >
            Get Started
          </Link>

          <Link
            href="/student/login"
            className="rounded-lg border border-green-700 px-8 py-3 font-semibold text-green-700 transition hover:bg-green-100"
          >
            Student Login
          </Link>
        </div>
      </section>

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-green-800">
            What EduVeda Offers
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-green-100 bg-green-50 p-6 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-green-800">
                  {feature.title}
                </h3>

                <p className="mt-3 text-gray-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-green-800">
            How It Works
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-green-100 bg-white p-6 text-center"
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-700 font-bold text-white">
                  {index + 1}
                </div>

                <h3 className="mt-4 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-2 text-gray-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-green-100 bg-white px-6 py-6 text-center text-sm text-gray-500">
        &copy; 2026 EDUVEDA. All rights reserved.
      </footer>
    </main>
  );
}