"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lock,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Tag,
  User,
} from "lucide-react";

const PURPOSE_OPTIONS = [
  "Visa Application",
  "Onward / Return Proof",
  "Embassy / VFS Appointment",
  "Travel Insurance",
  "Hotel Reservation",
  "Date Change / Support",
  "Other Enquiry",
];

function QuickContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [purpose, setPurpose] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const formattedText = encodeURIComponent(
    `Hi FlyDummyTicket Team, I requested a call back / quote:\n` +
      `• Name: ${name}\n` +
      `• Email: ${email}\n` +
      `• Phone/WhatsApp: ${phone}\n` +
      `• Purpose: ${purpose}\n` +
      `• Message: ${message || "I need assistance with a dummy ticket"}`
  );

  const whatsappUrl = `https://wa.me/919560099481?text=${formattedText}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setPhone("");
    setPurpose("");
    setMessage("");
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAFCFF] to-slate-50/80 py-16 sm:py-20 border-b border-slate-200/80">
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-orange-100/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-slate-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: VALUE PROP & DIRECT CHANNELS */}
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1.5 text-[11px] font-black uppercase tracking-widest text-[#EA580C]">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Fast Assistance • 24/7 Live Desk</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 leading-[1.15]">
              Get Instant Call Back or{" "}
              <span className="text-[#EA580C]">WhatsApp Support</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              Have specific questions about your visa appointment, layovers, or
              airline requirements? Submit a quick enquiry or reach our 24/7
              travel desk directly.
            </p>

            {/* Support Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 pt-1 text-left">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white/80 px-3.5 py-2.5 shadow-2xs">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#EA580C]">
                  <Clock size={16} />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    2–5 Min Response
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Instant WhatsApp & callback routing
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white/80 px-3.5 py-2.5 shadow-2xs">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    Embassy & VFS Guidance
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Tailored itineraries for every country
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 text-xs font-bold">
              <a
                href="https://wa.me/919560099481?text=Hi%20FlyDummyTicket%20Team%2C%20I%20need%20assistance"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 text-white px-5 py-3 shadow-md shadow-emerald-600/20 hover:bg-emerald-700 transition"
              >
                <MessageCircle size={16} />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href="tel:+919560099481"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-slate-700 px-5 py-3 hover:bg-slate-50 shadow-2xs transition"
              >
                <Phone size={15} className="text-[#EA580C]" />
                <span>+91 95600 99481</span>
              </a>
            </div>
          </div>

          {/* RIGHT: ELEVATED ENQUIRY FORM */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-8 shadow-[0_16px_45px_rgba(15,23,42,0.07)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 mb-5">
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    Quick Enquiry Form
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Fields marked with <span className="text-[#EA580C] font-bold">*</span> are mandatory
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  <Sparkles size={12} />
                  <span>Free Consultation</span>
                </span>
              </div>

              {submitted ? (
                <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-6 sm:p-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-3 shadow-2xs">
                    <CheckCircle2 size={30} />
                  </div>
                  <h4 className="font-black text-base text-slate-900">
                    Enquiry Ready, {name}!
                  </h4>
                  <p className="text-xs sm:text-sm mt-1 text-slate-600 max-w-md mx-auto">
                    Your details have been formatted and opened on WhatsApp. Our travel specialist will reply within minutes.
                  </p>

                  <div className="mt-4 rounded-xl border border-emerald-200/80 bg-white p-4 text-left text-xs text-slate-700 max-w-md mx-auto space-y-1.5 shadow-2xs">
                    <p>
                      <span className="font-bold text-slate-400 uppercase text-[10px] mr-1.5">
                        Purpose:
                      </span>
                      <span className="font-bold text-slate-900">{purpose}</span>
                    </p>
                    <p>
                      <span className="font-bold text-slate-400 uppercase text-[10px] mr-1.5">
                        Phone:
                      </span>
                      <span className="font-semibold">{phone}</span>
                    </p>
                    <p>
                      <span className="font-bold text-slate-400 uppercase text-[10px] mr-1.5">
                        Email:
                      </span>
                      <span className="font-semibold">{email}</span>
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition"
                    >
                      <MessageCircle size={15} />
                      <span>Open WhatsApp Again</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full sm:w-auto flex-1 inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-5 py-2.5 text-xs font-bold text-slate-700 transition cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Full Name <span className="text-[#EA580C]">*</span>
                      </label>
                      <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 focus-within:border-[#EA580C] focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-500/10 transition">
                        <User size={15} className="text-slate-400 mr-2.5 shrink-0" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Email Address <span className="text-[#EA580C]">*</span>
                      </label>
                      <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 focus-within:border-[#EA580C] focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-500/10 transition">
                        <Mail size={15} className="text-slate-400 mr-2.5 shrink-0" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Phone / WhatsApp No. <span className="text-[#EA580C]">*</span>
                      </label>
                      <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 focus-within:border-[#EA580C] focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-500/10 transition">
                        <Phone size={15} className="text-slate-400 mr-2.5 shrink-0" />
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Purpose <span className="text-[#EA580C]">*</span>
                      </label>
                      <div className="relative flex items-center rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 focus-within:border-[#EA580C] focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-500/10 transition">
                        <Tag size={15} className="text-slate-400 mr-2.5 shrink-0" />
                        <select
                          required
                          value={purpose}
                          onChange={(e) => setPurpose(e.target.value)}
                          className={`w-full appearance-none bg-transparent text-xs sm:text-sm font-semibold outline-none pr-6 cursor-pointer ${
                            purpose ? "text-slate-900" : "text-slate-400 font-normal"
                          }`}
                        >
                          <option value="" disabled>
                            Select purpose...
                          </option>
                          {PURPOSE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="text-slate-900 font-semibold">
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={15}
                          className="pointer-events-none absolute right-3.5 text-slate-400"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Message / Visa Details <span className="text-slate-400 font-medium normal-case">(Optional)</span>
                    </label>
                    <div className="flex items-start rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 focus-within:border-[#EA580C] focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-500/10 transition">
                      <MessageSquare size={15} className="text-slate-400 mr-2.5 mt-0.5 shrink-0" />
                      <textarea
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="e.g. Schengen Tourist Visa, 2 passengers, travel dates 18–28 Oct"
                        className="w-full resize-none bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="group w-full mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#EA580C] text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white shadow-lg shadow-orange-500/25 hover:bg-[#C2410C] transition cursor-pointer"
                  >
                    <Send size={15} />
                    <span>Send Enquiry via WhatsApp</span>
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 font-medium pt-0.5">
                    <Lock size={12} className="text-emerald-600" />
                    <span>100% private • Instant routing to our 24/7 travel desk</span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default QuickContactSection;
