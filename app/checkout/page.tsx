"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/contexts/cart-context"
import axios from "axios"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, CreditCard, Truck } from "lucide-react"
import { CartProtectedRoute } from "@/components/auth/cart-protected-route"
import { ProtectedRoute } from "@/components/auth/protected-route"

export default function CheckoutPage() {
  const { cartItems, cartCount, totalPrice, cartId, clearCart } = useCart()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const [shippingAddress, setShippingAddress] = useState({
    details: "",
    phone: "",
    city: "",
  })

  const egyptianCities = [
    "Cairo",
    "Alexandria",
    "Giza",
    "Shubra El Kheima",
    "Port Said",
    "Suez",
    "Luxor",
    "Mansoura",
    "El-Mahalla El-Kubra",
    "Tanta",
    "Asyut",
    "Ismailia",
    "Faiyum",
    "Zagazig",
    "Aswan",
    "Damietta",
    "Damanhur",
    "Minya",
    "Beni Suef",
    "Qena",
    "Sohag",
    "Hurghada",
    "6th of October City",
    "Shibin El Kom",
    "Banha",
    "Kafr El Sheikh",
    "Arish",
    "10th of Ramadan City",
    "Marsa Matruh",
    "Idku",
    "Bilbeis",
    "Mit Ghamr",
    "Al-Hamidiyya",
    "Desouk",
    "Qalyub",
    "Abu Kabir",
    "Kafr El Dawwar",
    "Girga",
    "Akhmim",
    "Matareya",
  ]

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    if (shippingAddress.details.length < 3) {
      newErrors.details = "Details must be at least 3 characters long."
    }

    if (!/^01[0125][0-9]{8}$/.test(shippingAddress.phone)) {
      newErrors.phone = "Please enter a valid Egyptian phone number."
    }

    if (!shippingAddress.city) {
      newErrors.city = "Please enter a city."
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingAddress((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }))
    }
  }

  const handleCityChange = (value: string) => {
    setShippingAddress((prev) => ({ ...prev, city: value }))
    if (errors.city) {
      setErrors((prev) => ({ ...prev, city: "" }))
    }
  }

  const handleCashOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsLoading(true)
    setError("")

    try {
      const token = localStorage.getItem("token")
      if (!token) throw new Error("Please login first")

      document.cookie = `shippingAddress=${JSON.stringify(shippingAddress)}; expires=${new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString()}; path=/`

      const response = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
        { shippingAddress },
        { headers: { token } },
      )

      if (response.data.status === "success") {
        await clearCart()
        router.push("/orders")
      } else {
        throw new Error("Failed to create order")
      }
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Failed to create order")
    } finally {
      setIsLoading(false)
    }
  }

  const handleOnlinePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsLoading(true)
    setError("")

    try {
      const token = localStorage.getItem("token")
      if (!token) throw new Error("Please login first")

      document.cookie = `shippingAddress=${JSON.stringify(shippingAddress)}; expires=${new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString()}; path=/`

      const response = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${window.location.origin}`,
        { shippingAddress },
        { headers: { token } },
      )

      if (response.data.status === "success") {
        window.location.href = response.data.session.url
      } else {
        throw new Error("Failed to create payment session")
      }
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Failed to create payment session")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = paymentMethod === "cash" ? handleCashOrder : handleOnlinePayment

  return (
    <ProtectedRoute>
      <CartProtectedRoute>
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">Checkout</h1>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Checkout Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Shipping Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                      <Alert variant="destructive">
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="details">Address Details</Label>
                      <Input
                        id="details"
                        name="details"
                        value={shippingAddress.details}
                        onChange={handleInputChange}
                        placeholder="Enter your full address"
                        required
                      />
                      {errors.details && <p className="text-red-500 text-sm mt-1">{errors.details}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={shippingAddress.phone}
                        onChange={handleInputChange}
                        placeholder="Enter your phone number"
                        required
                      />
                      {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="city">Select your city</Label>
                      <Select value={shippingAddress.city} onValueChange={handleCityChange}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a city" />
                        </SelectTrigger>
                        <SelectContent>
                          {egyptianCities.map((city) => (
                            <SelectItem key={city} value={city}>
                              {city}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <Label>Payment Method</Label>
                      <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="cash" id="cash" />
                          <Label htmlFor="cash" className="flex items-center cursor-pointer">
                            <Truck className="h-4 w-4 mr-2" />
                            Cash on Delivery
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="online" id="online" />
                          <Label htmlFor="online" className="flex items-center cursor-pointer">
                            <CreditCard className="h-4 w-4 mr-2" />
                            Online Payment
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-green-500 hover:bg-green-600 duration-200"
                      size="lg"
                      disabled={isLoading}
                    >
                      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {isLoading ? "Processing..." : "Place Order"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {cartItems.map((item) => (
                      <div key={item._id} className="flex justify-between items-center">
                        <div className="flex-1">
                          <p className="font-medium line-clamp-1">{item.product.title}</p>
                          <p className="text-sm text-muted-foreground">Qty: {item.count}</p>
                        </div>
                        <p className="font-medium">{(item.price * item.count).toFixed(2)} EGP</p>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal ({cartCount} items)</span>
                      <span>{totalPrice.toFixed(2)} EGP</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span className="text-green-600">Free</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax</span>
                      <span>0.00 EGP</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{totalPrice.toFixed(2)} EGP</span>
                  </div>

                  {paymentMethod === "cash" && (
                    <div className="bg-blue-50 p-3 rounded-md">
                      <p className="text-sm text-blue-800">
                        <Truck className="h-4 w-4 inline mr-1" />
                        You will pay {totalPrice.toFixed(2)} EGP when your order is delivered.
                      </p>
                    </div>
                  )}

                  {paymentMethod === "online" && (
                    <div className="bg-green-50 p-3 rounded-md">
                      <p className="text-sm text-green-800">
                        <CreditCard className="h-4 w-4 inline mr-1" />
                        You will be redirected to a secure payment page.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </CartProtectedRoute>
    </ProtectedRoute>
  )
}
