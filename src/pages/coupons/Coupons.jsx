// // import { useState, useRef, useEffect } from "react";
// // import {
// //   useGetAllCouponsQuery,
// //   useCreateCouponMutation,
// //   useUpdateCouponMutation,
// //   useDeleteCouponMutation,
// // } from "../../features/coupons/couponsapislice.js"

// // // ─── Icons ────────────────────────────────────────────────────────────────────
// // const Icon = ({ d, size = 16, className = "" }) => (
// //   <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
// //     stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
// //     className={className}>
// //     <path d={d} />
// //   </svg>
// // );
// // const TagIcon = () => <Icon size={15} d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01" />;
// // const PlusIcon = () => <Icon size={15} d="M12 5v14M5 12h14" />;
// // const SearchIcon = () => <Icon size={14} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />;
// // const EditIcon = () => <Icon size={13} d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />;
// // const TrashIcon = () => <Icon size={13} d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />;
// // const XIcon = () => <Icon size={16} d="M18 6L6 18M6 6l12 12" />;
// // const ChevronIcon = ({ dir = "down" }) => (
// //   <Icon size={14} d={dir === "down" ? "M6 9l6 6 6-6" : "M18 15l-6-6-6 6"} />
// // );
// // const TicketIcon = () => <Icon size={20} d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01" />;
// // const ClockIcon = () => <Icon size={13} d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2" />;
// // const ZapIcon = () => <Icon size={13} d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />;
// // const UsersIcon = () => <Icon size={13} d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />;

// // // ─── Helpers ──────────────────────────────────────────────────────────────────
// // const formatDate = (d) => d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";
// // const isExpired = (d) => d && new Date(d) < new Date();

// // const DISCOUNT_BADGE = {
// //   percentage: { bg: "bg-violet-500/15", text: "text-violet-400", label: "%" },
// //   flat: { bg: "bg-emerald-500/15", text: "text-emerald-400", label: "₹" },
// // };

// // const SCOPE_BADGE = {
// //   all: { bg: "bg-sky-500/15", text: "text-sky-400" },
// //   specific_products: { bg: "bg-amber-500/15", text: "text-amber-400" },
// //   category: { bg: "bg-rose-500/15", text: "text-rose-400" },
// // };

// // // ─── Modal ────────────────────────────────────────────────────────────────────
// // const EMPTY_FORM = {
// //   code: "", description: "",
// //   discountType: "percentage", discountValue: "",
// //   maxDiscountAmount: "", minOrderAmount: "",
// //   scope: "all",
// //   applicableProducts: [], applicableCategories: [],
// //   startsAt: "", expiresAt: "",
// //   isActive: true,
// //   usageLimitTotal: "", usageLimitPerUser: 1,
// // };

// // const Field = ({ label, children, required }) => (
// //   <div className="flex flex-col gap-1.5">
// //     <label className="text-xs font-semibold tracking-widest uppercase text-[#a0a8c0]">
// //       {label}{required && <span className="text-rose-400 ml-0.5">*</span>}
// //     </label>
// //     {children}
// //   </div>
// // );

// // const inputCls = "w-full bg-[#1a1f2e] border border-[#2a3050] rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-[#4a5270] focus:outline-none focus:border-[#6c63ff] transition-colors";
// // const selectCls = inputCls + " appearance-none cursor-pointer";

// // const CouponModal = ({ isOpen, onClose, editData, onSuccess }) => {
// //   const [form, setForm] = useState(EMPTY_FORM);
// //   const [createCoupon, { isLoading: creating }] = useCreateCouponMutation();
// //   const [updateCoupon, { isLoading: updating }] = useUpdateCouponMutation();
// //   const isLoading = creating || updating;

// //   useEffect(() => {
// //     if (editData) {
// //       setForm({
// //         ...EMPTY_FORM, ...editData,
// //         startsAt: editData.startsAt ? editData.startsAt.slice(0, 10) : "",
// //         expiresAt: editData.expiresAt ? editData.expiresAt.slice(0, 10) : "",
// //       });
// //     } else {
// //       setForm(EMPTY_FORM);
// //     }
// //   }, [editData, isOpen]);

// //   const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     const payload = {
// //       ...form,
// //       discountValue: Number(form.discountValue),
// //       minOrderAmount: Number(form.minOrderAmount) || 0,
// //       maxDiscountAmount: form.discountType === "percentage" ? Number(form.maxDiscountAmount) || undefined : undefined,
// //       usageLimitTotal: Number(form.usageLimitTotal) || undefined,
// //       usageLimitPerUser: Number(form.usageLimitPerUser) || 1,
// //     };
// //     try {
// //       if (editData) {
// //         await updateCoupon({ id: editData._id, ...payload }).unwrap();
// //       } else {
// //         await createCoupon(payload).unwrap();
// //       }
// //       onSuccess?.();
// //       onClose();
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   if (!isOpen) return null;

// //   return (
// //     <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
// //       style={{ background: "rgba(6,8,18,0.85)", backdropFilter: "blur(8px)" }}>
// //       <div className="w-full max-w-2xl bg-[#0f1221] border border-[#1e2540] rounded-2xl shadow-2xl flex flex-col max-h-[90vh]"
// //         style={{ boxShadow: "0 0 80px rgba(108,99,255,0.12)" }}>

// //         {/* Header */}
// //         <div className="flex items-center justify-between px-7 py-5 border-b border-[#1e2540]">
// //           <div className="flex items-center gap-3">
// //             <span className="w-9 h-9 rounded-xl bg-[#6c63ff]/15 flex items-center justify-center text-[#6c63ff]">
// //               <TicketIcon />
// //             </span>
// //             <div>
// //               <h2 className="text-base font-bold text-white">{editData ? "Edit Coupon" : "Create Coupon"}</h2>
// //               <p className="text-xs text-[#5a6080]">{editData ? "Modify existing coupon details" : "Add a new discount coupon"}</p>
// //             </div>
// //           </div>
// //           <button onClick={onClose} className="w-8 h-8 rounded-lg bg-[#1a1f2e] hover:bg-[#252b40] flex items-center justify-center text-[#6070a0] hover:text-white transition-colors">
// //             <XIcon />
// //           </button>
// //         </div>

// //         {/* Body */}
// //         <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 px-7 py-6 space-y-5 custom-scroll">

// //           <div className="grid grid-cols-2 gap-4">
// //             <Field label="Coupon Code" required>
// //               <input className={inputCls} value={form.code} onChange={(e) => set("code", e.target.value.toUpperCase())}
// //                 placeholder="e.g. SUMMER20" required disabled={!!editData} />
// //             </Field>
// //             <Field label="Status">
// //               <div className="flex gap-2 mt-1">
// //                 {[true, false].map((v) => (
// //                   <button key={v} type="button"
// //                     onClick={() => set("isActive", v)}
// //                     className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${form.isActive === v ? (v ? "bg-emerald-500/20 border border-emerald-500/50 text-emerald-400" : "bg-rose-500/20 border border-rose-500/50 text-rose-400") : "bg-[#1a1f2e] border border-[#2a3050] text-[#5a6080]"}`}>
// //                     {v ? "Active" : "Inactive"}
// //                   </button>
// //                 ))}
// //               </div>
// //             </Field>
// //           </div>

// //           <Field label="Description">
// //             <input className={inputCls} value={form.description} onChange={(e) => set("description", e.target.value)}
// //               placeholder="Short description for this coupon" />
// //           </Field>

// //           <div className="grid grid-cols-2 gap-4">
// //             <Field label="Discount Type" required>
// //               <select className={selectCls} value={form.discountType} onChange={(e) => set("discountType", e.target.value)} required>
// //                 <option value="percentage">Percentage (%)</option>
// //                 <option value="flat">Flat Amount (₹)</option>
// //               </select>
// //             </Field>
// //             <Field label={`Discount Value ${form.discountType === "percentage" ? "(%)" : "(₹)"}`} required>
// //               <input className={inputCls} type="number" min="0" max={form.discountType === "percentage" ? 100 : undefined}
// //                 value={form.discountValue} onChange={(e) => set("discountValue", e.target.value)}
// //                 placeholder={form.discountType === "percentage" ? "e.g. 20" : "e.g. 100"} required />
// //             </Field>
// //           </div>

// //           <div className="grid grid-cols-2 gap-4">
// //             <Field label="Min Order Amount (₹)">
// //               <input className={inputCls} type="number" min="0" value={form.minOrderAmount}
// //                 onChange={(e) => set("minOrderAmount", e.target.value)} placeholder="e.g. 500" />
// //             </Field>
// //             {form.discountType === "percentage" && (
// //               <Field label="Max Discount Amount (₹)">
// //                 <input className={inputCls} type="number" min="0" value={form.maxDiscountAmount}
// //                   onChange={(e) => set("maxDiscountAmount", e.target.value)} placeholder="e.g. 200" />
// //               </Field>
// //             )}
// //           </div>

// //           <div className="grid grid-cols-2 gap-4">
// //             <Field label="Scope" required>
// //               <select className={selectCls} value={form.scope} onChange={(e) => set("scope", e.target.value)}>
// //                 <option value="all">All Products</option>
// //                 <option value="specific_products">Specific Products</option>
// //                 <option value="category">Category</option>
// //               </select>
// //             </Field>
// //             <Field label="Usage Limit (Total)">
// //               <input className={inputCls} type="number" min="0" value={form.usageLimitTotal}
// //                 onChange={(e) => set("usageLimitTotal", e.target.value)} placeholder="Leave empty for unlimited" />
// //             </Field>
// //           </div>

