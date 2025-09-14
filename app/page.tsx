"use client"

import { useState, useMemo } from "react"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import Link from "next/link"
import { ProductGrid } from "@/components/products/product-grid"
import { ProductSearch } from "@/components/products/product-search"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { ShoppingBag, Heart, Package, Users } from "lucide-react"
import { MainSlider } from "@/components/sliders/main-slider"
import { CategorySlider } from "@/components/sliders/category-slider"

async function fetchFeaturedProducts() {
  const url = "https://ecommerce.routemisr.com/api/v1/products"

  try {
    const { data } = await axios.get(url)
    console.log("Featured products fetched:", data.data?.length || 0)
    return data.data || []
  } catch (error) {
    console.error("Featured products API Error:", error)
    throw error
  }
}

export default function HomePage() {
  const [featuredSearchQuery, setFeaturedSearchQuery] = useState("")

  const { data: allProducts, isLoading } = useQuery({
    queryKey: ["featured-products"],
    queryFn: fetchFeaturedProducts,
  })

  const featuredProducts = useMemo(() => {
    if (!allProducts) return []

    let filtered = allProducts

    if (featuredSearchQuery.trim()) {
      const searchLower = featuredSearchQuery.toLowerCase().trim()
      filtered = allProducts.filter((product: any) => {
        return (
          product.title?.toLowerCase().includes(searchLower) ||
          product.description?.toLowerCase().includes(searchLower) ||
          product.category?.name?.toLowerCase().includes(searchLower) ||
          product.brand?.name?.toLowerCase().includes(searchLower)
        )
      })
      console.log("Featured search query:", featuredSearchQuery)
      console.log("Featured filtered products:", filtered.length)
    }

    return filtered.slice(0, 8)
  }, [allProducts, featuredSearchQuery])

  const handleFeaturedSearch = (query: string) => {
    console.log("Handling featured search for:", query)
    setFeaturedSearchQuery(query)
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen">
        <section className="mb-8">
          <MainSlider />
        </section>

        <section className="mb-12">
          <CategorySlider />
        </section>

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-20 rounded-lg mb-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">Welcome to FreshCart</h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Discover amazing products at unbeatable prices. Shop now and enjoy fast delivery!
            </p>
            <Link href="/products">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                <ShoppingBag className="mr-2 h-5 w-5" />
                Shop Now
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gray-50 rounded-lg mb-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose FreshCart?</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <Package className="h-12 w-12 mx-auto text-green-600 mb-4" />
                  <CardTitle>Fast Delivery</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Get your orders delivered quickly and safely</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <Heart className="h-12 w-12 mx-auto text-red-600 mb-4" />
                  <CardTitle>Quality Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Carefully selected products from trusted brands</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <ShoppingBag className="h-12 w-12 mx-auto text-emerald-600 mb-4" />
                  <CardTitle>Easy Shopping</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Simple and secure shopping experience</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <Users className="h-12 w-12 mx-auto text-purple-600 mb-4" />
                  <CardTitle>24/7 Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Always here to help with your questions</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
              <h2 className="text-3xl font-bold">Featured Products</h2>
              <div className="flex flex-col sm:flex-row gap-4 lg:items-center">
                <div className="sm:w-80">
                  <ProductSearch onSearch={handleFeaturedSearch} placeholder="Search featured products..." />
                </div>
                <Link href="/products">
                  <Button variant="outline">View All Products</Button>
                </Link>
              </div>
            </div>

            {featuredSearchQuery && (
              <div className="mb-4">
                <p className="text-muted-foreground">
                  {isLoading
                    ? "Loading products..."
                    : `Search results for "${featuredSearchQuery}" (${featuredProducts?.length || 0} products found)`}
                </p>
              </div>
            )}

            <ProductGrid products={featuredProducts || []} isLoading={isLoading} />
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-16 bg-gray-50 rounded-lg">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Explore Our Store</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Link href="/categories">
                <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardContent className="p-8 text-center">
                    <Package className="h-16 w-16 mx-auto text-green-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Categories</h3>
                    <p className="text-muted-foreground">Browse products by category</p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/brands">
                <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardContent className="p-8 text-center">
                    <Heart className="h-16 w-16 mx-auto text-red-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Brands</h3>
                    <p className="text-muted-foreground">Shop by your favorite brands</p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/allorders">
                <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardContent className="p-8 text-center">
                    <ShoppingBag className="h-16 w-16 mx-auto text-emerald-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">My Orders</h3>
                    <p className="text-muted-foreground">Track your order status</p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </ProtectedRoute>
  )
}