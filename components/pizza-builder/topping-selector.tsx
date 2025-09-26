"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ToppingChip } from "./topping-chip"
import { useStore } from "@/lib/store"
import { Search, Filter } from "lucide-react"
import type { Topping } from "@/lib/types"

interface ToppingSelectorProps {
  onToppingChange: () => void
}

export function ToppingSelector({ onToppingChange }: ToppingSelectorProps) {
  const [toppings, setToppings] = useState<Topping[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [activeFilter, setActiveFilter] = useState<string>("all")
  const { builder, updateBuilder } = useStore()

  useEffect(() => {
    // Load toppings from JSON
    fetch("/data/toppings.json")
      .then((res) => res.json())
      .then(setToppings)
  }, [])

  const filteredToppings = toppings.filter((topping) => {
    const matchesSearch = topping.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "veggie" && topping.flags?.includes("veggie")) ||
      (activeFilter === "spicy" && topping.flags?.includes("spicy")) ||
      (activeFilter === "halal" && topping.flags?.includes("halal"))
    return matchesSearch && matchesFilter
  })

  const handleToppingToggle = (toppingId: string) => {
    const existingTopping = builder.toppings.find((t) => t.id === toppingId)

    if (existingTopping) {
      // Remove topping
      const newToppings = builder.toppings.filter((t) => t.id !== toppingId)
      updateBuilder({ toppings: newToppings })
    } else {
      // Add topping
      const newToppings = [...builder.toppings, { id: toppingId, quantity: 1 }]
      updateBuilder({ toppings: newToppings })
    }
    onToppingChange()
  }

  const handleQuantityChange = (toppingId: string, quantity: number) => {
    if (quantity <= 0) {
      handleToppingToggle(toppingId)
      return
    }

    const newToppings = builder.toppings.map((t) => (t.id === toppingId ? { ...t, quantity } : t))
    updateBuilder({ toppings: newToppings })
    onToppingChange()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search toppings..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {[
            { id: "all", label: "All" },
            { id: "veggie", label: "Veggie" },
            { id: "spicy", label: "Spicy" },
            { id: "halal", label: "Halal" },
          ].map((filter) => (
            <Button
              key={filter.id}
              variant={activeFilter === filter.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(filter.id)}
              className="flex items-center gap-1"
            >
              <Filter className="h-3 w-3" />
              {filter.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredToppings.map((topping) => {
          const selectedTopping = builder.toppings.find((t) => t.id === topping.id)
          const isSelected = !!selectedTopping
          const quantity = selectedTopping?.quantity || 0

          return (
            <ToppingChip
              key={topping.id}
              topping={topping}
              isSelected={isSelected}
              quantity={quantity}
              onToggle={() => handleToppingToggle(topping.id)}
              onQuantityChange={(qty) => handleQuantityChange(topping.id, qty)}
            />
          )
        })}
      </div>

      {builder.toppings.length > 0 && (
        <Card className="rounded-2xl border-[#E6E2DA] bg-[#FAF7F2]">
          <CardContent className="p-4">
            <h4 className="font-semibold mb-3">Selected Toppings</h4>
            <div className="flex flex-wrap gap-2">
              {builder.toppings.map((topping) => {
                const toppingData = toppings.find((t) => t.id === topping.id)
                if (!toppingData) return null

                return (
                  <Badge key={topping.id} variant="secondary" className="flex items-center gap-1">
                    {toppingData.name} x{topping.quantity}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => handleToppingToggle(topping.id)}
                    >
                      ×
                    </Button>
                  </Badge>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
