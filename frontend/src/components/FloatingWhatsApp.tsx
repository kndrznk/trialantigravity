import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

const WA_NUMBER = '6281234567890';
const WA_MESSAGE = 'Halo Maulana Laundry! Saya ingin tanya mengenai layanan laundry.';

export const FloatingWhatsApp = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showTooltip, setShowTooltip] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setShowTooltip(true), 3000);
        const hideTimer = setTimeout(() => setShowTooltip(false), 8000);
        return () => {
            clearTimeout(timer);
            clearTimeout(hideTimer);
        };
    }, []);

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-3">
            {/* Tooltip */}
            <AnimatePresence>
                {showTooltip && !isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: 10, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 10, scale: 0.9 }}
                        className="bg-white rounded-2xl shadow-xl p-4 max-w-xs relative"
                    >
                        <button
                            className="absolute top-2 right-2 text-slate-400 hover:text-slate-600"
                            onClick={() => setShowTooltip(false)}
                        >
                            <X className="w-4 h-4" />
                        </button>
                        <p className="text-sm font-semibold text-slate-800 mb-1">💬 Halo! 👋</p>
                        <p className="text-xs text-slate-500">Ada yang bisa kami bantu? Chat kami sekarang!</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Chat panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="bg-white rounded-3xl shadow-2xl overflow-hidden w-72"
                    >
                        {/* Header */}
                        <div className="bg-green-500 p-4 flex items-center space-x-3">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl">🧺</div>
                            <div>
                                <p className="text-white font-bold text-sm">Maulana Laundry</p>
                                <p className="text-green-100 text-xs">● Online sekarang</p>
                            </div>
                            <button
                                className="ml-auto text-white/80 hover:text-white"
                                onClick={() => setIsOpen(false)}
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Message bubble */}
                        <div className="p-4 bg-slate-50">
                            <div className="bg-white rounded-2xl rounded-tl-none p-3 shadow-sm max-w-[85%]">
                                <p className="text-sm text-slate-700">
                                    Halo! 👋 Selamat datang di Maulana Laundry. Ada yang bisa kami bantu hari ini?
                                </p>
                                <p className="text-xs text-slate-400 mt-1 text-right">09:00 ✓✓</p>
                            </div>
                        </div>

                        {/* Start Chat Button */}
                        <div className="p-4">
                            <a
                                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                id="floating-wa-chat-btn"
                                className="block w-full bg-green-500 hover:bg-green-600 text-white text-center py-3 rounded-2xl font-medium text-sm transition-colors duration-200"
                            >
                                Mulai Chat
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* FAB Button */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => { setIsOpen(!isOpen); setShowTooltip(false); }}
                id="floating-wa-btn"
                aria-label="Chat WhatsApp"
                className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-2xl flex items-center justify-center transition-colors duration-200 relative"
            >
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                            <X className="w-6 h-6 text-white" />
                        </motion.div>
                    ) : (
                        <motion.div key="wa" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                            <MessageCircle className="w-6 h-6 text-white" />
                        </motion.div>
                    )}
                </AnimatePresence>
                {/* Pulse ring */}
                <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-30" />
            </motion.button>
        </div>
    );
};
