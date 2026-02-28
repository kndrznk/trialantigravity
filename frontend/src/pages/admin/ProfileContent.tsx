import { useState } from 'react';
import { motion } from 'framer-motion';
import { KeyRound, User, Save, Eye, EyeOff } from 'lucide-react';
import { api } from '@/lib/api';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export const ProfileContent = () => {
    const user = useAppStore((s) => s.user);
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [showOld, setShowOld] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [pwLoading, setPwLoading] = useState(false);
    const [pwMessage, setPwMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setPwLoading(true);
        setPwMessage(null);
        try {
            await api.post('/auth/change-password', {
                old_password: oldPassword,
                new_password: newPassword,
            });
            setPwMessage({ type: 'success', text: 'Password berhasil diperbarui!' });
            setOldPassword('');
            setNewPassword('');
        } catch (err: any) {
            setPwMessage({ type: 'error', text: err?.response?.data?.message || 'Gagal mengubah password.' });
        } finally {
            setPwLoading(false);
        }
    };

    return (
        <div className="p-6 max-w-2xl space-y-6">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                <h2 className="text-2xl font-bold text-slate-800">Profil Saya</h2>
                <p className="text-slate-500 text-sm mt-1">Kelola informasi akun dan keamanan Anda.</p>
            </motion.div>

            {/* Profile Info */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                                {user?.name?.[0]?.toUpperCase() || 'A'}
                            </div>
                            <div>
                                <CardTitle className="text-base">{user?.name || '—'}</CardTitle>
                                <CardDescription>{user?.email || '—'}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <Separator />
                    <CardContent className="pt-5">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <label className="text-slate-500 font-medium flex items-center gap-1.5">
                                    <User className="w-3.5 h-3.5" /> Nama Lengkap
                                </label>
                                <p className="mt-1 font-semibold text-slate-700">{user?.name || '—'}</p>
                            </div>
                            <div>
                                <label className="text-slate-500 font-medium">Email</label>
                                <p className="mt-1 font-semibold text-slate-700">{user?.email || '—'}</p>
                            </div>
                            <div>
                                <label className="text-slate-500 font-medium">Role</label>
                                <p className="mt-1">
                                    <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full capitalize">
                                        {user?.role || '—'}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Change Password */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <KeyRound className="w-4 h-4 text-slate-600" />
                            <CardTitle className="text-base">Ubah Password</CardTitle>
                        </div>
                        <CardDescription>Gunakan password yang kuat dan unik.</CardDescription>
                    </CardHeader>
                    <Separator />
                    <CardContent className="pt-5">
                        <form onSubmit={handleChangePassword} className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-slate-700" htmlFor="old-pw">
                                    Password Lama
                                </label>
                                <div className="relative">
                                    <Input
                                        id="old-pw"
                                        type={showOld ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        value={oldPassword}
                                        onChange={(e) => setOldPassword(e.target.value)}
                                        required
                                        className="pr-10"
                                    />
                                    <button type="button" onClick={() => setShowOld(!showOld)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600" tabIndex={-1}>
                                        {showOld ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-slate-700" htmlFor="new-pw">
                                    Password Baru
                                </label>
                                <div className="relative">
                                    <Input
                                        id="new-pw"
                                        type={showNew ? 'text' : 'password'}
                                        placeholder="Min. 8 karakter"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        required
                                        minLength={6}
                                        className="pr-10"
                                    />
                                    <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600" tabIndex={-1}>
                                        {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            {pwMessage && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className={`p-3 rounded-lg text-sm ${pwMessage.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'}`}
                                >
                                    {pwMessage.text}
                                </motion.div>
                            )}

                            <Button type="submit" disabled={pwLoading} size="sm" className="gap-2">
                                {pwLoading ? (
                                    <>
                                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Menyimpan...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-3.5 h-3.5" />
                                        Simpan Password
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
};
