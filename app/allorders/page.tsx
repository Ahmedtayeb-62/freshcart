"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { CheckCircle } from "lucide-react"

export default function AllOrdersPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md mx-auto text-center p-8 bg-white rounded-lg shadow-lg">
          <div className="bg-green-600 rounded-full w-32 h-32 mx-auto flex items-center justify-center mb-5">
            <CheckCircle className="mx-auto text-8xl text-center text-white" />
          </div>
          <h5 className="text-2xl font-bold text-gray-800 mb-4">Payment Complete</h5>
          <p className="text-xs text-gray-500/70 mb-1">You will be contacted within 48 to 72 hours.</p>
          <p className="font-normal text-gray-700 dark:text-gray-400 w-full">
            Your order is on its way and will be delivered soon. Thank you for shopping with us!
          </p>
        </div>
      </div>
    </ProtectedRoute>
  )
}
