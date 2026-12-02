"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/dashboard",
    });

    // Loud, so it can never be hidden again
    console.log("SIGNIN RESULT:", JSON.stringify(result, null, 2));

    setLoading(false);

    if (result?.error) {
      setError(result.error.message || `Login failed (${result.error.code || "unknown"})`);
      return;
    }

    // Verify the session actually persisted before navigating (catches cookie issues)
    const check = await authClient.getSession();
    console.log("SESSION CHECK:", JSON.stringify(check, null, 2));

    if (!check?.data?.session) {
      setError("Login succeeded but session cookie was not saved. This is a cookie/domain issue.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-primary">WESTTRON Admin</h1>
          <p className="text-gray-500 mt-2">Sign in to manage content</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              required
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              required
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className="text-red-600 text-sm bg-red-50 p-2 rounded">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-blue-800 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : "Sign In"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-4">
          Default Admin: admin@westtron-engineering.com.ng
        </p>
      </div>
    </div>
  );
}