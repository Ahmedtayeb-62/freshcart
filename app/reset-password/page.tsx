"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/contexts/user-context"
import { AiOutlineLoading } from "react-icons/ai"

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [toasts, setToasts] = useState<
    Array<{ id: number; message: string; type: "success" | "error"; visible: boolean }>
  >([])

  const router = useRouter()
  const { resetPassword } = useUser()

  const addToast = (message: string, type: "success" | "error") => {
    const id = new Date().getTime()
    setToasts((prevToasts) => [...prevToasts, { id, message, type, visible: true }])

    setTimeout(() => {
      setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id))
    }, 4000)
  }

  const removeToast = (id: number) => {
    setToasts((prevToasts) => prevToasts.map((toast) => (toast.id === id ? { ...toast, visible: false } : toast)))
  }

  const handleResetPassword = async () => {
    if (!email || !newPassword || !confirmPassword) {
      addToast("Please fill in all fields.", "error")
      return
    }

    if (newPassword !== confirmPassword) {
      addToast("Passwords do not match.", "error")
      return
    }

    if (newPassword.length < 6) {
      addToast("Password must be at least 6 characters long.", "error")
      return
    }

    setError("")
    setLoading(true)

    try {
      await resetPassword(email, newPassword)
      addToast("Password reset successfully!", "success")
      setTimeout(() => {
        router.push("/login")
      }, 2000)
    } catch (error) {
      addToast("Failed to reset password. Please try again.", "error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Reset Your Password</h2>
        </div>

        {loading && (
          <div className="fixed inset-0 bg-gray-200/50 flex justify-center items-center z-50">
            <div className="flex flex-col items-center">
              <AiOutlineLoading className="text-8xl text-[#4FA74F] animate-spin mb-3" />
              <h2 className="text-2xl font-semibold">Loading ...</h2>
            </div>
          </div>
        )}

        <div className="mt-8 space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#4FA74F] peer"
                placeholder=" "
              />
              <label
                htmlFor="email"
                className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#4FA74F] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1"
              >
                Email
              </label>
            </div>

            <div className="relative">
              <input
                type="password"
                id="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#4FA74F] peer"
                placeholder=" "
              />
              <label
                htmlFor="newPassword"
                className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#4FA74F] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1"
              >
                New Password
              </label>
            </div>

            <div className="relative">
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#4FA74F] peer"
                placeholder=" "
              />
              <label
                htmlFor="confirmPassword"
                className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#4FA74F] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1"
              >
                Confirm Password
              </label>
            </div>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="button"
            onClick={handleResetPassword}
            disabled={loading}
            className="w-full text-[#198754] hover:text-white border border-[#198754] hover:bg-[#198754] focus:ring-4 focus:outline-none focus:ring-[#198754] font-medium rounded-lg text-sm px-5 py-2.5 text-center duration-300 disabled:opacity-50"
          >
            Reset Password
          </button>

          <div className="text-center">
            <button
              type="button"
              onClick={() => router.push("/login")}
              className="text-sm text-[#4FA74F] hover:underline"
            >
              Back to Login
            </button>
          </div>
        </div>

        {/* Toast Notifications */}
        <div className="fixed top-4 right-4 space-y-4 z-50">
          {toasts.map((toast) => {
            const bgColor = toast.type === "success" ? "bg-green-100" : "bg-red-100"
            const textColor = toast.type === "success" ? "text-green-700" : "text-red-700"
            const icon =
              toast.type === "success" ? (
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 11l3 3L22 4" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 6L6 18M6 6l12 12" />
                </svg>
              )

            return (
              <div
                key={toast.id}
                className={`${bgColor} ${textColor} p-4 rounded-lg shadow-lg transition-all duration-500 ease-in-out transform ${
                  toast.visible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {icon}
                    <p className="ml-2">{toast.message}</p>
                  </div>
                  <button onClick={() => removeToast(toast.id)} className="ml-4 text-gray-400 hover:text-gray-600">
                    ×
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
