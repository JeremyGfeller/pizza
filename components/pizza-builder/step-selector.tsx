"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Step {
  id: string
  label: string
  icon: string
}

interface StepSelectorProps {
  steps: Step[]
  currentStep: string
  onStepChange: (step: string) => void
}

export function StepSelector({ steps, currentStep, onStepChange }: StepSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {steps.map((step, index) => (
        <Button
          key={step.id}
          variant={currentStep === step.id ? "default" : "outline"}
          className={cn(
            "flex items-center gap-2 h-12 px-4",
            currentStep === step.id && "bg-[#6B7E4E] hover:bg-[#5A6B42] text-white",
          )}
          onClick={() => onStepChange(step.id)}
        >
          <span className="text-lg">{step.icon}</span>
          <span className="font-medium">{step.label}</span>
          {index < steps.length - 1 && currentStep === step.id && (
            <div className="w-2 h-2 bg-current rounded-full ml-2" />
          )}
        </Button>
      ))}
    </div>
  )
}
