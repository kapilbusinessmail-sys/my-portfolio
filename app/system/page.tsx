"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";


export default function System() {
    const [section, setSection] = useState("Origin");
    const [activeModal, setActiveModal] = useState<any>(null);

    const data: any = {
        Origin: {
            short: "My origin is not limited to place or background.",
            // full: "My origin is not defined solely by lineage or environment. It emerges from observing patterns beyond inherited structures. Participation transforms into observation, and from there into understanding the deeper architecture that governs systems and existence itself."
            full: (
                <div className="space-y-4 text-left">

                    <p>
                        Born into an Orthodox Brahmin lineage of the Vedic Sage Vashistha, his origin traces back to a tradition rooted in discipline, ritual, and inherited knowledge systems.
                        Yet, from early observation, it became evident that inherited structures alone could not define the boundaries of inquiry.
                    </p>

                    <p>
                        Rather than conforming to established pathways, his trajectory began to diverge — not through rebellion, but through silent examination of patterns underlying belief, logic, and existence itself.
                        What appeared as ordinary systems gradually revealed deeper structures, often unnoticed yet consistently present.
                    </p>

                    <p>
                        Across multiple calendars and systems of timekeeping, his point of emergence is recorded as:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-gray-400 text-xs md:text-sm leading-relaxed">

                        <p>Gregorian: 8 April 2003 AD</p>
                        <p>Julian: 26 March 2003</p>

                        <p>Islamic Hijri: 6 Safar 1424 AH</p>
                        <p>Solar Hijri: 19 Hamal 1381 AH</p>

                        <p>Saka: 18 Chaitra 1925</p>
                        <p>Bengali: Chaitra 23, 1409</p>

                        <p>Hebrew: 11 Nisan 5763</p>
                        <p>Chinese Lunar: 3rd Month, 27th Day (Year of the Goat)</p>

                        <p>Buddhist Era: 2546 BE</p>
                        <p>Hindu Panchang: Chaitra Shukla Shashthi–Saptami</p>

                        <p>Vikram Samvat: 2060 (Shukla Paksha 6–7)</p>
                        <p>Kali Yuga: Year 5105, Chaitra</p>

                        <p>Coptic: 30 Paremhat 1719</p>
                        <p>Ethiopian: 31 Megabit 1995</p>

                        <p>Minguo: 92-04-08</p>
                        <p>ISO: 2003-W14-2</p>

                    </div>

                    <p>
                        These are merely representations of a single moment across different systems of measurement.
                        The event itself remains constant — only its interpretations vary.
                    </p>

                    <p>
                        What followed was not a predefined path, but a gradual shift from participation within systems to observation of their formation.
                        The focus moved beyond usage — toward structure, origin, and the unseen patterns shaping them.
                    </p>

                </div>
            )
        },
        // Capabilities: {
        Crafting: {
            short: "I work at the intersection of logic and abstraction.",
            // full: "I operate at the intersection of logic, structure, and abstraction. My capabilities extend beyond execution into identifying what should exist and why. I analyze patterns, build systems, and design structures that can influence outcomes at a deeper level."
            full: (
                <div className="space-y-4 text-left">

                    <p>
                        He began engaging with existential questions and deeper reflections on life at a remarkably early stage. While most individuals his age were occupied with conventional pursuits, his mind gravitated toward understanding the underlying nature of existence, purpose, and reality.
                    </p>
                    <p>
                        From childhood, his abilities in writing, reading, comprehension, and critical thinking were not just developed through formal education, but were continuously refined by the circumstances and environments he encountered. These experiences shaped a perspective that is both introspective and analytically grounded.
                    </p>

                    <p>
                        Unlike a widely exposed or socially expansive upbringing, his life remained relatively contained—limited to a few homes, nearby localities, academic institutions, and familiar routes between them. However, this seemingly constrained environment became a foundation for depth rather than limitation. Where breadth was limited, depth flourished.
                    </p>

                    <p>
                        He perceives his journey not in terms of duration, but in terms of intensity—believing that each year of his life carried the weight and learning of many more. This inward exploration cultivated a mindset that values meaning over motion, and understanding over mere experience.
                    </p>

                    <p>
                        Academically, he pursued the science stream with Physics, Chemistry, and Mathematics in higher secondary education, and went on to earn a Bachelor of Technology in Computer Science and Engineering from Lakshmi Narain College of Technology (LNCT), Indore, affiliated with Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal. His academic timeline includes completion of his 10th grade in 2018, 12th grade in 2020, and graduation in 2024.
                    </p>

                    <p>
                        In 2025–26, he had the opportunity to work with Hindustan Petroleum Corporation Limited (HPCL), a prominent Public Sector Undertaking, where he served as a Graduate Apprentice Trainee (GAT). This experience added a practical dimension to his technical and professional journey.
                    </p>

                    <p>
                        His story, however, is far from complete. It continues to unfold—driven by curiosity, depth, and the pursuit of a higher purpose—toward new horizons yet to be defined.
                    </p>

                </div>
            )
        },
        Creations: {
            short: "My work exists within systems.",
            full: "My creations are not always visible on the surface. They exist within systems, shaping behavior and influencing outcomes silently. I focus on building frameworks, ideas, and structures that evolve and adapt over time."
        },
        Philosophy: {
            short: "I focus on underlying structures of reality.",
            full: "Most people interact with outcomes. I focus on the underlying structures that generate those outcomes. What appears random often follows patterns — not immediately visible, but always present. Understanding these patterns allows control over direction and impact."
        },
        Unknown: {
            short: "Some paths are still forming.",
            full: "There are directions currently forming. Not all structures are ready to be revealed. Some systems require time, evolution, and the right moment before they can emerge into visibility."
        }
    };

    return (
        <main className="relative h-screen w-screen overflow-hidden text-white flex flex-col items-center justify-center px-6">

            {/* BACKGROUND */}
            <div className="absolute inset-0 bg-[url('/bg.png')] bg-cover bg-center blur-[1px] scale-105 transition-all duration-300" />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]" />

            {/* CONTENT */}
            <div className="relative z-10 text-center">

                <h1 className="text-4xl md:text-5xl font-bold">
                    Kapil Dubey
                </h1>

                <p className="text-gray-300 mt-4 max-w-xl mx-auto">
                    Tracing the Unseen Patterns of Existence<br></br>
                    Patternist • Cosmic Architect • Meta-Scientist • Beyond Disciplines
                </p>

                {/* MENU */}
                <div className="flex gap-6 mt-8 flex-wrap justify-center">
                    {[...Object.keys(data), "Contact"].map((item) => (
                        <motion.span
                            key={item}
                            onClick={() => setSection(item)}
                            whileHover={{ scale: 1.15 }}
                            className={`cursor-pointer ${section === item
                                ? "text-white border-b border-white pb-1"
                                : "text-gray-400 hover:text-white"
                                }`}
                        >
                            {item}
                        </motion.span>
                    ))}
                </div>

                {/* SECTION CONTENT */}
                <div className="mt-10 max-w-2xl mx-auto">

                    {section !== "Contact" ? (
                        <>
                            <p className="text-lg">
                                {data[section].short}
                            </p>

                            <motion.button
                                onClick={() =>
                                    setActiveModal({
                                        title: section,
                                        content: data[section].full
                                    })
                                }
                                className="mt-6 px-5 py-2 border cursor-pointer hover:bg-white hover:text-black transition hover:bg-white hover:text-black hover:shadow-lg transition"
                            >
                                Know More
                            </motion.button>
                        </>
                    ) : (
                        <ContactForm />
                    )}

                </div>
            </div>

            {/* MODAL */}
            <AnimatePresence>
                {activeModal && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        {/* SAME BLUR */}
                        <div className="absolute inset-0 bg-[url('/bg.png')] bg-cover bg-center blur-[3px] scale-105 transition-all duration-300" />
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-[3px]" />

                        <motion.div
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ opacity: 0 }}
                            // className="relative z-10 w-full max-w-7xl mx-4 p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-left flex flex-col gap-6 max-h-[80vh] overflow-y-auto"                        >
                            className="relative z-10 w-full max-w-[95vw] mx-4 p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-left flex flex-col gap-6 max-h-[95vh] overflow-y-auto"                        >
                            <h2 className="text-2xl mb-4">
                                {activeModal.title}
                            </h2>

                            <div className="space-y-4 leading-relaxed text-gray-300">
                                {activeModal.content}
                            </div>

                            <motion.button
                                onClick={() => setActiveModal(null)}
                                className="mt-6 px-5 py-2 border w-fit mx-auto cursor-pointer hover:bg-white hover:text-black transition"
                            >
                                Back
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </main>
    );
}