// //           <div className="grid grid-cols-2 gap-4">
// //             <Field label="Starts At" required>
// //               <input className={inputCls} type="date" value={form.startsAt}
// //                 onChange={(e) => set("startsAt", e.target.value)} required />
// //             </Field>
// //             <Field label="Expires At" required>
// //               <input className={inputCls} type="date" value={form.expiresAt}
// //                 onChange={(e) => set("expiresAt", e.target.value)} required />
// //             </Field>
// //           </div>

// //           <Field label="Usage Limit Per User">
// //             <input className={inputCls} type="number" min="1" value={form.usageLimitPerUser}
// //               onChange={(e) => set("usageLimitPerUser", e.target.value)} placeholder="1" />
// //           </Field>

// //         </form>

// //         {/* Footer */}
// //         <div className="px-7 py-5 border-t border-[#1e2540] flex justify-end gap-3">
// //           <button type="button" onClick={onClose}
// //             className="px-5 py-2.5 rounded-xl bg-[#1a1f2e] border border-[#2a3050] text-sm text-[#8090b0] hover:text-white hover:border-[#3a4060] transition-all">
// //             Cancel
// //           </button>
// //           <button onClick={handleSubmit} disabled={isLoading}
// //             className="px-6 py-2.5 rounded-xl bg-[#6c63ff] hover:bg-[#5a52d5] text-sm font-bold text-white transition-all disabled:opacity-50 flex items-center gap-2">
// //             {isLoading && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
// //             {editData ? "Save Changes" : "Create Coupon"}
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // // ─── Delete Confirm ───────────────────────────────────────────────────────────
// // const DeleteModal = ({ coupon, onClose, onConfirm, isLoading }) => {
// //   if (!coupon) return null;
// //   return (
// //     <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
// //       style={{ background: "rgba(6,8,18,0.85)", backdropFilter: "blur(8px)" }}>
// //       <div className="w-full max-w-sm bg-[#0f1221] border border-[#1e2540] rounded-2xl p-7 text-center"
// //         style={{ boxShadow: "0 0 60px rgba(239,68,68,0.1)" }}>
// //         <div className="w-14 h-14 rounded-2xl bg-rose-500/10 flex items-center justify-center mx-auto mb-4 text-rose-400">
// //           <TrashIcon />
// //         </div>
// //         <h3 className="text-lg font-bold text-white mb-1">Delete Coupon?</h3>
// //         <p className="text-sm text-[#6070a0] mb-6">
// //           <span className="font-mono font-bold text-white">{coupon.code}</span> will be permanently deleted.
// //         </p>
// //         <div className="flex gap-3">
// //           <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-[#1a1f2e] border border-[#2a3050] text-sm text-[#8090b0] hover:text-white transition-all">
// //             Cancel
// //           </button>
// //           <button onClick={onConfirm} disabled={isLoading}
// //             className="flex-1 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-sm font-bold text-white transition-all disabled:opacity-50">
// //             {isLoading ? "Deleting..." : "Delete"}
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // // ─── Stat Card ────────────────────────────────────────────────────────────────
// // const StatBlock = ({ label, value, icon, color }) => (
// //   <div className="relative bg-[#0f1221] border border-[#1e2540] rounded-2xl px-6 py-5 overflow-hidden">
// //     <div className={`absolute top-0 right-0 w-24 h-24 rounded-full -translate-y-8 translate-x-8 ${color} opacity-10 blur-2xl`} />
// //     <div className={`inline-flex items-center justify-center w-9 h-9 rounded-xl mb-3 ${color} bg-opacity-15`}>
// //       <span className={color}>{icon}</span>
// //     </div>
// //     <div className="text-2xl font-black text-white mb-0.5">{value}</div>
// //     <div className="text-xs text-[#5a6080] font-medium tracking-wide">{label}</div>
// //   </div>
// // );

// // // ─── Main Page ────────────────────────────────────────────────────────────────
// // const Coupons = () => {
// //   const [page, setPage] = useState(1);
// //   const [search, setSearch] = useState("");
// //   const [searchInput, setSearchInput] = useState("");
// //   const [filterStatus, setFilterStatus] = useState("");
// //   const [filterType, setFilterType] = useState("");
// //   const [modalOpen, setModalOpen] = useState(false);
// //   const [editData, setEditData] = useState(null);
// //   const [deleteTarget, setDeleteTarget] = useState(null);
// //   const LIMIT = 10;

// //   const { data, isLoading, isFetching } = useGetAllCouponsQuery({
// //     page, limit: LIMIT,
// //     search: search || undefined,
// //     isActive: filterStatus !== "" ? filterStatus : undefined,
// //     discountType: filterType || undefined,
// //   });

// //   const [deleteCoupon, { isLoading: deleting }] = useDeleteCouponMutation();

// //   const coupons = data?.coupons || [];
// //   const total = data?.total || 0;
// //   const totalPages = data?.totalPages || 1;

// //   const activeCoupons = coupons.filter((c) => c.isActive && !isExpired(c.expiresAt)).length;
// //   const expiredCoupons = coupons.filter((c) => isExpired(c.expiresAt)).length;
// //   const totalUsed = coupons.reduce((s, c) => s + (c.usedCount || 0), 0);

// //   const handleSearch = (e) => {
// //     e.preventDefault();
// //     setSearch(searchInput);
// //     setPage(1);
// //   };

// //   const handleEdit = (coupon) => { setEditData(coupon); setModalOpen(true); };
// //   const handleCreate = () => { setEditData(null); setModalOpen(true); };
// //   const handleDelete = async () => {
// //     if (!deleteTarget) return;
// //     await deleteCoupon(deleteTarget._id).unwrap();
// //     setDeleteTarget(null);
// //   };

// //   return (
// //     <div className="min-h-screen bg-[#080a14] text-white p-6 space-y-6"
// //       style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>

// //       {/* Page Header */}
// //       <div className="flex items-center justify-between">
// //         <div>
// //           <h1 className="text-2xl font-black tracking-tight text-white">Coupon Management</h1>
// //           <p className="text-sm text-[#5a6080] mt-0.5">Create and manage discount codes for your store</p>
// //         </div>
// //         <button onClick={handleCreate}
// //           className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6c63ff] hover:bg-[#5a52d5] text-sm font-bold text-white transition-all shadow-lg shadow-[#6c63ff]/25">
// //           <PlusIcon /> New Coupon
// //         </button>
// //       </div>

// //       {/* Stats */}
// //       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
// //         <StatBlock label="Total Coupons" value={total} icon={<TagIcon />} color="text-violet-400" />
// //         <StatBlock label="Active Coupons" value={activeCoupons} icon={<ZapIcon />} color="text-emerald-400" />
// //         <StatBlock label="Expired Coupons" value={expiredCoupons} icon={<ClockIcon />} color="text-rose-400" />
// //         <StatBlock label="Total Used" value={totalUsed} icon={<UsersIcon />} color="text-sky-400" />
// //       </div>

// //       {/* Filters */}
// //       <div className="bg-[#0f1221] border border-[#1e2540] rounded-2xl px-5 py-4 flex flex-wrap gap-3 items-center">
// //         <form onSubmit={handleSearch} className="flex items-center gap-2 flex-1 min-w-48 max-w-xs bg-[#1a1f2e] border border-[#2a3050] rounded-xl px-3 py-2">
// //           <SearchIcon />
// //           <input
// //             className="flex-1 bg-transparent text-sm text-white placeholder:text-[#4a5270] outline-none"
// //             placeholder="Search code..."
// //             value={searchInput}
// //             onChange={(e) => setSearchInput(e.target.value.toUpperCase())}
// //           />
// //         </form>

// //         <select value={filterStatus} onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }}
// //           className="bg-[#1a1f2e] border border-[#2a3050] rounded-xl px-3 py-2 text-sm text-white outline-none cursor-pointer">
// //           <option value="">All Status</option>
// //           <option value="true">Active</option>
// //           <option value="false">Inactive</option>
// //         </select>

// //         <select value={filterType} onChange={(e) => { setFilterType(e.target.value); setPage(1); }}
// //           className="bg-[#1a1f2e] border border-[#2a3050] rounded-xl px-3 py-2 text-sm text-white outline-none cursor-pointer">
// //           <option value="">All Types</option>
// //           <option value="percentage">Percentage</option>
// //           <option value="flat">Flat</option>
// //         </select>

// //         {(search || filterStatus || filterType) && (
// //           <button onClick={() => { setSearch(""); setSearchInput(""); setFilterStatus(""); setFilterType(""); setPage(1); }}
// //             className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1a1f2e] border border-[#2a3050] text-xs text-[#8090b0] hover:text-white transition-colors">
// //             <XIcon /> Clear
// //           </button>
// //         )}

// //         <span className="ml-auto text-xs text-[#4a5270]">
// //           {total} coupon{total !== 1 ? "s" : ""}
// //         </span>
// //       </div>

