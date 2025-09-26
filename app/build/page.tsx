"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PizzaCanvas } from "@/components/pizza-builder/pizza-canvas";
import { StepSelector } from "@/components/pizza-builder/step-selector";
import { ToppingSelector } from "@/components/pizza-builder/topping-selector";
import { PriceRing } from "@/components/pizza-builder/price-ring";
import { BuilderSidebar } from "@/components/pizza-builder/builder-sidebar";
import { useStore } from "@/lib/store";
import { calculatePizzaPrice } from "@/lib/pizza-utils";
import { Undo2, Redo2, RotateCcw } from "lucide-react";

const steps = [
  { id: "size", label: "Size", icon: "📏" },
  { id: "dough", label: "Dough", icon: "🍞" },
  { id: "sauce", label: "Sauce", icon: "🍅" },
  { id: "cheese", label: "Cheese", icon: "🧀" },
  { id: "toppings", label: "Toppings", icon: "🍄" },
];

export default function BuildPage() {
  const [currentStep, setCurrentStep] = useState("size");
  const [history, setHistory] = useState<any[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const { builder, updateBuilder, resetBuilder, addToCart } = useStore();

  useEffect(() => {
    const price = calculatePizzaPrice(builder);
    updateBuilder({ price });
  }, [
    builder.size,
    builder.dough,
    builder.sauce,
    builder.cheese,
    builder.toppings,
  ]); // Updated to use the entire builder object as dependency

  const saveToHistory = () => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push({ ...builder });
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      updateBuilder(history[historyIndex - 1]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      updateBuilder(history[historyIndex + 1]);
    }
  };

  const handleAddToCart = () => {
    const cartItem = {
      id: `custom-pizza-${Date.now()}`,
      sku: "custom-pizza",
      label: `Custom Pizza (${builder.size})`,
      qty: 1,
      price: builder.price,
      meta: { ...builder },
    };
    addToCart(cartItem);
    resetBuilder();
  };

  return (
    <div className="min-h-screen bg-background paper-texture">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Build Your Perfect Pizza
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Craft your ideal pizza with our interactive builder. Choose your
            size, dough, sauce, and toppings.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Builder Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Step Navigation */}
            <Card className="rounded-2xl border-[#E6E2DA] shadow-lg">
              <CardContent className="p-6">
                <StepSelector
                  steps={steps}
                  currentStep={currentStep}
                  onStepChange={setCurrentStep}
                />
              </CardContent>
            </Card>

            {/* Pizza Canvas */}
            <div className="relative">
              <Card className="rounded-2xl border-[#E6E2DA] shadow-lg overflow-hidden">
                <CardContent className="p-8">
                  <div className="relative flex items-center justify-center">
                    <PizzaCanvas builder={builder} />
                    <PriceRing price={builder.price} />
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="absolute top-4 right-4 flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={undo}
                  disabled={historyIndex <= 0}
                  className="bg-background/80 backdrop-blur-sm"
                >
                  <Undo2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={redo}
                  disabled={historyIndex >= history.length - 1}
                  className="bg-background/80 backdrop-blur-sm"
                >
                  <Redo2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetBuilder}
                  className="bg-background/80 backdrop-blur-sm"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Step Content */}
            <Card className="rounded-2xl border-[#E6E2DA] shadow-lg">
              <CardContent className="p-6">
                {currentStep === "size" && (
                  <div>
                    <h3 className="font-serif text-2xl font-bold mb-4">
                      Choose Your Size
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {["S", "M", "L", "XL"].map((size) => (
                        <Button
                          key={size}
                          variant={
                            builder.size === size ? "default" : "outline"
                          }
                          className="h-20 flex flex-col gap-2"
                          onClick={() => {
                            updateBuilder({ size: size as any });
                            saveToHistory();
                          }}
                        >
                          <span className="text-2xl">{size}</span>
                          <span className="text-xs">
                            {size === "S" && "25cm"}
                            {size === "M" && "30cm"}
                            {size === "L" && "35cm"}
                            {size === "XL" && "40cm"}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === "dough" && (
                  <div>
                    <h3 className="font-serif text-2xl font-bold mb-4">
                      Select Your Dough
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      {[
                        {
                          id: "traditional",
                          name: "Traditional",
                          desc: "Classic Italian recipe",
                        },
                        {
                          id: "thin",
                          name: "Thin Crust",
                          desc: "Crispy and light",
                        },
                        {
                          id: "thick",
                          name: "Thick Crust",
                          desc: "Fluffy and filling",
                        },
                      ].map((dough) => (
                        <Button
                          key={dough.id}
                          variant={
                            builder.dough === dough.id ? "default" : "outline"
                          }
                          className="h-20 flex flex-col gap-1 text-left"
                          onClick={() => {
                            updateBuilder({ dough: dough.id });
                            saveToHistory();
                          }}
                        >
                          <span className="font-semibold">{dough.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {dough.desc}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === "sauce" && (
                  <div>
                    <h3 className="font-serif text-2xl font-bold mb-4">
                      Choose Your Sauce
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      {[
                        {
                          id: "tomato",
                          name: "Tomato",
                          desc: "San Marzano tomatoes",
                        },
                        {
                          id: "white",
                          name: "White Sauce",
                          desc: "Creamy garlic base",
                        },
                        {
                          id: "pesto",
                          name: "Pesto",
                          desc: "Fresh basil pesto",
                        },
                      ].map((sauce) => (
                        <Button
                          key={sauce.id}
                          variant={
                            builder.sauce === sauce.id ? "default" : "outline"
                          }
                          className="h-20 flex flex-col gap-1 text-left"
                          onClick={() => {
                            updateBuilder({ sauce: sauce.id });
                            saveToHistory();
                          }}
                        >
                          <span className="font-semibold">{sauce.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {sauce.desc}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === "cheese" && (
                  <div>
                    <h3 className="font-serif text-2xl font-bold mb-4">
                      Select Your Cheese
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      {[
                        {
                          id: "mozzarella",
                          name: "Mozzarella",
                          desc: "Classic Italian cheese",
                        },
                        {
                          id: "buffalo",
                          name: "Buffalo Mozzarella",
                          desc: "Premium creamy texture",
                        },
                        {
                          id: "mixed",
                          name: "Mixed Cheese",
                          desc: "Mozzarella & Parmesan",
                        },
                      ].map((cheese) => (
                        <Button
                          key={cheese.id}
                          variant={
                            builder.cheese === cheese.id ? "default" : "outline"
                          }
                          className="h-20 flex flex-col gap-1 text-left"
                          onClick={() => {
                            updateBuilder({ cheese: cheese.id });
                            saveToHistory();
                          }}
                        >
                          <span className="font-semibold">{cheese.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {cheese.desc}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === "toppings" && (
                  <ToppingSelector onToppingChange={saveToHistory} />
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <BuilderSidebar onAddToCart={handleAddToCart} />
          </div>
        </div>
      </div>
    </div>
  );
}
