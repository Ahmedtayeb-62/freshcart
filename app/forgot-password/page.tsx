"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/contexts/user-context"
import { AiOutlineLoading } from "react-icons/ai"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [resetCode, setResetCode] = useState("")
  const [step, setStep] = useState(1) // 1: enter email, 2: enter reset code
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [toasts, setToasts] = useState<
    Array<{ id: number; message: string; type: "success" | "error"; visible: boolean }>
  >([])

  const router = useRouter()
  const { forgotPassword, verifyResetCode } = useUser()

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const addToast = (message: string, type: "success" | "error") => {
    const id = new Date().getTime()
    setToasts((prevToasts) => [...prevToasts, { id, message, type, visible: true }])

    // Hide toast after 4 seconds
    setTimeout(() => {
      setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id))
    }, 4000)
  }

  const removeToast = (id: number) => {
    setToasts((prevToasts) => prevToasts.map((toast) => (toast.id === id ? { ...toast, visible: false } : toast)))
  }

  const handleSendEmail = async () => {
    if (!email) {
      addToast("Please enter your email.", "error")
      return
    }
    if (!validateEmail(email)) {
      addToast("Invalid email format.", "error")
      return
    }

    setError("")
    setLoading(true)

    try {
      await forgotPassword(email)
      setStep(2)
      addToast("Email sent successfully! Please check your inbox.", "success")
    } catch (error) {
      addToast("Failed to send email. Please try again.", "error")
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyCode = async () => {
    if (!resetCode) {
      addToast("Please enter the reset code.", "error")
      return
    }

    setError("")
    setLoading(true)

    try {
      await verifyResetCode(resetCode)
      addToast("Reset code verified successfully!", "success")
      // Navigate to reset password page
      router.push("/reset-password")
    } catch (error) {
      addToast("Invalid reset code. Please try again.", "error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            {step === 1 ? "Please Enter Your Email" : "Enter the Reset Code"}
          </h2>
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
          <div className="relative">
            {step === 1 ? (
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#4FA74F] peer"
                placeholder=" "
              />
            ) : (
              <input
                type="text"
                id="resetCode"
                value={resetCode}
                onChange={(e) => setResetCode(e.target.value)}
                className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#4FA74F] peer"
                placeholder=" "
              />
            )}

            <label
              htmlFor={step === 1 ? "email" : "resetCode"}
              className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#4FA74F] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1"
            >
              {step === 1 ? "Email" : "Reset Code"}
            </label>

            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>

          <button
            type="button"
            onClick={step === 1 ? handleSendEmail : handleVerifyCode}
            disabled={loading}
            className="w-full text-[#198754] hover:text-white border border-[#198754] hover:bg-[#198754] focus:ring-4 focus:outline-none focus:ring-[#198754] font-medium rounded-lg text-sm px-5 py-2.5 text-center duration-300 disabled:opacity-50"
          >
            {step === 1 ? "Send Reset Code" : "Verify Code"}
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
