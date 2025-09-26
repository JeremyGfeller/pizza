import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background paper-texture">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance">
            Cucina Moderna
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Craft your perfect pizza with premium ingredients and artisan techniques
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8 py-6">
              <Link href="/build">Build Your Pizza</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
              <Link href="/menu">View Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Promotions */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">Special Offers</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="rounded-2xl border-border shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <Badge className="mb-4 bg-[#F2D16D] text-charcoal">BOGO</Badge>
                <h3 className="font-serif text-xl font-bold mb-2">Buy One Get One</h3>
                <p className="text-muted-foreground mb-4">Get a free Margherita when you buy one at full price</p>
                <Button asChild className="w-full">
                  <Link href="/menu?promo=bogo-margherita">Order Now</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-border shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <Badge className="mb-4 bg-primary text-primary-foreground">20% OFF</Badge>
                <h3 className="font-serif text-xl font-bold mb-2">Spicy Week</h3>
                <p className="text-muted-foreground mb-4">20% off all spicy pizzas this week only</p>
                <Button asChild className="w-full">
                  <Link href="/menu?filter=spicy">Order Now</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-border shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <Badge className="mb-4 bg-accent text-accent-foreground">COMBO</Badge>
                <h3 className="font-serif text-xl font-bold mb-2">Pizza + Drink</h3>
                <p className="text-muted-foreground mb-4">Perfect combo deal for CHF 20</p>
                <Button asChild className="w-full">
                  <Link href="/menu?combo=pizza-soda">Order Now</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Bestsellers Preview */}
      <section className="py-16 px-4 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">Customer Favorites</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="rounded-2xl border-border shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-0">
                <div className="aspect-square relative overflow-hidden rounded-t-2xl">
                  <Image src="/margherita-pizza-with-fresh-basil-and-mozzarella.jpg" alt="Margherita Classica" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-xs">
                      Veggie
                    </Badge>
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-2">Margherita Classica</h3>
                  <p className="text-muted-foreground text-sm mb-4">Fresh mozzarella, San Marzano tomatoes, basil</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-lg">From CHF 18</span>
                    <Button size="sm">Add to Cart</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-border shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-0">
                <div className="aspect-square relative overflow-hidden rounded-t-2xl">
                  <Image src="/pepperoni-salami-pizza.png" alt="Pepperoni Tradizionale" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="destructive" className="text-xs">
                      Spicy
                    </Badge>
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-2">Pepperoni Tradizionale</h3>
                  <p className="text-muted-foreground text-sm mb-4">Spicy pepperoni, mozzarella, tomato sauce</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-lg">From CHF 22</span>
                    <Button size="sm">Add to Cart</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-border shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-0">
                <div className="aspect-square relative overflow-hidden rounded-t-2xl">
                  <Image src="/quattro-stagioni-pizza-with-four-sections.jpg" alt="Quattro Stagioni" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold mb-2">Quattro Stagioni</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Four seasons in one pizza - artichokes, mushrooms, ham, olives
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-lg">From CHF 26</span>
                    <Button size="sm">Add to Cart</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-balance">
            Ready to Create Your Perfect Pizza?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            Use our interactive pizza builder to craft exactly what you're craving
          </p>
          <Button asChild size="lg" className="text-lg px-12 py-6">
            <Link href="/build">Start Building</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
