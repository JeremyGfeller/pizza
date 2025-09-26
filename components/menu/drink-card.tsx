"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useStore } from "@/lib/store"
import { ShoppingCart, Heart } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import type { Drink } from "@/lib/types"
import Image from "next/image"

interface DrinkCardProps {
  drink: Drink
}

export function DrinkCard({ drink }: DrinkCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const { addToCart } = useStore()

  const handleAddToCart = () => {
    const cartItem = {
      id: `${drink.id}-${Date.now()}`,
      sku: drink.id,
      label: drink.name,
      qty: 1,
      price: drink.price,
      meta: { type: "drink", size: drink.size },
    }
    addToCart(cartItem)
  }

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card className="rounded-2xl border-[#E6E2DA] shadow-lg hover:shadow-xl transition-all overflow-hidden group">
        <CardContent className="p-0">
          {/* Image */}
          <div className="aspect-[3/4] relative overflow-hidden bg-gradient-to-b from-muted/30 to-muted/60">
            <Image
              src={drink.image || "/placeholder.svg?height=240&width=180"}
              alt={drink.name}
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

            {/* Size Badge */}
            {drink.size && (
              <div className="absolute top-3 left-3">
                <div className="bg-white/90 backdrop-blur-sm text-xs px-2 py-1 rounded-full font-medium">
                  {drink.size}
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-4">
            <div className="mb-4">
              <h3 className="font-semibold text-lg mb-1 text-balance">{drink.name}</h3>
              <p className="text-muted-foreground text-sm">{getDescription(drink.id)}</p>
            </div>

            {/* Price and Actions */}
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-[#C46A3B]">CHF {drink.price.toFixed(2)}</span>

              <Button onClick={handleAddToCart} size="sm" className="bg-[#C46A3B] hover:bg-[#B85A2B] text-white">
                <ShoppingCart className="h-4 w-4 mr-1" />
                Add
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function getDescription(drinkId: string): string {
  const descriptions: Record<string, string> = {
    "coca-cola": "Classic Coca-Cola, refreshing and crisp",
    aranciata: "Italian orange soda with real fruit juice",
    limonata: "Sparkling lemon beverage with natural flavors",
    "acqua-naturale": "Pure still water from Italian springs",
    "acqua-frizzante": "Naturally sparkling mineral water",
    "birra-peroni": "Premium Italian lager beer",
  }
  return descriptions[drinkId] || "Refreshing beverage to complement your meal"
}
