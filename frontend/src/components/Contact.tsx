import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const contactInfo = [
    { icon: MapPin, label: 'Alamat', value: 'Jl. Maulana No. 123, Bogor, Jawa Barat' },
    { icon: Phone, label: 'Telepon', value: '+62 812-3456-7890' },
    { icon: Mail, label: 'Email', value: 'info@maulana-laundry.com' },
    { icon: Clock, label: 'Jam Operasional', value: 'Senin–Sabtu: 07.00–21.00' },
];

export const Contact = () => {
    return (
        <section id="kontak" className="py-24 bg-white">
            <div className="container mx-auto px-4 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary font-semibold text-sm uppercase tracking-widest">Kontak</span>
                    <h2 className="section-title mt-2">Hubungi <span className="gradient-text">Kami</span></h2>
                    <p className="section-subtitle">Ada pertanyaan? Kami siap membantu Anda kapan saja.</p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        {contactInfo.map((info, idx) => (
                            <div key={idx} className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <info.icon className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 font-medium">{info.label}</p>
                                    <p className="text-slate-800 font-semibold">{info.value}</p>
                                </div>
                            </div>
                        ))}

                        <a
                            href="https://wa.me/6281234567890"
                            target="_blank"
                            rel="noopener noreferrer"
                            id="contact-wa-btn"
                            className="btn-primary inline-flex items-center space-x-2 mt-4"
                        >
                            <span>💬</span>
                            <span>Chat WhatsApp Sekarang</span>
                        </a>
                    </motion.div>

                    {/* Map Embed */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="rounded-2xl overflow-hidden shadow-lg h-72 lg:h-auto"
                    >
                        <iframe
                            title="Lokasi Maulana Laundry"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.6!2d106.8!3d-6.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzYnMDAuMCJTIDEwNsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sid!4v1"
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: '288px' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
