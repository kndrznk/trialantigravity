import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import logo from '../assets/logo.png';

const menuItems = ['Beranda', 'Layanan', 'Harga', 'Tentang', 'Kontak'];

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/80 backdrop-blur-sm'
            }`}>
            <div className="container mx-auto px-4 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <motion.a
                        href="#beranda"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center space-x-2 group"
                    >
                        <img src={logo} alt="Maulana Laundry" className="h-10 w-10 object-contain rounded-xl" />
                        <span className="text-xl font-bold gradient-text">Maulana Laundry</span>
                    </motion.a>

                    {/* Desktop Menu */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="hidden md:flex items-center space-x-8"
                    >
                        {menuItems.map((item, idx) => (
                            <a
                                key={idx}
                                href={`#${item.toLowerCase()}`}
                                className="text-slate-600 hover:text-primary font-medium transition-colors duration-200 relative group"
                            >
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                            </a>
                        ))}
                        <a
                            href="https://wa.me/6281234567890"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary flex items-center space-x-2 text-sm"
                            id="navbar-wa-btn"
                        >
                            <Phone className="w-4 h-4" />
                            <span>Hubungi Kami</span>
                        </a>
                    </motion.div>

                    {/* Mobile Hamburger */}
                    <button
                        className="md:hidden p-2 rounded-lg hover:bg-slate-100"
                        onClick={() => setIsOpen(!isOpen)}
                        id="navbar-menu-toggle"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-4 flex flex-col space-y-3">
                            {menuItems.map((item, idx) => (
                                <a
                                    key={idx}
                                    href={`#${item.toLowerCase()}`}
                                    onClick={() => setIsOpen(false)}
                                    className="py-2 text-slate-700 font-medium hover:text-primary transition-colors"
                                >
                                    {item}
                                </a>
                            ))}
                            <a
                                href="https://wa.me/6281234567890"
                                className="btn-primary text-center text-sm"
                                id="navbar-wa-btn-mobile"
                            >
                                Hubungi Kami
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
