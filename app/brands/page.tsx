"use client"

import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { ProtectedRoute } from "@/components/auth/protected-route"

async function fetchBrands() {
  const { data } = await axios.get("https://ecommerce.routemisr.com/api/v1/brands")
  return data.data
}

export default function BrandsPage() {
  const {
    data: brands,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["brands"],
    queryFn: fetchBrands,
  })

  if (isLoading) {
    return (
      <ProtectedRoute>
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">Brands</h1>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 30 }).map((_, index) => (
              <div key={index} className="animate-pulse bg-gray-200 rounded-lg aspect-square" />
            ))}
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  if (isError) {
    return (
      <ProtectedRoute>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-red-600 font-bold text-xl">
            {error instanceof Error ? error.message : "Failed to load brands"}
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Brands</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {brands?.map((brand: any) => (
            <Card key={brand._id} className="hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className="aspect-square overflow-hidden p-4">
                <Image
                  src={brand.image || "/placeholder.svg"}
                  alt={brand.name}
                  width={300}
                  height={300}
                  className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-4 pt-0">
                <h2 className="text-center font-semibold text-lg">{brand.name}</h2>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  )
}
