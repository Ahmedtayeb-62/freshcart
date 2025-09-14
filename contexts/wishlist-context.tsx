"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import axios from "axios"

interface WishlistItem {
  _id: string
  title: string
  imageCover: string
  price: number
}

interface WishlistContextType {
  wishlistItems: WishlistItem[]
  wishlistCount: number
  isLoading: boolean
  error: string | null
  addToWishlist: (productId: string) => Promise<any>
  removeFromWishlist: (productId: string) => Promise<any>
  fetchWishlist: () => Promise<void>
  isInWishlist: (productId: string) => boolean
  toggleWishlist: (productId: string) => Promise<any>
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const wishlistCount = wishlistItems.length

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
      fetchWishlist()
    }
  }, [])

  const fetchWishlist = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const token = localStorage.getItem("token")
      if (!token) return

      const response = await axios.get("https://ecommerce.routemisr.com/api/v1/wishlist", {
        headers: { token },
      })

      if (response.data.status === "success") {
        setWishlistItems(response.data.data)
      }
    } catch (error: any) {
      setError("Failed to fetch wishlist")
      setWishlistItems([])
    } finally {
      setIsLoading(false)
    }
  }

  const addToWishlist = async (productId: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const token = localStorage.getItem("token")
      if (!token) throw new Error("Please login first")

      const response = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/wishlist",
        { productId },
        { headers: { token } },
      )

      if (response.data.status === "success") {
        await fetchWishlist()
        return response.data
      }
      throw new Error("Failed to add to wishlist")
    } catch (error: any) {
      setError("Failed to add to wishlist")
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const removeFromWishlist = async (productId: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const token = localStorage.getItem("token")
      if (!token) throw new Error("Please login first")

      const response = await axios.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
        headers: { token },
      })

      if (response.data.status === "success") {
        await fetchWishlist()
        return response.data
      }
      throw new Error("Failed to remove from wishlist")
    } catch (error: any) {
      setError("Failed to remove from wishlist")
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const isInWishlist = (productId: string) => {
    return wishlistItems.some((item) => item._id === productId)
  }

  const toggleWishlist = async (productId: string) => {
    const token = localStorage.getItem("token")
    if (!token) return

    try {
      if (isInWishlist(productId)) {
        const response = await axios.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
          headers: { token },
        })
        if (response.status === 200) {
          await fetchWishlist()
          setError(null)
        }
      } else {
        const response = await axios.post(
          "https://ecommerce.routemisr.com/api/v1/wishlist",
          { productId },
          {
            headers: { token },
          },
        )
        if (response.data.status === "success") {
          await fetchWishlist()
          setError(null)
        }
      }
    } catch (error: any) {
      setError(error.response?.data?.message || "Error updating wishlist")
    }
  }

  const value = {
    wishlistItems,
    wishlistCount,
    isLoading,
    error,
    addToWishlist,
    removeFromWishlist,
    fetchWishlist,
    isInWishlist,
    toggleWishlist,
  }

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return context
}

export { WishlistContext }
