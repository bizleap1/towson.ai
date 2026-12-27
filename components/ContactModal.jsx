"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, ArrowUpRight } from "lucide-react";

export default function ContactModal({ isOpen, topic, onClose }) {
  const [formState, setFormState] = useState({
    naam: "",
    organisatie: "",
    email: "",
    telefoon: "",
    onderwerp: topic || "Kennismakingsgesprek",
    bericht: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (topic) {
      const label =
        topic === "algemeen"
          ? "Kennismakingsgesprek"
          : topic.startsWith("Training:")
          ? topic
          : `Gesprek met ${topic}`;
      setFormState((prev) => ({ ...prev, onderwerp: label }));
    }
  }, [topic]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKey);
    }
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setFormState({
      naam: "",
      organisatie: "",
      email: "",
      telefoon: "",
      onderwerp: "Kennismakingsgesprek",
      bericht: "",
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="fixed inset-0 bg-[#171717]/70 backdrop-blur-[2px]"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg rounded-sm border border-[#171717]/20 bg-[#F7F4EF] p-6 sm:p-8 shadow-xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#171717]/12 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C94B62]">
                  CONTACT MET TOWSON.AI
                </p>
                <h2
                  id="contact-modal-title"
                  className="mt-1 text-2xl font-bold text-[#171717]"
                >
                  Boek een gesprek
                </h2>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Sluit venster"
                className="rounded-sm border border-[#171717]/16 p-1.5 text-[#171717] hover:border-[#C94B62] hover:text-[#C94B62] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2
                  className="mx-auto h-10 w-10 text-[#C94B62]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-xl font-bold text-[#171717]">
                  Bedankt voor je bericht
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#171717]/75">
                  We hebben je aanvraag voor <strong>{formState.onderwerp}</strong>{" "}
                  ontvangen. Een van onze experts neemt zo spoedig mogelijk persoonlijk
                  contact op.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-6 inline-flex items-center justify-center rounded-sm bg-[#171717] px-6 py-3 text-sm font-semibold text-[#F7F4EF] hover:bg-[#C94B62] transition-colors cursor-pointer"
                >
                  Sluiten
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-naam"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
                    >
                      Naam *
                    </label>
                    <input
                      id="contact-naam"
                      type="text"
                      required
                      value={formState.naam}
                      onChange={(e) =>
                        setFormState({ ...formState, naam: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-sm border border-[#171717]/22 bg-[#F7F4EF] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#C94B62] focus:outline-none"
                      placeholder="Jouw naam"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-organisatie"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
                    >
                      Organisatie
                    </label>
                    <input
                      id="contact-organisatie"
                      type="text"
                      value={formState.organisatie}
                      onChange={(e) =>
                        setFormState({ ...formState, organisatie: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-sm border border-[#171717]/22 bg-[#F7F4EF] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#C94B62] focus:outline-none"
                      placeholder="Naam van organisatie"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
                    >
                      E-mailadres *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-sm border border-[#171717]/22 bg-[#F7F4EF] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#C94B62] focus:outline-none"
                      placeholder="naam@organisatie.nl"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-telefoon"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
                    >
                      Telefoonnummer
                    </label>
                    <input
                      id="contact-telefoon"
                      type="tel"
                      value={formState.telefoon}
                      onChange={(e) =>
                        setFormState({ ...formState, telefoon: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-sm border border-[#171717]/22 bg-[#F7F4EF] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#C94B62] focus:outline-none"
                      placeholder="06 ..."
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-onderwerp"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
                  >
                    Onderwerp
                  </label>
                  <input
                    id="contact-onderwerp"
                    type="text"
                    value={formState.onderwerp}
                    onChange={(e) =>
                      setFormState({ ...formState, onderwerp: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-sm border border-[#171717]/22 bg-[#F1DEE2]/45 px-3.5 py-2.5 text-sm font-medium text-[#171717] focus:border-[#C94B62] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-bericht"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
                  >
                    Waarmee kunnen we helpen? *
                  </label>
                  <textarea
                    id="contact-bericht"
                    rows={3}
                    required
                    value={formState.bericht}
                    onChange={(e) =>
                      setFormState({ ...formState, bericht: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-sm border border-[#171717]/22 bg-[#F7F4EF] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#C94B62] focus:outline-none"
                    placeholder="Deel kort je vraag, idee of aanleiding..."
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <a
                    href="https://towson.ai/contact/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#171717]/70 hover:text-[#C94B62]"
                  >
                    <span>Of bezoek towson.ai/contact</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C94B62] px-6 py-3 text-sm font-semibold text-[#F7F4EF] hover:bg-[#171717] transition-colors cursor-pointer"
                  >
                    <span>Verzenden</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
