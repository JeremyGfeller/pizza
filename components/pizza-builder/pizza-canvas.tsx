"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import type { PizzaBuilder } from "@/lib/types";

interface PizzaCanvasProps {
  builder: PizzaBuilder;
}

export function PizzaCanvas({ builder }: PizzaCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw wooden board background
    const gradient = ctx.createRadialGradient(200, 200, 0, 200, 200, 180);
    gradient.addColorStop(0, "#D4A574");
    gradient.addColorStop(0.7, "#B8956A");
    gradient.addColorStop(1, "#A0845C");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(200, 200, 180, 0, 2 * Math.PI);
    ctx.fill();

    // Draw wood grain lines
    ctx.strokeStyle = "rgba(139, 115, 85, 0.3)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.arc(200, 200, 40 + i * 20, 0, 2 * Math.PI);
      ctx.stroke();
    }

    // Draw pizza base
    const pizzaSize =
      builder.size === "S"
        ? 120
        : builder.size === "M"
        ? 140
        : builder.size === "L"
        ? 160
        : 180;

    // Dough
    ctx.fillStyle = builder.dough === "thin" ? "#F5E6D3" : "#F0D5A8";
    ctx.beginPath();
    ctx.arc(200, 200, pizzaSize, 0, 2 * Math.PI);
    ctx.fill();

    // Crust
    ctx.strokeStyle = "#D4A574";
    ctx.lineWidth = builder.dough === "thick" ? 8 : 4;
    ctx.beginPath();
    ctx.arc(200, 200, pizzaSize, 0, 2 * Math.PI);
    ctx.stroke();

    // Sauce
    if (builder.sauce) {
      const sauceColor =
        builder.sauce === "tomato"
          ? "#E74C3C"
          : builder.sauce === "white"
          ? "#F8F9FA"
          : "#27AE60";
      ctx.fillStyle = sauceColor;
      ctx.beginPath();
      ctx.arc(200, 200, pizzaSize - 15, 0, 2 * Math.PI);
      ctx.fill();
    }

    // Cheese
    if (builder.cheese) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
      ctx.beginPath();
      ctx.arc(200, 200, pizzaSize - 20, 0, 2 * Math.PI);
      ctx.fill();
    }

    // Toppings
    builder.toppings.forEach((topping, index) => {
      const angle = index * 60 * (Math.PI / 180);
      const radius = 60 + (index % 3) * 30;
      const x = 200 + Math.cos(angle) * radius;
      const y = 200 + Math.sin(angle) * radius;

      // Simple topping representation
      ctx.fillStyle = getToppingColor(topping.id);
      ctx.beginPath();
      ctx.arc(x, y, 8 * topping.quantity, 0, 2 * Math.PI);
      ctx.fill();
    });
  }, [
    builder.size,
    builder.dough,
    builder.sauce,
    builder.cheese,
    builder.toppings,
  ]);

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        className="max-w-full h-auto"
      />
    </motion.div>
  );
}

function getToppingColor(toppingId: string): string {
  const colors: Record<string, string> = {
    pepperoni: "#C0392B",
    mushrooms: "#8B4513",
    "bell-peppers": "#E67E22",
    olives: "#2C3E50",
    prosciutto: "#E91E63",
    basil: "#27AE60",
    tomatoes: "#E74C3C",
    arugula: "#2ECC71",
    gorgonzola: "#F39C12",
    salami: "#8E44AD",
    anchovies: "#34495E",
    capers: "#16A085",
    "red-onions": "#9B59B6",
    artichokes: "#27AE60",
    parmesan: "#F1C40F",
    nduja: "#E74C3C",
  };
  return colors[toppingId] || "#95A5A6";
}
