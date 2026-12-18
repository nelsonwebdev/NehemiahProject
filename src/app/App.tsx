import { useEffect, useState } from "react"
import { NavBar, type SectionId } from "./components/NavBar"
import { Footer } from "./components/Footer"
import { ComingSoonPage } from "./components/ComingSoonPage"
import { MainPage } from "./components/MainPage"
import { LAUNCH_DATE } from "./config"

// Kept for easy revert if needed:
// import { HomePage } from "./components/HomePage"
// import { HistoryPage } from "./components/HistoryPage"
// import { NewsPage } from "./components/NewsPage"
// import { DonatePage } from "./components/DonatePage"
// import { ContactPage } from "./components/ContactPage"
// import { StoriesPage } from "./components/StoriesPage"

export default function App() {
    const [comingSoon, setComingSoon] = useState(
        () => Date.now() < LAUNCH_DATE.getTime(),
    )
    const [activeSection, setActiveSection] = useState<SectionId>("top")

    useEffect(() => {
        if (!comingSoon) return
        const id = setInterval(() => {
            if (Date.now() >= LAUNCH_DATE.getTime()) {
                setComingSoon(false)
            }
        }, 1000)
        return () => clearInterval(id)
    }, [comingSoon])

    useEffect(() => {
        if (typeof window.gtag === "function") {
            window.gtag("config", "G-SJ0F7D60SV", { page_path: "/#top" })
        }
    }, [])

    function scrollToSection(section: SectionId) {
        setActiveSection(section)

        const target = document.getElementById(section)
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" })
        } else if (section === "top") {
            window.scrollTo({ top: 0, behavior: "smooth" })
        }

        if (typeof window.gtag === "function") {
            window.gtag("config", "G-SJ0F7D60SV", {
                page_path: section === "top" ? "/" : `/#${section}`,
            })
        }
    }

    if (comingSoon) return <ComingSoonPage />

    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground">
            <NavBar
                activeSection={activeSection}
                onNavigateSection={scrollToSection}
            />

            <main className="flex-1">
                <MainPage />
            </main>

            <Footer onNavigate={scrollToSection} />
        </div>
    )
}
