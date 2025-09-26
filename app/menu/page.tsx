"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PizzaCard } from "@/components/menu/pizza-card";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import type { PizzaBase } from "@/lib/types";
import { motion } from "framer-motion";

export default function MenuPage() {
  const [pizzas, setPizzas] = useState<PizzaBase[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [filterBy, setFilterBy] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load pizzas from JSON
    fetch("/data/pizzas.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setPizzas(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des pizzas:", error);
        setLoading(false);
      });
  }, []);

  const filteredAndSortedPizzas = pizzas
    .filter((pizza) => {
      const matchesSearch = pizza.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesFilter =
        filterBy === "all" ||
        (filterBy === "veggie" && pizza.flags?.includes("veggie")) ||
        (filterBy === "spicy" && pizza.flags?.includes("spicy"));
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.basePrice - b.basePrice;
        case "price-high":
          return b.basePrice - a.basePrice;
        case "name":
        default:
          return a.name.localeCompare(b.name);
      }
    });

  if (loading) {
    return (
      <div className="min-h-screen bg-background paper-texture flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6B7E4E] mx-auto mb-4"></div>
          <p className="text-muted-foreground">
            Loading our delicious pizzas...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background paper-texture">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Our Menu
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our collection of artisan pizzas, crafted with premium
            ingredients and traditional techniques.
          </p>
        </div>

        {/* Filters and Search */}
        <Card className="rounded-2xl border-[#E6E2DA] shadow-lg mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search pizzas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Select value={filterBy} onValueChange={setFilterBy}>
                  <SelectTrigger className="w-full sm:w-[140px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Pizzas</SelectItem>
                    <SelectItem value="veggie">Vegetarian</SelectItem>
                    <SelectItem value="spicy">Spicy</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-[140px]">
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Sort" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Name A-Z</SelectItem>
                    <SelectItem value="price-low">
                      Price: Low to High
                    </SelectItem>
                    <SelectItem value="price-high">
                      Price: High to Low
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Active Filters */}
            {(searchTerm || filterBy !== "all") && (
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t">
                <span className="text-sm text-muted-foreground">
                  Active filters:
                </span>
                {searchTerm && (
                  <Badge
                    variant="secondary"
                    className="flex items-center gap-1"
                  >
                    Search: "{searchTerm}"
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => setSearchTerm("")}
                    >
                      ×
                    </Button>
                  </Badge>
                )}
                {filterBy !== "all" && (
                  <Badge
                    variant="secondary"
                    className="flex items-center gap-1"
                  >
                    {filterBy === "veggie" ? "Vegetarian" : "Spicy"}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => setFilterBy("all")}
                    >
                      ×
                    </Button>
                  </Badge>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredAndSortedPizzas.length} of {pizzas.length} pizzas
          </p>
        </div>

        {/* Pizza Grid */}
        {filteredAndSortedPizzas.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredAndSortedPizzas.map((pizza, index) => (
              <motion.div
                key={pizza.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <PizzaCard pizza={pizza} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <Card className="rounded-2xl border-[#E6E2DA] shadow-lg">
            <CardContent className="p-12 text-center">
              <div className="text-6xl mb-4">🍕</div>
              <h3 className="font-serif text-2xl font-bold mb-2">
                No pizzas found
              </h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search terms or filters to find what you're
                looking for.
              </p>
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setFilterBy("all");
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Card className="rounded-2xl border-[#E6E2DA] bg-[#FAF7F2] shadow-lg">
            <CardContent className="p-8">
              <h2 className="font-serif text-3xl font-bold mb-4">
                Can't find what you're looking for?
              </h2>
              <p className="text-muted-foreground mb-6">
                Create your own custom pizza with our interactive builder and
                choose from over 18 premium toppings.
              </p>
              <Button size="lg" className="bg-[#C46A3B] hover:bg-[#B85A2B]">
                Build Your Own Pizza
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
