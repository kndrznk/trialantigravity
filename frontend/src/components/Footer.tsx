import logo from '../assets/logo.png';

const links = {
    Layanan: ['Cuci Komplit', 'Cuci & Kering', 'Setrika Saja', 'Cuci Bedcover', 'Express 6 Jam'],
    Perusahaan: ['Tentang Kami', 'Blog', 'Karir', 'Kebijakan Privasi'],
};

export const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-slate-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                            <img src={logo} alt="Maulana Laundry" className="h-10 w-10 rounded-xl object-contain" />
                            <span className="text-xl font-bold text-white">Maulana Laundry</span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                            Jasa laundry premium terpercaya. Bersih, wangi, rapi — selesai dalam 24 jam. Melayani dengan sepenuh hati sejak 2019.
                        </p>
                        <div className="flex space-x-4 mt-6">
                            {['📘', '📸', '🐦', '▶️'].map((emoji, idx) => (
                                <a
                                    key={idx}
                                    href="#"
                                    className="w-10 h-10 bg-slate-800 hover:bg-primary rounded-xl flex items-center justify-center transition-colors duration-200"
                                >
                                    {emoji}
                                </a>
                            ))}
                        </div>
                    </div>
                    {/* Links */}
                    {Object.entries(links).map(([title, items]) => (
                        <div key={title}>
                            <h4 className="font-bold text-white mb-4">{title}</h4>
                            <ul className="space-y-2">
                                {items.map((item, idx) => (
                                    <li key={idx}>
                                        <a
                                            href="#"
                                            className="text-slate-400 hover:text-primary text-sm transition-colors duration-200"
                                        >
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <p className="text-slate-400 text-sm">
                        © {year} Maulana Laundry. Semua hak dilindungi.
                    </p>
                    <p className="text-slate-500 text-xs">
                        Dibuat dengan ❤️ untuk pelanggan terbaik kami
                    </p>
                </div>
            </div>
        </footer>
    );
};
