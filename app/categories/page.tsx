"use client"

import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { useState } from "react"

async function fetchCategories() {
  const { data } = await axios.get("https://ecommerce.routemisr.com/api/v1/categories")
  return data.data
}

async function fetchSubcategories(categoryId: string) {
  const { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/categories/${categoryId}/subcategories`)
  return data.data
}

export default function CategoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const {
    data: categories,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  })

  const { data: subcategories, isLoading: isLoadingSubcategories } = useQuery({
    queryKey: ["subcategories", selectedCategory],
    queryFn: () => fetchSubcategories(selectedCategory!),
    enabled: !!selectedCategory,
  })

  const handleCategoryClick = (categoryId: string, categoryName: string) => {
    setSelectedCategory(categoryId)
  }

  if (isLoading) {
    return (
      <ProtectedRoute>
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">Categories</h1>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 12 }).map((_, index) => (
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
            {error instanceof Error ? error.message : "Failed to load categories"}
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Categories</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories?.map((category: any) => (
            <div key={category._id}>
              <Card
                className="hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer"
                onClick={() => handleCategoryClick(category._id, category.name)}
              >
                <div className="aspect-square overflow-hidden">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <h2 className="text-center font-semibold text-lg">{category.name}</h2>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {selectedCategory && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">
              {categories?.find((c: any) => c._id === selectedCategory)?.name} Subcategories
            </h2>
            {isLoadingSubcategories ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, index) => (
                  <div key={index} className="animate-pulse bg-gray-200 rounded-lg h-20" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {subcategories?.map((subcategory: any) => (
                  <Link key={subcategory._id} href={`/products?subcategory=${subcategory._id}`}>
                    <Card className="hover:shadow-lg transition-all duration-300 p-4">
                      <h3 className="text-center font-medium">{subcategory.name}</h3>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}
