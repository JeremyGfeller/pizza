"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useStore } from "@/lib/store"
import { ShoppingCart, Heart, Info } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import type { PizzaBase, Size } from "@/lib/types"
import Image from "next/image"

interface PizzaCardProps {
  pizza: PizzaBase
}

export function PizzaCard({ pizza }: PizzaCardProps) {
  const [selectedSize, setSelectedSize] = useState<Size>("M")
  const [isLiked, setIsLiked] = useState(false)
  const { addToCart } = useStore()

  const getSizePrice = (size: Size) => {
    const multipliers = { S: 0.8, M: 1.0, L: 1.3, XL: 1.6 }
    return Math.round(pizza.basePrice * multipliers[size] * 100) / 100
  }

  const handleAddToCart = () => {
    const cartItem = {
      id: `${pizza.id}-${selectedSize}-${Date.now()}`,
      sku: pizza.id,
      label: `${pizza.name} (${selectedSize})`,
      qty: 1,
      price: getSizePrice(selectedSize),
      meta: { size: selectedSize, type: "pizza" },
    }
    addToCart(cartItem)
  }

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card className="rounded-2xl border-[#E6E2DA] shadow-lg hover:shadow-xl transition-all overflow-hidden group">
        <CardContent className="p-0">
          {/* Image */}
          <div className="aspect-square relative overflow-hidden">
            <Image
              src={pizza.image || "/placeholder.svg?height=300&width=300"}
              alt={pizza.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />

            {/* Like Button */}
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "absolute top-3 right-3 h-8 w-8 p-0 bg-white/80 backdrop-blur-sm hover:bg-white",
                isLiked && "text-red-500",
              )}
              onClick={() => setIsLiked(!isLiked)}
            >
              <Heart className={cn("h-4 w-4", isLiked && "fill-current")} />
            </Button>

            {/* Badges */}
            {pizza.flags && pizza.flags.length > 0 && (
              <div className="absolute top-3 left-3 flex flex-col gap-1">
                {pizza.flags.map((flag) => (
                  <Badge
                    key={flag}
                    variant="secondary"
                    className={cn(
                      "text-xs px-2 py-1 bg-white/90 backdrop-blur-sm",
                      flag === "veggie" && "bg-green-100 text-green-700",
                      flag === "spicy" && "bg-red-100 text-red-700",
                    )}
                  >
                    {flag === "veggie" ? "🌱 Veggie" : "🌶️ Spicy"}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="mb-4">
              <h3 className="font-serif text-xl font-bold mb-2 text-balance">{pizza.name}</h3>
              <p className="text-muted-foreground text-sm">{getDescription(pizza.id)}</p>
            </div>

            {/* Size Selection */}
            <div className="mb-4">
              <label className="text-sm font-medium mb-2 block">Size:</label>
              <Select value={selectedSize} onValueChange={(value) => setSelectedSize(value as Size)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {pizza.sizes.map((size) => (
                    <SelectItem key={size} value={size}>
                      {size} - CHF {getSizePrice(size).toFixed(2)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price and Actions */}
            <div className="flex items-center justify-between">
              <div>
                <span className="text-2xl font-bold text-[#C46A3B]">CHF {getSizePrice(selectedSize).toFixed(2)}</span>
                <span className="text-sm text-muted-foreground ml-1">({selectedSize})</span>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="h-9 w-9 p-0 bg-transparent">
                  <Info className="h-4 w-4" />
                </Button>
                <Button onClick={handleAddToCart} className="bg-[#C46A3B] hover:bg-[#B85A2B] text-white">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function getDescription(pizzaId: string): string {
  const descriptions: Record<string, string> = {
    margherita: "Fresh mozzarella di bufala, San Marzano tomatoes, fresh basil, extra virgin olive oil",
    pepperoni: "Spicy pepperoni, mozzarella cheese, tomato sauce with a hint of oregano",
    "quattro-stagioni": "Four seasons pizza with artichokes, mushrooms, ham, and olives",
    "prosciutto-funghi": "Prosciutto di Parma, porcini mushrooms, mozzarella, tomato sauce",
    vegetariana: "Bell peppers, mushrooms, olives, tomatoes, red onions, mozzarella",
    diavola: "Spicy salami, nduja calabrese, hot peppers, mozzarella, tomato sauce",
  }
  return descriptions[pizzaId] || "Delicious pizza made with premium ingredients"
}
