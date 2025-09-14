"use client"

import type React from "react"

import { useState } from "react"
import { useWishlist } from "@/contexts/wishlist-context"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import { cn } from "@/lib/utils"

interface WishlistButtonProps {
  productId: string
  className?: string
  size?: "default" | "sm" | "lg" | "icon"
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
}

export function WishlistButton({ productId, className, size = "icon", variant = "ghost" }: WishlistButtonProps) {
  const { addToWishlist, removeFromWishlist, isInWishlist, isLoading } = useWishlist()
  const [isToggling, setIsToggling] = useState(false)

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsToggling(true)

    try {
      if (isInWishlist(productId)) {
        await removeFromWishlist(productId)
      } else {
        await addToWishlist(productId)
      }
    } catch (error) {
      console.error("Failed to update wishlist:", error)
    } finally {
      setIsToggling(false)
    }
  }

  const inWishlist = isInWishlist(productId)

  return (
    <Button
      variant={variant}
      size={size}
      className={cn("transition-colors", inWishlist && "text-red-500 hover:text-red-600", className)}
      onClick={handleToggle}
      disabled={isLoading || isToggling}
    >
      <Heart className={cn("h-4 w-4", inWishlist && "fill-current")} />
      {size !== "icon" && <span className="ml-2">{inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}</span>}
    </Button>
  )
}