/* ================= CONTACT FORM ================= */


function ContactForm() {
    const formRef = useRef<HTMLFormElement>(null);

    // ✅ VALIDATION FUNCTION
    const validateForm = (form: HTMLFormElement) => {
        const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
        const phone = (form.elements.namedItem("phone") as HTMLInputElement).value.trim();

        // Email validation
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        // International phone validation
        const phoneValid = /^\+?[1-9]\d{7,14}$/.test(phone);

        if (!emailValid) {
            alert("Enter a valid email address ❌");
            return false;
        }

        if (!phoneValid) {
            alert("Enter valid phone number (use country code if needed) ❌");
            return false;
        }

        return true;
    };

    // ✅ SEND FUNCTION
    const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // 🔴 validation check
        if (!validateForm(formRef.current!)) return;

        emailjs.sendForm(
            "service_s3ldsfd",
            "template_gsorl72",
            formRef.current!,
            "TdjlvilukueOPN_btdyH7" // ⚠️ ensure this is PUBLIC KEY
        )
            .then(() => {
                alert("Message sent successfully ✅");
                formRef.current?.reset(); // ✅ form clear after send
            })
            .catch(() => {
                alert("Failed to send ❌");
            });
    };

    return (
        <form ref={formRef} onSubmit={sendEmail} className="max-w-xl mx-auto mt-6 space-y-4 text-left">

            {/* NAME */}
            <div className="flex gap-4">
                <input
                    name="first_name"
                    required
                    placeholder="First Name"
                    className="w-1/2 p-2 bg-white/10 border border-white/20 rounded outline-none"
                />
                <input
                    name="last_name"
                    required
                    placeholder="Last Name"
                    className="w-1/2 p-2 bg-white/10 border border-white/20 rounded outline-none"
                />
            </div>

            <input
                name="subject"
                required
                placeholder="Subject"
                className="w-full p-2 bg-white/10 border border-white/20 rounded outline-none"
            />

            {/* EMAIL */}
            <input
                name="email"
                type="email"
                required
                placeholder="Email"
                className="w-full p-2 bg-white/10 border border-white/20 rounded outline-none"
            />

            {/* PHONE */}
            <input
                name="phone"
                type="tel"
                required
                pattern="^\+?[1-9]\d{7,14}$"
                placeholder="Mobile Number"
                className="w-full p-2 bg-white/10 border border-white/20 rounded outline-none"
            />

            <input
                name="address"
                placeholder="Address"
                className="w-full p-2 bg-white/10 border border-white/20 rounded outline-none"
            />

            <textarea
                name="message"
                required
                placeholder="Message"
                rows={4}
                className="w-full p-2 bg-white/10 border border-white/20 rounded outline-none"
            />

            <motion.button
                type="submit"
                className="w-full py-2 border cursor-pointer hover:bg-white hover:text-black hover:shadow-lg transition"
            >
                Send Message
            </motion.button>

        </form>
    );
}

// export default ContactForm;




// Service ID : service_s3ldsfd
// Template ID : template_gsorl72
// Private Key : TdjlvilukueOPN_btdyH7
// Public Key : Qdz3sSAt8Ivph1LXW