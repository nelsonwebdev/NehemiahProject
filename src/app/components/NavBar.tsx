import { useState } from "react"
import { Menu, X } from "lucide-react"

export type SectionId = "top" | "history" | "stories" | "vision" | "donate"

interface NavBarProps {
    activeSection: SectionId
    onNavigateSection: (section: SectionId) => void
}

const navLinks: { label: string; section: SectionId }[] = [
    { label: "Home", section: "top" },
    { label: "Vision", section: "vision" },
    { label: "History", section: "history" },
    { label: "Stories", section: "stories" },
]

export function NavBar({ activeSection, onNavigateSection }: NavBarProps) {
    const [mobileOpen, setMobileOpen] = useState(false)

    function handleSelect(section: SectionId) {
        onNavigateSection(section)
        setMobileOpen(false)
    }

    return (
        <header className="bg-primary text-primary-foreground sticky top-0 z-50 border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
                <button
                    type="button"
                    onClick={() => handleSelect("top")}
                    className="hover:opacity-80 transition-opacity"
                >
                    <img
                        src="https://www.nelson.edu/wp-content/uploads/2026/06/Horizontal-One-Line_Inverse-White-1.png"
                        alt="Nelson University"
                        className="h-8 object-contain"
                    />
                </button>

                {/* Desktop nav */}
                <nav className="hidden md:flex items-center gap-1">
                    {navLinks.map(({ label, section }) => (
                        <button
                            key={section}
                            type="button"
                            onClick={() => handleSelect(section)}
                            className={`px-4 py-2 text-sm tracking-wide transition-colors relative ${
                                activeSection === section
                                    ? "text-white"
                                    : "text-white/70 hover:text-white"
                            }`}
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                letterSpacing: "0.05em",
                                textTransform: "uppercase",
                                fontSize: "12px",
                            }}
                        >
                            {label}
                            {activeSection === section && (
                                <span className="absolute bottom-0 left-4 right-4 h-px bg-white" />
                            )}
                        </button>
                    ))}
                    <button
                        type="button"
                        onClick={() =>
                            document
                                .getElementById("donate")
                                ?.scrollIntoView({ behavior: "smooth" })
                        }
                        className="px-5 py-2.5 bg-white text-[#502d7f] rounded-[20px] hover:opacity-90 transition-opacity"
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "13px",
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                        }}
                    >
                        Partner with Us
                    </button>
                </nav>

                {/* Mobile toggle */}
                <button
                    type="button"
                    className="md:hidden text-white"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <nav className="md:hidden bg-primary border-t border-white/10 px-6 py-4 flex flex-col gap-1">
                    {navLinks.map(({ label, section }) => (
                        <button
                            key={section}
                            type="button"
                            onClick={() => handleSelect(section)}
                            className={`text-left px-2 py-3 text-sm border-b border-white/10 transition-colors ${
                                activeSection === section
                                    ? "text-white"
                                    : "text-white/70 hover:text-white"
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                    <button
                        type="button"
                        onClick={() => handleSelect("donate")}
                        className="mt-3 px-4 py-2.5 bg-white text-primary text-xs uppercase tracking-wider text-center"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                        Partner With Us
                    </button>
                </nav>
            )}
        </header>
    )
}
