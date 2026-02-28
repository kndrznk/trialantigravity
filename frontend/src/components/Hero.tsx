import { motion } from 'framer-motion';
import { ArrowRight, Star, Clock, Shield } from 'lucide-react';
import heroImg from '../assets/hero.png';

const stats = [
    { icon: Star, value: '500+', label: 'Pelanggan Puas' },
    { icon: Clock, value: '24 Jam', label: 'Layanan Cepat' },
    { icon: Shield, value: '100%', label: 'Garansi Kualitas' },
];

export const Hero = () => {
    return (
        <section id="beranda" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroImg}
                    alt="Maulana Laundry background"
                    className="w-full h-full object-cover opacity-10"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/90 via-white/60 to-sky-100/90" />
                {/* Decorative blobs */}
                <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 lg:px-8 z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left — Text Content */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center space-x-2 bg-primary/10 text-primary rounded-full px-4 py-2 text-sm font-medium mb-6"
                        >
                            <Star className="w-4 h-4" />
                            <span>Laundry #1 di Kota Anda</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6"
                        >
                            Laundry Bersih,{' '}
                            <span className="gradient-text">Cepat & Terpercaya</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="text-lg text-slate-500 mb-8 leading-relaxed"
                        >
                            Maulana Laundry memberikan layanan cuci & setrika premium dengan teknologi modern.
                            Pakaian Anda bersih, wangi, dan rapi — siap dalam 24 jam!
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            <a
                                href="https://wa.me/6281234567890?text=Halo%20Maulana%20Laundry%2C%20saya%20ingin%20pesan%20laundry"
                                target="_blank"
                                rel="noopener noreferrer"
                                id="hero-order-btn"
                                className="btn-primary flex items-center justify-center space-x-2"
                            >
                                <span>Pesan Sekarang</span>
                                <ArrowRight className="w-5 h-5" />
                            </a>
                            <a
                                href="#layanan"
                                id="hero-services-btn"
                                className="btn-outline flex items-center justify-center"
                            >
                                Lihat Layanan
                            </a>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.4 }}
                            className="flex flex-wrap gap-6 mt-10"
                        >
                            {stats.map((stat, idx) => (
                                <div key={idx} className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                                        <stat.icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-xl font-bold text-slate-900">{stat.value}</p>
                                        <p className="text-xs text-slate-500">{stat.label}</p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right — Hero Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hidden lg:flex justify-center"
                    >
                        <div className="relative animate-float">
                            <div className="w-80 h-80 xl:w-96 xl:h-96 bg-gradient-to-br from-primary/20 to-blue-100 rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src={heroImg}
                                    alt="Premium Laundry Service"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {/* Floating badge */}
                            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center space-x-3">
                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                    <span className="text-xl">✅</span>
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-800">Pesanan Selesai!</p>
                                    <p className="text-xs text-slate-500">3 kg Cuci Komplit</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
