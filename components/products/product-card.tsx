"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useCart } from "@/contexts/cart-context"
import { useWishlist } from "@/contexts/wishlist-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface Product {
  _id: string
  title: string
  imageCover: string
  price: number
  priceAfterDiscount?: number
  ratingsAverage: number
  category: {
    name: string
  }
  brand: {
    name: string
  }
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addProductToCart, isLoading: cartLoading } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist, isLoading: wishlistLoading } = useWishlist()
  const [isAddingToCart, setIsAddingToCart] = useState(false)

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsAddingToCart(true)
    try {
      await addProductToCart(product._id)
    } catch (error) {
      console.error("Failed to add to cart:", error)
    } finally {
      setIsAddingToCart(false)
    }
  }

  const handleWishlistToggle = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      if (isInWishlist(product._id)) {
        await removeFromWishlist(product._id)
      } else {
        await addToWishlist(product._id)
      }
    } catch (error) {
      console.error("Failed to update wishlist:", error)
    }
  }

  const discountPercentage = product.priceAfterDiscount
    ? Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)
    : 0

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <Link href={`/products/${product._id}`}>
        <div className="relative">
          <div className="aspect-square overflow-hidden">
            <Image
              src={product.imageCover || "/placeholder.svg"}
              alt={product.title}
              width={300}
              height={300}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          {discountPercentage > 0 && (
            <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">-{discountPercentage}%</Badge>
          )}

          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "absolute top-2 right-2 h-8 w-8 rounded-full bg-white/80 hover:bg-white",
              isInWishlist(product._id) && "text-red-500",
            )}
            onClick={handleWishlistToggle}
            disabled={wishlistLoading}
          >
            <Heart className={cn("h-4 w-4", isInWishlist(product._id) && "fill-current")} />
          </Button>
        </div>

        <CardContent className="p-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{product.category.name}</p>
            <h3 className="font-semibold line-clamp-2 text-sm">{product.title}</h3>

            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm text-muted-foreground">{product.ratingsAverage}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {product.priceAfterDiscount ? (
                  <>
                    <span className="font-bold text-green-600">{product.priceAfterDiscount} EGP</span>
                    <span className="text-sm text-muted-foreground line-through">{product.price} EGP</span>
                  </>
                ) : (
                  <span className="font-bold">{product.price} EGP</span>
                )}
              </div>
            </div>

            <Button
              onClick={handleAddToCart}
              disabled={isAddingToCart || cartLoading}
              className="w-full mt-2"
              size="sm"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              {isAddingToCart ? "Adding..." : "Add to Cart"}
            </Button>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
