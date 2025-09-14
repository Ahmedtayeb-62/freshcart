"use client"

import { useWishlist } from "@/contexts/wishlist-context"
import { Badge } from "@/components/ui/badge"

export function WishlistCounter() {
  const { wishlistCount } = useWishlist()

  if (wishlistCount === 0) return null

  return (
    <Badge
      variant="destructive"
      className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
    >
      {wishlistCount > 99 ? "99+" : wishlistCount}
    </Badge>
  )
}
