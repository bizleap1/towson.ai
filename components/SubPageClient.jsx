"use client";

/**
 * Shared shell for the separate pages (/trainingen, /kenniscentrum, and later ones):
 * same navbar and footer as the homepage. Contact buttons go to /contact.
 */

import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SubPageClient({ children }) {
    // contact buttons on separate pages open /contact, with the subject filled in when there is one
    const goToContact = (topic) => {
        const label =
            !topic || topic === "algemeen" ? "" : topic.startsWith("Training:") ? topic : `Gesprek met ${topic}`;
        window.location.href = label ? `/contact?onderwerp=${encodeURIComponent(label)}` : "/contact";
    };

    return (
        <div className="flex min-h-screen flex-col bg-[#FBEFF1] text-[#171717]">
            <Navbar onOpenContact={goToContact} />
            {/* top padding so the first section starts below the navbar */}
            <main id="main-content" className="flex-1 pt-6">
                {typeof children === "function" ? children(goToContact) : children}
            </main>
            <Footer onOpenContact={goToContact} />
        </div>
    );
}