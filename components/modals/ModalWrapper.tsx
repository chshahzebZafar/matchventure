"use client"
import React, { useEffect, useCallback, useId } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import StepIndicator from "@/components/ui/StepIndicator"
import Button from "@/components/ui/Button"

interface ModalWrapperProps {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle?: string
  icon: string
  children: React.ReactNode
  accentColor?: string
  totalSteps?: number
  currentStep?: number
  stepLabels?: string[]
  onBack?: () => void
  onContinue?: () => void
  continueLabel?: string
  continueDisabled?: boolean
  continueLoading?: boolean
  hideFooter?: boolean
}

export default function ModalWrapper({
  isOpen,
  onClose,
  title,
  subtitle,
  icon,
  children,
  accentColor = "var(--primary)",
  totalSteps,
  currentStep = 1,
  stepLabels = [],
  onBack,
  onContinue,
  continueLabel = "Continue",
  continueDisabled = false,
  continueLoading = false,
  hideFooter = false,
}: ModalWrapperProps) {
  const titleId = useId()

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    },
    [onClose]
  )

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "hidden"
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [isOpen, handleKeyDown])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 200,
              background: "rgba(13,17,23,0.55)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
            }}
          />

          {/* Modal centering container */}
          <div
            className="modal-positioner"
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 201,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            style={{
              background: "white",
              borderRadius: "var(--r-modal)",
              maxWidth: "640px",
              width: "90vw",
              maxHeight: "90vh",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              pointerEvents: "auto",
            }}
            className="modal-container"
          >
            {/* Header */}
            <div style={{ padding: "32px 32px 0" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "14px",
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: `linear-gradient(135deg, ${accentColor}, #00C9A7)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                >
                  {icon}
                </div>

                {/* Title + subtitle */}
                <div style={{ flex: 1 }}>
                  <h2
                    id={titleId}
                    style={{
                      fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
                      fontSize: "22px",
                      fontWeight: 700,
                      color: "var(--text-1)",
                      lineHeight: 1.2,
                    }}
                  >
                    {title}
                  </h2>
                  {subtitle && (
                    <p style={{ fontSize: "14px", color: "var(--text-2)", marginTop: "4px" }}>
                      {subtitle}
                    </p>
                  )}
                </div>

                {/* Close button */}
                <button
                  onClick={onClose}
                  aria-label="Close modal"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    border: "none",
                    background: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text-2)",
                    flexShrink: 0,
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#F1F5F9")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "none")}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Step indicator */}
              {totalSteps && totalSteps > 1 && (
                <div style={{ marginTop: "24px" }}>
                  <StepIndicator
                    totalSteps={totalSteps}
                    currentStep={currentStep}
                    stepLabels={stepLabels}
                  />
                </div>
              )}
            </div>

            {/* Content */}
            <div style={{ padding: "28px 32px", flex: 1, overflowY: "auto" }}>
              {children}
            </div>

            {/* Footer */}
            {!hideFooter && (
              <div
                style={{
                  padding: "20px 32px 28px",
                  borderTop: "1px solid var(--border)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexShrink: 0,
                }}
              >
                <div>
                  {currentStep > 1 && onBack && (
                    <Button variant="ghost" onClick={onBack}>
                      ← Back
                    </Button>
                  )}
                </div>
                <Button
                  variant="primary"
                  onClick={onContinue}
                  disabled={continueDisabled}
                  loading={continueLoading}
                >
                  {continueLabel}
                </Button>
              </div>
            )}
          </motion.div>
          </div>

          <style>{`
            @media (max-width: 768px) {
              .modal-positioner {
                align-items: flex-end !important;
              }
              .modal-container {
                width: 100% !important;
                max-width: 100% !important;
                border-radius: 24px 24px 0 0 !important;
                max-height: 92vh !important;
              }
            }
          `}</style>
        </>
      )}
    </AnimatePresence>
  )
}
