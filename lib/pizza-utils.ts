import type { PizzaBuilder } from "./types"

const SIZE_MULTIPLIERS = {
  S: 0.8,
  M: 1.0,
  L: 1.3,
  XL: 1.6,
}

const BASE_PRICE = 18

export function calculatePizzaPrice(builder: PizzaBuilder): number {
  const sizeMultiplier = SIZE_MULTIPLIERS[builder.size]
  let price = BASE_PRICE * sizeMultiplier

  // Add topping costs
  builder.toppings.forEach((topping) => {
    // Base topping prices (would normally come from toppings data)
    const toppingPrices: Record<string, number> = {
      mozzarella: 3,
      pepperoni: 4,
      mushrooms: 3,
      "bell-peppers": 2,
      olives: 2,
      prosciutto: 5,
      basil: 1,
      tomatoes: 2,
      arugula: 2,
      gorgonzola: 4,
      salami: 4,
      anchovies: 3,
      capers: 2,
      "red-onions": 1,
      artichokes: 3,
      "spicy-oil": 1,
      parmesan: 3,
      nduja: 4,
    }

    const toppingPrice = toppingPrices[topping.id] || 2
    price += toppingPrice * topping.quantity * sizeMultiplier
  })

  return Math.round(price * 100) / 100
}
