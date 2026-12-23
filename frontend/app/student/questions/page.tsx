
"use client";

import { useState } from "react";

export default function StudentQuestions() {
    const [ocrText, setOcrText] = useState("");
const [reviewQuestionId, setReviewQuestionId] = useState("");
  const [questionText, setQuestionText] = useState("");
  const [activeQuestionId, setActiveQuestionId] = useState("");
const [solution, setSolution] = useState<{
  question: string;
  steps: string[];
  answer: number;
} | null>(null);
const [canSolve, setCanSolve] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMessage("");
    setError("");

    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/student/login";
      return;
    }

    if (!questionText.trim() && !image) {
      setError("Please enter a question or upload an image.");
      return;
    }

    if (questionText.trim() && image) {
      setError("Please either type a question or upload an image.");
      return;
    }

    try {
      setLoading(true);

      let response;

      if (image) {
        const formData = new FormData();
        formData.append("image", image);

        response = await fetch(
         `${API_URL}/api/questions/image`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            body: formData,
          }
        );
      } else {
        response = await fetch(
         `${API_URL}/api/questions`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              questionText: questionText.trim(),
            }),
          }
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Question submission failed");
      }

      setActiveQuestionId(data.question._id);
setSolution(null);
setCanSolve(false);

if (image) {
    setOcrText(data.question.extractedText || "");
    setReviewQuestionId(data.question._id);

    setMessage("Image uploaded! Please review the extracted text below.");
} else {
    setCanSolve(true);
    setMessage("Your question has been submitted successfully!");
}

setQuestionText("");
setImage(null);

      const fileInput = document.getElementById(
        "questionImage"
      ) as HTMLInputElement;

      if (fileInput) {
        fileInput.value = "";
      }

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };
  const handleConfirmQuestion = async () => {
  setMessage("");
  setError("");

  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "/student/login";
    return;
  }

  try {
    setLoading(true);

    const response = await fetch(
      `${API_URL}/api/questions/${reviewQuestionId}/confirm`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          confirmedText: ocrText,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Question confirmation failed");
    }

    setMessage("Question confirmed successfully!");

setCanSolve(true);
setReviewQuestionId("");

  } catch (err) {
    setError(
      err instanceof Error ? err.message : "Something went wrong"
    );
  } finally {
    setLoading(false);
  }
};   

const handleSolveQuestion = async () => {
    setMessage("");
    setError("");

    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "/student/login";
        return;
    }

    try {
        setLoading(true);

        const response = await fetch(
            `${API_URL}/api/questions/${activeQuestionId}/solve`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to solve question.");
        }

        setSolution(data.solution);
        setMessage("Your solution is ready!");

    } catch (err) {
        setError(
            err instanceof Error ? err.message : "Something went wrong"
        );
    } finally {
        setLoading(false);
    }
};

  return (
    <main className="min-h-screen bg-green-50 px-6 py-10">
      <div className="mx-auto max-w-3xl">

        <h1 className="text-3xl font-bold text-green-800">
          Ask a Mathematics Question
        </h1>

        <p className="mt-2 text-gray-600">
          Enter your question below. EDUVEDA will help you understand it.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-xl bg-white p-6 shadow-sm"
        >
          <label className="mb-3 block font-semibold text-gray-800">
            Your Question
          </label>

          <textarea
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="Example: Solve x² - 5x + 6 = 0"
            rows={7}
            className="w-full rounded-lg border border-gray-300 p-4 outline-none focus:border-green-600"
          />

          <div className="mt-6">
            <label className="mb-2 block font-semibold text-gray-800">
              Or upload a question image
            </label>

            <input
              id="questionImage"
              type="file"
              accept="image/jpeg,image/png"
              onChange={(e) => {
                const selectedFile = e.target.files?.[0];

                if (!selectedFile) return;

                if (
                  !["image/jpeg", "image/png"].includes(
                    selectedFile.type
                  )
                ) {
                  setError("Only JPG and PNG images are allowed.");
                  setImage(null);
                  e.target.value = "";
                  return;
                }

                if (selectedFile.size > 5 * 1024 * 1024) {
                  setError("Image size must be below 5 MB.");
                  setImage(null);
                  e.target.value = "";
                  return;
                }

                setError("");
                setImage(selectedFile);
              }}
              className="w-full rounded-lg border border-gray-300 p-3"
            />

            {image && (
              <p className="mt-2 text-sm text-green-700">
                Selected: {image.name}
              </p>
            )}
          </div>

          {error && (
            <p className="mt-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {message && (
            <p className="mt-3 text-sm text-green-700">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-5 rounded-lg bg-green-700 px-7 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Question"}
          </button>
        </form>
 {reviewQuestionId && (
    <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">

        <h2 className="text-xl font-bold text-green-800">
            Review Your Question
        </h2>

        <p className="mt-2 text-sm text-gray-600">
            EDUVEDA extracted the following text from your image.
            Check it and correct any mistakes.
        </p>

        <textarea
            value={ocrText}
            onChange={(e) => setOcrText(e.target.value)}
            rows={6}
            className="mt-4 w-full rounded-lg border border-gray-300 p-4 outline-none focus:border-green-600"
        />

        <p className="mt-2 text-sm text-gray-500">
            Question ID: {reviewQuestionId}
        </p>

        <button
  type="button"
  onClick={handleConfirmQuestion}
  disabled={loading || !ocrText.trim()}
  className="mt-5 rounded-lg bg-green-700 px-7 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
>
  {loading ? "Confirming..." : "Confirm Question"}
</button>

    </div>
)}

{activeQuestionId && canSolve && (
    <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">

        <h2 className="text-xl font-bold text-green-800">
            Ready to Solve?
        </h2>

        <p className="mt-2 text-gray-600">
            Your question is ready. Click below to view its step-by-step solution.
        </p>

        <button
            type="button"
            onClick={handleSolveQuestion}
            disabled={loading}
            className="mt-5 rounded-lg bg-blue-700 px-7 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
        >
            {loading ? "Solving..." : "Solve Question"}
        </button>

    </div>
)}

{solution && (
    <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">

        <h2 className="text-2xl font-bold text-green-800">
            Your Step-by-Step Solution
        </h2>

        <p className="mt-4 font-semibold text-gray-800">
            Question: {solution.question}
        </p>

        <h3 className="mt-6 text-lg font-bold text-gray-800">
            Explanation:
        </h3>

        <ol className="mt-3 list-decimal space-y-3 pl-6 text-gray-700">
            {solution.steps.map((step, index) => (
                <li key={index}>
                    {step}
                </li>
            ))}
        </ol>

        <div className="mt-6 rounded-lg bg-green-50 p-4">
            <h3 className="font-bold text-green-800">
                Final Answer
            </h3>

            <p className="mt-2 text-xl font-bold text-green-900">
                x = {solution.answer}
            </p>
        </div>

    </div>
)}
        <button
          onClick={() => window.location.href = "/student/dashboard"}
          className="mt-5 text-green-700 hover:underline"
        >
          ← Back to Dashboard
        </button>

      </div>
    </main>
  );
}
