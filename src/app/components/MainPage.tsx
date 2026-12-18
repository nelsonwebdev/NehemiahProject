import React, { useEffect, useRef, useState } from "react"
import { useCampaignStats, fmtDonors } from "../hooks/useCampaignStats"

type SectionId = "top" | "history" | "stories" | "donate" | "contact"

type DescriptionNode = {
    text: string
    isBullet?: boolean
    boldWords?: string[]
}

interface Priority {
    title: string
    description: DescriptionNode[]
}

const priorities: Priority[] = [
    {
        title: "Student Impact",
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
        name: "Name",
        role: "Role",
        title: "Story Title 1",
        body: "Sed sollicitudin pellentesque dictum. Suspendisse fermentum accumsan purus quis varius. Suspendisse sapien metus, cursus id tristique nec, placerat vitae lacus. Integer at augue dui. Vestibulum tortor sapien, ultrices tincidunt lacinia id, suscipit at leo. Quisque a lacinia turpis, sed tempus tortor. Sed risus ex, congue eget posuere euismod, tincidunt sed quam. Aenean consequat molestie lorem non ultrices. Sed pharetra lorem quis turpis lacinia faucibus.",
        image: "https://www.nelson.edu/wp-content/uploads/2026/06/placeholder.jpg",
        tag: "Tag",
    },
    {
        id: 2,
        name: "Name",
        role: "Role",
        title: "Story Title 2",
        body: "Nulla in nisl euismod, fermentum libero eu, scelerisque massa. Integer finibus dignissim elit, nec sollicitudin ligula eleifend tincidunt. Vestibulum interdum et erat quis pretium. Cras laoreet pharetra quam vitae tincidunt. Etiam finibus, urna eu mollis interdum, ipsum tortor suscipit urna, vitae blandit neque nibh ut felis. Phasellus ullamcorper sem eget lacus interdum, euismod blandit sem gravida. Maecenas consequat diam vel libero rutrum euismod. Maecenas lobortis arcu turpis, sed volutpat enim feugiat sed. Nullam maximus rhoncus massa in rhoncus. Nulla dolor augue, porta in enim vel, rhoncus iaculis felis.",
        image: "https://www.nelson.edu/wp-content/uploads/2026/06/placeholder.jpg",
        tag: "Tag",
    },
    {
        id: 3,
        name: "Name",
        role: "Role",
        title: "Story Title 3",
        body: "Nullam eleifend nibh vitae fermentum aliquam. Nam eu nulla ac ipsum iaculis ornare. Fusce feugiat risus ac efficitur suscipit. Donec maximus nunc quis risus auctor, vitae tempor nisi pretium. Aenean ac ullamcorper leo. Sed vitae ultricies lacus, mattis facilisis est. Aliquam mollis velit a ipsum elementum, vel pretium est porttitor. Ut posuere, metus et blandit mollis, purus risus pellentesque felis, non pharetra nunc felis nec est. Ut vehicula lectus eleifend finibus mollis. Fusce auctor justo at lacinia mattis.",
        image: "https://www.nelson.edu/wp-content/uploads/2026/06/placeholder.jpg",
        tag: "Tag",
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

const HERO_YOUTUBE_ID = "PGnxltVG26w"

export function MainPage() {
    const { donors, loading } = useCampaignStats()

    // One-time scroll reveal for Campaign Priorities
    const prioritiesRef = useRef<HTMLElement | null>(null)
    const [prioritiesVisible, setPrioritiesVisible] = useState(false)

    // News state
    const [activeTag, setActiveTag] = useState("All")

    // Contact state
    const [submitted, setSubmitted] = useState(false)
    const [contactLoading, setContactLoading] = useState(false)
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        topic: "",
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

    const paraStyle = {
        color: "#000010",
        opacity: 0.7,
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

    return (
        <div id="top">
            {/* Hero */}
            <section className="relative w-full bg-[#000010] overflow-hidden">
                <div className="relative w-full aspect-video min-h-[420px] max-h-[82vh] bg-[#000010] overflow-hidden">
                    <iframe
                        src={`https://www.youtube-nocookie.com/embed/${HERO_YOUTUBE_ID}?autoplay=1&mute=1&loop=1&playlist=${HERO_YOUTUBE_ID}&controls=0&disablekb=1&fs=0&modestbranding=1&rel=0&playsinline=1`}
                        title="Nehemiah Project Campaign Video"
                        className="absolute inset-0 w-full h-full border-0 bg-[#000010] pointer-events-none scale-[1.16] origin-center"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        referrerPolicy="strict-origin-when-cross-origin"
                        tabIndex={-1}
                    />
                </div>
            </section>

            <div className="h-1" style={{ backgroundColor: "#a1a8ae" }} />

            {/* Featured Quote Section */}
            <section ref={quoteRef} className="w-full py-20 overflow-x-clip">
                <div
                    className="max-w-4xl mx-auto px-6 flex flex-col gap-5 text-center"
                    style={{
                        fontFamily: "'Playfair Display', serif",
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
                                className={`border border-primary/25 rounded-[20px] px-8 py-6 bg-card shadow-sm ${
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
                                        ? `${index * 450}ms`
                                        : "0ms",
                                }}
                            >
                                <p>{statement}</p>
                            </div>
                        )
                    })}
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
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: "11px",
                                    letterSpacing: "0.2em",
                                    color: "#c5c0e0",
                                }}
                            >
                                What We're Building
                            </p>
                            <h2
                                className="text-white"
                                style={{
                                    fontFamily: "'Playfair Display', serif",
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
                        {priorities.map((item, index) => (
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
                                <div className="h-full bg-card border border-white/20 rounded-[20px] p-6 shadow-md transition-transform duration-200 ease-out hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl hover:border-white/60">
                                    <h3
                                        className="mb-3"
                                        style={{
                                            fontFamily:
                                                "'Playfair Display', serif",
                                            fontSize: "17px",
                                        }}
                                    >
                                        {item.title}
                                    </h3>
                                    <div className="text-muted-foreground text-sm leading-relaxed">
                                        {item.description.map((node, i) => (
                                            <p
                                                key={i}
                                                className={`mb-1 ${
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
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Scripture */}
            <section style={{ backgroundColor: "#c5c0e0" }}>
                <div className="max-w-4xl mx-auto px-6 py-20 text-center">
                    <p
                        className="uppercase tracking-widest mb-8"
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "11px",
                            letterSpacing: "0.2em",
                            color: "#000010",
                            opacity: 0.6,
                        }}
                    >
                        Guiding Scripture
                    </p>
                    <blockquote
                        style={{
                            fontFamily: "'Playfair Display', serif",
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
                            fontFamily: "'Playfair Display', serif",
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
                                src="https://www.nelson.edu/wp-content/uploads/2024/07/Cabinet-8-scaled-e1769009816672.jpg"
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
                                    fontFamily: "'Playfair Display', serif",
                                    fontSize: "17px",
                                    color: "white",
                                    fontWeight: 600,
                                }}
                            >
                                Dr. Kermit Bridges
                            </p>
                            <p
                                className="text-white/60 text-xs mt-0.5 uppercase tracking-widest"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                                President, Nelson University
                            </p>
                        </div>
                    </div>

                    <div>
                        <p
                            className="text-primary text-xs uppercase tracking-widest mb-4"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                            From the President
                        </p>
                        <h2
                            className="mb-8"
                            style={{
                                fontFamily: "'Playfair Display', serif",
                                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                                lineHeight: "1.3",
                            }}
                        >
                            <q>
                                The Nehemiah Project is the Most Important Work
                                of Our Generation
                            </q>
                        </h2>
                        <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
                            <p style={paraStyle}>
                                When I consider what Nelson University has
                                accomplished in its first century, the lives
                                transformed, the leaders equipped, the Kingdom
                                work advanced, I am filled with profound
                                gratitude. But when I look ahead, I see an even
                                greater opportunity before us.
                            </p>
                            <p style={paraStyle}>
                                The Nehemiah Project is not simply a fundraising
                                campaign. It is a declaration of faith. Faith
                                that God is not finished with Nelson University.
                                Faith that our best days lie ahead. Faith that
                                together, we can build something worthy of the
                                calling we have received.
                            </p>
                            <p style={paraStyle}>
                                I invite you to join us. Every gift, of every
                                size, is an act of investment in the next
                                generation of students who will walk through our
                                doors. Your generosity today will shape the
                                Nelson of tomorrow.
                            </p>
                        </div>
                        <div className="mt-8 pt-8 border-t border-border flex items-center gap-4">
                            <div>
                                <p
                                    style={{
                                        fontFamily: "'Playfair Display', serif",
                                        fontSize: "15px",
                                        fontStyle: "italic",
                                    }}
                                >
                                    In His service,
                                </p>
                                <p
                                    className="mt-1"
                                    style={{
                                        fontFamily: "'Playfair Display', serif",
                                        fontSize: "17px",
                                        fontWeight: 600,
                                    }}
                                >
                                    Dr. Kermit Bridges
                                </p>
                            </div>
                        </div>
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
                                fontFamily: "'Playfair Display', serif",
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
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "13px",
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                        }}
                    >
                        Partner With Us
                    </button>
                </div>
            </section>

            {/* History Section */}
            <section
                id="history"
                className="scroll-mt-20"
                style={{ backgroundColor: "#a1a8ae" }}
            >
                <div className="max-w-7xl mx-auto px-6 pt-12">
                    <div className="w-full bg-muted h-[640px] overflow-hidden rounded-[20px]">
                        <img
                            src="https://www.nelson.edu/wp-content/uploads/2026/12/Admin_flyover-copy.png"
                            alt="Nelson University historic campus"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <p className="text-primary text-xs uppercase tracking-widest mb-2 font-sans">
                            Our Story · 100 Years of Excellence
                        </p>
                        <h2 className="font-serif text-[clamp(1.5rem,3vw,2.25rem)] mb-5">
                            A Foundation Built on Bold Vision
                        </h2>
                        <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
                            <p>
                                For nearly a century, Nelson University has been
                                dedicated to combining academic excellence with
                                Spirit-led education.
                            </p>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur
                                adipiscing elit. Vestibulum malesuada turpis nec
                                arcu tempor, non convallis tortor viverra.
                            </p>
                            <p>
                                Maecenas volutpat pellentesque velit ac
                                interdum. Nullam consequat bibendum augue, nec
                                molestie nisl vulputate sed.
                            </p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {[
                            { label: "Founded", value: "1927" },
                            { label: "Living Alumni", value: "xx" },
                            { label: "Countries Represented", value: "xx" },
                            { label: "Annual Research Funding", value: "$xx" },
                        ].map(({ label, value }) => (
                            <div
                                key={label}
                                className="border-b border-border pb-4 flex justify-between items-baseline"
                            >
                                <span className="text-muted-foreground text-sm">
                                    {label}
                                </span>
                                <span className="text-primary font-serif text-[22px] font-semibold">
                                    {value}
                                </span>
                            </div>
                        ))}
                    </div>
                </div> */}

                <div
                    ref={historyRef}
                    className="py-16 overflow-x-clip"
                    style={{ backgroundColor: "#a1a8ae" }}
                >
                    <div className="max-w-7xl mx-auto px-6">
                        <p className="text-primary text-xs uppercase tracking-widest mb-2 font-sans">
                            Milestones
                        </p>
                        <h3 className="mb-12 font-serif text-[clamp(1.5rem,3vw,2rem)]">
                            Key Moments in Our History
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {timeline.map((item, index) => {
                                const isCapstone = index === timeline.length - 1

                                return (
                                    <div
                                        key={item.year}
                                        className={`${isCapstone ? "sm:col-span-2 lg:col-span-3" : ""} ${
                                            historyVisible
                                                ? "priority-fly-in"
                                                : "opacity-0 translate-y-24"
                                        }`}
                                        style={{
                                            animationDuration: "1850ms",
                                            animationDelay: historyVisible
                                                ? `${index * 250}ms`
                                                : "0ms",
                                        }}
                                    >
                                        <div
                                            className={`h-full bg-card border border-border rounded-[20px] p-6 shadow-md transition-transform duration-200 ease-out hover:-translate-y-1.5 hover:shadow-xl ${
                                                isCapstone
                                                    ? "lg:px-10 lg:py-8 flex flex-col justify-center"
                                                    : "min-h-[300px] flex flex-col justify-start"
                                            }`}
                                        >
                                            <div>
                                                <span className="text-primary block mb-2 font-serif font-semibold text-[14px]">
                                                    {item.year}
                                                </span>
                                                <h4
                                                    className={`mb-3 font-serif ${
                                                        isCapstone
                                                            ? "text-[22px]"
                                                            : "text-[18px]"
                                                    }`}
                                                >
                                                    {item.title}
                                                </h4>
                                                <p className="text-muted-foreground text-sm leading-relaxed">
                                                    {item.body}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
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
                        style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                        Impact Stories
                    </p>
                    <h2
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                        }}
                    >
                        Stories of Impact
                    </h2>
                    <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Vestibulum malesuada turpis nec arcu tempor, non
                        convallis tortor viverra.
                    </p>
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
                                        fontFamily: "'Playfair Display', serif",
                                        fontSize:
                                            "clamp(1.25rem, 2.5vw, 1.6rem)",
                                        lineHeight: "1.35",
                                    }}
                                >
                                    {story.title}
                                </h3>
                                <p
                                    className="mb-5"
                                    style={{
                                        fontFamily: "'Playfair Display', serif",
                                        fontSize: "14px",
                                        color: "#502d7f",
                                        fontStyle: "italic",
                                    }}
                                >
                                    {story.name} · {story.role}
                                </p>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {story.body}
                                </p>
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
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "11px",
                            letterSpacing: "0.2em",
                            color: "#c5c0e0",
                        }}
                    >
                        Partner With Us
                    </p>
                    <h2
                        className="text-white mb-6"
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                            lineHeight: 1.25,
                        }}
                    >
                        Invest in the Next 100 Years
                    </h2>
                    <p className="text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
                        Your generosity fuels the Nehemiah Project—strengthening
                        academics, elevating athletics, and transforming the
                        Nelson University campus for generations to come.<br/><br /> To make a donation, please contact our advancement team.
                    </p>

                    {/* Divider */}
                    <div className="w-24 h-px bg-white/25 mx-auto mb-12" />

                    {/* Contact Anchor */}
                    <div id="contact" className="scroll-mt-24">
                        <p
                            className="uppercase tracking-widest mb-3"
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                fontSize: "11px",
                                letterSpacing: "0.2em",
                                color: "#c5c0e0",
                            }}
                        >
                            Get in Touch
                        </p>
                        <h3
                            className="text-white mb-6"
                            style={{
                                fontFamily: "'Playfair Display', serif",
                                fontSize: "clamp(1.35rem, 2.5vw, 2rem)",
                            }}
                        >
                            Connect With Our Team
                        </h3>

                        <div className="space-y-2 text-white/85 text-sm leading-relaxed mb-8">
                            <p>Nelson University Advancement Office</p>
                            <p>1200 Sycamore St, Waxahachie, TX 75165</p>
                            <p>
                                <a
                                    href="tel:9729374010"
                                    className="hover:text-white underline underline-offset-4 transition-colors"
                                >
                                    (972) 937-4010
                                </a>
                            </p>
                            <p>
                                <a
                                    href="mailto:advancement@nelson.edu"
                                    className="hover:text-white underline underline-offset-4 transition-colors"
                                >
                                    advancement@nelson.edu
                                </a>
                            </p>
                        </div>

                        <a
                            href="mailto:advancement@nelson.edu"
                            className="inline-block px-8 py-3 bg-white text-[#502d7f] rounded-[20px] hover:opacity-90 transition-opacity font-medium"
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                fontSize: "13px",
                                letterSpacing: "0.06em",
                                textTransform: "uppercase",
                            }}
                        >
                            Contact Advancement
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}
