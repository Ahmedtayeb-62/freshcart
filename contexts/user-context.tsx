"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import axios from "axios"

interface User {
  name: string
  email: string
  role: string
}

interface UserContextType {
  user: User | null
  token: string | null
  isLogin: boolean
  setToken: (token: string | null) => void
  login: (email: string, password: string) => Promise<any>
  register: (userData: any) => Promise<any>
  logout: () => void
  forgotPassword: (email: string) => Promise<any>
  resetPassword: (email: string, newPassword: string) => Promise<any>
  verifyResetCode: (resetCode: string) => Promise<any>
  isLoading: boolean
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserContextProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setTokenState] = useState<string | null>(null)
  const [isLogin, setIsLogin] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initializeAuth = () => {
      try {
        const savedToken = localStorage.getItem("token")
        console.log("Initializing auth, saved token:", savedToken ? "exists" : "none")

        if (savedToken) {
          setTokenState(savedToken)
          setIsLogin(true)
          console.log("User authenticated from localStorage")
        } else {
          setTokenState(null)
          setIsLogin(false)
          console.log("No saved token found")
        }
      } catch (error) {
        console.error("Error accessing localStorage:", error)
        setTokenState(null)
        setIsLogin(false)
      } finally {
        setIsLoading(false)
        console.log("Auth initialization complete")
      }
    }

    // Initialize auth on mount
    initializeAuth()

    // Listen for storage changes from other tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "token") {
        console.log("Token changed in another tab")
        initializeAuth()
      }
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const setToken = (newToken: string | null) => {
    console.log("Setting token:", newToken ? "new token" : "null")

    setTokenState(newToken)

    if (newToken === null) {
      localStorage.removeItem("token")
      setIsLogin(false)
      setUser(null)
      console.log("Token removed, user logged out")
    } else {
      localStorage.setItem("token", newToken)
      setIsLogin(true)
      console.log("Token saved to localStorage")
    }
  }

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      const response = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin", {
        email,
        password,
      })

      if (response.data.message === "success") {
        const { token, user } = response.data
        setToken(token)
        setUser(user)
        console.log("Login successful, token saved")
        return response.data
      }
      throw new Error(response.data.message || "Login failed")
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Login failed")
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (userData: any) => {
    setIsLoading(true)
    try {
      const response = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup", userData)

      if (response.data.message === "success") {
        return response.data
      }
      throw new Error(response.data.message || "Registration failed")
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Registration failed")
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    console.log("Logging out user")
    setUser(null)
    setToken(null)
  }

  const forgotPassword = async (email: string) => {
    setIsLoading(true)
    try {
      const response = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords", {
        email,
      })
      return response.data
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Failed to send reset email")
    } finally {
      setIsLoading(false)
    }
  }

  const verifyResetCode = async (resetCode: string) => {
    setIsLoading(true)
    try {
      const response = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode", {
        resetCode,
      })
      return response.data
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Invalid reset code")
    } finally {
      setIsLoading(false)
    }
  }

  const resetPassword = async (email: string, newPassword: string) => {
    setIsLoading(true)
    try {
      const response = await axios.put("https://ecommerce.routemisr.com/api/v1/auth/resetPassword", {
        email,
        newPassword,
      })
      return response.data
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Failed to reset password")
    } finally {
      setIsLoading(false)
    }
  }

  const value = {
    user,
    token,
    isLogin,
    setToken,
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
    verifyResetCode,
    isLoading,
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUser must be used within a UserContextProvider")
  }
  return context
}

export { UserContext }
