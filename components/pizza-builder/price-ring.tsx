"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface PriceRingProps {
  price: number
  className?: string
}

export function PriceRing({ price, className }: PriceRingProps) {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 0.6, type: "spring" }}
      className={cn(
        "absolute top-4 right-4 bg-[#C46A3B] text-white rounded-full p-4 shadow-lg",
        "border-4 border-white",
        className,
      )}
    >
      <div className="text-center">
        <div className="text-xs font-medium opacity-90">Total</div>
        <div className="text-lg font-bold">CHF {price.toFixed(2)}</div>
      </div>
    </motion.div>
  )
}
