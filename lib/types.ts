export type ID = string
export type Money = number
export type Size = "S" | "M" | "L" | "XL"

export interface Topping {
  id: ID
  name: string
  price: Money
  flags?: ("veggie" | "spicy" | "halal")[]
  image?: string
}

export interface PizzaBase {
  id: ID
  name: string
  basePrice: Money
  sizes: Size[]
  image?: string
  flags?: string[]
}

export interface Drink {
  id: ID
  name: string
  price: Money
  size?: string
  image?: string
}

export type PromotionType = "BOGO" | "PERCENT" | "FIXED" | "BUY_X_GET_Y" | "COMBO"

export interface Promotion {
  id: ID
  name: string
  type: PromotionType
  percentOff?: number
  amountOff?: Money
  buy?: { sku: ID; qty: number }
  get?: { sku: ID; qty: number; free?: boolean; percentOff?: number }
  combo?: { skus: ID[]; comboPrice: Money }
  includesSkus?: ID[]
  excludesSkus?: ID[]
  minSubtotal?: Money
  startAt?: string
  endAt?: string
  featured?: boolean
  priority?: number
  active: boolean
}

export interface CartLine {
  id: ID
  sku: ID
  label: string
  qty: number
  price: Money
  meta?: any
}

export interface Cart {
  lines: CartLine[]
  subtotal: Money
  discounts: Money
  total: Money
  appliedPromos: string[]
}

export interface PizzaBuilder {
  size: Size
  dough: string
  sauce: string
  cheese: string
  toppings: { id: ID; quantity: number }[]
  price: Money
}

export interface Order {
  id: ID
  items: CartLine[]
  total: Money
  status: "pending" | "preparing" | "ready" | "delivered"
  customerInfo: {
    name: string
    email: string
    phone: string
  }
  deliveryInfo?: {
    type: "pickup" | "delivery"
    address?: string
    time: string
  }
  createdAt: string
}

export interface Suggestion {
  id: ID
  customerName: string
  ingredient: string
  description: string
  approved: boolean
  createdAt: string
}
