"use client"

import { useState, useMemo } from "react"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { ProductGrid } from "@/components/products/product-grid"
import { ProductSearch } from "@/components/products/product-search"
import { ProtectedRoute } from "@/components/auth/protected-route"

async function fetchProducts() {
  const url = "https://ecommerce.routemisr.com/api/v1/products"

  console.log("Fetching all products from:", url)

  try {
    const { data } = await axios.get(url)
    console.log("API Response:", data)
    console.log("Total products:", data.data?.length || 0)
    return data.data || []
  } catch (error) {
    console.error("API Error:", error)
    throw error
  }
}

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const {
    data: allProducts,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  })

  const filteredProducts = useMemo(() => {
    if (!allProducts) return []

    if (!searchQuery.trim()) {
      console.log("No search query, showing all products:", allProducts.length)
      return allProducts
    }

    const filtered = allProducts.filter((product: any) => {
      const searchLower = searchQuery.toLowerCase().trim()
      return (
        product.title?.toLowerCase().includes(searchLower) ||
        product.description?.toLowerCase().includes(searchLower) ||
        product.category?.name?.toLowerCase().includes(searchLower) ||
        product.brand?.name?.toLowerCase().includes(searchLower)
      )
    })

    console.log("Search query:", searchQuery)
    console.log("Filtered products:", filtered.length)
    return filtered
  }, [allProducts, searchQuery])

  const handleSearch = (query: string) => {
    console.log("Handling search for:", query)
    setSearchQuery(query)
  }

  if (isError) {
    return (
      <ProtectedRoute>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-red-600 font-bold text-xl">
            {error instanceof Error ? error.message : "Failed to load products"}
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold">All Products</h1>
          <div className="md:w-96">
            <ProductSearch onSearch={handleSearch} placeholder="Search all products..." />
          </div>
        </div>

        {searchQuery && (
          <div className="mb-4">
            <p className="text-muted-foreground">
              {isLoading
                ? "Loading products..."
                : `Search results for "${searchQuery}" (${filteredProducts?.length || 0} products found)`}
            </p>
          </div>
        )}

        <ProductGrid products={filteredProducts || []} isLoading={isLoading} />
      </div>
    </ProtectedRoute>
  )
}
