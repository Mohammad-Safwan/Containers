"use client";

import { FormEvent, useState } from "react";
import { auth, googleProvider, microsoftProvider } from "@/firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useSignInWithEmailAndPassword } from "react-firebase-hooks/auth";
import { FaGoogle, FaMicrosoft } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FiLogIn } from "react-icons/fi";
import { ImSpinner8 } from "react-icons/im";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [signInWithEmailAndPassword, , loading, error] =
    useSignInWithEmailAndPassword(auth);

  const handleEmailLogin = async (e: FormEvent) => {
    e.preventDefault();
    await signInWithEmailAndPassword(email, password);
  };

  const handleGoogleLogin = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const handleMicrosoftLogin = async () => {
    await signInWithPopup(auth, microsoftProvider);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/20">
        <h1 className="text-3xl font-bold text-white text-center mb-2">
          Oil & Containers Analytics
        </h1>
        <p className="text-gray-300 text-center mb-6">
          Sign in to access your dashboard
        </p>

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div>
            <label className="text-sm text-gray-200">Email</label>
            <div className="flex items-center mt-1 bg-white/5 rounded-lg px-3 py-2">
              <MdEmail className="text-gray-400 w-5 h-5 mr-2" />
              <input
                type="email"
                className="bg-transparent flex-1 outline-none text-white placeholder-gray-400"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-200">Password</label>
            <div className="flex items-center mt-1 bg-white/5 rounded-lg px-3 py-2">
              <RiLockPasswordFill className="text-gray-400 w-5 h-5 mr-2" />
              <input
                type="password"
                className="bg-transparent flex-1 outline-none text-white placeholder-gray-400"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {error && <p className="text-red-400 text-sm">{error.message}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center gap-2 bg-amber-500 hover:bg-amber-600 transition-colors text-white py-2 rounded-lg font-medium"
          >
            {loading ? (
              <ImSpinner8 className="animate-spin w-5 h-5" />
            ) : (
              <FiLogIn className="w-5 h-5" />
            )}
            Sign in
          </button>
        </form>

        <div className="mt-6">
          <div className="flex items-center gap-2">
            <div className="h-px flex-1 bg-gray-500/30"></div>
            <span className="text-gray-300 text-sm">OR</span>
            <div className="h-px flex-1 bg-gray-500/30"></div>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            <button
              onClick={handleGoogleLogin}
              className="flex items-center justify-center gap-2 w-full bg-white text-gray-800 rounded-lg py-2 font-medium hover:bg-gray-100 transition"
            >
              <FaGoogle className="w-5 h-5" />
              Sign in with Google
            </button>

            <button
              onClick={handleMicrosoftLogin}
              className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white rounded-lg py-2 font-medium hover:bg-blue-700 transition"
            >
              <FaMicrosoft className="w-5 h-5" />
              Sign in with Microsoft
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
