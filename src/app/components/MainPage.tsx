import React, { useEffect, useRef, useState } from "react"
import { useCampaignStats, fmtDonors } from "../hooks/useCampaignStats"

type SectionId = "top" | "history" | "stories" | "donate" | "vision"

type DescriptionNode = {
    text: string
    isBullet?: boolean
    boldWords?: string[]
}

interface Priority {
    title: string
    description: DescriptionNode[]
    image: string
}

const priorities: Priority[] = [
    {
        title: "Student Impact",
        image: "https://www.nelson.edu/wp-content/uploads/2026/12/Commencement-42.jpg",
        description: [
            {
                text: "Focus: Investing directly in student success and future generations.",
                boldWords: ["Focus:"],
            },
            {
                text: "Potential Projects:",
                boldWords: ["Potential Projects:"],
            },
            { text: "Scholarships", isBullet: true },
            { text: "Student Support Programs", isBullet: true },
            { text: "Academic Dean Endowment", isBullet: true },
            { text: "Faculty & Staff Endowment", isBullet: true },
            { text: "Generosity Endowment", isBullet: true },
            {
                text: 'Messaging: "Investing in students who will impact the world."',
                boldWords: ["Messaging:"],
            },
            {
                text: '"Nelson doesn\'t complete our mission until the student completes theirs."',
            },
        ],
    },
    {
        title: "Campus Transformation",
        image: "https://www.nelson.edu/wp-content/uploads/2026/12/Administration-Building-scaled.jpg",
        description: [
            {
                text: "Focus: Creating facilities that support learning, community, and campus life.",
                boldWords: ["Focus:"],
            },
            {
                text: "Potential Projects:",
                boldWords: ["Potential Projects:"],
            },
            { text: "Health Sciences Building", isBullet: true },
            { text: "New Housing", isBullet: true },
            { text: "Athletics Complex Completion", isBullet: true },
            { text: "Campus Beautification", isBullet: true },
            { text: "Security Enhancements", isBullet: true },
            {
                text: 'Messaging: "Building spaces where students thrive."',
                boldWords: ["Messaging:"],
            },
        ],
    },
    {
        title: "Institutional Sustainability",
        image: "https://www.nelson.edu/wp-content/uploads/2026/03/AwardsBanquet-081-101212-1-scaled.jpg",
        description: [
            {
                text: "Focus: Strengthening Nelson University's future for generations.",
                boldWords: ["Focus:"],
            },
            {
                text: "Potential Projects:",
                boldWords: ["Potential Projects:"],
            },
            { text: "Debt Elimination", isBullet: true },
            { text: "IT Infrastructure Endowment", isBullet: true },
            { text: "Operational Endowments", isBullet: true },
            { text: "Strategic Growth Initiatives", isBullet: true },
            {
                text: 'Messaging: "Securing Nelson\'s Future for the next century."',
                boldWords: ["Messaging:"],
            },
        ],
    },
]

const timeline = [
    {
        year: "1927",
        title: "A Vision Begins",
        body: "Southwestern Bible School was established in Enid, Oklahoma, under the leadership of Reverend P.C. Nelson. This foundational school laid the groundwork for what would become a legacy of Spirit-led education.",
    },
    {
        year: "1931",
        title: "Expansion and Growth",
        body: "Two additional schools were established: Southern Bible Institute, operating in conjunction with the Richey Evangelistic Temple, began in Goose Creek, Texas, under the direction of Reverend J.T. Little, later relocating to Houston in 1933. Shield of Faith Bible School in Amarillo, Texas, founded by Reverend Guy Shields, offering education from grade school to Bible school.",
    },
    {
        year: "1954",
        title: "Joint Leadership",
        body: "Several Assemblies of God districts, including Arkansas, Louisiana, New Mexico, North Texas, Oklahoma, South Texas, and West Texas, took ownership of the institution, ensuring its continued growth and stability.",
    },
    {
        year: "1963",
        title: "Southwestern Assemblies of God College (SAGC)",
        body: "The institution adopted the name Southwestern Assemblies of God College (SAGC) to reflect its expanded mission.",
    },
    {
        year: "1968-1987",
        title: "Academic Expansion and Accreditation",
        body: "During this time, the school identified part of its curriculum as Southwestern Junior College of the Assemblies of God alongside SAGC. This era marked the institution's commitment to academic excellence, culminating in achieving full regional accreditation by 1989.",
    },
    {
        year: "1982-1984",
        title: "The March of Bibles",
        body: "In the 1980s, the university borrowed federal funds to complete a major renovation in the Farmer's Administration Building. While the improvements were vital, the loan's terms prohibited Bible-related classes from being held in the building, restricting its use to non-religious purposes. When Dr. Delmer Guynes became president in 1982, he led the effort to repay the federal debt years ahead of schedule. This achievement paved the way for a defining moment in the university's history. During Homecoming 1984, representatives from the university's founding schools marched the Bible back into the administration building in a powerful ceremony. Singing as they processed, participants signed four historic Bibles as a commitment to keeping God's Word central to Nelson University's mission. These Bibles remain on display today.",
    },
    {
        year: "1994",
        title: "Becoming a University",
        body: "Recognizing its growth and expanded mission, the institution was renamed Southwestern Assemblies of God University (SAGU). Graduate programs were introduced in 1996 under the Harrison Graduate School (now Nelson Graduate School).",
    },
    {
        year: "2004-2015",
        title: "Restructuring for the Future",
        body: "To meet the needs of its growing student population, the university underwent significant academic restructuring: The College of Music and Communication Arts. In 2004, two colleges were established under the university umbrella: The College of Bible and Church Ministries and The College of Arts and Professions. In 2013, The College of Business and Education was added expanding the University into three colleges. In 2015, the university received approval from regional accreditation as a Level V institution with authorization to offer doctoral programs, awarding its first doctorate in 2019.",
    },
    {
        year: "2024",
        title: "Honoring the Founder",
        body: "In 2024, the institution was renamed Nelson University after members of the Board of Regents enthusiastically voted to change the name in honor of the founder, P.C. Nelson. Nelson's vision and values inspired and guided the institution for nearly a century. The name change was deemed appropriate as the university prepares to carry this same vision into the next hundred years. The university's core identity and dedication to the Assemblies of God fellowship remain unchanged, and the university continues to be committed to empowering students in a Spirit-led learning environment to pursue their God-given callings.",
    },
    {
        year: "2027",
        title: "The Nehemiah Project",
        body: "The most ambitious campaign in the university's history is publicly launched, with a $100 million goal to honor the past but also look forward into the future.",
    },
]

