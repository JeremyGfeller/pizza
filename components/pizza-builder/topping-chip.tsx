"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Minus, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Topping } from "@/lib/types"
import Image from "next/image"

interface ToppingChipProps {
  topping: Topping
  isSelected: boolean
  quantity: number
  onToggle: () => void
  onQuantityChange: (quantity: number) => void
}

export function ToppingChip({ topping, isSelected, quantity, onToggle, onQuantityChange }: ToppingChipProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn("cursor-pointer transition-all", isSelected && "ring-2 ring-[#6B7E4E] ring-offset-2")}
    >
      <Card
        className={cn(
          "rounded-xl border-[#E6E2DA] hover:shadow-md transition-all",
          isSelected && "bg-[#FAF7F2] border-[#6B7E4E]",
        )}
        onClick={onToggle}
      >
        <CardContent className="p-3">
          <div className="aspect-square relative mb-2 rounded-lg overflow-hidden bg-muted">
            <Image
              src={topping.image || "/placeholder.svg?height=80&width=80"}
              alt={topping.name}
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <h4 className="font-medium text-sm leading-tight">{topping.name}</h4>
              <span className="text-sm font-semibold text-[#6B7E4E]">CHF {topping.price}</span>
            </div>

            {topping.flags && topping.flags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {topping.flags.map((flag) => (
                  <Badge
                    key={flag}
                    variant="secondary"
                    className={cn(
                      "text-xs px-1.5 py-0.5",
                      flag === "veggie" && "bg-green-100 text-green-700",
                      flag === "spicy" && "bg-red-100 text-red-700",
                      flag === "halal" && "bg-blue-100 text-blue-700",
                    )}
                  >
                    {flag}
                  </Badge>
                ))}
              </div>
            )}

            {isSelected && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center justify-between bg-background rounded-lg p-2"
                onClick={(e) => e.stopPropagation()}
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="h-6 w-6 p-0 bg-transparent"
                  onClick={() => onQuantityChange(Math.max(0, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-3 w-3" />
                </Button>

                <span className="font-semibold text-sm px-2">x{quantity}</span>

                <Button
                  variant="outline"
                  size="sm"
                  className="h-6 w-6 p-0 bg-transparent"
                  onClick={() => onQuantityChange(Math.min(3, quantity + 1))}
                  disabled={quantity >= 3}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </motion.div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
