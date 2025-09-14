"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import axios from "axios"

interface CartItem {
  count: number
  _id: string
  product: {
    _id: string
    title: string
    imageCover: string
    price: number
  }
  price: number
}

interface CartContextType {
  cartItems: CartItem[]
  cartCount: number
  cartId: string | null
  totalPrice: number
  isLoading: boolean
  error: string | null
  addProductToCart: (productId: string) => Promise<any>
  removeProductFromCart: (productId: string) => Promise<any>
  updateProductQuantity: (productId: string, count: number) => Promise<any>
  clearCart: () => Promise<any>
  fetchCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartContextProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [cartCount, setCartCount] = useState(0)
  const [cartId, setCartId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.count, 0)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
      fetchCart()
    }
  }, [])

  const fetchCart = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const token = localStorage.getItem("token")
      if (!token) return

      const response = await axios.get("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: { token },
      })

      if (response.data.status === "success") {
        setCartItems(response.data.data.products)
        setCartCount(response.data.numOfCartItems)
        setCartId(response.data.data._id)
      }
    } catch (error: any) {
      setError("Failed to fetch cart data")
      setCartItems([])
      setCartCount(0)
    } finally {
      setIsLoading(false)
    }
  }

  const addProductToCart = async (productId: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const token = localStorage.getItem("token")
      if (!token) throw new Error("Please login first")

      const response = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { productId },
        { headers: { token } },
      )

      if (response.data.status === "success") {
        await fetchCart()
        return response.data
      }
      throw new Error(response.data.message || "Failed to add product")
    } catch (error: any) {
      setError(error.message || "Failed to add product to cart")
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const removeProductFromCart = async (productId: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const token = localStorage.getItem("token")
      if (!token) throw new Error("Please login first")

      const response = await axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
        headers: { token },
      })

      if (response.data.status === "success") {
        await fetchCart()
        return response.data
      }
      throw new Error("Failed to remove product")
    } catch (error: any) {
      setError("Failed to remove product from cart")
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const updateProductQuantity = async (productId: string, count: number) => {
    setIsLoading(true)
    setError(null)
    try {
      const token = localStorage.getItem("token")
      if (!token) throw new Error("Please login first")

      const response = await axios.put(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { count },
        { headers: { token } },
      )

      if (response.data.status === "success") {
        await fetchCart()
        return response.data
      }
      throw new Error("Failed to update quantity")
    } catch (error: any) {
      setError("Failed to update product quantity")
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const clearCart = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const token = localStorage.getItem("token")
      if (!token) throw new Error("Please login first")

      const response = await axios.delete("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: { token },
      })

      if (response.data.message === "success") {
        setCartItems([])
        setCartCount(0)
        setCartId(null)
        return response.data
      }
      throw new Error("Failed to clear cart")
    } catch (error: any) {
      setError("Failed to clear cart")
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const value = {
    cartItems,
    cartCount,
    cartId,
    totalPrice,
    isLoading,
    error,
    addProductToCart,
    removeProductFromCart,
    updateProductQuantity,
    clearCart,
    fetchCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartContextProvider")
  }
  return context
}

export { CartContext }
