import { motion } from 'framer-motion';
import { Award, Users, Clock, ThumbsUp } from 'lucide-react';

const stats = [
    { icon: Users, value: '1000+', label: 'Pelanggan Setia' },
    { icon: Clock, value: '5+ Tahun', label: 'Pengalaman' },
    { icon: Award, value: '50+', label: 'Penghargaan' },
    { icon: ThumbsUp, value: '99%', label: 'Kepuasan Pelanggan' },
];

const testimonials = [
    {
        name: 'Siti Rahayu',
        role: 'Pelanggan Tetap',
        avatar: '👩',
        text: 'Laundry paling recommended! Pakaian selalu bersih, wangi, dan rapi. Antar jemputnya juga tepat waktu.',
        rating: 5,
    },
    {
        name: 'Budi Santoso',
        role: 'Pelanggan',
        avatar: '👨',
        text: 'Express 6 jam beneran selesai 6 jam. Sangat membantu untuk kebutuhan mendadak. Harga juga terjangkau.',
        rating: 5,
    },
    {
        name: 'Dewi Lestari',
        role: 'Pelanggan Setia',
        avatar: '👩‍💼',
        text: 'Udah 3 tahun langganan di sini. Kualitasnya konsisten dan staff-nya ramah. Pokoknya terbaik!',
        rating: 5,
    },
];

export const About = () => {
    return (
        <section id="tentang" className="py-24 bg-slate-50">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="card p-6 text-center"
                        >
                            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                                <stat.icon className="w-6 h-6 text-primary" />
                            </div>
                            <p className="text-3xl font-black text-slate-900">{stat.value}</p>
                            <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Testimonials */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <span className="text-primary font-semibold text-sm uppercase tracking-widest">Testimoni</span>
                    <h2 className="section-title mt-2">Apa Kata <span className="gradient-text">Pelanggan Kami</span></h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((t, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="card p-6"
                        >
                            <div className="flex items-center space-x-1 mb-4">
                                {Array.from({ length: t.rating }).map((_, i) => (
                                    <span key={i} className="text-amber-400 text-lg">★</span>
                                ))}
                            </div>
                            <p className="text-slate-600 text-sm leading-relaxed mb-6">"{t.text}"</p>
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-xl">
                                    {t.avatar}
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-800 text-sm">{t.name}</p>
                                    <p className="text-xs text-slate-500">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
