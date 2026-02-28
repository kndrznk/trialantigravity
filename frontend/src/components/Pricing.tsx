import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const plans = [
    {
        name: 'Reguler',
        price: 'Rp 5.000',
        unit: '/kg',
        description: 'Cocok untuk pakaian sehari-hari',
        features: ['Cuci & Kering', 'Selesai 2-3 Hari', 'Parfum Standar', 'Min. 3kg'],
        highlighted: false,
        cta: 'Pilih Paket',
    },
    {
        name: 'Premium',
        price: 'Rp 7.000',
        unit: '/kg',
        description: 'Layanan terlengkap dan terfavorit',
        features: ['Cuci, Kering & Setrika', 'Selesai 24 Jam', 'Parfum Premium', 'Min. 2kg', 'Antar Jemput*'],
        highlighted: true,
        cta: 'Pilih Paket',
    },
    {
        name: 'Express',
        price: 'Rp 12.000',
        unit: '/kg',
        description: 'Kebutuhan mendesak, selesai 6 jam',
        features: ['Cuci, Kering & Setrika', 'Selesai 6 Jam', 'Parfum Premium', 'Min. 2kg', 'Prioritas Antrian'],
        highlighted: false,
        cta: 'Pilih Paket',
    },
];

export const Pricing = () => {
    return (
        <section id="harga" className="py-24 bg-white">
            <div className="container mx-auto px-4 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary font-semibold text-sm uppercase tracking-widest">Harga</span>
                    <h2 className="section-title mt-2">Harga <span className="gradient-text">Transparan</span></h2>
                    <p className="section-subtitle">Pilih paket yang sesuai dengan kebutuhan Anda. Tanpa biaya tersembunyi.</p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className={`relative rounded-3xl p-8 ${plan.highlighted
                                    ? 'bg-gradient-to-b from-primary to-blue-700 text-white shadow-2xl shadow-primary/30 scale-105'
                                    : 'card'
                                }`}
                            id={`pricing-card-${idx}`}
                        >
                            {plan.highlighted && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                    <span className="bg-amber-400 text-amber-900 text-xs font-bold px-4 py-1.5 rounded-full flex items-center space-x-1">
                                        <Star className="w-3 h-3 fill-current" />
                                        <span>Paling Populer</span>
                                    </span>
                                </div>
                            )}

                            <h3 className={`text-xl font-bold mb-1 ${plan.highlighted ? 'text-white' : 'text-slate-800'}`}>
                                {plan.name}
                            </h3>
                            <p className={`text-sm mb-6 ${plan.highlighted ? 'text-blue-100' : 'text-slate-500'}`}>
                                {plan.description}
                            </p>

                            <div className="mb-6">
                                <span className={`text-4xl font-black ${plan.highlighted ? 'text-white' : 'text-slate-900'}`}>
                                    {plan.price}
                                </span>
                                <span className={`text-sm ${plan.highlighted ? 'text-blue-200' : 'text-slate-500'}`}>
                                    {plan.unit}
                                </span>
                            </div>

                            <ul className="space-y-3 mb-8">
                                {plan.features.map((feature, fIdx) => (
                                    <li key={fIdx} className="flex items-center space-x-3">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.highlighted ? 'bg-white/20' : 'bg-primary/10'
                                            }`}>
                                            <Check className={`w-3 h-3 ${plan.highlighted ? 'text-white' : 'text-primary'}`} />
                                        </div>
                                        <span className={`text-sm ${plan.highlighted ? 'text-blue-50' : 'text-slate-600'}`}>
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <a
                                href={`https://wa.me/6281234567890?text=Halo%2C%20saya%20ingin%20paket%20${encodeURIComponent(plan.name)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                id={`pricing-cta-${idx}`}
                                className={`block text-center py-3 rounded-full font-semibold transition-all duration-300 ${plan.highlighted
                                        ? 'bg-white text-primary hover:bg-blue-50'
                                        : 'btn-primary'
                                    }`}
                            >
                                {plan.cta}
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
