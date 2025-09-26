"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { useStore } from "@/lib/store"
import { ShoppingCart, Heart, Share2 } from "lucide-react"
import { motion } from "framer-motion"

interface BuilderSidebarProps {
  onAddToCart: () => void
}

export function BuilderSidebar({ onAddToCart }: BuilderSidebarProps) {
  const { builder } = useStore()

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="sticky top-8 space-y-4"
    >
      <Card className="rounded-2xl border-[#E6E2DA] shadow-lg">
        <CardHeader>
          <CardTitle className="font-serif text-xl">Your Pizza</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Size:</span>
              <Badge variant="outline">{builder.size}</Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span>Dough:</span>
              <span className="capitalize">{builder.dough}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Sauce:</span>
              <span className="capitalize">{builder.sauce}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Cheese:</span>
              <span className="capitalize">{builder.cheese}</span>
            </div>
          </div>

          {builder.toppings.length > 0 && (
            <>
              <Separator />
              <div>
                <h4 className="font-medium text-sm mb-2">Toppings:</h4>
                <div className="space-y-1">
                  {builder.toppings.map((topping) => (
                    <div key={topping.id} className="flex justify-between text-xs">
                      <span className="capitalize">{topping.id.replace("-", " ")}</span>
                      <span>x{topping.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          <Separator />

          <div className="flex justify-between items-center text-lg font-bold">
            <span>Total:</span>
            <span className="text-[#C46A3B]">CHF {builder.price.toFixed(2)}</span>
          </div>

          <Button
            onClick={onAddToCart}
            className="w-full bg-[#C46A3B] hover:bg-[#B85A2B] text-white font-semibold py-3"
            size="lg"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
              <Heart className="h-4 w-4 mr-1" />
              Save
            </Button>
            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
              <Share2 className="h-4 w-4 mr-1" />
              Share
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-[#E6E2DA] bg-[#FAF7F2]">
        <CardContent className="p-4">
          <h4 className="font-semibold text-sm mb-2">💡 Pro Tip</h4>
          <p className="text-xs text-muted-foreground">
            Try our signature combinations or create your own unique blend. All our ingredients are sourced from local
            Italian suppliers.
          </p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