const stories = [
    {
        id: 1,
        title: "Celebrating 30 years of Nelson Football: Coach John Allen",
        body: "Thirty years ago, Nelson University launched a football program with little more than a vision, a calling, and a deep trust in God. As Nelson approaches its 100th year, the story of Nelson Football stands as a testament to faith and perseverance.",
        image: "https://www.nelson.edu/wp-content/uploads/2026/10/John-Allen-6.png",
        url: "https://www.nelson.edu/news/campus-news/celebrating-30-years-of-nelson-football-coach-john-allen/",
    },
    {
        id: 2,
        title: "Becoming More than an Athlete: Abram Hicks",
        body: "At Nelson University, the student-athlete experience is about more than just playing a sport. As a sophomore on Nelson’s men’s basketball team, Abram Hicks found that Nelson provided an opportunity to grow both as an athlete and as a person. Immersed in a faith-filled community, he gained a fresh perspective on life and what it means to belong.",
        image: "https://www.nelson.edu/wp-content/uploads/2026/10/7W4A9581-scaled.webp",
        url: "https://www.nelson.edu/news/student-spotlight/becoming-more-than-an-athlete-abram-hicks/",
    },
    {
        id: 3,
        title: "Honoring First-Generation Students and Their Stories",
        body: "At Nelson University, we are proud to celebrate these trailblazers whose resilience and dedication are opening doors for generations to come. Manny Franco, a senior at Nelson University, said he is especially proud of being both a first-generation college student and a first-generation American: “I am not only a first-generation college student, but I am also a first-generation American. That is very important to my family and I. It is a privilege to be here. It is a privilege to be an American. It is a privilege to go to school here.”",
        image: "https://www.nelson.edu/wp-content/uploads/2026/11/Manny-scaled.jpg",
        url: "https://www.nelson.edu/news/campus-news/honoring-first-generation-students-and-their-stories/",
    },
]

const renderTextWithBold = (text: string, boldWords?: string[]) => {
    if (!boldWords || boldWords.length === 0) return text
    const regex = new RegExp(`(${boldWords.join("|")})`, "gi")
    const parts = text.split(regex)

    return parts.map((part, i) =>
        boldWords.some((w) => w.toLowerCase() === part.toLowerCase()) ? (
            <strong key={i} className="font-semibold text-foreground">
                {part}
            </strong>
        ) : (
            part
        ),
    )
}

