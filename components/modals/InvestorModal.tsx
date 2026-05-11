"use client"
import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useForm, FormProvider } from "react-hook-form"
import ModalWrapper from "./ModalWrapper"
import Step1Profile from "./steps/investor/Step1Profile"
import Step2Preferences from "./steps/investor/Step2Preferences"
import Step3DealStructure from "./steps/investor/Step3DealStructure"
import { type InvestorFormData } from "@/lib/schemas/investorSchema"
import Button from "@/components/ui/Button"

interface InvestorModalProps {
  isOpen: boolean
  onClose: () => void
}

const STEP_LABELS = ["Basic Profile", "Investment Preferences", "Deal Structure"]
const STEP_FIELDS: (keyof InvestorFormData)[][] = [
  ["orgName", "fullName", "title", "email"],
  ["invTypes", "sectors"],
  ["checkSize", "ownership", "involvement"],
]

const stepVariants = {
  initial: { x: 40, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -40, opacity: 0 },
}

function SuccessState({ onClose }: { onClose: () => void }) {
  return (
    <div style={{ textAlign: "center", padding: "48px 32px" }}>
      {/* Animated checkmark */}
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ margin: "0 auto 24px", display: "block" }}>
        <motion.circle
          cx="40" cy="40" r="36"
          stroke="#00C9A7"
          strokeWidth="3"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
        <motion.path
          d="M24 40 L35 51 L56 29"
          stroke="#00C9A7"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.5, ease: "easeInOut" }}
        />
      </svg>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <h2
          style={{
            fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
            fontSize: "28px",
            fontWeight: 800,
            color: "var(--text-1)",
            marginBottom: "12px",
          }}
        >
          You&apos;re in! 🎉
        </h2>
        <p
          style={{
            fontSize: "15px",
            color: "var(--text-2)",
            maxWidth: "360px",
            margin: "0 auto 32px",
            lineHeight: 1.6,
          }}
        >
          Your investor profile is under review. You&apos;ll receive your first matched startups within 24 hours.
        </p>
        <Button variant="primary" onClick={onClose}>
          Explore Matches →
        </Button>
      </motion.div>
    </div>
  )
}

export default function InvestorModal({ isOpen, onClose }: InvestorModalProps) {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const methods = useForm<InvestorFormData>({
    defaultValues: {
      orgName: "", fullName: "", title: "", email: "", phone: "", website: "", linkedin: "",
      invTypes: [], sectors: [], targetStages: [], geographies: [],
      checkSize: "", ownership: "", involvement: "", additionalInfo: "",
    },
    mode: "onChange",
  })

  const handleClose = () => {
    onClose()
    setTimeout(() => {
      setStep(1)
      setIsSuccess(false)
      methods.reset()
    }, 300)
  }

  const handleContinue = async () => {
    const fieldsToValidate = STEP_FIELDS[step - 1]
    const isValid = await methods.trigger(fieldsToValidate as any)

    if (step < 3) {
      if (isValid) setStep((s) => s + 1)
    } else {
      if (isValid) {
        setIsSubmitting(true)
        try {
          const values = methods.getValues()
          await fetch("/api/submit/investor", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
          })
        } catch { /* best-effort */ }
        setIsSubmitting(false)
        setIsSuccess(true)
        if (typeof window !== "undefined") {
          import("canvas-confetti").then((m) => {
            m.default({ particleCount: 120, spread: 80, origin: { y: 0.6 } })
          })
        }
      }
    }
  }

  const stepTitles = ["Join as Investor", "Investment Preferences", "Deal Structure"]

  return (
    <FormProvider {...methods}>
      <ModalWrapper
        isOpen={isOpen}
        onClose={handleClose}
        title={isSuccess ? "" : stepTitles[step - 1]}
        subtitle={
          isSuccess
            ? ""
            : step === 1
            ? "Tell us about your fund or firm"
            : step === 2
            ? "What are you looking to invest in?"
            : "How do you like to structure deals?"
        }
        icon="💼"
        accentColor="var(--primary)"
        totalSteps={isSuccess ? undefined : 3}
        currentStep={step}
        stepLabels={STEP_LABELS}
        onBack={step > 1 ? () => setStep((s) => s - 1) : undefined}
        onContinue={handleContinue}
        continueLabel={step === 3 ? "Submit Profile" : "Continue →"}
        continueLoading={isSubmitting}
        hideFooter={isSuccess}
      >
        {isSuccess ? (
          <SuccessState onClose={handleClose} />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={stepVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.22, ease: "easeInOut" }}
            >
              {step === 1 && <Step1Profile />}
              {step === 2 && <Step2Preferences />}
              {step === 3 && <Step3DealStructure />}
            </motion.div>
          </AnimatePresence>
        )}
      </ModalWrapper>
    </FormProvider>
  )
}
