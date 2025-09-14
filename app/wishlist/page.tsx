"use client"

import { useWishlist } from "@/contexts/wishlist-context"
import { useCart } from "@/contexts/cart-context"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, ArrowLeft, Trash2 } from "lucide-react"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { useState } from "react"

export default function WishlistPage() {
  const { wishlistItems, wishlistCount, removeFromWishlist, isLoading: wishlistLoading } = useWishlist()
  const { addProductToCart, isLoading: cartLoading } = useCart()
  const [addingToCart, setAddingToCart] = useState<string | null>(null)

  const handleAddToCart = async (productId: string) => {
    setAddingToCart(productId)
    try {
      await addProductToCart(productId)
    } catch (error) {
      console.error("Failed to add to cart:", error)
    } finally {
      setAddingToCart(null)
    }
  }

  const handleRemoveFromWishlist = async (productId: string) => {
    try {
      await removeFromWishlist(productId)
    } catch (error) {
      console.error("Failed to remove from wishlist:", error)
    }
  }

  if (wishlistLoading) {
    return (
      <ProtectedRoute>
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/4" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-lg aspect-[3/4]" />
              ))}
            </div>
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  if (wishlistCount === 0) {
    return (
      <ProtectedRoute>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-16">
            <Heart className="h-24 w-24 mx-auto text-gray-400 mb-6" />
            <h2 className="text-2xl font-bold mb-4">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-8">Save items you love to your wishlist and shop them later.</p>
            <Link href="/products">
              <Button size="lg">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/products">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continue Shopping
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">My Wishlist</h1>
          <Badge variant="secondary">{wishlistCount} items</Badge>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {wishlistItems.map((item) => (
            <Card key={item._id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className="relative">
                <Link href={`/products/${item._id}`}>
                  <div className="aspect-square overflow-hidden">
                    <Image
                      src={item.imageCover || "/placeholder.svg"}
                      alt={item.title}
                      width={300}
                      height={300}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </Link>

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-8 w-8 rounded-full bg-white/80 hover:bg-white text-red-500"
                  onClick={() => handleRemoveFromWishlist(item._id)}
                  disabled={wishlistLoading}
                >
                  <Heart className="h-4 w-4 fill-current" />
                </Button>
              </div>

              <CardContent className="p-4">
                <div className="space-y-2">
                  <Link href={`/products/${item._id}`}>
                    <h3 className="font-semibold line-clamp-2 text-sm hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                  </Link>

                  <div className="flex items-center justify-between">
                    <span className="font-bold text-lg">{item.price} EGP</span>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleAddToCart(item._id)}
                      disabled={addingToCart === item._id || cartLoading}
                      className="flex-1"
                      size="sm"
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      {addingToCart === item._id ? "Adding..." : "Add to Cart"}
                    </Button>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRemoveFromWishlist(item._id)}
                      disabled={wishlistLoading}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {wishlistCount > 0 && (
          <div className="mt-8 text-center">
            <p className="text-muted-foreground mb-4">Found something you like? Add it to your cart!</p>
            <Link href="/products">
              <Button variant="outline">Continue Shopping</Button>
            </Link>
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}
