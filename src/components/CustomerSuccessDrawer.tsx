import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, CheckCircle2, Star, Sparkles, AlertCircle, ArrowRight } from "lucide-react";

interface CustomerSuccessDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const servicePresets = [
  "Paid Social Campaigns",
  "SEO & Content Engine",
  "Framer Development",
  "UI/UX Visual Design",
  "Full Brand Identity",
  "Growth Consulting"
];

const budgetRanges = [
  "<$5k / mo",
  "$5k - $15k / mo",
  "$15k - $30k / mo",
  "Custom Premium"
];

export default function CustomerSuccessDrawer({ isOpen, onClose }: CustomerSuccessDrawerProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    message: ""
  });
  
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const toggleService = (service: string) => {
    setSelectedServices(prev => 
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    );
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMessage("Please fill in your name and email address.");
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate premium agency workflow simulation
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1800);
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", website: "", message: "" });
    setSelectedServices([]);
    setSelectedBudget("");
    setSubmitSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur glass overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md cursor-pointer"
          />

          {/* Drawer Right Side Slide-over Panel */}
          <motion.div
            initial={{ x: "100%", opacity: 0.95 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-lg bg-neutral-950 border-l border-neutral-900 shadow-2xl overflow-y-auto flex flex-col"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-neutral-900 flex items-center justify-between bg-neutral-950/90 backdrop-blur sticky top-0 z-10">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                <h3 className="text-white font-display text-lg font-semibold tracking-tight">
                  Start your growth cycle
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 rounded-full border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Success Celebration Module */}
            {submitSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-grow p-8 flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-display font-semibold text-white tracking-tight">
                    Inquiry Received!
                  </h3>
                  <p className="text-neutral-400 text-sm max-w-sm font-sans font-light leading-relaxed">
                    Thank you <span className="text-white font-medium">{formData.name}</span>. Emma Carter or another growth strategic partner will analyze your details and correspond shortly.
                  </p>
                </div>

                <div className="w-full bg-neutral-900/40 border border-neutral-900 rounded-xl p-4.5 text-left space-y-2.5">
                  <span className="text-[10px] uppercase tracking-wider font-mono text-neutral-500 font-bold">
                    Estimated Strategy Blueprint
                  </span>
                  <div className="text-xs text-neutral-300 font-mono space-y-1">
                    <p>☕ Target Services: {selectedServices.length > 0 ? selectedServices.join(", ") : "Standard Marketing Blueprint"}</p>
                    <p>💼 Budget Allocation: {selectedBudget || "Undecided"}</p>
                    <p>⚡ Response Window: 1-2 Agency hours</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="w-full bg-[#F5F5F5] text-[#080808] font-sans font-medium py-3 rounded-xl cursor-pointer hover:bg-white transition-colors"
                >
                  Done
                </button>
              </motion.div>
            ) : (
              /* Request Form Module */
              <form onSubmit={handleSubmit} className="flex-grow p-6 sm:p-8 space-y-8">
                
                {/* Visual success introductory callout */}
                <div className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-900 p-4.5 rounded-2xl flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Star className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-white font-sans text-[13px] font-medium">Reaching: Emma Carter</p>
                    <p className="text-neutral-400 font-sans text-xs font-light">
                      Let's frame the perfect digital campaign built around clear metrics and conversion optimization.
                    </p>
                  </div>
                </div>

                {/* Name / Email Section */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono font-medium text-neutral-400 uppercase tracking-wider">
                      What should we call you?
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3.5 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-neutral-700 transition"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono font-medium text-neutral-400 uppercase tracking-wider">
                      Your business email address
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3.5 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-neutral-700 transition"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono font-medium text-neutral-400 uppercase tracking-wider">
                      Website URL <span className="text-neutral-600">(Optional)</span>
                    </label>
                    <input
                      type="url"
                      name="website"
                      placeholder="https://yourbrand.com"
                      value={formData.website}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3.5 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-neutral-700 transition"
                    />
                  </div>
                </div>

                {/* Target Services Integration selector */}
                <div className="space-y-3">
                  <label className="text-xs font-mono font-medium text-neutral-400 uppercase tracking-wider block">
                    Select Target Channels / Services
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {servicePresets.map((service) => {
                      const isSelected = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`px-3.5 py-2.5 rounded-xl border text-left text-xs transition duration-200 select-none cursor-pointer ${
                            isSelected
                              ? "bg-[#F5F5F5] text-[#080808] border-white font-semibold shadow-sm"
                              : "bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Target Budget selectors */}
                <div className="space-y-3">
                  <label className="text-xs font-mono font-medium text-neutral-400 uppercase tracking-wider block">
                    Strategic Budget Bandwidth
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {budgetRanges.map((range) => {
                      const isSelected = selectedBudget === range;
                      return (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setSelectedBudget(range)}
                          className={`px-2 py-2.5 rounded-xl border text-center text-xs transition duration-200 select-none cursor-pointer ${
                            isSelected
                              ? "bg-[#F5F5F5] text-[#080808] border-white font-semibold shadow-sm"
                              : "bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                          }`}
                        >
                          {range}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Text Message Field */}
                <div className="space-y-2">
                  <label className="text-xs font-mono font-medium text-neutral-400 uppercase tracking-wider block">
                    Message / Goal Description
                  </label>
                  <textarea
                    rows={3}
                    name="message"
                    placeholder="Briefly state your primary acquisition obstacles..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3.5 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-neutral-700 transition resize-none"
                  />
                </div>

                {/* Validation Warnings */}
                {errorMessage && (
                  <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-3.5 flex items-start space-x-2 text-rose-400 text-xs text-left">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submission CTA Action Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#F5F5F5] text-[#080808] text-sm font-sans font-bold py-4 rounded-xl flex items-center justify-center space-x-2 shadow-2xl transition duration-200 hover:bg-white disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4.5 h-4.5 rounded-full border-2 border-neutral-400 border-t-[#080808] animate-spin" />
                      <span>Transmitting Growth Data...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit growth roadmap request</span>
                      <Send className="w-4 h-4 text-[#080808]" />
                    </>
                  )}
                </button>

              </form>
            )}

            {/* Premium security badge */}
            <div className="p-6 border-t border-neutral-900 bg-neutral-950/50 text-center flex items-center justify-center space-x-2">
              <Sparkles className="w-3.5 h-3.5 text-neutral-500" />
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                Encrypted Connection
              </span>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
