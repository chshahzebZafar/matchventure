"use client"
import { useState } from "react"
import Navbar from "@/components/nav/Navbar"
import HeroSection from "@/components/hero/HeroSection"
import LogoStrip from "@/components/sections/LogoStrip"
import HowItWorks from "@/components/sections/HowItWorks"
import UserRoles from "@/components/sections/UserRoles"
import MatchScoreVisual from "@/components/sections/MatchScoreVisual"
import Testimonials from "@/components/sections/Testimonials"
import StatsSection from "@/components/sections/StatsSection"
import CTASection from "@/components/sections/CTASection"
import Footer from "@/components/footer/Footer"
import InvestorModal from "@/components/modals/InvestorModal"
import StartupModal from "@/components/modals/StartupModal"

export default function Home() {
  const [modalOpen, setModalOpen] = useState<"investor" | "startup" | null>(null)

  const openInvestorModal = () => setModalOpen("investor")
  const openStartupModal = () => setModalOpen("startup")
  const closeModal = () => setModalOpen(null)

  return (
    <>
      <Navbar onOpenInvestor={openInvestorModal} onOpenStartup={openStartupModal} />

      <main>
        <HeroSection onOpenInvestor={openInvestorModal} onOpenStartup={openStartupModal} />
        <LogoStrip />
        <HowItWorks />
        <UserRoles onOpenInvestor={openInvestorModal} onOpenStartup={openStartupModal} />
        <MatchScoreVisual />
        <StatsSection />
        <Testimonials />
        <CTASection onOpenInvestor={openInvestorModal} onOpenStartup={openStartupModal} />
      </main>

      <Footer />

      <InvestorModal isOpen={modalOpen === "investor"} onClose={closeModal} />
      <StartupModal isOpen={modalOpen === "startup"} onClose={closeModal} />
    </>
  )
}
