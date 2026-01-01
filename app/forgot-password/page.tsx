"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSent(true);
        toast.success("Check your email (or server console)!");
      } else {
        toast.error("Failed to send link");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7EFE7] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-2xl font-bold text-[#1B3A4B] mb-4">
          Reset Password
        </h1>

        {!sent ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-[#2E5A74]">
              Enter your email to receive a reset link.
            </p>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300"
              placeholder="name@example.com"
            />
            <button
              disabled={loading}
              className="w-full bg-[#1B3A4B] text-white py-3 rounded-xl font-bold hover:bg-[#2E5A74]"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        ) : (
          <div className="text-center">
            <p className="text-green-600 mb-4">Link sent! Check your inbox.</p>
            <p className="text-sm text-gray-500">
              (Since this is dev, check your VS Code terminal)
            </p>
          </div>
        )}

        <div className="mt-6 text-center">
          <Link href="/login" className="text-sm text-[#1B3A4B] font-bold">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
