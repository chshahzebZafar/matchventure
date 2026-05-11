"use client"
import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useForm, FormProvider } from "react-hook-form"
import ModalWrapper from "./ModalWrapper"
import Step1Founder from "./steps/startup/Step1Founder"
import Step2Details from "./steps/startup/Step2Details"
import Step3Pitch from "./steps/startup/Step3Pitch"
import { type StartupFormData } from "@/lib/schemas/startupSchema"
import Button from "@/components/ui/Button"

interface StartupModalProps {
  isOpen: boolean
  onClose: () => void
}

const STEP_LABELS = ["Founder Profile", "Startup Details", "Pitch & Traction"]
const STEP_FIELDS: (keyof StartupFormData)[][] = [
  ["startupName", "founderName", "role", "email", "country", "teamSize"],
  ["sectors", "devStage", "fundingNeed"],
  ["pitch"],
]

const stepVariants = {
  initial: { x: 40, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -40, opacity: 0 },
}

function SuccessState({ onClose }: { onClose: () => void }) {
  return (
    <div style={{ textAlign: "center", padding: "48px 32px" }}>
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
        <p style={{ fontSize: "15px", color: "var(--text-2)", maxWidth: "360px", margin: "0 auto 32px", lineHeight: 1.6 }}>
          Your startup profile is under review. You&apos;ll receive your first matched investors within 24 hours.
        </p>
        <Button variant="secondary" onClick={onClose}>
          Explore Matches →
        </Button>
      </motion.div>
    </div>
  )
}

export default function StartupModal({ isOpen, onClose }: StartupModalProps) {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const methods = useForm<StartupFormData>({
    defaultValues: {
      startupName: "", founderName: "", role: "", email: "", phone: "",
      country: "", website: "", linkedin: "", teamSize: "",
      sectors: [], devStage: "", fundingNeed: "", needs: [],
      hasProduct: false, mrr: "", activeUsers: "",
      pitch: "", traction: "", pitchDeck: undefined,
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
          let pitchDeckUrl: string | undefined

          // Upload pitch deck file if provided
          if (values.pitchDeck instanceof File) {
            const fd = new FormData()
            fd.append("file", values.pitchDeck)
            fd.append("submissionId", `str_${Date.now()}`)
            const upRes = await fetch("/api/upload", { method: "POST", body: fd })
            const upData = await upRes.json()
            if (upData.success) pitchDeckUrl = upData.url
          }

          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { pitchDeck, ...rest } = values
          await fetch("/api/submit/startup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...rest, pitchDeckUrl }),
          })
        } catch { /* best-effort */ }
        setIsSubmitting(false)
        setIsSuccess(true)
        if (typeof window !== "undefined") {
          import("canvas-confetti").then((m) => {
            m.default({
              particleCount: 120,
              spread: 80,
              origin: { y: 0.6 },
              colors: ["#00C9A7", "#5B5BD6", "#F59E0B"],
            })
          })
        }
      }
    }
  }

  const stepTitles = ["Join as Startup", "Startup Details", "Pitch & Traction"]
  const stepSubtitles = [
    "Tell us about your startup and team",
    "What stage are you at and what do you need?",
    "Share your pitch and traction",
  ]

  return (
    <FormProvider {...methods}>
      <ModalWrapper
        isOpen={isOpen}
        onClose={handleClose}
        title={isSuccess ? "" : stepTitles[step - 1]}
        subtitle={isSuccess ? "" : stepSubtitles[step - 1]}
        icon="🚀"
        accentColor="var(--teal)"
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
              {step === 1 && <Step1Founder />}
              {step === 2 && <Step2Details />}
              {step === 3 && <Step3Pitch />}
            </motion.div>
          </AnimatePresence>
        )}
      </ModalWrapper>
    </FormProvider>
  )
}
