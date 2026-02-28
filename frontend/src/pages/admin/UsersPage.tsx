import { useState, useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
    useReactTable,
    getCoreRowModel,
    flexRender,
    createColumnHelper,
    getSortedRowModel,
} from '@tanstack/react-table';
import type { SortingState } from '@tanstack/react-table';
import {
    Users, UserCheck, UserX, Plus, Search, Download,
    ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight,
    Pencil, Trash2, RotateCcw, Eye, ShieldAlert,
} from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { userService, isArchived, type User } from '@/services/user.service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Select } from '@/components/ui/select';

// ─── Column helper ──────────────────────────────────────────────────────────
const columnHelper = createColumnHelper<User>();

// ─── Helpers ────────────────────────────────────────────────────────────────
const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });

// ─── Main Component ─────────────────────────────────────────────────────────
export const UsersPage = () => {
    // ── State ──────────────────────────────────────────────────────────────────
    const [users, setUsers] = useState<User[]>([]);
    const [totalActive, setTotalActive] = useState(0);
    const [totalArchived, setTotalArchived] = useState(0);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [limit] = useState(8);
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [role, setRole] = useState('');
    const [status, setStatus] = useState<'active' | 'archived' | 'all'>('active');
    const [sorting, setSorting] = useState<SortingState>([]);
    const [loading, setLoading] = useState(false);

    // Modals
    const [createOpen, setCreateOpen] = useState(false);
    const [editUser, setEditUser] = useState<User | null>(null);
    const [viewUser, setViewUser] = useState<User | null>(null);
    const [confirmModal, setConfirmModal] = useState<{
        open: boolean; title: string; description: string; action: () => Promise<void>; danger?: boolean;
    }>({ open: false, title: '', description: '', action: async () => { } });

    // Form state
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' });
    const [formLoading, setFormLoading] = useState(false);
    const [formError, setFormError] = useState('');

    // ── Fetch ─────────────────────────────────────────────────────────────────
    const fetchUsers = useCallback(async () => {
        setLoading(true);
        try {
            const sortCol = sorting[0]?.id ?? 'created_at';
            const sortDir = sorting[0] ? (sorting[0].desc ? 'desc' : 'asc') : 'desc';
            const res = await userService.getUsers({ page, limit, search: debouncedSearch, role, status, sort_by: sortCol, order: sortDir });
            setUsers(res.data ?? []);
            setTotal(res.total);
            setTotalActive(res.total_active);
            setTotalArchived(res.total_archived);
        } catch {
            setUsers([]);
        } finally {
            setLoading(false);
        }
    }, [page, limit, debouncedSearch, role, status, sorting]);

    // Debounce search input — only update debouncedSearch after 400ms pause
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    useEffect(() => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => setDebouncedSearch(search), 400);
        return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
    }, [search]);

    useEffect(() => { fetchUsers(); }, [fetchUsers]);

    // Reset page when filter changes
    useEffect(() => { setPage(1); }, [debouncedSearch, role, status]);

    // ── Actions ───────────────────────────────────────────────────────────────
    const handleCreateSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormLoading(true); setFormError('');
        try {
            await userService.createUser(form);
            setCreateOpen(false);
            setForm({ name: '', email: '', password: '', role: 'customer' });
            fetchUsers();
        } catch (err: any) {
            setFormError(err?.response?.data?.message ?? 'Gagal membuat pengguna');
        } finally { setFormLoading(false); }
    };

    const handleEditSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!editUser) return;
        setFormLoading(true); setFormError('');
        try {
            await userService.updateUser(editUser.id, { name: form.name, email: form.email, role: form.role });
            setEditUser(null);
            fetchUsers();
        } catch (err: any) {
            setFormError(err?.response?.data?.message ?? 'Gagal memperbarui pengguna');
        } finally { setFormLoading(false); }
    };

    const openEdit = (u: User) => {
        setForm({ name: u.name, email: u.email, password: '', role: u.role });
        setFormError('');
        setEditUser(u);
    };

    const confirmArchive = (u: User) => setConfirmModal({
        open: true,
        title: 'Arsipkan Pengguna',
        description: `Pengguna "${u.name}" akan diarsipkan dan tidak dapat login. Lanjutkan?`,
        action: async () => { await userService.deleteUser(u.id); fetchUsers(); },
    });

    const confirmRestore = (u: User) => setConfirmModal({
        open: true,
        title: 'Pulihkan Pengguna',
        description: `Pengguna "${u.name}" akan dipulihkan dan dapat login kembali. Lanjutkan?`,
        action: async () => { await userService.restoreUser(u.id); fetchUsers(); },
    });

    const confirmPermanentDelete = (u: User) => setConfirmModal({
        open: true,
        title: 'Hapus Permanen',
        description: `Pengguna "${u.name}" akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan!`,
        action: async () => { await userService.permanentDeleteUser(u.id); fetchUsers(); },
        danger: true,
    });

    // ── Export ────────────────────────────────────────────────────────────────
    const exportCSV = () => {
        const rows = users.map((u) => ({ ID: u.id, Nama: u.name, Email: u.email, Role: u.role, Status: isArchived(u) ? 'Archived' : 'Active', Dibuat: formatDate(u.created_at) }));
        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Users');
        XLSX.writeFile(wb, 'users.csv', { bookType: 'csv' });
    };

    const exportXLSX = () => {
        const rows = users.map((u) => ({ ID: u.id, Nama: u.name, Email: u.email, Role: u.role, Status: isArchived(u) ? 'Archived' : 'Active', Dibuat: formatDate(u.created_at) }));
        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Users');
        XLSX.writeFile(wb, 'users.xlsx');
    };

    const exportPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(14);
        doc.text('Data Pengguna - Maulana Laundry', 14, 15);
        autoTable(doc, {
            startY: 22,
            head: [['ID', 'Nama', 'Email', 'Role', 'Status', 'Dibuat']],
            body: users.map((u) => [u.id, u.name, u.email, u.role, isArchived(u) ? 'Archived' : 'Active', formatDate(u.created_at)]),
            styles: { fontSize: 9 },
            headStyles: { fillColor: [37, 99, 235] },
        });
        doc.save('users.pdf');
    };

    // ── Table ─────────────────────────────────────────────────────────────────
    const columns = [
        columnHelper.accessor('id', {
            header: 'ID',
            cell: (i) => <span className="font-mono text-xs text-slate-500">#{i.getValue()}</span>,
            size: 60,
        }),
        columnHelper.accessor('name', {
            header: 'Nama',
            cell: (i) => (
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {i.getValue()[0]?.toUpperCase()}
                    </div>
                    <div className="min-w-0">
                        <p className="font-semibold text-slate-800 text-sm truncate">{i.getValue()}</p>
                        <p className="text-xs text-slate-400 truncate">{i.row.original.email}</p>
                    </div>
                </div>
            ),
        }),
        columnHelper.accessor('role', {
            header: 'Role',
            cell: (i) => (
                <Badge variant={i.getValue() === 'admin' ? 'purple' : 'info'}>
                    {i.getValue() === 'admin' ? '⚡ Admin' : '👤 Customer'}
                </Badge>
            ),
        }),
        columnHelper.display({
            id: 'status',
            header: 'Status',
            cell: (i) => isArchived(i.row.original)
                ? <Badge variant="danger">🗂 Archived</Badge>
                : <Badge variant="success">✓ Active</Badge>,
        }),
        columnHelper.accessor('created_at', {
            header: 'Dibuat',
            cell: (i) => <span className="text-xs text-slate-500">{formatDate(i.getValue())}</span>,
        }),
        columnHelper.display({
            id: 'actions',
            header: '',
            cell: (i) => {
                const u = i.row.original;
                const archived = isArchived(u);
                return (
                    <div className="flex items-center gap-1 justify-end">
                        <button onClick={() => setViewUser(u)} className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors" title="Detail">
                            <Eye className="w-3.5 h-3.5" />
                        </button>
                        {!archived && (
                            <button onClick={() => openEdit(u)} className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-colors" title="Edit">
                                <Pencil className="w-3.5 h-3.5" />
                            </button>
                        )}
                        {!archived
                            ? <button onClick={() => confirmArchive(u)} className="p-1.5 rounded-lg text-slate-400 hover:text-orange-600 hover:bg-orange-50 transition-colors" title="Arsipkan"><UserX className="w-3.5 h-3.5" /></button>
                            : <button onClick={() => confirmRestore(u)} className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors" title="Pulihkan"><RotateCcw className="w-3.5 h-3.5" /></button>
                        }
                        <button onClick={() => confirmPermanentDelete(u)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="Hapus Permanen">
                            <Trash2 className="w-3.5 h-3.5" />
                        </button>
                    </div>
                );
            },
        }),
    ];

    const table = useReactTable({
        data: users,
        columns,
        state: { sorting },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        manualPagination: true,
        manualSorting: true,
    });

    const totalPages = Math.ceil(total / limit);

    // ── Render ────────────────────────────────────────────────────────────────
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-full">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Manajemen Pengguna</h2>
                <p className="text-slate-500 text-sm mt-1 font-medium">Kelola semua akun pengguna aplikasi.</p>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-5"
            >
                {[
                    { label: 'Total Pengguna', value: totalActive + totalArchived, icon: Users, color: 'from-blue-500 to-blue-700', border: 'border-blue-100' },
                    { label: 'Pengguna Aktif', value: totalActive, icon: UserCheck, color: 'from-emerald-500 to-emerald-700', border: 'border-emerald-100' },
                    { label: 'Diarsipkan', value: totalArchived, icon: UserX, color: 'from-amber-500 to-amber-600', border: 'border-amber-100' },
                ].map((s) => {
                    const Icon = s.icon;
                    return (
                        <Card key={s.label}
                            className={`relative overflow-hidden border ${s.border} shadow-sm hover:shadow-md transition-shadow duration-200 min-h-[120px] bg-white`}
                        >
                            <div className={`h-1 w-full bg-gradient-to-r ${s.color}`} />
                            <div className={`absolute top-5 right-5 w-11 h-11 rounded-2xl flex items-center justify-center bg-gradient-to-br ${s.color} shadow-md`}>
                                <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                            </div>
                            <CardContent className="px-6 pb-6 pt-5">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest pr-14">{s.label}</p>
                                <p className="text-4xl font-extrabold text-slate-800 mt-2 leading-none tabular-nums">{s.value}</p>
                            </CardContent>
                        </Card>
                    );
                })}
            </motion.div>

            {/* Toolbar */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14 }}>
                <Card className="border-slate-200 shadow-sm bg-white">
                    <CardContent className="px-6 py-4 min-h-[68px] flex items-center">
                        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between w-full">

                            {/* Left: Search + Filters */}
                            <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
                                <div className="relative w-full sm:w-72">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <Input
                                        placeholder="Cari nama atau email..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="pl-9 h-9 text-sm w-full border-slate-200 shadow-sm"
                                    />
                                </div>
                                {/* Visual divider */}
                                <div className="hidden sm:block h-5 w-px bg-slate-200" />
                                <Select value={role} onChange={(e) => setRole(e.target.value)} className="h-9 text-sm w-full sm:w-36 border-slate-200 shadow-sm" placeholder="Semua Role">
                                    <option value="admin">Admin</option>
                                    <option value="customer">Customer</option>
                                </Select>
                                <Select value={status} onChange={(e) => setStatus(e.target.value as any)} className="h-9 text-sm w-full sm:w-32 border-slate-200 shadow-sm">
                                    <option value="active">Aktif</option>
                                    <option value="archived">Archived</option>
                                    <option value="all">Semua</option>
                                </Select>
                            </div>

                            {/* Right: Actions */}
                            <div className="flex items-center gap-2 flex-shrink-0">
                                <div className="relative group">
                                    <Button
                                        variant="outline" size="sm"
                                        className="gap-2 h-9 px-4 text-sm font-medium border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-800 transition-all duration-150 shadow-sm"
                                    >
                                        <Download className="w-3.5 h-3.5" /> Export
                                    </Button>
                                    <div className="absolute right-0 top-full mt-1.5 w-40 bg-white rounded-xl border border-slate-100 shadow-xl py-1.5 z-20 hidden group-hover:block">
                                        <button onClick={exportCSV} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors flex items-center gap-2">📄 <span>CSV</span></button>
                                        <button onClick={exportXLSX} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors flex items-center gap-2">📊 <span>XLSX</span></button>
                                        <button onClick={exportPDF} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors flex items-center gap-2">📋 <span>PDF</span></button>
                                    </div>
                                </div>
                                <Button
                                    size="sm"
                                    className="gap-2 h-9 px-4 text-sm font-medium bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white shadow-sm hover:shadow-md transition-all duration-150"
                                    onClick={() => { setForm({ name: '', email: '', password: '', role: 'customer' }); setFormError(''); setCreateOpen(true); }}
                                >
                                    <Plus className="w-4 h-4" /> Tambah Pengguna
                                </Button>
                            </div>

                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* DataTable */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <Card className="border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                {table.getHeaderGroups().map((hg) => (
                                    <tr key={hg.id} className="border-b border-slate-100 bg-slate-50">
                                        {hg.headers.map((header) => (
                                            <th
                                                key={header.id}
                                                className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap"
                                                style={{ width: header.getSize() !== 150 ? header.getSize() : undefined }}
                                            >
                                                {header.isPlaceholder ? null : (
                                                    <button
                                                        className={header.column.getCanSort() ? 'flex items-center gap-1 hover:text-slate-800 transition-colors group' : ''}
                                                        onClick={header.column.getToggleSortingHandler()}
                                                    >
                                                        {flexRender(header.column.columnDef.header, header.getContext())}
                                                        {header.column.getCanSort() && (
                                                            <span className="text-slate-300 group-hover:text-slate-500">
                                                                {header.column.getIsSorted() === 'asc' ? <ArrowUp className="w-3 h-3" /> : header.column.getIsSorted() === 'desc' ? <ArrowDown className="w-3 h-3" /> : <ArrowUpDown className="w-3 h-3" />}
                                                            </span>
                                                        )}
                                                    </button>
                                                )}
                                            </th>
                                        ))}
                                    </tr>
                                ))}
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan={columns.length} className="text-center py-16 text-slate-400">
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="w-6 h-6 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
                                            <span className="text-sm">Memuat data...</span>
                                        </div>
                                    </td></tr>
                                ) : users.length === 0 ? (
                                    <tr><td colSpan={columns.length} className="text-center py-16 text-slate-400">
                                        <Users className="w-10 h-10 mx-auto mb-2 opacity-20" />
                                        <p className="text-sm">Tidak ada pengguna ditemukan</p>
                                    </td></tr>
                                ) : (
                                    table.getRowModel().rows.map((row, i) => (
                                        <tr key={row.id} className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${i % 2 === 0 ? '' : 'bg-slate-50/40'}`}>
                                            {row.getVisibleCells().map((cell) => (
                                                <td key={cell.id} className="px-4 py-3">
                                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                                </td>
                                            ))}
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50">
                        <p className="text-xs text-slate-500">
                            Menampilkan {users.length} dari {total} pengguna
                        </p>
                        <div className="flex items-center gap-1.5">
                            <Button variant="outline" size="icon" disabled={page <= 1} onClick={() => setPage(page - 1)} className="h-7 w-7">
                                <ChevronLeft className="w-3.5 h-3.5" />
                            </Button>
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
                                if (p > totalPages) return null;
                                return (
                                    <button key={p} onClick={() => setPage(p)}
                                        className={`h-7 w-7 text-xs rounded-md transition-colors ${p === page ? 'bg-blue-600 text-white font-semibold' : 'text-slate-600 hover:bg-slate-200'}`}>
                                        {p}
                                    </button>
                                );
                            })}
                            <Button variant="outline" size="icon" disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="h-7 w-7">
                                <ChevronRight className="w-3.5 h-3.5" />
                            </Button>
                        </div>
                    </div>
                </Card>
            </motion.div>

            {/* ── Create Modal ─────────────────────────────────────────────────── */}
            <Dialog open={createOpen} onClose={() => setCreateOpen(false)} title="Tambah Pengguna Baru" description="Isi detail pengguna baru.">
                <form onSubmit={handleCreateSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700">Nama Lengkap</label>
                        <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nama lengkap" required />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700">Email</label>
                        <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" required />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700">Password</label>
                        <Input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Min. 6 karakter" required minLength={6} />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700">Role</label>
                        <Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                            <option value="customer">Customer</option>
                            <option value="admin">Admin</option>
                        </Select>
                    </div>
                    {formError && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">{formError}</p>}
                    <div className="flex gap-2 pt-2 justify-end">
                        <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>Batal</Button>
                        <Button type="submit" disabled={formLoading}>{formLoading ? 'Menyimpan...' : 'Simpan Pengguna'}</Button>
                    </div>
                </form>
            </Dialog>

            {/* ── Edit Modal ───────────────────────────────────────────────────── */}
            <Dialog open={!!editUser} onClose={() => setEditUser(null)} title="Edit Pengguna" description={`Memperbarui data: ${editUser?.name}`}>
                <form onSubmit={handleEditSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700">Nama Lengkap</label>
                        <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700">Email</label>
                        <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700">Role</label>
                        <Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                            <option value="customer">Customer</option>
                            <option value="admin">Admin</option>
                        </Select>
                    </div>
                    {formError && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">{formError}</p>}
                    <div className="flex gap-2 pt-2 justify-end">
                        <Button type="button" variant="outline" onClick={() => setEditUser(null)}>Batal</Button>
                        <Button type="submit" disabled={formLoading}>{formLoading ? 'Menyimpan...' : 'Simpan Perubahan'}</Button>
                    </div>
                </form>
            </Dialog>

            {/* ── View Modal ───────────────────────────────────────────────────── */}
            <Dialog open={!!viewUser} onClose={() => setViewUser(null)} title="Detail Pengguna" size="sm">
                {viewUser && (
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold">
                                {viewUser.name[0]?.toUpperCase()}
                            </div>
                            <div>
                                <p className="font-bold text-slate-800">{viewUser.name}</p>
                                <p className="text-sm text-slate-500">{viewUser.email}</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                            <div className="bg-slate-50 rounded-xl p-3">
                                <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Role</p>
                                <Badge variant={viewUser.role === 'admin' ? 'purple' : 'info'}>{viewUser.role}</Badge>
                            </div>
                            <div className="bg-slate-50 rounded-xl p-3">
                                <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Status</p>
                                <Badge variant={isArchived(viewUser) ? 'danger' : 'success'}>{isArchived(viewUser) ? 'Archived' : 'Active'}</Badge>
                            </div>
                            <div className="bg-slate-50 rounded-xl p-3 col-span-2">
                                <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">ID</p>
                                <p className="font-mono text-slate-700">#{viewUser.id}</p>
                            </div>
                            <div className="bg-slate-50 rounded-xl p-3 col-span-2">
                                <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Dibuat</p>
                                <p className="text-slate-700">{formatDate(viewUser.created_at)}</p>
                            </div>
                        </div>
                    </div>
                )}
            </Dialog>

            {/* ── Confirm Modal ────────────────────────────────────────────────── */}
            <Dialog open={confirmModal.open} onClose={() => setConfirmModal({ ...confirmModal, open: false })} title={confirmModal.title} size="sm">
                <div className="space-y-4">
                    <div className={`flex items-start gap-3 p-3 rounded-xl ${confirmModal.danger ? 'bg-red-50 border border-red-100' : 'bg-amber-50 border border-amber-100'}`}>
                        <ShieldAlert className={`w-5 h-5 mt-0.5 flex-shrink-0 ${confirmModal.danger ? 'text-red-500' : 'text-amber-500'}`} />
                        <p className="text-sm text-slate-700">{confirmModal.description}</p>
                    </div>
                    <div className="flex gap-2 justify-end">
                        <Button variant="outline" onClick={() => setConfirmModal({ ...confirmModal, open: false })}>Batal</Button>
                        <Button
                            variant={confirmModal.danger ? 'destructive' : 'default'}
                            onClick={async () => {
                                await confirmModal.action();
                                setConfirmModal({ ...confirmModal, open: false });
                            }}
                        >
                            Ya, Lanjutkan
                        </Button>
                    </div>
                </div>
            </Dialog>
        </div>
    );
};
