"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/contexts/cart-context"
import { Loader2 } from "lucide-react"

interface CartProtectedRouteProps {
  children: React.ReactNode
}

export function CartProtectedRoute({ children }: CartProtectedRouteProps) {
  const { cartCount, isLoading } = useCart()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && cartCount === 0) {
      router.push("/cart")
    }
  }, [cartCount, isLoading, router])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (cartCount === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return <>{children}</>
}