export function MainPage() {
    const { donors, loading } = useCampaignStats()

    // One-time scroll reveal for Campaign Priorities
    const prioritiesRef = useRef<HTMLElement | null>(null)
    const [prioritiesVisible, setPrioritiesVisible] = useState(false)

    // Contact state
    const [submitted, setSubmitted] = useState(false)
    const [contactLoading, setContactLoading] = useState(false)
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    })

    useEffect(() => {
        const el = prioritiesRef.current
        if (!el) return

        if (el.getBoundingClientRect().top < window.innerHeight) {
            setPrioritiesVisible(true)
            return
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
                    setPrioritiesVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.05, rootMargin: "0px 0px -60px 0px" },
        )

        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    const quoteStatements = [
        "Help us lead the way in academics.",
        "Building out our athletic program.",
        "Transforming our campus with a bold investment for the next 100 years.",
        "The future won't wait, and neither will we.",
        "Join us.",
    ]

    const quoteRef = useRef<HTMLElement | null>(null)
    const [quoteVisible, setQuoteVisible] = useState(false)

    useEffect(() => {
        const el = quoteRef.current
        if (!el) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setQuoteVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.2, rootMargin: "0px 0px -80px 0px" },
        )

        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    const historyRef = useRef<HTMLDivElement | null>(null)
    const [historyVisible, setHistoryVisible] = useState(false)

    useEffect(() => {
        const el = historyRef.current
        if (!el) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHistoryVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.1, rootMargin: "0px 0px -60px 0px" },
        )

        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    const historySectionRef = useRef<HTMLElement | null>(null)
    const historyTrackRef = useRef<HTMLDivElement | null>(null)
    const [parallaxY, setParallaxY] = useState(0)
    const [activeSlide, setActiveSlide] = useState(0)
    const [isHistoryPaused, setIsHistoryPaused] = useState(false)
    const resumeTimerRef = useRef<number | null>(null)

    const pauseAutoScrollTemporarily = (ms = 4500) => {
        setIsHistoryPaused(true)
        if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
        resumeTimerRef.current = window.setTimeout(() => {
            setIsHistoryPaused(false)
        }, ms)
    }

    // Subtle scroll-linked parallax on the full-bleed campus backdrop
    useEffect(() => {
        const prefersReduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches
        if (prefersReduced) return

        let rafId = 0
        const updateParallax = () => {
            const el = historySectionRef.current
            if (!el) return
            const rect = el.getBoundingClientRect()
            const progress =
                (window.innerHeight - rect.top) /
                (window.innerHeight + rect.height)
            const clamped = Math.max(0, Math.min(1, progress))
            setParallaxY((clamped - 0.5) * 90)
        }

        const onScroll = () => {
            cancelAnimationFrame(rafId)
            rafId = requestAnimationFrame(updateParallax)
        }

        updateParallax()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => {
            window.removeEventListener("scroll", onScroll)
            cancelAnimationFrame(rafId)
        }
    }, [])

    const scrollToMilestoneIndex = (index: number) => {
        const track = historyTrackRef.current
        if (!track || timeline.length === 0) return

        const wrappedIndex =
            ((index % timeline.length) + timeline.length) % timeline.length
        const card = track.children[wrappedIndex] as HTMLElement | undefined
        if (!card) return

        track.scrollTo({
            left: card.offsetLeft - track.offsetLeft,
            behavior: "smooth",
        })
        setActiveSlide(wrappedIndex)
    }

    // Auto-advance every ~4.2s, wrapping back to index 0 after the final milestone
    useEffect(() => {
        if (isHistoryPaused || timeline.length <= 1) return

        const intervalId = window.setInterval(() => {
            const track = historyTrackRef.current
            if (!track) return

            const nearEnd =
                track.scrollLeft + track.clientWidth >= track.scrollWidth - 24
            if (nearEnd) {
                scrollToMilestoneIndex(0)
            } else {
                const step =
                    window.innerWidth >= 1024
                        ? 3
                        : window.innerWidth >= 640
                          ? 2
                          : 1
                scrollToMilestoneIndex(activeSlide + step)
            }
        }, 4200)

        return () => window.clearInterval(intervalId)
    }, [activeSlide, isHistoryPaused, timeline.length])

    useEffect(() => {
        return () => {
            if (resumeTimerRef.current)
                window.clearTimeout(resumeTimerRef.current)
        }
    }, [])

    const handleTrackScroll = () => {
        const track = historyTrackRef.current
        if (!track) return
        const cards = Array.from(track.children) as HTMLElement[]
        const currentLeft = track.scrollLeft + 24
        let closest = 0
        let minDiff = Infinity
        cards.forEach((card, idx) => {
            const diff = Math.abs(
                card.offsetLeft - track.offsetLeft - currentLeft,
            )
            if (diff < minDiff) {
                minDiff = diff
                closest = idx
            }
        })
        setActiveSlide(closest)
    }

    const [flippedPriorities, setFlippedPriorities] = useState<
        Record<number, boolean>
    >({})

    const togglePriorityFlip = (index: number) => {
        setFlippedPriorities((prev) => ({ ...prev, [index]: !prev[index] }))
    }

    function scrollToSection(id: SectionId) {
        const el = document.getElementById(id)
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" })
        }
    }

    function handleChange(
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
    ) {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setContactLoading(true)

        const payload = {
            ...form,
            access_key: "e89d1bab-f05c-4583-b6e7-685ef28caaa6",
        }

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify(payload),
            })

            const result = await response.json()

            if (response.ok && (result.success || result.ok !== false)) {
                setSubmitted(true)
            } else {
                alert(
                    "There was an issue transmitting your message. Please try again.",
                )
            }
        } catch (error) {
            console.error("Form submission error:", error)
            alert(
                "A network error occurred. Please verify your connection and try again.",
            )
        } finally {
            setContactLoading(false)
        }
    }

    const pieSectionRef = useRef<HTMLElement | null>(null)
    const [pieProgress, setPieProgress] = useState(0)
    const [hoveredSlice, setHoveredSlice] = useState<number | null>(null)

    // Fill in your 7 real project names and percentages (total should equal 100)
    const givingProjects = [
        { label: "Project 1", percentage: 24, color: "#502d7f" }, // Nelson Purple
        { label: "Project 2", percentage: 18, color: "#7c3aed" }, // Royal Violet
        { label: "Project 3", percentage: 15, color: "#0ea5e9" }, // Sky Blue
        { label: "Project 4", percentage: 14, color: "#10b981" }, // Emerald
        { label: "Project 5", percentage: 12, color: "#f59e0b" }, // Amber Gold
        { label: "Project 6", percentage: 10, color: "#f43f5e" }, // Rose Coral
        { label: "Project 7", percentage: 7, color: "#ec4899" }, // Magenta
    ]

    useEffect(() => {
        const el = pieSectionRef.current
        if (!el) return

        let frameId = 0
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return
                observer.disconnect()

                const duration = 1600 // ms for full clockwise sweep
                const start = performance.now()

                const animate = (now: number) => {
                    const elapsed = now - start
                    const t = Math.min(elapsed / duration, 1)
                    // Smooth ease-out cubic curve
                    const eased = 1 - Math.pow(1 - t, 3)
                    setPieProgress(eased)
                    if (t < 1) {
                        frameId = requestAnimationFrame(animate)
                    }
                }

                frameId = requestAnimationFrame(animate)
            },
            { threshold: 0.3 },
        )

        observer.observe(el)
        return () => {
            observer.disconnect()
            cancelAnimationFrame(frameId)
        }
    }, [])

    const polarToCartesian = (
        cx: number,
        cy: number,
        r: number,
        angleDeg: number,
    ) => {
        const rad = ((angleDeg - 90) * Math.PI) / 180
        return {
            x: cx + r * Math.cos(rad),
            y: cy + r * Math.sin(rad),
        }
    }

    const describePieSlice = (
        cx: number,
        cy: number,
        r: number,
        startAngle: number,
        endAngle: number,
    ) => {
        if (endAngle - startAngle >= 359.99) {
            return [
                `M ${cx} ${cy - r}`,
                `A ${r} ${r} 0 1 0 ${cx} ${cy + r}`,
                `A ${r} ${r} 0 1 0 ${cx} ${cy - r}`,
                "Z",
            ].join(" ")
        }

        const start = polarToCartesian(cx, cy, r, endAngle)
        const end = polarToCartesian(cx, cy, r, startAngle)
        const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1"

        return [
            `M ${cx} ${cy}`,
            `L ${start.x} ${start.y}`,
            `A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
            "Z",
        ].join(" ")
    }

    return (
        <div id="top">
            {/* Hero */}
            <section className="relative w-full bg-[#000010] overflow-hidden">
                {/* Mobile (4x3) */}
                <div className="block md:hidden w-full aspect-[4/3] bg-[#000010]">
                    <video
                        src="https://www.nelson.edu/wp-content/uploads/2026/12/Centennial_Bumper_4x3.mp4"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        className="w-full h-full object-cover pointer-events-none"
                    />
                </div>

                {/* Desktop (16x9) */}
                <div className="hidden md:block w-full aspect-video max-h-[82vh] bg-[#000010]">
                    <video
                        src="https://www.nelson.edu/wp-content/uploads/2026/12/Centennial_Bumper_16x9.mp4"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        className="w-full h-full object-cover pointer-events-none"
                    />
                </div>

                {/* Dark scrim for text contrast */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(180deg, rgba(0, 0, 16, 0.35) 0%, rgba(0, 0, 16, 0.52) 55%, rgba(0, 0, 16, 0.72) 100%)",
                    }}
                />

                {/* Overlay Text */}
                <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
                    <h1
                        className="text-white drop-shadow-md w-full leading-tight"
                        style={{
                            fontFamily: "'capitolium-2', serif",
                            fontSize: "clamp(2.25rem, 6.5vw, 5rem)", // 36px on mobile -> 80px on desktop
                        }}
                    >
                        The Nehemiah Project
                    </h1>

                    <p
                        className="mt-3 sm:mt-4 max-w-2xl text-white/90 leading-relaxed drop-shadow"
                        style={{
                            fontFamily: "'elza', sans-serif",
                            fontSize: "clamp(0.95rem, 2.2vw, 1.5rem)", // ~15px on mobile -> 24px on desktop
                        }}
                    >
                        (INSERT TAGLINE HERE)
                    </p>
                </div>
            </section>

            {/* About / Project Overview Section */}
            <section
                id="about"
                className="w-full py-20 md:py-28 px-6 scroll-mt-20"
                style={{ backgroundColor: "#000010" }}
            >
                <div className="max-w-4xl mx-auto text-center">
                    <p
                        className="uppercase tracking-widest mb-3"
                        style={{
                            fontFamily: "'elza', sans-serif",
                            fontSize: "16px",
                            letterSpacing: "0.2em",
                            color: "#c5c0e0",
                        }}
                    >
                        About the Campaign
                    </p>

                    <h2
                        className="text-white mb-6"
                        style={{
                            fontFamily: "'capitolium-2', serif",
                            fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                            lineHeight: 1.2,
                        }}
                    >
                        The Nehemiah Project
                    </h2>

                    <p
                        className="text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
                        style={{ fontFamily: "'elza', sans-serif" }}
                    >
                        The Nehemiah Project is Nelson University's fundraising
                        campaign designed to position the institution for its
                        next century of Kingdom impact. The campaign seeks to
                        raise $100 million by 2031 while fostering a culture of
                        generosity, celebration, and unity among alumni,
                        students, faculty, staff, donors, churches, and
                        community partners. <br /> <br />
                        The campaign will focus on three strategic investment
                        priorities that strengthen the student experience,
                        expand campus infrastructure, and secure Nelson
                        University's long-term sustainability.
                    </p>
                </div>
            </section>

            <div className="h-1" style={{ backgroundColor: "#a1a8ae" }} />

            {/* Featured Quote Section */}
            <section ref={quoteRef} className="w-full py-20 overflow-x-clip">
                <div
                    className="w-full px-6 mx-auto flex flex-col gap-5 text-center"
                    style={{
                        fontFamily: "'capitolium-2', serif",
                        fontSize: "clamp(1.35rem, 2.8vw, 2.15rem)",
                        fontWeight: 600,
                        lineHeight: 1.35,
                        color: "rgba(0, 0, 16, 0.7)",
                    }}
                >
                    {quoteStatements.map((statement, index) => {
                        const fromLeft = index % 2 === 0
                        return (
                            <div
                                key={statement}
                                className={`py-2 ${
                                    quoteVisible
                                        ? fromLeft
                                            ? "statement-fly-left"
                                            : "statement-fly-right"
                                        : `opacity-0 ${
                                              fromLeft
                                                  ? "-translate-x-[calc(50vw+50%)]"
                                                  : "translate-x-[calc(50vw+50%)]"
                                          }`
                                }`}
                                style={{
                                    animationDelay: quoteVisible
                                        ? `${index * 1000}ms`
                                        : "0ms",
                                }}
                            >
                                <p>{statement}</p>
                            </div>
                        )
                    })}
                    {/* Partner with Us CTA */}
                    <div
                        className={`mt-6 transition-opacity duration-2500 ease-out ${
                            quoteVisible ? "opacity-100" : "opacity-0"
                        }`}
                        style={{
                            transitionDelay: quoteVisible
                                ? `${quoteStatements.length * 1050 + 850}ms`
                                : "0ms",
                        }}
                    >
                        <a
                            href="#donate"
                            onClick={(e) => {
                                e.preventDefault()
                                document
                                    .getElementById("donate")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }}
                            className="inline-flex items-center justify-center px-8 py-3.5 rounded-[20px] text-white text-base font-medium shadow-md hover:opacity-90 hover:-translate-y-0.5 transition-all"
                            style={{
                                fontFamily: "'elza', sans-serif",
                                backgroundColor: "#502d7f",
                            }}
                        >
                            Partner with Us
                        </a>
                    </div>
                </div>
            </section>

            {/* Campaign Priorities */}
            <section
                ref={prioritiesRef}
                className="py-24"
                style={{ backgroundColor: "#502d7f" }}
            >
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 border-b border-white/20 pb-6">
                        <div>
                            <p
                                className="uppercase tracking-widest mb-2"
                                style={{
                                    fontFamily: "'elza', sans-serif",
                                    fontSize: "16px",
                                    letterSpacing: "0.2em",
                                    color: "#c5c0e0",
                                }}
                            >
                                What We're Building
                            </p>
                            <h2
                                className="text-white"
                                style={{
                                    fontFamily: "'capitolium-2', serif",
                                    fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                                }}
                            >
                                Three Campaign Priorities
                            </h2>
                        </div>
                        <button
                            type="button"
                            onClick={() => scrollToSection("history")}
                            className="text-sm text-white/80 hover:text-white hover:underline underline-offset-4 transition-colors self-start sm:self-auto"
                        >
                            Learn about our history →
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {priorities.map((item, index) => {
                            const isFlipped = Boolean(flippedPriorities[index])
                            const imageSrc =
                                (item as { image?: string }).image ||
                                "https://placehold.co/800x600/2a1647/ffffff?text=Priority+Image"

                            return (
                                <div
                                    key={item.title}
                                    className={
                                        prioritiesVisible
                                            ? "priority-fly-in"
                                            : "opacity-0 translate-y-24"
                                    }
                                    style={{
                                        animationDelay: prioritiesVisible
                                            ? `${index * 750}ms`
                                            : "0ms",
                                    }}
                                >
                                    <button
                                        type="button"
                                        onClick={() =>
                                            togglePriorityFlip(index)
                                        }
                                        aria-pressed={isFlipped}
                                        aria-label={`${item.title} — click to ${
                                            isFlipped
                                                ? "show front"
                                                : "read details"
                                        }`}
                                        className="group relative h-[460px] sm:h-[440px] lg:h-[420px] w-full text-left focus:outline-none"
                                        style={{
                                            perspective: "1200px",
                                            WebkitPerspective: "1200px",
                                        }}
                                    >
                                        <div
                                            className={`relative h-full w-full rounded-[20px] transition-transform duration-700 ${
                                                isFlipped
                                                    ? "group-hover:translate-y-0"
                                                    : "group-hover:-translate-y-1.5"
                                            }`}
                                            style={{
                                                transformStyle: "preserve-3d",
                                                WebkitTransformStyle:
                                                    "preserve-3d",
                                                transform: isFlipped
                                                    ? "rotateY(180deg)"
                                                    : "rotateY(0deg)",
                                                WebkitTransform: isFlipped
                                                    ? "rotateY(180deg)"
                                                    : "rotateY(0deg)",
                                            }}
                                        >
                                            {/* Front */}
                                            <div
                                                className="absolute inset-0 rounded-[20px] overflow-hidden border border-white/20 shadow-md"
                                                style={{
                                                    backfaceVisibility:
                                                        "hidden",
                                                    WebkitBackfaceVisibility:
                                                        "hidden",
                                                    transform: "translateZ(0)",
                                                }}
                                            >
                                                <img
                                                    src={imageSrc}
                                                    alt={item.title}
                                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                                <div
                                                    aria-hidden="true"
                                                    className="absolute inset-0"
                                                    style={{
                                                        background:
                                                            "linear-gradient(180deg, rgba(0, 0, 16, 0.28) 0%, rgba(0, 0, 16, 0.72) 100%)",
                                                    }}
                                                />
                                                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                                                    <h3
                                                        className="text-white drop-shadow-md leading-tight"
                                                        style={{
                                                            fontFamily:
                                                                "'capitolium-2', serif",
                                                            fontSize:
                                                                "clamp(1.75rem, 2.5vw, 2.4rem)",
                                                        }}
                                                    >
                                                        {item.title}
                                                    </h3>
                                                    <span
                                                        className="mt-4 text-xs uppercase tracking-widest text-white/80"
                                                        style={{
                                                            fontFamily:
                                                                "'elza', sans-serif",
                                                            letterSpacing:
                                                                "0.18em",
                                                        }}
                                                    >
                                                        Click to learn more
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Back */}
                                            <div
                                                className="absolute inset-0 rounded-[20px] bg-card border border-white/20 p-7 shadow-xl flex flex-col justify-between overflow-y-auto"
                                                style={{
                                                    backfaceVisibility:
                                                        "hidden",
                                                    WebkitBackfaceVisibility:
                                                        "hidden",
                                                    transform:
                                                        "rotateY(180deg) translateZ(0)",
                                                    WebkitTransform:
                                                        "rotateY(180deg) translateZ(0)",
                                                }}
                                            >
                                                <div>
                                                    <h3
                                                        className="mb-3"
                                                        style={{
                                                            fontFamily:
                                                                "'capitolium-2', serif",
                                                            fontSize: "19px",
                                                            color: "#502d7f",
                                                        }}
                                                    >
                                                        {item.title}
                                                    </h3>
                                                    <div className="text-muted-foreground text-sm leading-relaxed">
                                                        {item.description.map(
                                                            (node, i) => (
                                                                <p
                                                                    key={i}
                                                                    className={`mb-1.5 ${
                                                                        node.isBullet
                                                                            ? "flex items-start gap-2 pl-4"
                                                                            : ""
                                                                    }`}
                                                                >
                                                                    {node.isBullet && (
                                                                        <span className="text-primary">
                                                                            •
                                                                        </span>
                                                                    )}
                                                                    <span>
                                                                        {renderTextWithBold(
                                                                            node.text,
                                                                            node.boldWords,
                                                                        )}
                                                                    </span>
                                                                </p>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                                <span
                                                    className="mt-4 text-xs uppercase tracking-widest self-end"
                                                    style={{
                                                        fontFamily:
                                                            "'elza', sans-serif",
                                                        letterSpacing: "0.16em",
                                                        color: "#502d7f",
                                                    }}
                                                >
                                                    ← Flip back
                                                </span>
                                            </div>
                                        </div>
                                    </button>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Scripture */}
            <section style={{ backgroundColor: "#c5c0e0" }}>
                <div className="max-w-4xl mx-auto px-6 py-20 text-center">
                    <p
                        className="uppercase tracking-widest mb-8"
                        style={{
                            fontFamily: "'elza', sans-serif",
                            fontSize: "16px",
                            letterSpacing: "0.2em",
                            color: "#000010",
                            opacity: 0.6,
                        }}
                    >
                        Guiding Scripture
                    </p>
                    <blockquote
                        style={{
                            fontFamily: "'capitolium-2', serif",
                            fontSize: "clamp(1.5rem, 3vw, 2.75rem)",
                            fontWeight: 600,
                            lineHeight: 1.3,
                            color: "#000010",
                        }}
                    >
                        <q>
                            O Lord, let your ear be attentive to the prayer of
                            your servant, and to the prayer of your servants who
                            delight to fear your name, and give success to your
                            servant today, and grant him mercy in the sight of
                            this man.
                        </q>
                    </blockquote>
                    <p
                        className="mt-8"
                        style={{
                            fontFamily: "'capitolium-2', serif",
                            fontSize: "20px",
                            color: "#502d7f",
                            fontStyle: "italic",
                        }}
                    >
                        Nehemiah 1:11
                    </p>
                </div>
            </section>

            {/* From the President */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="relative">
                        <div
                            className="bg-muted overflow-hidden"
                            style={{
                                aspectRatio: "4/4",
                                maxHeight: "600px",
                                borderRadius: "20px",
                            }}
                        >
                            <img
                                src="https://www.nelson.edu/wp-content/uploads/2026/11/PRESIDENT-KERMIT-BRIDGES-scaled.jpg"
                                alt="University President"
                                className="w-full h-full object-cover object-top"
                            />
                        </div>
                        <div
                            className="absolute bottom-0 left-0 right-0 bg-primary px-6 py-4"
                            style={{ borderRadius: "0 0 20px 20px" }}
                        >
                            <p
                                style={{
                                    fontFamily: "'capitolium-2', serif",
                                    fontSize: "17px",
                                    color: "white",
                                    fontWeight: 600,
                                }}
                            >
                                Dr. Kermit Bridges
                            </p>
                            <p
                                className="text-white/60 text-xs mt-0.5 uppercase tracking-widest"
                                style={{ fontFamily: "'elza', sans-serif" }}
                            >
                                President, Nelson University
                            </p>
                        </div>
                    </div>

                    <div>
                        <p
                            className="text-primary text-xs uppercase tracking-widest mb-4"
                            style={{
                                fontFamily: "'elza', sans-serif",
                                fontSize: "16px",
                            }}
                        >
                            From the President
                        </p>
                        <h2
                            className="mb-8"
                            style={{
                                fontFamily: "'capitolium-2', serif",
                                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                                lineHeight: "1.3",
                            }}
                        >
                            <q>
                                The Nehemiah Project is not simply a fundraising
                                campaign. It is a declaration of faith. Faith
                                that God is not finished with Nelson University.
                                Faith that our best days lie ahead. Faith that
                                together, we can build something worthy of the
                                calling we have received.
                            </q>
                        </h2>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section
                className="border-y border-border"
                style={{ backgroundColor: "#c5c0e0" }}
            >
                <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <h2
                            style={{
                                fontFamily: "'capitolium-2', serif",
                                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                                color: "#000010",
                            }}
                        >
                            Every Gift Shapes Our Future
                        </h2>
                        <p
                            className="mt-2 max-w-xl"
                            style={{ color: "#000010", opacity: 0.7 }}
                        >
                            Gifts of every size matter. Join{" "}
                            {loading
                                ? "our donors"
                                : fmtDonors(donors) + " donors"}{" "}
                            who are investing in Nelson's next chapter.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => scrollToSection("donate")}
                        className="px-8 py-4 bg-primary text-primary-foreground rounded-[20px] hover:opacity-90 transition-opacity whitespace-nowrap"
                        style={{
                            fontFamily: "'elza', sans-serif",
                            fontSize: "13px",
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                        }}
                    >
                        Partner With Us
                    </button>
                </div>
            </section>

            {/* Giving Pie Chart */}
            <section
                id="vision"
                ref={pieSectionRef}
                className="w-full py-20 md:py-28 px-6 scroll-mt-20 bg-switch-background"
            >
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-14">
                        <p
                            className="uppercase tracking-widest mb-3"
                            style={{
                                fontFamily: "'elza', sans-serif",
                                fontSize: "16px",
                                letterSpacing: "0.2em",
                                color: "#502d7f",
                            }}
                        >
                            Stewardship & Impact
                        </p>
                        <h2
                            className="mb-4"
                            style={{
                                fontFamily: "'capitolium-2', serif",
                                fontSize: "60px",
                                color: "rgba(255, 255, 255, 0.72)",
                            }}
                        >
                            Where Every Gift Goes
                        </h2>
                        <p
                            className="max-w-2xl mx-auto text-base sm:text-lg leading-relaxed"
                            style={{
                                fontFamily: "'elza', sans-serif",
                                fontSize: "20px",
                                color: "rgba(255, 255, 255, 0.72)",
                            }}
                        >
                            An allocation breakdown of total campaign giving
                            across seven key initiatives.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Animated Pie Chart */}
                        <div className="flex justify-center">
                            <div className="relative w-full max-w-[380px] aspect-square">
                                <svg
                                    viewBox="0 0 100 100"
                                    className="w-full h-full drop-shadow-md overflow-visible"
                                    role="img"
                                    aria-label="Pie chart showing percentage of total giving allocated to seven projects"
                                >
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="48"
                                        fill="#f1f0f7"
                                    />

                                    {(() => {
                                        const totalSweep = pieProgress * 360
                                        let runningPercent = 0

                                        return givingProjects.map(
                                            (project, idx) => {
                                                const sliceStartDeg =
                                                    (runningPercent / 100) * 360
                                                runningPercent +=
                                                    project.percentage
                                                const sliceEndDeg =
                                                    (runningPercent / 100) * 360

                                                if (totalSweep <= sliceStartDeg)
                                                    return null

                                                const clampedEndDeg = Math.min(
                                                    totalSweep,
                                                    sliceEndDeg,
                                                )
                                                const isActive =
                                                    hoveredSlice === null ||
                                                    hoveredSlice === idx

                                                return (
                                                    <path
                                                        key={project.label}
                                                        d={describePieSlice(
                                                            50,
                                                            50,
                                                            48,
                                                            sliceStartDeg,
                                                            clampedEndDeg,
                                                        )}
                                                        fill={project.color}
                                                        stroke="#ffffff"
                                                        strokeWidth="0.6"
                                                        onMouseEnter={() =>
                                                            setHoveredSlice(idx)
                                                        }
                                                        onMouseLeave={() =>
                                                            setHoveredSlice(
                                                                null,
                                                            )
                                                        }
                                                        className="cursor-pointer transition-opacity duration-200"
                                                        style={{
                                                            opacity: isActive
                                                                ? 1
                                                                : 0.35,
                                                        }}
                                                    />
                                                )
                                            },
                                        )
                                    })()}
                                </svg>
                            </div>
                        </div>

                        {/* Interactive 7-Item Legend */}
                        <div className="space-y-3">
                            {givingProjects.map((project, idx) => {
                                const isHovered = hoveredSlice === idx
                                return (
                                    <div
                                        key={project.label}
                                        onMouseEnter={() =>
                                            setHoveredSlice(idx)
                                        }
                                        onMouseLeave={() =>
                                            setHoveredSlice(null)
                                        }
                                        className={`flex items-center justify-between gap-4 px-5 py-3.5 rounded-[20px] border transition-all duration-200 cursor-pointer ${
                                            isHovered
                                                ? "bg-[#f6f5fb] border-[#502d7f]/40 shadow-sm -translate-y-0.5"
                                                : "bg-white border-gray-200/80"
                                        }`}
                                    >
                                        <div className="flex items-center gap-3.5">
                                            <span
                                                className="w-4 h-4 rounded-full shrink-0 shadow-sm"
                                                style={{
                                                    backgroundColor:
                                                        project.color,
                                                }}
                                            />
                                            <span
                                                className="text-sm sm:text-base font-medium"
                                                style={{
                                                    fontFamily:
                                                        "'elza', sans-serif",
                                                    color: "#000010",
                                                }}
                                            >
                                                {project.label}
                                            </span>
                                        </div>
                                        <span
                                            className="text-lg font-semibold tabular-nums"
                                            style={{
                                                fontFamily:
                                                    "'capitolium-2', serif",
                                                color: project.color,
                                            }}
                                        >
                                            {project.percentage}%
                                        </span>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* History Section */}
            <section
                id="history"
                className="relative scroll-mt-20 py-24 overflow-hidden"
                style={{ backgroundColor: "#000010" }}
                onMouseEnter={() => setIsHistoryPaused(true)}
                onMouseLeave={() => setIsHistoryPaused(false)}
            >
                {/* Fixed background creates the window-reveal effect as the section scrolls past */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-cover bg-center bg-scroll md:bg-fixed"
                    style={{
                        backgroundImage: `url(https://www.nelson.edu/wp-content/uploads/2026/12/Admin_flyover-copy.png)`,
                    }}
                />

                {/* Dark/purple gradient overlay */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(180deg, rgba(0, 0, 16, 0.58) 0%, rgba(80, 45, 127, 0.52) 55%, rgba(0, 0, 16, 0.72) 100%)",
                    }}
                />

                {/* Normal-flow content (cards sit cleanly over the window) */}
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                        <div>
                            <p
                                className="uppercase tracking-widest mb-2"
                                style={{
                                    fontFamily: '"elza", sans-serif',
                                    fontSize: "16px",
                                    letterSpacing: "0.2em",
                                    color: "#c5c0e0",
                                }}
                            >
                                Milestones
                            </p>
                            <h3
                                className="text-white"
                                style={{
                                    fontFamily: '"capitolium-2", serif',
                                    fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                                }}
                            >
                                Key Moments in Our History
                            </h3>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => {
                                    pauseAutoScrollTemporarily()
                                    const step =
                                        window.innerWidth >= 1024
                                            ? 3
                                            : window.innerWidth >= 640
                                              ? 2
                                              : 1
                                    scrollToMilestoneIndex(activeSlide - step)
                                }}
                                aria-label="Previous history milestones"
                                className="px-4 py-2 rounded-[20px] border border-white/30 bg-[#000010]/50 text-white text-sm hover:bg-white hover:text-[#502d7f] transition-colors"
                            >
                                ← Prev
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    pauseAutoScrollTemporarily()
                                    const step =
                                        window.innerWidth >= 1024
                                            ? 3
                                            : window.innerWidth >= 640
                                              ? 2
                                              : 1
                                    scrollToMilestoneIndex(activeSlide + step)
                                }}
                                aria-label="Next history milestones"
                                className="px-4 py-2 rounded-[20px] border border-white/30 bg-[#000010]/50 text-white text-sm hover:bg-white hover:text-[#502d7f] transition-colors"
                            >
                                Next →
                            </button>
                        </div>
                    </div>

                    {/* Interactive horizontal track */}
                    <div
                        ref={historyTrackRef}
                        onScroll={handleTrackScroll}
                        onPointerDown={() => pauseAutoScrollTemporarily(6000)}
                        onWheel={() => pauseAutoScrollTemporarily(5000)}
                        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                        {timeline.map((item) => (
                            <article
                                key={item.year}
                                className="snap-start shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-card/95 backdrop-blur-sm border border-white/20 rounded-[20px] p-6 shadow-xl flex flex-col justify-between min-h-[300px] transition-transform duration-200 ease-out hover:-translate-y-1.5"
                            >
                                <div>
                                    <span
                                        className="block mb-2 font-semibold text-[14px]"
                                        style={{
                                            fontFamily: '"capitolium-2", serif',
                                            color: "#502d7f",
                                        }}
                                    >
                                        {item.year}
                                    </span>
                                    <h4
                                        className="mb-3 text-[#000010]"
                                        style={{
                                            fontFamily: '"capitolium-2", serif',
                                            fontSize: "18px",
                                        }}
                                    >
                                        {item.title}
                                    </h4>
                                    <p
                                        className="text-sm leading-relaxed"
                                        style={{
                                            fontFamily: '"elza", sans-serif',
                                            color: "rgba(0, 0, 16, 0.78)",
                                        }}
                                    >
                                        {item.body}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Quick jump indicators */}
                    <div className="flex items-center justify-center gap-2 mt-6">
                        {timeline.map((item, idx) => (
                            <button
                                key={item.year}
                                type="button"
                                aria-label={`Jump to ${item.year}`}
                                onClick={() => {
                                    pauseAutoScrollTemporarily()
                                    scrollToMilestoneIndex(idx)
                                }}
                                className={`h-2.5 rounded-full transition-all ${
                                    activeSlide === idx
                                        ? "w-7 bg-white"
                                        : "w-2.5 bg-white/40 hover:bg-white/70"
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Stories Section */}
            <section
                id="stories"
                className="max-w-7xl mx-auto px-6 py-20 scroll-mt-20"
            >
                <div className="mb-12 border-b border-border pb-6">
                    <p
                        className="text-primary text-xs uppercase tracking-widest mb-2"
                        style={{
                            fontFamily: "'elza', sans-serif",
                            fontSize: "16px",
                        }}
                    >
                        Impact Stories
                    </p>
                    <h2
                        style={{
                            fontFamily: "'capitolium-2', serif",
                            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                        }}
                    >
                        Stories of Impact
                    </h2>
                </div>

                <div className="space-y-12">
                    {stories.map((story, i) => (
                        <article
                            key={story.id}
                            className={`grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border bg-card rounded-[20px] overflow-hidden hover:border-primary/40 transition-colors ${
                                i % 2 === 1 ? "lg:[direction:rtl]" : ""
                            }`}
                        >
                            <div
                                className="bg-muted overflow-hidden"
                                style={{ minHeight: "340px", direction: "ltr" }}
                            >
                                <img
                                    src={story.image}
                                    alt={story.title}
                                    className="w-full h-full object-cover"
                                    style={{ minHeight: "340px" }}
                                />
                            </div>
                            <div
                                className="p-8 md:p-10 flex flex-col justify-center"
                                style={{ direction: "ltr" }}
                            >
                                <h3
                                    className="mb-3"
                                    style={{
                                        fontFamily: "'capitolium-2', serif",
                                        fontSize: "24px",
                                        lineHeight: "1.35",
                                    }}
                                >
                                    {story.title}
                                </h3>
                                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                                    {story.body}
                                </p>
                                <div>
                                    <a
                                        href={story.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center px-5 py-2.5 rounded-[20px] text-white text-sm font-medium hover:opacity-90 transition-opacity"
                                        style={{
                                            fontFamily: "'elza', sans-serif",
                                            backgroundColor: "#502d7f",
                                        }}
                                    >
                                        Read Full Story ↗
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Donate & Contact */}
            <section
                id="donate"
                className="scroll-mt-20 py-24 text-white"
                style={{ backgroundColor: "#502d7f" }}
            >
                <div className="max-w-3xl mx-auto px-6 text-center">
                    {/* Donate Intro */}
                    <p
                        className="uppercase tracking-widest mb-3"
                        style={{
                            fontFamily: "'elza', sans-serif",
                            fontSize: "20px",
                            letterSpacing: "0.2em",
                            color: "#c5c0e0",
                        }}
                    >
                        Partner With Us
                    </p>
                    <h2
                        className="text-white mb-6"
                        style={{
                            fontFamily: "'capitolium-2', serif",
                            fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                            lineHeight: 1.25,
                        }}
                    >
                        Invest in the Next 100 Years
                    </h2>
                    <p className="text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
                        Your generosity fuels the Nehemiah Project—strengthening
                        academics, elevating athletics, and transforming the
                        Nelson University campus for generations to come.
                        <br />
                    </p>
                    {/* Form */}
                    <div className="lg:col-span-2">
                        <div
                            className="bg-card border border-border p-8"
                            style={{ borderRadius: "20px" }}
                        >
                            {submitted ? (
                                <div className="text-center py-20">
                                    <div
                                        className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                                        style={{ backgroundColor: "#c5c0e0" }}
                                    >
                                        <svg
                                            width="28"
                                            height="28"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            style={{ color: "#502d7f" }}
                                        >
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    </div>
                                    <h2
                                        style={{
                                            fontFamily: "'capitolium-2', serif",
                                            fontSize: "24px",
                                        }}
                                        className="mb-3"
                                    >
                                        Thank You, {form.name.split(" ")[0]}
                                    </h2>
                                    <p className="text-muted-foreground max-w-sm mx-auto text-sm leading-relaxed">
                                        We've received your message and will
                                        respond as soon as we can. We look
                                        forward to speaking with you.
                                    </p>
                                    <button
                                        onClick={() => {
                                            setSubmitted(false)
                                            setForm({
                                                name: "",
                                                email: "",
                                                phone: "",
                                                message: "",
                                            })
                                        }}
                                        className="mt-6 text-primary text-sm hover:underline underline-offset-4"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h2
                                        className="mb-6"
                                        style={{
                                            fontFamily: "'capitolium-2', serif",
                                            fontSize: "22px",
                                            color: "#000010",
                                        }}
                                    >
                                        To make a donation, please contact our
                                        advancement team.
                                    </h2>
                                    <form
                                        onSubmit={handleSubmit}
                                        className="space-y-5"
                                    >
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <label
                                                    className="block text-xs uppercase tracking-wide text-muted-foreground mb-2"
                                                    htmlFor="name"
                                                >
                                                    Full Name *
                                                </label>
                                                <input
                                                    id="name"
                                                    name="name"
                                                    required
                                                    value={form.name}
                                                    onChange={handleChange}
                                                    className="w-full border border-border bg-input-background px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
                                                    placeholder="Jane Smith"
                                                />
                                            </div>
                                            <div>
                                                <label
                                                    className="block text-xs uppercase tracking-wide text-muted-foreground mb-2"
                                                    htmlFor="email"
                                                >
                                                    Email Address *
                                                </label>
                                                <input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    required
                                                    value={form.email}
                                                    onChange={handleChange}
                                                    className="w-full border border-border bg-input-background px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
                                                    placeholder="jane@example.com"
                                                />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <label
                                                    className="block text-xs uppercase tracking-wide text-muted-foreground mb-2"
                                                    htmlFor="phone"
                                                >
                                                    Phone Number
                                                </label>
                                                <input
                                                    id="phone"
                                                    name="phone"
                                                    type="tel"
                                                    value={form.phone}
                                                    onChange={handleChange}
                                                    className="w-full border border-border bg-input-background px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
                                                    placeholder="+1 (972) 555-0000"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label
                                                className="block text-xs uppercase tracking-wide text-muted-foreground mb-2"
                                                htmlFor="message"
                                            >
                                                Message *
                                            </label>
                                            <textarea
                                                id="message"
                                                name="message"
                                                required
                                                rows={6}
                                                value={form.message}
                                                onChange={handleChange}
                                                className="w-full border border-border bg-input-background px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                                                placeholder="How can we serve you?"
                                            />
                                        </div>
                                        <div className="flex items-center justify-between pt-2">
                                            <p className="text-xs text-muted-foreground">
                                                * Required fields
                                            </p>
                                            <button
                                                type="submit"
                                                disabled={loading} // Disabled when loading is active
                                                className="px-8 py-3 bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
                                                style={{
                                                    fontFamily:
                                                        "'elza', sans-serif",
                                                    fontSize: "12px",
                                                    letterSpacing: "0.07em",
                                                    textTransform: "uppercase",
                                                    borderRadius: "20px",
                                                }}
                                            >
                                                {loading
                                                    ? "Sending..."
                                                    : "Send Message"}
                                            </button>
                                        </div>
                                    </form>
                                </>
                            )}
                        </div>
                    </div>
                    {/* Divider */}
                    <div className="w-24 h-px bg-white/25 mx-auto mb-12" />
                    <hr style={{ backgroundColor: "white" }} /> <br />
                    {/* Contact Anchor */}
                    <div id="contact" className="scroll-mt-24">
                        <p
                            className="uppercase tracking-widest mb-3"
                            style={{
                                fontFamily: "'elza', sans-serif",
                                fontSize: "11px",
                                letterSpacing: "0.2em",
                                color: "#c5c0e0",
                            }}
                        ></p>
                        <h3
                            className="text-white mb-6"
                            style={{
                                fontFamily: "'capitolium-2', serif",
                                fontSize: "clamp(1.35rem, 2.5vw, 2rem)",
                            }}
                        >
                            Connect With Our Team
                        </h3>

                        <div className="space-y-2 text-white/85 text-sm leading-relaxed mb-8">
                            <p style={{ fontSize: "20px", fontWeight: "bold" }}>
                                Nelson University
                            </p>
                            <p style={{ fontSize: "16px" }}>
                                Advancement Office
                            </p>
                            <p style={{ fontSize: "16px" }}>
                                1200 Sycamore St, Waxahachie, TX 75165
                            </p>
                            <p style={{ fontSize: "16px" }}>
                                <a
                                    href="tel:9729374010"
                                    className="hover:text-white underline underline-offset-4 transition-colors"
                                >
                                    (972) 937-4010
                                </a>
                            </p>
                            <p style={{ fontSize: "16px" }}>
                                <a
                                    href="mailto:advancement@nelson.edu"
                                    className="hover:text-white underline underline-offset-4 transition-colors"
                                >
                                    advancement@nelson.edu
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