// //       {/* Table */}
// //       <div className="bg-[#0f1221] border border-[#1e2540] rounded-2xl overflow-hidden">
// //         <div className={`transition-opacity ${isFetching ? "opacity-60" : "opacity-100"}`}>
// //           <table className="w-full text-sm">
// //             <thead>
// //               <tr className="border-b border-[#1e2540]">
// //                 {["Code", "Discount", "Scope", "Usage", "Validity", "Status", "Actions"].map((h) => (
// //                   <th key={h} className="px-5 py-4 text-left text-xs font-semibold tracking-widest uppercase text-[#4a5270]">{h}</th>
// //                 ))}
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {isLoading ? (
// //                 Array.from({ length: 5 }).map((_, i) => (
// //                   <tr key={i} className="border-b border-[#1a1f2e]">
// //                     {Array.from({ length: 7 }).map((_, j) => (
// //                       <td key={j} className="px-5 py-4">
// //                         <div className="h-4 bg-[#1a1f2e] rounded-lg animate-pulse" style={{ width: `${60 + Math.random() * 30}%` }} />
// //                       </td>
// //                     ))}
// //                   </tr>
// //                 ))
// //               ) : coupons.length === 0 ? (
// //                 <tr>
// //                   <td colSpan={7} className="px-5 py-16 text-center text-[#4a5270]">
// //                     <div className="flex flex-col items-center gap-2">
// //                       <TicketIcon />
// //                       <span>No coupons found</span>
// //                     </div>
// //                   </td>
// //                 </tr>
// //               ) : coupons.map((coupon, i) => {
// //                 const expired = isExpired(coupon.expiresAt);
// //                 const db = DISCOUNT_BADGE[coupon.discountType] || DISCOUNT_BADGE.flat;
// //                 const sb = SCOPE_BADGE[coupon.scope] || SCOPE_BADGE.all;
// //                 const usedPct = coupon.usageLimitTotal
// //                   ? Math.min(100, Math.round((coupon.usedCount || 0) / coupon.usageLimitTotal * 100))
// //                   : null;

// //                 return (
// //                   <tr key={coupon._id}
// //                     className="border-b border-[#1a1f2e] hover:bg-[#131826] transition-colors group">
// //                     {/* Code */}
// //                     <td className="px-5 py-4">
// //                       <span className="font-mono font-bold text-white tracking-wider text-xs bg-[#1a1f2e] px-3 py-1.5 rounded-lg border border-[#2a3050]">
// //                         {coupon.code}
// //                       </span>
// //                     </td>
// //                     {/* Discount */}
// //                     <td className="px-5 py-4">
// //                       <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold ${db.bg} ${db.text}`}>
// //                         {coupon.discountType === "percentage" ? `${coupon.discountValue}%` : `₹${coupon.discountValue}`}
// //                         <span className="opacity-60 font-normal">{coupon.discountType}</span>
// //                       </span>
// //                     </td>
// //                     {/* Scope */}
// //                     <td className="px-5 py-4">
// //                       <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${sb.bg} ${sb.text}`}>
// //                         {coupon.scope === "specific_products" ? "Products" : coupon.scope === "category" ? "Category" : "All"}
// //                       </span>
// //                     </td>
// //                     {/* Usage */}
// //                     <td className="px-5 py-4">
// //                       <div className="flex flex-col gap-1.5">
// //                         <span className="text-white font-semibold">
// //                           {coupon.usedCount || 0}
// //                           {coupon.usageLimitTotal && <span className="text-[#4a5270] font-normal"> / {coupon.usageLimitTotal}</span>}
// //                         </span>
// //                         {usedPct !== null && (
// //                           <div className="w-20 h-1 bg-[#1e2540] rounded-full overflow-hidden">
// //                             <div className={`h-full rounded-full transition-all ${usedPct >= 80 ? "bg-rose-400" : "bg-violet-500"}`}
// //                               style={{ width: `${usedPct}%` }} />
// //                           </div>
// //                         )}
// //                       </div>
// //                     </td>
// //                     {/* Validity */}
// //                     <td className="px-5 py-4">
// //                       <div className="text-xs space-y-0.5">
// //                         <div className="text-[#6070a0]">From <span className="text-white">{formatDate(coupon.startsAt)}</span></div>
// //                         <div className={expired ? "text-rose-400" : "text-[#6070a0]"}>
// //                           To <span className={expired ? "text-rose-400 font-semibold" : "text-white"}>{formatDate(coupon.expiresAt)}</span>
// //                         </div>
// //                       </div>
// //                     </td>
// //                     {/* Status */}
// //                     <td className="px-5 py-4">
// //                       {expired ? (
// //                         <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-500/10 text-rose-400">
// //                           <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
// //                           Expired
// //                         </span>
// //                       ) : coupon.isActive ? (
// //                         <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-400">
// //                           <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
// //                           Active
// //                         </span>
// //                       ) : (
// //                         <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#1e2540] text-[#6070a0]">
// //                           <span className="w-1.5 h-1.5 rounded-full bg-[#6070a0]" />
// //                           Inactive
// //                         </span>
// //                       )}
// //                     </td>
// //                     {/* Actions */}
// //                     <td className="px-5 py-4">
// //                       <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
// //                         <button onClick={() => handleEdit(coupon)}
// //                           className="w-7 h-7 rounded-lg bg-[#1a1f2e] border border-[#2a3050] hover:border-[#6c63ff] hover:text-[#6c63ff] flex items-center justify-center text-[#6070a0] transition-all">
// //                           <EditIcon />
// //                         </button>
// //                         <button onClick={() => setDeleteTarget(coupon)}
// //                           className="w-7 h-7 rounded-lg bg-[#1a1f2e] border border-[#2a3050] hover:border-rose-500/50 hover:text-rose-400 flex items-center justify-center text-[#6070a0] transition-all">
// //                           <TrashIcon />
// //                         </button>
// //                       </div>
// //                     </td>
// //                   </tr>
// //                 );
// //               })}
// //             </tbody>
// //           </table>
// //         </div>

// //         {/* Pagination */}
// //         {totalPages > 1 && (
// //           <div className="flex items-center justify-between px-5 py-4 border-t border-[#1e2540]">
// //             <span className="text-xs text-[#4a5270]">
// //               Page {page} of {totalPages}
// //             </span>
// //             <div className="flex gap-1.5">
// //               <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}
// //                 className="px-3 py-1.5 rounded-lg bg-[#1a1f2e] border border-[#2a3050] text-xs text-[#8090b0] hover:text-white disabled:opacity-40 transition-all">
// //                 Prev
// //               </button>
// //               {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
// //                 const p = page <= 3 ? i + 1 : page - 2 + i;
// //                 if (p < 1 || p > totalPages) return null;
// //                 return (
// //                   <button key={p} onClick={() => setPage(p)}
// //                     className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${p === page ? "bg-[#6c63ff] text-white border border-[#6c63ff]" : "bg-[#1a1f2e] border border-[#2a3050] text-[#8090b0] hover:text-white"}`}>
// //                     {p}
// //                   </button>
// //                 );
// //               })}
// //               <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}
// //                 className="px-3 py-1.5 rounded-lg bg-[#1a1f2e] border border-[#2a3050] text-xs text-[#8090b0] hover:text-white disabled:opacity-40 transition-all">
// //                 Next
// //               </button>
// //             </div>
// //           </div>
// //         )}
// //       </div>

// //       {/* Modals */}
// //       <CouponModal isOpen={modalOpen} onClose={() => setModalOpen(false)} editData={editData} />
// //       <DeleteModal coupon={deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} isLoading={deleting} />
// //     </div>
// //   );
// // };

// // export default Coupons;


// import { useState, useEffect } from "react";
// import "../../styles/theme.css";
// import {
//     useGetAllCouponsQuery,
//     useCreateCouponMutation,
//     useUpdateCouponMutation,
//     useDeleteCouponMutation,
// } from "../../features/coupons/couponsapislice.js";

// /* ════════════════════════════════════════════════════════
//    LAYOUT & STRUCTURE STYLES ONLY — all colors from theme.css
// ════════════════════════════════════════════════════════ */
// const STYLES = `
// @keyframes cpn-spin  { to { transform: rotate(360deg); } }
// @keyframes cpn-pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }

// .cpn-page { min-height: 100vh; padding: 24px; display: flex; flex-direction: column; gap: 24px; background: var(--bg-main); }

// .cpn-header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }

// /* Stat grid */
// .cpn-stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
// @media (min-width: 1024px) { .cpn-stat-grid { grid-template-columns: repeat(4, 1fr); } }
// .cpn-stat-card { border-radius: 12px; padding: 20px 24px; }
// .cpn-stat-val  { font-size: 24px; font-weight: 900; color: var(--text-primary); margin-bottom: 2px; }
// .cpn-stat-lbl  { font-size: 11px; color: var(--text-muted); font-weight: 500; letter-spacing: 0.04em; }
// .cpn-stat-icon { width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin-bottom: 12px; }

// /* Coupon-specific accent badges (discount type + scope) */
// .cpn-badge { display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: 8px; font-size: 11px; font-weight: 700; white-space: nowrap; }
// .cpn-badge-pct      { background: rgba( 99,102,241,0.15); color: var(--status-processing); }
// .cpn-badge-flat     { background: rgba( 16,185,129,0.15); color: var(--status-delivered);  }
// .cpn-badge-scope-all      { background: rgba( 59,130,246,0.15); color: var(--status-confirmed); }
// .cpn-badge-scope-products { background: rgba(245,158, 11,0.15); color: var(--status-pending);   }
// .cpn-badge-scope-cat      { background: rgba(239, 68, 68,0.15); color: var(--status-cancelled); }

// /* Usage bar */
// .cpn-bar-track { width: 80px; height: 4px; background: var(--border-color); border-radius: 99px; overflow: hidden; margin-top: 4px; }
// .cpn-bar-fill  { height: 100%; border-radius: 99px; transition: width 0.3s; }
// .cpn-bar-fill.warn { background: var(--status-cancelled); }
// .cpn-bar-fill.ok   { background: var(--color-primary); }

// /* Active pulse dot */
// .cpn-dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; flex-shrink: 0; }
// .cpn-dot.active   { background: var(--status-delivered); animation: cpn-pulse 1.5s ease-in-out infinite; }
// .cpn-dot.inactive { background: var(--text-muted); }
// .cpn-dot.expired  { background: var(--status-cancelled); }

// /* Spinner */
// .cpn-spinner { width: 14px; height: 14px; border: 2px solid rgba(255,255,255,0.25); border-top-color: white; border-radius: 50%; animation: cpn-spin 0.7s linear infinite; display: inline-block; flex-shrink: 0; }

// /* Skeleton */
// .cpn-skeleton { height: 14px; background: var(--bg-surface-light); border-radius: 8px; animation: cpn-pulse 1.5s ease-in-out infinite; }

// /* Filters bar */
// .cpn-filters { border-radius: 12px; padding: 16px 20px; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
// .cpn-search  { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 180px; max-width: 280px; padding: 8px 14px; border-radius: 10px; }

// /* Table wrapper */
// .cpn-table-wrap { border-radius: 12px; overflow: hidden; }
// .cpn-table-fade { transition: opacity 0.2s; }
// .cpn-code-pill { font-family: monospace; font-weight: 700; font-size: 12px; letter-spacing: 0.05em; padding: 4px 10px; border-radius: 8px; background: var(--bg-surface-light); border: 1px solid var(--border-color); color: var(--text-primary); }

// /* Row actions — hidden until row hovered */
// .cpn-actions { display: flex; align-items: center; gap: 6px; opacity: 0; transition: opacity 0.15s; }
// tr:hover .cpn-actions { opacity: 1; }
// .cpn-act-btn { width: 28px; height: 28px; border-radius: 8px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: 0.15s; flex-shrink: 0; }
// .cpn-act-btn.edit:hover { border-color: var(--color-primary) !important; color: var(--color-primary) !important; }
// .cpn-act-btn.del:hover  { border-color: var(--status-cancelled) !important; color: var(--status-cancelled) !important; }

// /* Empty state */
// .cpn-empty { padding: 64px 20px; text-align: center; color: var(--text-muted); display: flex; flex-direction: column; align-items: center; gap: 8px; }

// /* Pagination */
// .cpn-pagination { display: flex; align-items: center; justify-content: space-between; padding: 14px 20px; border-top: 1px solid var(--border-color); }
// .cpn-pager { display: flex; align-items: center; gap: 6px; }
// .cpn-pager-btn { padding: 6px 14px; border-radius: 8px; font-size: 12px; cursor: pointer; transition: 0.15s; }
// .cpn-pager-btn:disabled { opacity: 0.4; cursor: default; }
// .cpn-pager-num { width: 32px; height: 32px; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer; transition: 0.15s; display: flex; align-items: center; justify-content: center; border: 1px solid var(--border-color); background: var(--bg-surface-light); color: var(--text-secondary); }
// .cpn-pager-num.active { background: var(--color-primary); color: white; border-color: var(--color-primary); }
// .cpn-pager-num:not(.active):hover { color: var(--text-primary); }

// /* Modal */
// .cpn-overlay { position: fixed; inset: 0; z-index: 50; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(0,0,0,0.75); }
// .cpn-modal  { width: 100%; max-width: 640px; border-radius: 16px; display: flex; flex-direction: column; max-height: 90vh; }
// .cpn-modal-hdr { display: flex; align-items: center; justify-content: space-between; padding: 20px 28px; border-bottom: 1px solid var(--border-color); }
// .cpn-modal-hdr-icon { width: 38px; height: 38px; border-radius: 10px; background: rgba(255,61,160,0.12); display: flex; align-items: center; justify-content: center; color: var(--color-primary); flex-shrink: 0; }
// .cpn-modal-body { overflow-y: auto; flex: 1; padding: 24px 28px; display: flex; flex-direction: column; gap: 20px; }
// .cpn-modal-ftr  { padding: 16px 28px; border-top: 1px solid var(--border-color); display: flex; justify-content: flex-end; gap: 12px; }
// .cpn-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
// .cpn-field  { display: flex; flex-direction: column; gap: 6px; }
// .cpn-field label { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-secondary); }
// .cpn-required { color: var(--status-cancelled); margin-left: 2px; }

// /* Toggle (Active/Inactive) */
// .cpn-toggle-btn { flex: 1; padding: 10px; border-radius: 10px; font-size: 13px; font-weight: 600; cursor: pointer; transition: 0.15s; border: 1px solid var(--border-color); background: var(--bg-surface-light); color: var(--text-muted); }
// .cpn-toggle-btn.on  { background: rgba( 16,185,129,0.15); color: var(--status-delivered); border-color: var(--status-delivered); }
// .cpn-toggle-btn.off { background: rgba(239, 68, 68,0.15); color: var(--status-cancelled); border-color: var(--status-cancelled); }

// /* Delete modal */
// .cpn-del-modal { width: 100%; max-width: 360px; border-radius: 16px; padding: 28px; text-align: center; }
// .cpn-del-icon  { width: 52px; height: 52px; border-radius: 16px; background: rgba(239,68,68,0.1); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; color: var(--status-cancelled); }
// .cpn-del-btn   { flex: 1; padding: 10px; border-radius: 10px; font-size: 13px; font-weight: 700; cursor: pointer; transition: 0.15s; background: var(--status-cancelled); color: white; border: none; }
// .cpn-del-btn:hover { opacity: 0.88; }
// .cpn-del-btn:disabled { opacity: 0.5; cursor: default; }
// `;

// /* ════════════════════════════════════════════════════════
//    ICONS
// ════════════════════════════════════════════════════════ */
// const Icon = ({ d, size = 16 }) => (
//     <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
//         stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <path d={d} />
//     </svg>
// );
// const TagIcon    = () => <Icon size={15} d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01" />;
// const PlusIcon   = () => <Icon size={15} d="M12 5v14M5 12h14" />;
// const SearchIcon = () => <Icon size={14} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />;
// const EditIcon   = () => <Icon size={13} d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />;
// const TrashIcon  = () => <Icon size={13} d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />;
// const XIcon      = () => <Icon size={15} d="M18 6L6 18M6 6l12 12" />;
// const ClockIcon  = () => <Icon size={15} d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2" />;
// const ZapIcon    = () => <Icon size={15} d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />;
// const UsersIcon  = () => <Icon size={15} d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />;

// /* ════════════════════════════════════════════════════════
//    HELPERS
// ════════════════════════════════════════════════════════ */
// const fmt      = (d) => d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";
// const isExpired = (d) => d && new Date(d) < new Date();

// /* ════════════════════════════════════════════════════════
//    COUPON MODAL
// ════════════════════════════════════════════════════════ */
// const EMPTY = {
//     code: "", description: "",
//     discountType: "percentage", discountValue: "",
//     maxDiscountAmount: "", minOrderAmount: "",
//     scope: "all",
//     applicableProducts: [], applicableCategories: [],
//     startsAt: "", expiresAt: "",
//     isActive: true,
//     usageLimitTotal: "", usageLimitPerUser: 1,
// };

// const Field = ({ label, required, children }) => (
//     <div className="cpn-field">
//         <label>{label}{required && <span className="cpn-required">*</span>}</label>
//         {children}
//     </div>
// );

// const CouponModal = ({ isOpen, onClose, editData }) => {
//     const [form, setForm] = useState(EMPTY);
//     const [createCoupon, { isLoading: creating }] = useCreateCouponMutation();
//     const [updateCoupon, { isLoading: updating }] = useUpdateCouponMutation();
//     const busy = creating || updating;

//     useEffect(() => {
//         setForm(editData ? {
//             ...EMPTY, ...editData,
//             startsAt:  editData.startsAt  ? editData.startsAt.slice(0, 10)  : "",
//             expiresAt: editData.expiresAt ? editData.expiresAt.slice(0, 10) : "",
//         } : EMPTY);
//     }, [editData, isOpen]);

//     const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

//     const handleSubmit = async (e) => {
//         e?.preventDefault();
//         const payload = {
//             ...form,
//             discountValue:    Number(form.discountValue),
//             minOrderAmount:   Number(form.minOrderAmount) || 0,
//             maxDiscountAmount: form.discountType === "percentage" ? Number(form.maxDiscountAmount) || undefined : undefined,
//             usageLimitTotal:  Number(form.usageLimitTotal) || undefined,
//             usageLimitPerUser: Number(form.usageLimitPerUser) || 1,
//         };
//         try {
//             if (editData) await updateCoupon({ id: editData._id, ...payload }).unwrap();
//             else          await createCoupon(payload).unwrap();
//             onClose();
//         } catch (err) { console.error(err); }
//     };

//     if (!isOpen) return null;

//     return (
//         <div className="cpn-overlay" onClick={onClose}>
//             <div className="cpn-modal surface" onClick={e => e.stopPropagation()}>

//                 {/* Header */}
//                 <div className="cpn-modal-hdr">
//                     <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                         <span className="cpn-modal-hdr-icon"><TagIcon /></span>
//                         <div>
//                             <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "var(--text-primary)" }}>
//                                 {editData ? "Edit Coupon" : "Create Coupon"}
//                             </h2>
//                             <p style={{ margin: 0, fontSize: 12, color: "var(--text-muted)" }}>
//                                 {editData ? "Modify existing coupon details" : "Add a new discount coupon"}
//                             </p>
//                         </div>
//                     </div>
//                     <button onClick={onClose} className="btn-secondary cpn-act-btn"
//                         style={{ border: "1px solid var(--border-color)", color: "var(--text-muted)", borderRadius: 8 }}>
//                         <XIcon />
//                     </button>
//                 </div>

//                 {/* Body */}
//                 <div className="cpn-modal-body">
//                     <div className="cpn-grid-2">
//                         <Field label="Coupon Code" required>
//                             <input className="input" value={form.code}
//                                 onChange={e => set("code", e.target.value.toUpperCase())}
//                                 placeholder="e.g. SUMMER20" required disabled={!!editData} />
//                         </Field>
//                         <Field label="Status">
//                             <div style={{ display: "flex", gap: 8, marginTop: 2 }}>
//                                 <button type="button" onClick={() => set("isActive", true)}
//                                     className={`cpn-toggle-btn${form.isActive ? " on" : ""}`}>
//                                     Active
//                                 </button>
//                                 <button type="button" onClick={() => set("isActive", false)}
//                                     className={`cpn-toggle-btn${form.isActive === false ? " off" : ""}`}>
//                                     Inactive
//                                 </button>
//                             </div>
//                         </Field>
//                     </div>

//                     <Field label="Description">
//                         <input className="input" value={form.description}
//                             onChange={e => set("description", e.target.value)}
//                             placeholder="Short description for this coupon" />
//                     </Field>

//                     <div className="cpn-grid-2">
//                         <Field label="Discount Type" required>
//                             <select className="input" value={form.discountType}
//                                 onChange={e => set("discountType", e.target.value)}>
//                                 <option value="percentage">Percentage (%)</option>
//                                 <option value="flat">Flat Amount (₹)</option>
//                             </select>
//                         </Field>
//                         <Field label={`Value ${form.discountType === "percentage" ? "(%)" : "(₹)"}`} required>
//                             <input className="input" type="number" min="0"
//                                 max={form.discountType === "percentage" ? 100 : undefined}
//                                 value={form.discountValue}
//                                 onChange={e => set("discountValue", e.target.value)}
//                                 placeholder={form.discountType === "percentage" ? "e.g. 20" : "e.g. 100"} required />
//                         </Field>
//                     </div>

//                     <div className="cpn-grid-2">
//                         <Field label="Min Order Amount (₹)">
//                             <input className="input" type="number" min="0"
//                                 value={form.minOrderAmount}
//                                 onChange={e => set("minOrderAmount", e.target.value)}
//                                 placeholder="e.g. 500" />
//                         </Field>
//                         {form.discountType === "percentage" && (
//                             <Field label="Max Discount Amount (₹)">
//                                 <input className="input" type="number" min="0"
//                                     value={form.maxDiscountAmount}
//                                     onChange={e => set("maxDiscountAmount", e.target.value)}
//                                     placeholder="e.g. 200" />
//                             </Field>
//                         )}
//                     </div>

//                     <div className="cpn-grid-2">
//                         <Field label="Scope" required>
//                             <select className="input" value={form.scope} onChange={e => set("scope", e.target.value)}>
//                                 <option value="all">All Products</option>
//                                 <option value="specific_products">Specific Products</option>
//                                 <option value="category">Category</option>
//                             </select>
//                         </Field>
//                         <Field label="Usage Limit (Total)">
//                             <input className="input" type="number" min="0"
//                                 value={form.usageLimitTotal}
//                                 onChange={e => set("usageLimitTotal", e.target.value)}
//                                 placeholder="Unlimited" />
//                         </Field>
//                     </div>

//                     <div className="cpn-grid-2">
//                         <Field label="Starts At" required>
//                             <input className="input" type="date" value={form.startsAt}
//                                 onChange={e => set("startsAt", e.target.value)} required />
//                         </Field>
//                         <Field label="Expires At" required>
//                             <input className="input" type="date" value={form.expiresAt}
//                                 onChange={e => set("expiresAt", e.target.value)} required />
//                         </Field>
//                     </div>

//                     <Field label="Usage Limit Per User">
//                         <input className="input" type="number" min="1"
//                             value={form.usageLimitPerUser}
//                             onChange={e => set("usageLimitPerUser", e.target.value)}
//                             placeholder="1" />
//                     </Field>
//                 </div>

//                 {/* Footer */}
//                 <div className="cpn-modal-ftr">
//                     <button type="button" onClick={onClose} className="btn-secondary"
//                         style={{ padding: "9px 20px", borderRadius: 10, cursor: "pointer", fontSize: 13, color: "var(--text-secondary)" }}>
//                         Cancel
//                     </button>
//                     <button onClick={handleSubmit} disabled={busy} className="btn-primary"
//                         style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 22px", fontSize: 13, fontWeight: 700, opacity: busy ? 0.6 : 1 }}>
//                         {busy && <span className="cpn-spinner" />}
//                         {editData ? "Save Changes" : "Create Coupon"}
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// /* ════════════════════════════════════════════════════════
//    DELETE CONFIRM MODAL
// ════════════════════════════════════════════════════════ */
// const DeleteModal = ({ coupon, onClose, onConfirm, isLoading }) => {
//     if (!coupon) return null;
//     return (
//         <div className="cpn-overlay" onClick={onClose}>
//             <div className="cpn-del-modal surface" onClick={e => e.stopPropagation()}>
//                 <div className="cpn-del-icon"><TrashIcon /></div>
//                 <h3 style={{ margin: "0 0 6px", fontSize: 17, fontWeight: 700, color: "var(--text-primary)" }}>
//                     Delete Coupon?
//                 </h3>
//                 <p style={{ margin: "0 0 24px", fontSize: 13, color: "var(--text-muted)" }}>
//                     <span style={{ fontFamily: "monospace", fontWeight: 700, color: "var(--text-primary)" }}>
//                         {coupon.code}
//                     </span>{" "}will be permanently deleted.
//                 </p>
//                 <div style={{ display: "flex", gap: 10 }}>
//                     <button onClick={onClose} className="btn-secondary"
//                         style={{ flex: 1, padding: "10px", borderRadius: 10, cursor: "pointer", fontSize: 13 }}>
//                         Cancel
//                     </button>
//                     <button onClick={onConfirm} disabled={isLoading} className="cpn-del-btn">
//                         {isLoading ? "Deleting..." : "Delete"}
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// /* ════════════════════════════════════════════════════════
//    STAT CARD
// ════════════════════════════════════════════════════════ */
// const StatCard = ({ label, value, icon, iconBg, iconColor }) => (
//     <div className="cpn-stat-card surface">
//         <div className="cpn-stat-icon" style={{ background: iconBg, color: iconColor }}>
//             {icon}
//         </div>
//         <div className="cpn-stat-val">{value}</div>
//         <div className="cpn-stat-lbl">{label}</div>
//     </div>
// );

// /* ════════════════════════════════════════════════════════
//    MAIN PAGE
// ════════════════════════════════════════════════════════ */
// const Coupons = () => {
//     const [page, setPage] = useState(1);
//     const [search, setSearch] = useState("");
//     const [searchInput, setSearchInput] = useState("");
//     const [filterStatus, setFilterStatus] = useState("");
//     const [filterType, setFilterType] = useState("");
//     const [modalOpen, setModalOpen] = useState(false);
//     const [editData, setEditData] = useState(null);
//     const [deleteTarget, setDeleteTarget] = useState(null);
//     const LIMIT = 10;

//     const { data, isLoading, isFetching } = useGetAllCouponsQuery({
//         page, limit: LIMIT,
//         search:       search || undefined,
//         isActive:     filterStatus !== "" ? filterStatus : undefined,
//         discountType: filterType  || undefined,
//     });
//     const [deleteCoupon, { isLoading: deleting }] = useDeleteCouponMutation();

//     const coupons    = data?.coupons    || [];
//     const total      = data?.total      || 0;
//     const totalPages = data?.totalPages || 1;

//     const activeCnt  = coupons.filter(c => c.isActive && !isExpired(c.expiresAt)).length;
//     const expiredCnt = coupons.filter(c => isExpired(c.expiresAt)).length;
//     const totalUsed  = coupons.reduce((s, c) => s + (c.usedCount || 0), 0);

//     const handleSearch = (e) => { e.preventDefault(); setSearch(searchInput); setPage(1); };
//     const handleEdit   = (c)  => { setEditData(c); setModalOpen(true); };
//     const handleCreate = ()   => { setEditData(null); setModalOpen(true); };
//     const handleDelete = async () => {
//         if (!deleteTarget) return;
//         await deleteCoupon(deleteTarget._id).unwrap();
//         setDeleteTarget(null);
//     };

//     return (
//         <>
//             <style>{STYLES}</style>
//             <div className="cpn-page">

//                 {/* Header */}
//                 <div className="cpn-header">
//                     <div>
//                         <h1 style={{ margin: 0, fontSize: 22, fontWeight: 900, color: "var(--text-primary)" }}>
//                             Coupon Management
//                         </h1>
//                         <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-muted)" }}>
//                             Create and manage discount codes for your store
//                         </p>
//                     </div>
//                     <button onClick={handleCreate} className="btn-primary"
//                         style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
//                         <PlusIcon /> New Coupon
//                     </button>
//                 </div>

//                 {/* Stats */}
//                 <div className="cpn-stat-grid">
//                     <StatCard label="Total Coupons"   value={total}      icon={<TagIcon />}   iconBg="rgba(255,61,160,0.12)"  iconColor="var(--color-primary)" />
//                     <StatCard label="Active Coupons"  value={activeCnt}  icon={<ZapIcon />}   iconBg="rgba(16,185,129,0.12)"  iconColor="var(--status-delivered)" />
//                     <StatCard label="Expired Coupons" value={expiredCnt} icon={<ClockIcon />} iconBg="rgba(239,68,68,0.12)"   iconColor="var(--status-cancelled)" />
//                     <StatCard label="Total Used"      value={totalUsed}  icon={<UsersIcon />} iconBg="rgba(59,130,246,0.12)"  iconColor="var(--status-confirmed)" />
//                 </div>

//                 {/* Filters */}
//                 <div className="cpn-filters surface">
//                     <form onSubmit={handleSearch} className="cpn-search surface-light"
//                         style={{ border: "1px solid var(--border-color)", borderRadius: 10 }}>
//                         <span style={{ color: "var(--text-muted)" }}><SearchIcon /></span>
//                         <input
//                             style={{ flex: 1, background: "transparent", border: "none", outline: "none", fontSize: 13, color: "var(--text-primary)" }}
//                             placeholder="Search code..."
//                             value={searchInput}
//                             onChange={e => setSearchInput(e.target.value.toUpperCase())}
//                         />
//                     </form>

//                     <select className="input" value={filterStatus}
//                         onChange={e => { setFilterStatus(e.target.value); setPage(1); }}
//                         style={{ padding: "8px 14px", fontSize: 13, cursor: "pointer" }}>
//                         <option value="">All Status</option>
//                         <option value="true">Active</option>
//                         <option value="false">Inactive</option>
//                     </select>

//                     <select className="input" value={filterType}
//                         onChange={e => { setFilterType(e.target.value); setPage(1); }}
//                         style={{ padding: "8px 14px", fontSize: 13, cursor: "pointer" }}>
//                         <option value="">All Types</option>
//                         <option value="percentage">Percentage</option>
//                         <option value="flat">Flat</option>
//                     </select>

//                     {(search || filterStatus || filterType) && (
//                         <button onClick={() => { setSearch(""); setSearchInput(""); setFilterStatus(""); setFilterType(""); setPage(1); }}
//                             className="btn-secondary"
//                             style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 10, cursor: "pointer", fontSize: 12, color: "var(--text-muted)" }}>
//                             <XIcon /> Clear
//                         </button>
//                     )}

//                     <span style={{ marginLeft: "auto", fontSize: 12, color: "var(--text-muted)" }}>
//                         {total} coupon{total !== 1 ? "s" : ""}
//                     </span>
//                 </div>

//                 {/* Table */}
//                 <div className="cpn-table-wrap surface">
//                     <div className="cpn-table-fade" style={{ opacity: isFetching ? 0.6 : 1 }}>
//                         <table className="table">
//                             <thead>
//                                 <tr>
//                                     {["Code", "Discount", "Scope", "Usage", "Validity", "Status", "Actions"].map(h => (
//                                         <th key={h}>{h}</th>
//                                     ))}
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {isLoading ? (
//                                     Array.from({ length: 5 }).map((_, i) => (
//                                         <tr key={i}>
//                                             {Array.from({ length: 7 }).map((_, j) => (
//                                                 <td key={j}>
//                                                     <div className="cpn-skeleton" style={{ width: `${50 + (j * 13) % 40}%` }} />
//                                                 </td>
//                                             ))}
//                                         </tr>
//                                     ))
//                                 ) : coupons.length === 0 ? (
//                                     <tr>
//                                         <td colSpan={7}>
//                                             <div className="cpn-empty">
//                                                 <TagIcon />
//                                                 <span>No coupons found</span>
//                                             </div>
//                                         </td>
//                                     </tr>
//                                 ) : coupons.map(coupon => {
//                                     const expired = isExpired(coupon.expiresAt);
//                                     const usedPct = coupon.usageLimitTotal
//                                         ? Math.min(100, Math.round((coupon.usedCount || 0) / coupon.usageLimitTotal * 100))
//                                         : null;

//                                     return (
//                                         <tr key={coupon._id}>
//                                             {/* Code */}
//                                             <td><span className="cpn-code-pill">{coupon.code}</span></td>

//                                             {/* Discount */}
//                                             <td>
//                                                 <span className={`cpn-badge ${coupon.discountType === "percentage" ? "cpn-badge-pct" : "cpn-badge-flat"}`}>
//                                                     {coupon.discountType === "percentage"
//                                                         ? `${coupon.discountValue}%`
//                                                         : `₹${coupon.discountValue}`}
//                                                     <span style={{ opacity: 0.6, fontWeight: 400 }}>{coupon.discountType}</span>
//                                                 </span>
//                                             </td>

//                                             {/* Scope */}
//                                             <td>
//                                                 <span className={`cpn-badge ${
//                                                     coupon.scope === "specific_products" ? "cpn-badge-scope-products"
//                                                     : coupon.scope === "category"        ? "cpn-badge-scope-cat"
//                                                     : "cpn-badge-scope-all"
//                                                 }`}>
//                                                     {coupon.scope === "specific_products" ? "Products"
//                                                      : coupon.scope === "category"        ? "Category"
//                                                      : "All"}
//                                                 </span>
//                                             </td>

//                                             {/* Usage */}
//                                             <td>
//                                                 <span style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: 13 }}>
//                                                     {coupon.usedCount || 0}
//                                                     {coupon.usageLimitTotal && (
//                                                         <span style={{ color: "var(--text-muted)", fontWeight: 400 }}> / {coupon.usageLimitTotal}</span>
//                                                     )}
//                                                 </span>
//                                                 {usedPct !== null && (
//                                                     <div className="cpn-bar-track">
//                                                         <div className={`cpn-bar-fill ${usedPct >= 80 ? "warn" : "ok"}`}
//                                                             style={{ width: `${usedPct}%` }} />
//                                                     </div>
//                                                 )}
//                                             </td>

//                                             {/* Validity */}
//                                             <td>
//                                                 <div style={{ fontSize: 12, display: "flex", flexDirection: "column", gap: 2 }}>
//                                                     <span style={{ color: "var(--text-muted)" }}>
//                                                         From <span style={{ color: "var(--text-primary)" }}>{fmt(coupon.startsAt)}</span>
//                                                     </span>
//                                                     <span style={{ color: expired ? "var(--status-cancelled)" : "var(--text-muted)" }}>
//                                                         To <span style={{ color: expired ? "var(--status-cancelled)" : "var(--text-primary)", fontWeight: expired ? 700 : 400 }}>
//                                                             {fmt(coupon.expiresAt)}
//                                                         </span>
//                                                     </span>
//                                                 </div>
//                                             </td>

//                                             {/* Status */}
//                                             <td>
//                                                 {expired ? (
//                                                     <span className="status-badge status-cancelled"
//                                                         style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
//                                                         <span className="cpn-dot expired" /> Expired
//                                                     </span>
//                                                 ) : coupon.isActive ? (
//                                                     <span className="status-badge status-active"
//                                                         style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
//                                                         <span className="cpn-dot active" /> Active
//                                                     </span>
//                                                 ) : (
//                                                     <span className="status-badge status-returned"
//                                                         style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
//                                                         <span className="cpn-dot inactive" /> Inactive
//                                                     </span>
//                                                 )}
//                                             </td>

//                                             {/* Actions */}
//                                             <td>
//                                                 <div className="cpn-actions">
//                                                     <button onClick={() => handleEdit(coupon)}
//                                                         className="cpn-act-btn edit btn-secondary"
//                                                         style={{ border: "1px solid var(--border-color)", color: "var(--text-muted)" }}>
//                                                         <EditIcon />
//                                                     </button>
//                                                     <button onClick={() => setDeleteTarget(coupon)}
//                                                         className="cpn-act-btn del btn-secondary"
//                                                         style={{ border: "1px solid var(--border-color)", color: "var(--text-muted)" }}>
//                                                         <TrashIcon />
//                                                     </button>
//                                                 </div>
//                                             </td>
//                                         </tr>
//                                     );
//                                 })}
//                             </tbody>
//                         </table>
//                     </div>

//                     {/* Pagination */}
//                     {totalPages > 1 && (
//                         <div className="cpn-pagination">
//                             <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
//                                 Page {page} of {totalPages}
//                             </span>
//                             <div className="cpn-pager">
//                                 <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
//                                     className="cpn-pager-btn btn-secondary"
//                                     style={{ border: "1px solid var(--border-color)", color: "var(--text-secondary)" }}>
//                                     ← Prev
//                                 </button>
//                                 {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//                                     const p = page <= 3 ? i + 1 : page - 2 + i;
//                                     if (p < 1 || p > totalPages) return null;
//                                     return (
//                                         <button key={p} onClick={() => setPage(p)}
//                                             className={`cpn-pager-num${p === page ? " active" : ""}`}>
//                                             {p}
//                                         </button>
//                                     );
//                                 })}
//                                 <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
//                                     className="cpn-pager-btn btn-secondary"
//                                     style={{ border: "1px solid var(--border-color)", color: "var(--text-secondary)" }}>
//                                     Next →
//                                 </button>
//                             </div>
//                         </div>
//                     )}
//                 </div>

//             </div>

//             {/* Modals */}
//             <CouponModal isOpen={modalOpen} onClose={() => setModalOpen(false)} editData={editData} />
//             <DeleteModal coupon={deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} isLoading={deleting} />
//         </>
//     );
// };

// export default Coupons;


import { useState, useEffect } from "react";
import "../../styles/theme.css";
import {
  useGetAllCouponsQuery,
  useCreateCouponMutation,
  useUpdateCouponMutation,
  useDeleteCouponMutation,
} from "../../features/coupons/couponsapislice.js";

/* ── Icons ── */
const Icon = ({ d, size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const TagIcon = () => <Icon size={15} d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01" />;
const PlusIcon = () => <Icon size={15} d="M12 5v14M5 12h14" />;
const SearchIcon = () => <Icon size={14} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />;
const EditIcon = () => <Icon size={13} d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />;
const TrashIcon = () => <Icon size={13} d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />;
const XIcon = () => <Icon size={15} d="M18 6L6 18M6 6l12 12" />;
const ClockIcon = () => <Icon size={15} d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2" />;
const ZapIcon = () => <Icon size={15} d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />;
const UsersIcon = () => <Icon size={15} d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />;

/* ── Helpers ── */
const fmt = (d) => d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";
const isExpired = (d) => d && new Date(d) < new Date();

/* ── Discount badge ── */
const DiscountBadge = ({ type, value }) => (
  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold ${type === "percentage"
    ? "bg-indigo-500/15 text-indigo-400"
    : "bg-emerald-500/15 text-emerald-400"
    }`}>
    {type === "percentage" ? `${value}%` : `₹${value}`}
    <span className="opacity-60 font-normal">{type}</span>
  </span>
);

/* ── Scope badge ── */
const ScopeBadge = ({ scope }) => {
  const map = {
    all: "bg-sky-500/15 text-sky-400",
    specific_products: "bg-amber-500/15 text-amber-400",
    category: "bg-rose-500/15 text-rose-400",
  };
  const label = scope === "specific_products" ? "Products" : scope === "category" ? "Category" : "All";
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold ${map[scope] || map.all}`}>
      {label}
    </span>
  );
};

/* ── Status badge ── */
const StatusDot = ({ coupon }) => {
  const expired = isExpired(coupon.expiresAt);
  if (expired) return (
    <span className="status-badge status-cancelled inline-flex items-center gap-1.5">
      <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-cancelled)] inline-block" /> Expired
    </span>
  );
  if (coupon.isActive) return (
    <span className="status-badge status-active inline-flex items-center gap-1.5">
      <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-active)] inline-block animate-pulse" /> Active
    </span>
  );
  return (
    <span className="status-badge status-returned inline-flex items-center gap-1.5">
      <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-returned)] inline-block" /> Inactive
    </span>
  );
};

