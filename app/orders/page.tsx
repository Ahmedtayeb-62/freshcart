"use client"

import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Package, Calendar, MapPin, CreditCard, Truck, ArrowLeft } from "lucide-react"
import { OrdersProtectedRoute } from "@/components/auth/orders-protected-route"
import { ProtectedRoute } from "@/components/auth/protected-route"
import Link from "next/link"

async function fetchOrders() {
  const token = localStorage.getItem("token")
  if (!token) throw new Error("No token found")

  const { data } = await axios.get("https://ecommerce.routemisr.com/api/v1/orders/", {
    headers: { token },
  })
  return data.data
}

export default function OrdersPage() {
  const {
    data: orders,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["orders"],
    queryFn: fetchOrders,
  })

  if (isLoading) {
    return (
      <ProtectedRoute>
        <OrdersProtectedRoute>
          <div className="container mx-auto px-4 py-8">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-gray-200 rounded w-1/4" />
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-48 bg-gray-200 rounded" />
              ))}
            </div>
          </div>
        </OrdersProtectedRoute>
      </ProtectedRoute>
    )
  }

  if (isError) {
    return (
      <ProtectedRoute>
        <OrdersProtectedRoute>
          <div className="container mx-auto px-4 py-8">
            <div className="text-center text-red-600 font-bold text-xl">
              {error instanceof Error ? error.message : "Failed to load orders"}
            </div>
          </div>
        </OrdersProtectedRoute>
      </ProtectedRoute>
    )
  }

  if (!orders || orders.length === 0) {
    return (
      <ProtectedRoute>
        <OrdersProtectedRoute>
          <div className="container mx-auto px-4 py-8">
            <div className="text-center py-16">
              <Package className="h-24 w-24 mx-auto text-gray-400 mb-6" />
              <h2 className="text-2xl font-bold mb-4">No orders yet</h2>
              <p className="text-muted-foreground mb-8">You haven't placed any orders yet. Start shopping!</p>
              <Link href="/products">
                <Button size="lg">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Start Shopping
                </Button>
              </Link>
            </div>
          </div>
        </OrdersProtectedRoute>
      </ProtectedRoute>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "shipped":
        return "bg-blue-100 text-blue-800"
      case "processing":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPaymentMethodIcon = (method: string) => {
    return method === "cash" ? <Truck className="h-4 w-4" /> : <CreditCard className="h-4 w-4" />
  }

  return (
    <ProtectedRoute>
      <OrdersProtectedRoute>
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <h1 className="text-3xl font-bold">My Orders</h1>
            <Badge variant="secondary">{orders.length} orders</Badge>
          </div>

          <div className="space-y-6">
            {orders.map((order: any) => (
              <Card key={order._id} className="overflow-hidden">
                <CardHeader className="bg-gray-50">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <CardTitle className="text-lg">Order #{order._id.slice(-8)}</CardTitle>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={getStatusColor(order.isDelivered ? "delivered" : "processing")}>
                        {order.isDelivered ? "Delivered" : "Processing"}
                      </Badge>
                      <div className="text-right">
                        <p className="font-bold text-lg">{order.totalOrderPrice} EGP</p>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          {getPaymentMethodIcon(order.paymentMethodType)}
                          <span className="capitalize">{order.paymentMethodType}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  {/* Shipping Address */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">Shipping Address</span>
                    </div>
                    <div className="text-sm text-muted-foreground ml-6">
                      <p>{order.shippingAddress.details}</p>
                      <p>{order.shippingAddress.city}</p>
                      <p>Phone: {order.shippingAddress.phone}</p>
                    </div>
                  </div>

                  <Separator className="my-4" />

                  {/* Order Items */}
                  <div>
                    <h4 className="font-medium mb-4">Items ({order.cartItems.length})</h4>
                    <div className="space-y-4">
                      {order.cartItems.map((item: any) => (
                        <div key={item._id} className="flex gap-4">
                          <div className="relative w-16 h-16 flex-shrink-0">
                            <Image
                              src={item.product.imageCover || "/placeholder.svg"}
                              alt={item.product.title}
                              fill
                              className="object-cover rounded"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-medium line-clamp-2 text-sm">{item.product.title}</h5>
                            <p className="text-sm text-muted-foreground">
                              {item.product.category?.name} • {item.product.brand?.name}
                            </p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-sm">Qty: {item.count}</span>
                              <span className="font-medium">{item.price} EGP</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator className="my-4" />

                  {/* Order Summary */}
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-muted-foreground">
                      {order.isPaid ? (
                        <span className="text-green-600 font-medium">✓ Paid</span>
                      ) : (
                        <span className="text-yellow-600 font-medium">⏳ Payment Pending</span>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Total Amount</p>
                      <p className="font-bold text-lg">{order.totalOrderPrice} EGP</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {orders.length > 0 && (
            <div className="mt-8 text-center">
              <p className="text-muted-foreground mb-4">Need help with an order?</p>
              <Link href="/products">
                <Button variant="outline">Continue Shopping</Button>
              </Link>
            </div>
          )}
        </div>
      </OrdersProtectedRoute>
    </ProtectedRoute>
  )
}
