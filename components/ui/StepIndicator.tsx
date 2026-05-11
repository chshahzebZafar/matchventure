"use client"
import React from "react"
import { Check } from "lucide-react"

interface StepIndicatorProps {
  totalSteps: number
  currentStep: number
  stepLabels: string[]
}

export default function StepIndicator({ totalSteps, currentStep, stepLabels }: StepIndicatorProps) {
  const progress = ((currentStep - 1) / totalSteps) * 100

  return (
    <div>
      {/* Progress bar */}
      <div
        style={{
          height: "3px",
          background: "#E2E8F0",
          borderRadius: "100px",
          marginBottom: "24px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: "var(--grad-cta)",
            borderRadius: "100px",
            transition: "width 0.4s ease",
          }}
        />
      </div>

      {/* Steps row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
        {Array.from({ length: totalSteps }).map((_, i) => {
          const stepNum = i + 1
          const isCompleted = stepNum < currentStep
          const isCurrent = stepNum === currentStep
          const isFuture = stepNum > currentStep

          return (
            <React.Fragment key={stepNum}>
              {/* Step bubble + label */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {isCurrent && (
                    <div
                      style={{
                        position: "absolute",
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        background: "rgba(91,91,214,0.2)",
                        animation: "pulse-ring 1.5s ease-out infinite",
                      }}
                    />
                  )}
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: isCompleted
                        ? "var(--grad-cta)"
                        : isCurrent
                        ? "white"
                        : "#E2E8F0",
                      border: isCurrent ? "2px solid var(--primary)" : "none",
                      color: isCurrent ? "var(--primary)" : isCompleted ? "white" : "var(--text-3)",
                      fontSize: "13px",
                      fontWeight: 700,
                      flexShrink: 0,
                      position: "relative",
                      zIndex: 1,
                    }}
                  >
                    {isCompleted ? <Check size={14} /> : stepNum}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: "11px",
                    color: isCurrent ? "var(--primary)" : "var(--text-3)",
                    fontWeight: isCurrent ? 600 : 400,
                    marginTop: "6px",
                    textAlign: "center",
                    lineHeight: 1.3,
                  }}
                >
                  {stepLabels[i]}
                </span>
              </div>

              {/* Connector line */}
              {i < totalSteps - 1 && (
                <div
                  style={{
                    height: "1px",
                    flex: 1,
                    marginTop: "16px",
                    background: stepNum < currentStep ? "var(--primary)" : "#E2E8F0",
                    transition: "background 0.3s",
                  }}
                />
              )}
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}
