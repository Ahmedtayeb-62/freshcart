"use client"

import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calendar, MapPin, CreditCard, Truck } from "lucide-react"

interface OrderItem {
  _id: string
  count: number
  price: number
  product: {
    _id: string
    title: string
    imageCover: string
    category?: { name: string }
    brand?: { name: string }
  }
}

interface Order {
  _id: string
  createdAt: string
  totalOrderPrice: number
  paymentMethodType: string
  isDelivered: boolean
  isPaid: boolean
  shippingAddress: {
    details: string
    city: string
    phone: string
  }
  cartItems: OrderItem[]
}

interface OrderCardProps {
  order: Order
}

export function OrderCard({ order }: OrderCardProps) {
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
    <Card className="overflow-hidden">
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
            {order.cartItems.map((item) => (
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
  )
}