/* ── Usage bar ── */
const UsageBar = ({ used, limit }) => {
  const pct = limit ? Math.min(100, Math.round(used / limit * 100)) : null;
  return (
    <div>
      <span className="text-sm font-semibold text-[var(--text-primary)]">
        {used || 0}
        {limit && <span className="text-[var(--text-muted)] font-normal"> / {limit}</span>}
      </span>
      {pct !== null && (
        <div className="w-20 h-1 bg-[var(--border-color)] rounded-full overflow-hidden mt-1">
          <div className={`h-full rounded-full transition-all ${pct >= 80 ? "bg-[var(--status-cancelled)]" : "bg-[var(--color-primary)]"}`}
            style={{ width: `${pct}%` }} />
        </div>
      )}
    </div>
  );
};

/* ════════════════════════════════════════════════════════
   COUPON MODAL
════════════════════════════════════════════════════════ */
const EMPTY = {
  code: "", description: "",
  discountType: "percentage", discountValue: "",
  maxDiscountAmount: "", minOrderAmount: "",
  scope: "all",
  applicableProducts: [], applicableCategories: [],
  startsAt: "", expiresAt: "",
  isActive: true,
  usageLimitTotal: "", usageLimitPerUser: 1,
};

const Field = ({ label, required, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
      {label}{required && <span className="text-[var(--status-cancelled)] ml-0.5">*</span>}
    </label>
    {children}
  </div>
);

const CouponModal = ({ isOpen, onClose, editData }) => {
  const [form, setForm] = useState(EMPTY);
  const [createCoupon, { isLoading: creating }] = useCreateCouponMutation();
  const [updateCoupon, { isLoading: updating }] = useUpdateCouponMutation();
  const busy = creating || updating;

  useEffect(() => {
    setForm(editData ? {
      ...EMPTY, ...editData,
      startsAt: editData.startsAt ? editData.startsAt.slice(0, 10) : "",
      expiresAt: editData.expiresAt ? editData.expiresAt.slice(0, 10) : "",
    } : EMPTY);
  }, [editData, isOpen]);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e?.preventDefault();
    const payload = {
      ...form,
      discountValue: Number(form.discountValue),
      minOrderAmount: Number(form.minOrderAmount) || 0,
      maxDiscountAmount: form.discountType === "percentage" ? Number(form.maxDiscountAmount) || undefined : undefined,
      usageLimitTotal: Number(form.usageLimitTotal) || undefined,
      usageLimitPerUser: Number(form.usageLimitPerUser) || 1,
    };
    try {
      if (editData) await updateCoupon({ id: editData._id, ...payload }).unwrap();
      else await createCoupon(payload).unwrap();
      onClose();
    } catch (err) { console.error(err); }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75" onClick={onClose}>
      <div className="surface w-full max-w-2xl rounded-2xl flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="flex items-center justify-between px-7 py-5 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center text-[var(--color-primary)] flex-shrink-0">
              <TagIcon />
            </span>
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)] m-0">
                {editData ? "Edit Coupon" : "Create Coupon"}
              </h2>
              <p className="text-xs text-[var(--text-muted)] m-0">
                {editData ? "Modify existing coupon details" : "Add a new discount coupon"}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="btn-secondary w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-muted)] cursor-pointer">
            <XIcon />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-7 py-6 flex flex-col gap-5">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Coupon Code" required>
              <input className="input text-sm" value={form.code}
                onChange={e => set("code", e.target.value.toUpperCase())}
                placeholder="e.g. SUMMER20" required disabled={!!editData} />
            </Field>
            <Field label="Status">
              <div className="flex gap-2 mt-1">
                <button type="button" onClick={() => set("isActive", true)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${form.isActive
                    ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-400"
                    : "bg-[var(--bg-surface-light)] border-[var(--border-color)] text-[var(--text-muted)]"
                    }`}>
                  Active
                </button>
                <button type="button" onClick={() => set("isActive", false)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${form.isActive === false
                    ? "bg-red-500/15 border-red-500/50 text-red-400"
                    : "bg-[var(--bg-surface-light)] border-[var(--border-color)] text-[var(--text-muted)]"
                    }`}>
                  Inactive
                </button>
              </div>
            </Field>
          </div>

          <Field label="Description">
            <input className="input text-sm" value={form.description}
              onChange={e => set("description", e.target.value)}
              placeholder="Short description for this coupon" />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Discount Type" required>
              <select className="input text-sm" value={form.discountType} onChange={e => set("discountType", e.target.value)}>
                <option value="percentage">Percentage (%)</option>
                <option value="flat">Flat Amount (₹)</option>
              </select>
            </Field>
            <Field label={`Value ${form.discountType === "percentage" ? "(%)" : "(₹)"}`} required>
              <input className="input text-sm" type="number" min="0"
                max={form.discountType === "percentage" ? 100 : undefined}
                value={form.discountValue}
                onChange={e => set("discountValue", e.target.value)}
                placeholder={form.discountType === "percentage" ? "e.g. 20" : "e.g. 100"} required />
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Min Order Amount (₹)">
              <input className="input text-sm" type="number" min="0" value={form.minOrderAmount}
                onChange={e => set("minOrderAmount", e.target.value)} placeholder="e.g. 500" />
            </Field>
            {form.discountType === "percentage" && (
              <Field label="Max Discount Amount (₹)">
                <input className="input text-sm" type="number" min="0" value={form.maxDiscountAmount}
                  onChange={e => set("maxDiscountAmount", e.target.value)} placeholder="e.g. 200" />
              </Field>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Scope" required>
              <select className="input text-sm" value={form.scope} onChange={e => set("scope", e.target.value)}>
                <option value="all">All Products</option>
                <option value="specific_products">Specific Products</option>
                <option value="category">Category</option>
              </select>
            </Field>
            <Field label="Usage Limit (Total)">
              <input className="input text-sm" type="number" min="0" value={form.usageLimitTotal}
                onChange={e => set("usageLimitTotal", e.target.value)} placeholder="Unlimited" />
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Starts At" required>
              <input className="input text-sm" type="date" value={form.startsAt}
                onChange={e => set("startsAt", e.target.value)} required />
            </Field>
            <Field label="Expires At" required>
              <input className="input text-sm" type="date" value={form.expiresAt}
                onChange={e => set("expiresAt", e.target.value)} required />
            </Field>
          </div>

          <Field label="Usage Limit Per User">
            <input className="input text-sm" type="number" min="1" value={form.usageLimitPerUser}
              onChange={e => set("usageLimitPerUser", e.target.value)} placeholder="1" />
          </Field>
        </div>

        {/* Footer */}
        <div className="px-7 py-4 border-t border-[var(--border-color)] flex justify-end gap-3">
          <button type="button" onClick={onClose}
            className="btn-secondary px-5 py-2.5 rounded-xl text-sm text-[var(--text-secondary)] cursor-pointer">
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={busy}
            className="btn-primary flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
            style={{ opacity: busy ? 0.6 : 1 }}>
            {busy && (
              <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />
            )}
            {editData ? "Save Changes" : "Create Coupon"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ════════════════════════════════════════════════════════
   DELETE MODAL
════════════════════════════════════════════════════════ */
const DeleteModal = ({ coupon, onClose, onConfirm, isLoading }) => {
  if (!coupon) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75" onClick={onClose}>
      <div className="surface w-full max-w-sm rounded-2xl p-7 text-center" onClick={e => e.stopPropagation()}>
        <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto mb-4 text-red-400">
          <TrashIcon />
        </div>
        <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">Delete Coupon?</h3>
        <p className="text-sm text-[var(--text-muted)] mb-6">
          <span className="font-mono font-bold text-[var(--text-primary)]">{coupon.code}</span> will be permanently deleted.
        </p>
        <div className="flex gap-3">
          <button onClick={onClose}
            className="btn-secondary flex-1 py-2.5 rounded-xl text-sm text-[var(--text-secondary)] cursor-pointer">
            Cancel
          </button>
          <button onClick={onConfirm} disabled={isLoading}
            className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-sm font-bold text-white cursor-pointer transition-colors"
            style={{ opacity: isLoading ? 0.5 : 1 }}>
            {isLoading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ════════════════════════════════════════════════════════
   MAIN PAGE
════════════════════════════════════════════════════════ */
const Coupons = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterType, setFilterType] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const LIMIT = 10;

  const { data, isLoading, isFetching } = useGetAllCouponsQuery({
    page, limit: LIMIT,
    search: search || undefined,
    isActive: filterStatus !== "" ? filterStatus : undefined,
    discountType: filterType || undefined,
  });
  const [deleteCoupon, { isLoading: deleting }] = useDeleteCouponMutation();

  const coupons = data?.data?.coupons || [];
  const total = data?.data?.total || 0;
  const totalPages = data?.data?.totalPages || 1;

  const activeCnt = coupons.filter(c => c.isActive && !isExpired(c.expiresAt)).length;
  const expiredCnt = coupons.filter(c => isExpired(c.expiresAt)).length;
  const totalUsed = coupons.reduce((s, c) => s + (c.usedCount || 0), 0);

  const handleSearch = (e) => { e.preventDefault(); setSearch(searchInput); setPage(1); };
  const handleEdit = (c) => { setEditData(c); setModalOpen(true); };
  const handleCreate = () => { setEditData(null); setModalOpen(true); };
  const handleDelete = async () => {
    if (!deleteTarget) return;
    await deleteCoupon(deleteTarget._id).unwrap();
    setDeleteTarget(null);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] p-4 md:p-6 flex flex-col gap-6">

      {/* ── Header ── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-[var(--text-primary)] m-0">Coupon Management</h1>
          <p className="text-xs md:text-sm text-[var(--text-muted)] mt-1 m-0">Create and manage discount codes for your store</p>
        </div>
        <button onClick={handleCreate}
          className="btn-primary flex items-center gap-2 text-sm font-bold cursor-pointer whitespace-nowrap">
          <PlusIcon /> New Coupon
        </button>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {[
          { label: "Total Coupons", value: total, icon: <TagIcon />, bg: "bg-[var(--color-primary)]/10", color: "text-[var(--color-primary)]" },
          { label: "Active Coupons", value: activeCnt, icon: <ZapIcon />, bg: "bg-emerald-500/10", color: "text-emerald-400" },
          { label: "Expired Coupons", value: expiredCnt, icon: <ClockIcon />, bg: "bg-red-500/10", color: "text-red-400" },
          { label: "Total Used", value: totalUsed, icon: <UsersIcon />, bg: "bg-sky-500/10", color: "text-sky-400" },
        ].map(({ label, value, icon, bg, color }) => (
          <div key={label} className="surface rounded-xl p-5">
            <div className={`w-9 h-9 rounded-xl ${bg} ${color} flex items-center justify-center mb-3`}>{icon}</div>
            <p className={`text-2xl font-black m-0 mb-0.5 ${color}`}>{value}</p>
            <p className="text-[11px] text-[var(--text-muted)] font-medium tracking-wide m-0">{label}</p>
          </div>
        ))}
      </div>

      {/* ── Filters ── */}
      <div className="surface rounded-xl px-5 py-4 flex flex-wrap gap-3 items-center">
        <form onSubmit={handleSearch} className="surface-light flex items-center gap-2 flex-1 min-w-[160px] max-w-xs px-3 py-2 rounded-xl border border-[var(--border-color)]">
          <span className="text-[var(--text-muted)]"><SearchIcon /></span>
          <input className="flex-1 bg-transparent text-sm text-[var(--text-primary)] outline-none border-none placeholder:text-[var(--text-muted)]"
            placeholder="Search code..."
            value={searchInput}
            onChange={e => setSearchInput(e.target.value.toUpperCase())} />
        </form>

        <select className="input text-sm cursor-pointer" value={filterStatus}
          onChange={e => { setFilterStatus(e.target.value); setPage(1); }}>
          <option value="">All Status</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>

        <select className="input text-sm cursor-pointer" value={filterType}
          onChange={e => { setFilterType(e.target.value); setPage(1); }}>
          <option value="">All Types</option>
          <option value="percentage">Percentage</option>
          <option value="flat">Flat</option>
        </select>

        {(search || filterStatus || filterType) && (
          <button onClick={() => { setSearch(""); setSearchInput(""); setFilterStatus(""); setFilterType(""); setPage(1); }}
            className="btn-secondary flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-[var(--text-muted)] cursor-pointer">
            <XIcon /> Clear
          </button>
        )}

        <span className="ml-auto text-xs text-[var(--text-muted)]">
          {total} coupon{total !== 1 ? "s" : ""}
        </span>
      </div>

      {/* ── Data ── */}
      <div className={`transition-opacity duration-200 ${isFetching ? "opacity-60" : "opacity-100"}`}>

        {isLoading ? (
          <div className="surface rounded-xl p-6 flex flex-col gap-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-4 bg-[var(--bg-surface-light)] rounded-lg animate-pulse" style={{ width: `${50 + (i * 11) % 40}%` }} />
            ))}
          </div>
        ) : coupons.length === 0 ? (
          <div className="surface rounded-xl flex flex-col items-center justify-center gap-2 py-16 text-[var(--text-muted)] text-sm">
            <TagIcon /> No coupons found
          </div>
        ) : (
          <>
            {/* ════ DESKTOP TABLE ════ */}
            <div className="hidden lg:block surface rounded-xl overflow-hidden">
              <table className="table">
                <thead>
                  <tr>
                    {["Code", "Discount", "Scope", "Usage", "Validity", "Status", "Actions"].map(h => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {coupons.map(coupon => {
                    const expired = isExpired(coupon.expiresAt);
                    return (
                      <tr key={coupon._id} className="group">
                        <td>
                          <span className="font-mono font-bold text-xs tracking-wider px-3 py-1.5 rounded-lg bg-[var(--bg-surface-light)] border border-[var(--border-color)] text-[var(--text-primary)]">
                            {coupon.code}
                          </span>
                        </td>
                        <td><DiscountBadge type={coupon.discountType} value={coupon.discountValue} /></td>
                        <td><ScopeBadge scope={coupon.scope} /></td>
                        <td><UsageBar used={coupon.usedCount} limit={coupon.usageLimitTotal} /></td>
                        <td>
                          <div className="text-xs flex flex-col gap-0.5">
                            <span className="text-[var(--text-muted)]">From <span className="text-[var(--text-primary)]">{fmt(coupon.startsAt)}</span></span>
                            <span className={expired ? "text-[var(--status-cancelled)]" : "text-[var(--text-muted)]"}>
                              To <span className={`${expired ? "text-[var(--status-cancelled)] font-bold" : "text-[var(--text-primary)]"}`}>{fmt(coupon.expiresAt)}</span>
                            </span>
                          </div>
                        </td>
                        <td><StatusDot coupon={coupon} /></td>
                        <td>
                          <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleEdit(coupon)}
                              className="btn-secondary w-7 h-7 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] cursor-pointer transition-colors">
                              <EditIcon />
                            </button>
                            <button onClick={() => setDeleteTarget(coupon)}
                              className="btn-secondary w-7 h-7 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-red-400 hover:border-red-500/50 cursor-pointer transition-colors">
                              <TrashIcon />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* ════ MOBILE / TABLET CARDS ════ */}
            <div className="flex flex-col gap-3 lg:hidden">
              {coupons.map(coupon => {
                const expired = isExpired(coupon.expiresAt);
                return (
                  <div key={coupon._id} className="surface rounded-xl p-4 flex flex-col gap-3">

                    {/* Top row: code + status */}
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono font-bold text-sm tracking-wider px-3 py-1.5 rounded-lg bg-[var(--bg-surface-light)] border border-[var(--border-color)] text-[var(--text-primary)]">
                        {coupon.code}
                      </span>
                      <StatusDot coupon={coupon} />
                    </div>

                    {/* Badges row */}
                    <div className="flex flex-wrap gap-2">
                      <DiscountBadge type={coupon.discountType} value={coupon.discountValue} />
                      <ScopeBadge scope={coupon.scope} />
                    </div>

                    {/* Meta grid */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1">Usage</p>
                        <UsageBar used={coupon.usedCount} limit={coupon.usageLimitTotal} />
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1">Validity</p>
                        <div className="text-xs flex flex-col gap-0.5">
                          <span className="text-[var(--text-muted)]">From <span className="text-[var(--text-primary)]">{fmt(coupon.startsAt)}</span></span>
                          <span className={expired ? "text-[var(--status-cancelled)] font-bold" : "text-[var(--text-muted)]"}>
                            To <span className={expired ? "text-[var(--status-cancelled)]" : "text-[var(--text-primary)]"}>{fmt(coupon.expiresAt)}</span>
                          </span>
                        </div>
                      </div>
                      {coupon.minOrderAmount > 0 && (
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1">Min Order</p>
                          <p className="text-sm font-semibold text-[var(--text-primary)] m-0">₹{coupon.minOrderAmount}</p>
                        </div>
                      )}
                      {coupon.description && (
                        <div className="col-span-2">
                          <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1">Description</p>
                          <p className="text-xs text-[var(--text-secondary)] m-0">{coupon.description}</p>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-1 border-t border-[var(--border-color)]">
                      <button onClick={() => handleEdit(coupon)}
                        className="btn-secondary flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold text-[var(--text-secondary)] cursor-pointer">
                        <EditIcon /> Edit
                      </button>
                      <button onClick={() => setDeleteTarget(coupon)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/30 cursor-pointer">
                        <TrashIcon /> Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ════ PAGINATION ════ */}
            {totalPages > 1 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[var(--border-color)] mt-2">
                <span className="text-xs text-[var(--text-muted)]">Page {page} of {totalPages}</span>
                <div className="flex items-center gap-1.5">
                  <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
                    className="btn-secondary px-3 py-1.5 rounded-lg text-xs text-[var(--text-secondary)] cursor-pointer disabled:opacity-40">
                    ← Prev
                  </button>
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const p = page <= 3 ? i + 1 : page - 2 + i;
                    if (p < 1 || p > totalPages) return null;
                    return (
                      <button key={p} onClick={() => setPage(p)}
                        className={`w-8 h-8 rounded-lg text-xs font-bold cursor-pointer border transition-all ${p === page
                          ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                          : "btn-secondary text-[var(--text-secondary)]"
                          }`}>
                        {p}
                      </button>
                    );
                  })}
                  <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
                    className="btn-secondary px-3 py-1.5 rounded-lg text-xs text-[var(--text-secondary)] cursor-pointer disabled:opacity-40">
                    Next →
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modals */}
      <CouponModal isOpen={modalOpen} onClose={() => setModalOpen(false)} editData={editData} />
      <DeleteModal coupon={deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} isLoading={deleting} />
    </div>
  );
};

export default Coupons;

