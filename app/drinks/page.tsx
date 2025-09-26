"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DrinkCard } from "@/components/menu/drink-card"
import { Search, SlidersHorizontal } from "lucide-react"
import type { Drink } from "@/lib/types"
import { motion } from "framer-motion"

export default function DrinksPage() {
  const [drinks, setDrinks] = useState<Drink[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("name")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load drinks from JSON
    fetch("/data/drinks.json")
      .then((res) => res.json())
      .then((data) => {
        setDrinks(data)
        setLoading(false)
      })
  }, [])

  const filteredAndSortedDrinks = drinks
    .filter((drink) => drink.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "name":
        default:
          return a.name.localeCompare(b.name)
      }
    })

  if (loading) {
    return (
      <div className="min-h-screen bg-background paper-texture flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6B7E4E] mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading our refreshing drinks...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background paper-texture">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Drinks & Beverages</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Complement your pizza with our selection of premium beverages, from Italian sodas to craft beers.
          </p>
        </div>

        {/* Search and Sort */}
        <Card className="rounded-2xl border-[#E6E2DA] shadow-lg mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search drinks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name A-Z</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredAndSortedDrinks.length} of {drinks.length} drinks
          </p>
        </div>

        {/* Drinks Grid */}
        {filteredAndSortedDrinks.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredAndSortedDrinks.map((drink, index) => (
              <motion.div
                key={drink.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <DrinkCard drink={drink} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <Card className="rounded-2xl border-[#E6E2DA] shadow-lg">
            <CardContent className="p-12 text-center">
              <div className="text-6xl mb-4">🥤</div>
              <h3 className="font-serif text-2xl font-bold mb-2">No drinks found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search terms to find what you're looking for.
              </p>
              <Button onClick={() => setSearchTerm("")}>Clear Search</Button>
            </CardContent>
          </Card>
        )}

        {/* Categories Section */}
        <div className="mt-16">
          <h2 className="font-serif text-3xl font-bold text-center mb-8">Browse by Category</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="rounded-2xl border-[#E6E2DA] shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">🥤</div>
                <h3 className="font-serif text-xl font-bold mb-2">Soft Drinks</h3>
                <p className="text-muted-foreground text-sm">Classic sodas and Italian specialties</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-[#E6E2DA] shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">💧</div>
                <h3 className="font-serif text-xl font-bold mb-2">Water</h3>
                <p className="text-muted-foreground text-sm">Still and sparkling water options</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-[#E6E2DA] shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">🍺</div>
                <h3 className="font-serif text-xl font-bold mb-2">Beer</h3>
                <p className="text-muted-foreground text-sm">Premium Italian and international beers</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
