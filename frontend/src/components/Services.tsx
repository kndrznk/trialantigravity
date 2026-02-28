import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shirt, Wind, Thermometer, Bed, Truck, Star } from 'lucide-react';

const services = [
    {
        icon: Shirt,
        name: 'Cuci Komplit',
        description: 'Cuci, kering, dan setrika rapi dengan pengharum premium. Pakaian bersih dan wangi tahan lama.',
        price: 'Rp 7.000/kg',
        color: 'bg-blue-50',
        iconColor: 'text-blue-500',
        badge: 'Terpopuler',
    },
    {
        icon: Wind,
        name: 'Cuci & Kering',
        description: 'Layanan cuci dan pengeringan cepat tanpa setrika. Cocok untuk pakaian kasual.',
        price: 'Rp 5.000/kg',
        color: 'bg-sky-50',
        iconColor: 'text-sky-500',
        badge: null,
    },
    {
        icon: Thermometer,
        name: 'Setrika Saja',
        description: 'Hanya jasa setrika dengan teknologi steam modern. Hasil rapi dan bebas kusut.',
        price: 'Rp 4.000/kg',
        color: 'bg-cyan-50',
        iconColor: 'text-cyan-500',
        badge: null,
    },
    {
        icon: Bed,
        name: 'Cuci Bedcover',
        description: 'Cuci bedcover, selimut, dan sprei ukuran besar. Bersih sempurna dan bebas bakteri.',
        price: 'Rp 25.000/pcs',
        color: 'bg-indigo-50',
        iconColor: 'text-indigo-500',
        badge: null,
    },
    {
        icon: Truck,
        name: 'Antar Jemput',
        description: 'Layanan antar jemput gratis di area tertentu. Praktis, hemat waktu tanpa keluar rumah.',
        price: 'Gratis*',
        color: 'bg-emerald-50',
        iconColor: 'text-emerald-500',
        badge: 'Baru',
    },
    {
        icon: Star,
        name: 'Express 6 Jam',
        description: 'Butuh cepat? Laundry express selesai dalam 6 jam untuk kebutuhan mendesak Anda.',
        price: 'Rp 12.000/kg',
        color: 'bg-amber-50',
        iconColor: 'text-amber-500',
        badge: 'Premium',
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const Services = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="layanan" className="py-24 bg-slate-50">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary font-semibold text-sm uppercase tracking-widest">Layanan Kami</span>
                    <h2 className="section-title mt-2">Pilihan Layanan <span className="gradient-text">Lengkap</span></h2>
                    <p className="section-subtitle">
                        Kami menyediakan berbagai pilihan layanan laundry untuk memenuhi setiap kebutuhan Anda
                    </p>
                </motion.div>

                {/* Cards */}
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            className="card p-6 relative overflow-hidden group"
                            id={`service-card-${idx}`}
                        >
                            {service.badge && (
                                <span className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                                    {service.badge}
                                </span>
                            )}
                            <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-4`}>
                                <service.icon className={`w-7 h-7 ${service.iconColor}`} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-2">{service.name}</h3>
                            <p className="text-slate-500 text-sm leading-relaxed mb-4">{service.description}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-primary font-bold text-lg">{service.price}</span>
                                <a
                                    href={`https://wa.me/6281234567890?text=Halo%2C%20saya%20ingin%20info%20layanan%20${encodeURIComponent(service.name)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-primary font-medium hover:underline"
                                >
                                    Pesan →
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
