// // // import { useState } from "react";
// // // import {
// // //     AreaChart, Area, BarChart, Bar,
// // //     PieChart, Pie, Cell,
// // //     XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// // // } from "recharts";
// // // import Card from "../../components/ui/Card";
// // // import StatCard from "../../components/ui/StatCard";
// // // import {
// // //     useGetAdminOrderStatsQuery,
// // //     useGetAllOrdersQuery,
// // //     useGetOrderByIdQuery,
// // //     useUpdateOrderStatusMutation,
// // //     useUpdateTrackingMutation,
// // //     useUpdatePaymentStatusMutation,
// // //     useUpdateAdminNotesMutation,
// // //     useUpdateItemStatusMutation,
// // // } from "./Orderapislice";

// // // /* ════════════════════════════════════════════════════════
// // //    DESIGN TOKENS
// // // ════════════════════════════════════════════════════════ */
// // // const STATUS_COLORS = {
// // //     pending:   "#f59e0b",
// // //     shipped:   "#3b82f6",
// // //     delivered: "#10b981",
// // //     cancelled: "#ef4444",
// // //     refunded:  "#8b5cf6",
// // //     paid:      "#10b981",
// // //     unpaid:    "#f59e0b",
// // //     cod:       "#cfcfcf",
// // //     active:    "#10b981",
// // // };

// // // const col = (key) => STATUS_COLORS[key?.toLowerCase()] ?? "#8a8a8a";

// // // /* ════════════════════════════════════════════════════════
// // //    MICRO COMPONENTS
// // // ════════════════════════════════════════════════════════ */
// // // const Spinner = ({ size = 20 }) => (
// // //     <span style={{
// // //         display: "inline-block", width: size, height: size,
// // //         border: "2px solid var(--border-color)",
// // //         borderTop: "2px solid var(--color-primary)",
// // //         borderRadius: "50%", animation: "ord-spin 0.7s linear infinite",
// // //     }} />
// // // );

// // // const Err = ({ msg, onRetry }) => (
// // //     <div style={{ textAlign: "center", padding: 32, color: "#ef4444" }}>
// // //         <p style={{ marginBottom: 12 }}>⚠ {msg}</p>
// // //         {onRetry && (
// // //             <button className="btn-secondary"
// // //                 style={{ padding: "6px 18px", borderRadius: 6, cursor: "pointer" }}
// // //                 onClick={onRetry}>
// // //                 Retry
// // //             </button>
// // //         )}
// // //     </div>
// // // );

// // // const Badge = ({ label }) => (
// // //     <span style={{
// // //         display: "inline-block", padding: "2px 10px", borderRadius: 20,
// // //         fontSize: 11, fontWeight: 600, letterSpacing: "0.04em",
// // //         background: col(label) + "22", color: col(label),
// // //         border: `1px solid ${col(label)}44`,
// // //         textTransform: "capitalize",
// // //     }}>
// // //         {label}
// // //     </span>
// // // );

// // // const SectionBox = ({ title, children }) => (
// // //     <div style={{ background: "var(--bg-surface-light)", borderRadius: 8, padding: 16, border: "1px solid var(--border-color)" }}>
// // //         <p style={{ margin: "0 0 12px", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-primary)", fontWeight: 600 }}>
// // //             {title}
// // //         </p>
// // //         {children}
// // //     </div>
// // // );

// // // const KV = ({ label, value }) => (
// // //     <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: 13, borderBottom: "1px solid var(--border-color)" }}>
// // //         <span style={{ color: "var(--text-muted)" }}>{label}</span>
// // //         <span style={{ color: "var(--text-primary)" }}>{value}</span>
// // //     </div>
// // // );

// // // const chartTitle = {
// // //     margin: "0 0 16px", fontSize: 13, color: "var(--color-primary)",
// // //     fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em",
// // // };

// // // /* ════════════════════════════════════════════════════════
// // //    CHART TOOLTIP
// // // ════════════════════════════════════════════════════════ */
// // // const ChartTip = ({ active, payload, label }) => {
// // //     if (!active || !payload?.length) return null;
// // //     return (
// // //         <div style={{ background: "var(--bg-surface)", border: "1px solid var(--border-color)", borderRadius: 8, padding: "10px 16px", fontSize: 12 }}>
// // //             <p style={{ color: "var(--text-muted)", marginBottom: 4 }}>{label}</p>
// // //             {payload.map(p => (
// // //                 <p key={p.name} style={{ color: p.color ?? "#ff3da0", margin: "2px 0" }}>
// // //                     {p.name}: <strong>
// // //                         {p.name?.toLowerCase().includes("revenue")
// // //                             ? `₹${Number(p.value).toLocaleString()}`
// // //                             : p.value}
// // //                     </strong>
// // //                 </p>
// // //             ))}
// // //         </div>
// // //     );
// // // };

// // // /* ════════════════════════════════════════════════════════
// // //    ANALYTICS TAB
// // // ════════════════════════════════════════════════════════ */
// // // const PIE_COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

// // // const Analytics = () => {
// // //     const { data: stats, isLoading, isError, error, refetch } = useGetAdminOrderStatsQuery();

// // //     if (isLoading) return <div style={{ textAlign: "center", padding: 60 }}><Spinner size={36} /></div>;
// // //     if (isError)   return <Err msg={error?.data?.message ?? "Failed to load stats"} onRetry={refetch} />;
// // //     if (!stats)    return null;

// // //     const pieData = [
// // //         { name: "Delivered", value: stats.delivered ?? 0 },
// // //         { name: "Shipped",   value: stats.shipped   ?? 0 },
// // //         { name: "Pending",   value: stats.pending   ?? 0 },
// // //         { name: "Cancelled", value: stats.cancelled ?? 0 },
// // //         { name: "Refunded",  value: stats.refunded  ?? 0 },
// // //     ].filter(d => d.value > 0);

// // //     const revenue  = stats.revenue ?? 0;
// // //     const total    = stats.total   ?? 0;
// // //     const avgOrder = total ? Math.round(revenue / total) : 0;

// // //     return (
// // //         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

// // //             <Card>
// // //                 <p style={chartTitle}>Monthly Orders</p>
// // //                 <ResponsiveContainer width="100%" height={200}>
// // //                     <AreaChart data={stats.monthly ?? []} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
// // //                         <defs>
// // //                             <linearGradient id="ordGrad" x1="0" y1="0" x2="0" y2="1">
// // //                                 <stop offset="10%" stopColor="#ff3da0" stopOpacity={0.35} />
// // //                                 <stop offset="95%" stopColor="#ff3da0" stopOpacity={0} />
// // //                             </linearGradient>
// // //                         </defs>
// // //                         <CartesianGrid stroke="#2b2b2b" strokeDasharray="3 3" />
// // //                         <XAxis dataKey="month" tick={{ fill: "#8a8a8a", fontSize: 11 }} axisLine={false} tickLine={false} />
// // //                         <YAxis tick={{ fill: "#8a8a8a", fontSize: 11 }} axisLine={false} tickLine={false} />
// // //                         <Tooltip content={<ChartTip />} />
// // //                         <Area type="monotone" dataKey="orders" name="Orders" stroke="#ff3da0" strokeWidth={2} fill="url(#ordGrad)" dot={false} />
// // //                     </AreaChart>
// // //                 </ResponsiveContainer>
// // //             </Card>

// // //             <Card>
// // //                 <p style={chartTitle}>Monthly Revenue</p>
// // //                 <ResponsiveContainer width="100%" height={200}>
// // //                     <BarChart data={stats.monthly ?? []} margin={{ top: 4, right: 8, left: -10, bottom: 0 }}>
// // //                         <CartesianGrid stroke="#2b2b2b" strokeDasharray="3 3" vertical={false} />
// // //                         <XAxis dataKey="month" tick={{ fill: "#8a8a8a", fontSize: 11 }} axisLine={false} tickLine={false} />
// // //                         <YAxis tick={{ fill: "#8a8a8a", fontSize: 11 }} axisLine={false} tickLine={false}
// // //                             tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
// // //                         <Tooltip content={<ChartTip />} />
// // //                         <Bar dataKey="revenue" name="Revenue" fill="#ff3da0" radius={[4, 4, 0, 0]} maxBarSize={36} />
// // //                     </BarChart>
// // //                 </ResponsiveContainer>
// // //             </Card>

// // //             <Card>
// // //                 <p style={chartTitle}>Status Distribution</p>
// // //                 <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
// // //                     <ResponsiveContainer width="55%" height={180}>
// // //                         <PieChart>
// // //                             <Pie data={pieData} dataKey="value" cx="50%" cy="50%"
// // //                                 innerRadius={50} outerRadius={78} paddingAngle={3} strokeWidth={0}>
// // //                                 {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
// // //                             </Pie>
// // //                             <Tooltip contentStyle={{ background: "var(--bg-surface)", border: "1px solid var(--border-color)", borderRadius: 8, fontSize: 12 }} />
// // //                         </PieChart>
// // //                     </ResponsiveContainer>
// // //                     <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
// // //                         {pieData.map((d, i) => (
// // //                             <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
// // //                                 <span style={{ width: 10, height: 10, borderRadius: 2, background: PIE_COLORS[i], flexShrink: 0 }} />
// // //                                 <span style={{ color: "var(--text-secondary)", flex: 1 }}>{d.name}</span>
// // //                                 <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{d.value}</span>
// // //                             </div>
// // //                         ))}
// // //                     </div>
// // //                 </div>
// // //             </Card>

// // //             <Card>
// // //                 <p style={chartTitle}>Revenue Summary</p>
// // //                 <p style={{ margin: "0 0 4px", fontSize: 40, fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-brand)", lineHeight: 1.1 }}>
// // //                     ₹{revenue.toLocaleString()}
// // //                 </p>
// // //                 <p style={{ margin: "0 0 20px", fontSize: 12, color: "var(--text-muted)" }}>All-time revenue</p>
// // //                 <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
// // //                     {[
// // //                         { label: "Total Orders", value: total.toLocaleString() },
// // //                         { label: "Avg Order",    value: `₹${avgOrder.toLocaleString()}` },
// // //                         { label: "Delivered",    value: (stats.delivered ?? 0).toLocaleString() },
// // //                         { label: "Pending",      value: (stats.pending   ?? 0).toLocaleString() },
// // //                     ].map(({ label, value }) => (
// // //                         <div key={label} style={{ background: "var(--bg-surface-light)", borderRadius: 8, padding: "10px 14px", border: "1px solid var(--border-color)" }}>
// // //                             <p style={{ margin: "0 0 4px", fontSize: 11, color: "var(--text-muted)" }}>{label}</p>
// // //                             <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "var(--text-primary)" }}>{value}</p>
// // //                         </div>
// // //                     ))}
// // //                 </div>
// // //             </Card>

// // //         </div>
// // //     );
// // // };

// // // /* ════════════════════════════════════════════════════════
// // //    ORDER DETAIL DRAWER
// // //    Handles the real MongoDB response shape from your doc
// // // ════════════════════════════════════════════════════════ */
// // // const Drawer = ({ orderId, onClose }) => {
// // //     const { data: order, isLoading, isError, error, refetch } = useGetOrderByIdQuery(orderId);

// // //     const [updateStatus]  = useUpdateOrderStatusMutation();
// // //     const [updateTracking]= useUpdateTrackingMutation();
// // //     const [updatePayment] = useUpdatePaymentStatusMutation();
// // //     const [updateNotes]   = useUpdateAdminNotesMutation();
// // //     const [updateItem]    = useUpdateItemStatusMutation();

// // //     const [notes,    setNotes]    = useState("");
// // //     const [tracking, setTracking] = useState({ carrier: "", trackingNumber: "" });
// // //     const [saving,   setSaving]   = useState(false);

// // //     // Sync local state when order loads
// // //     useState(() => {
// // //         if (!order) return;
// // //         setNotes(order.notes ?? "");
// // //         setTracking({
// // //             carrier:        order.tracking?.carrier        ?? "",
// // //             trackingNumber: order.tracking?.trackingNumber ?? "",
// // //         });
// // //     }, [order]);

// // //     const patch = async (fn) => {
// // //         setSaving(true);
// // //         try   { await fn().unwrap(); }
// // //         catch (e) { alert("Error: " + (e?.data?.message ?? e?.error ?? "Something went wrong")); }
// // //         finally   { setSaving(false); }
// // //     };

// // //     // Handles both ISO string and MongoDB { $date: "..." } shape
// // //     const formatDate = (dateVal) => {
// // //         const raw = dateVal?.$date ?? dateVal;
// // //         if (!raw) return "—";
// // //         return new Date(raw).toLocaleString("en-GB", {
// // //             day: "2-digit", month: "short", year: "numeric",
// // //             hour: "2-digit", minute: "2-digit",
// // //         });
// // //     };

// // //     const addr = order?.shippingAddress;
// // //     const formattedAddress = addr
// // //         ? `${addr.line1}${addr.line2 ? ", " + addr.line2 : ""}, ${addr.city}, ${addr.state} – ${addr.pincode}, ${addr.country}`
// // //         : "—";

// // //     return (
// // //         <>
// // //             <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 99 }} />
// // //             <div style={{
// // //                 position: "fixed", top: 0, right: 0, height: "100vh", width: 520, maxWidth: "95vw",
// // //                 background: "var(--bg-surface)", borderLeft: "1px solid var(--border-color)",
// // //                 zIndex: 100, overflowY: "auto", padding: 28, boxSizing: "border-box",
// // //             }}>
// // //                 {/* Header */}
// // //                 <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
// // //                     <div>
// // //                         <h2 style={{ color: "var(--color-primary)", fontFamily: "var(--font-brand)", fontSize: 22, margin: 0 }}>
// // //                             Order Detail
// // //                         </h2>
// // //                         {order?.invoiceNumber && (
// // //                             <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--text-muted)" }}>
// // //                                 {order.invoiceNumber}
// // //                             </p>
// // //                         )}
// // //                     </div>
// // //                     <button onClick={onClose}
// // //                         style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 22, cursor: "pointer", paddingTop: 2 }}>
// // //                         ✕
// // //                     </button>
// // //                 </div>

// // //                 {isLoading && <div style={{ textAlign: "center", paddingTop: 80 }}><Spinner size={32} /></div>}
// // //                 {isError   && <Err msg={error?.data?.message ?? "Failed to load order"} onRetry={refetch} />}

// // //                 {order && !isLoading && (
// // //                     <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

// // //                         {/* ── Overview ── */}
// // //                         <SectionBox title="Overview">
// // //                             <KV label="Invoice"        value={order.invoiceNumber} />
// // //                             <KV label="Date"           value={formatDate(order.createdAt)} />
// // //                             <KV label="Payment Method" value={<Badge label={order.paymentMethod} />} />
// // //                             <KV label="Subtotal"       value={`₹${(order.subtotal ?? 0).toLocaleString()}`} />
// // //                             <KV label="Discount"       value={`₹${(order.discountAmount ?? 0).toLocaleString()}`} />
// // //                             <KV label="Shipping"       value={order.shippingCharge === 0 ? "Free" : `₹${order.shippingCharge}`} />
// // //                             <KV label="Total"          value={
// // //                                 <strong style={{ color: "var(--color-primary)" }}>
// // //                                     ₹{(order.totalAmount ?? 0).toLocaleString()}
// // //                                 </strong>
// // //                             } />
// // //                             {order.couponCode && <KV label="Coupon" value={order.couponCode} />}
// // //                         </SectionBox>

// // //                         {/* ── Customer & Address ── */}
// // //                         <SectionBox title="Customer & Shipping">
// // //                             <KV label="Name"    value={addr?.fullName} />
// // //                             <KV label="Phone"   value={addr?.phone} />
// // //                             <KV label="Address" value={formattedAddress} />
// // //                         </SectionBox>

// // //                         {/* ── Order Status ── */}
// // //                         <SectionBox title="Order Status">
// // //                             <p style={{ margin: "0 0 10px", fontSize: 12, color: "var(--text-muted)" }}>
// // //                                 Current: <Badge label={order.status} />
// // //                             </p>
// // //                             <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
// // //                                 {["pending", "shipped", "delivered", "cancelled"].map(s => (
// // //                                     <button key={s} disabled={saving || order.status === s}
// // //                                         onClick={() => patch(() => updateStatus({ id: order._id, status: s }))}
// // //                                         style={{
// // //                                             padding: "6px 14px", borderRadius: 20, fontSize: 12,
// // //                                             fontWeight: 600, cursor: "pointer", textTransform: "capitalize",
// // //                                             background: order.status === s ? col(s) + "33" : "var(--btn-secondary)",
// // //                                             color:      order.status === s ? col(s)        : "var(--text-secondary)",
// // //                                             border: `1px solid ${order.status === s ? col(s) : "var(--border-color)"}`,
// // //                                             opacity: saving ? 0.6 : 1,
// // //                                         }}>
// // //                                         {s}
// // //                                     </button>
// // //                                 ))}
// // //                             </div>
// // //                         </SectionBox>

// // //                         {/* ── Payment Status ── */}
// // //                         <SectionBox title="Payment Status">
// // //                             <p style={{ margin: "0 0 10px", fontSize: 12, color: "var(--text-muted)" }}>
// // //                                 Current: <Badge label={order.paymentStatus} />
// // //                             </p>
// // //                             <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
// // //                                 {["paid", "unpaid", "refunded"].map(s => (
// // //                                     <button key={s} disabled={saving || order.paymentStatus === s}
// // //                                         onClick={() => patch(() => updatePayment({ id: order._id, paymentStatus: s }))}
// // //                                         style={{
// // //                                             padding: "6px 14px", borderRadius: 20, fontSize: 12,
// // //                                             fontWeight: 600, cursor: "pointer", textTransform: "capitalize",
// // //                                             background: order.paymentStatus === s ? col(s) + "33" : "var(--btn-secondary)",
// // //                                             color:      order.paymentStatus === s ? col(s)        : "var(--text-secondary)",
// // //                                             border: `1px solid ${order.paymentStatus === s ? col(s) : "var(--border-color)"}`,
// // //                                             opacity: saving ? 0.6 : 1,
// // //                                         }}>
// // //                                         {s}
// // //                                     </button>
// // //                                 ))}
// // //                             </div>
// // //                         </SectionBox>

// // //                         {/* ── Tracking ── */}
// // //                         <SectionBox title="Tracking">
// // //                             <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
// // //                                 <input className="input" placeholder="Carrier (e.g. FedEx, DHL)"
// // //                                     value={tracking.carrier}
// // //                                     onChange={e => setTracking(t => ({ ...t, carrier: e.target.value }))}
// // //                                     style={{ width: "100%", boxSizing: "border-box" }} />
// // //                                 <input className="input" placeholder="Tracking Number"
// // //                                     value={tracking.trackingNumber}
// // //                                     onChange={e => setTracking(t => ({ ...t, trackingNumber: e.target.value }))}
// // //                                     style={{ width: "100%", boxSizing: "border-box" }} />
// // //                                 <button className="btn-primary" disabled={saving}
// // //                                     onClick={() => patch(() => updateTracking({ id: order._id, ...tracking }))}
// // //                                     style={{ alignSelf: "flex-start" }}>
// // //                                     {saving ? "Saving…" : "Save Tracking"}
// // //                                 </button>
// // //                             </div>
// // //                         </SectionBox>

// // //                         {/* ── Items — using real response shape:
// // //                               item.productName, item.size, item.colour,
// // //                               item.imageUrl, item.unitPrice, item.quantity,
// // //                               item.totalPrice, item.itemStatus
// // //                         ── */}
// // //                         <SectionBox title={`Items (${order.items?.length ?? 0})`}>
// // //                             {order.items?.map(item => (
// // //                                 <div key={item._id} style={{
// // //                                     display: "flex", gap: 12, padding: "12px 0",
// // //                                     borderBottom: "1px solid var(--border-color)", alignItems: "flex-start",
// // //                                 }}>
// // //                                     <img
// // //                                         src={item.imageUrl}
// // //                                         alt={item.productName}
// // //                                         style={{
// // //                                             width: 60, height: 60, borderRadius: 6, objectFit: "cover",
// // //                                             flexShrink: 0, border: "1px solid var(--border-color)",
// // //                                         }}
// // //                                     />
// // //                                     <div style={{ flex: 1, minWidth: 0 }}>
// // //                                         <p style={{ margin: "0 0 2px", fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>
// // //                                             {item.productName}
// // //                                         </p>
// // //                                         <p style={{ margin: "0 0 4px", fontSize: 11, color: "var(--text-muted)" }}>
// // //                                             Size: {item.size} · Colour: {item.colour}
// // //                                         </p>
// // //                                         <p style={{ margin: 0, fontSize: 12, color: "var(--text-secondary)" }}>
// // //                                             ₹{item.unitPrice?.toLocaleString()} × {item.quantity}{" "}
// // //                                             = <strong style={{ color: "var(--color-primary)" }}>₹{item.totalPrice?.toLocaleString()}</strong>
// // //                                         </p>
// // //                                     </div>
// // //                                     <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
// // //                                         <Badge label={item.itemStatus} />
// // //                                         <select className="input" style={{ fontSize: 12, padding: "4px 8px" }}
// // //                                             value={item.itemStatus}
// // //                                             disabled={saving}
// // //                                             onChange={e => patch(() => updateItem({ id: order._id, itemId: item._id, status: e.target.value }))}>
// // //                                             {["active", "processing", "shipped", "delivered", "cancelled", "returned"].map(s =>
// // //                                                 <option key={s} value={s}>{s}</option>
// // //                                             )}
// // //                                         </select>
// // //                                     </div>
// // //                                 </div>
// // //                             ))}
// // //                         </SectionBox>

// // //                         {/* ── Admin Notes ── */}
// // //                         <SectionBox title="Admin Notes">
// // //                             <textarea className="input" rows={4} value={notes}
// // //                                 onChange={e => setNotes(e.target.value)}
// // //                                 placeholder="Internal notes (not visible to customer)…"
// // //                                 style={{ width: "100%", boxSizing: "border-box", resize: "vertical" }} />
// // //                             <button className="btn-primary" disabled={saving}
// // //                                 onClick={() => patch(() => updateNotes({ id: order._id, notes }))}
// // //                                 style={{ marginTop: 10 }}>
// // //                                 {saving ? "Saving…" : "Save Notes"}
// // //                             </button>
// // //                         </SectionBox>

// // //                     </div>
// // //                 )}
// // //             </div>
// // //         </>
// // //     );
// // // };

// // // /* ════════════════════════════════════════════════════════
// // //    MAIN PAGE
// // // ════════════════════════════════════════════════════════ */
// // // const STATUS_FILTERS = ["All", "pending", "shipped", "delivered", "cancelled"];

// // // const Orders = () => {
// // //     const [page,          setPage]         = useState(1);
// // //     const [search,        setSearch]       = useState("");
// // //     const [statusFilter,  setStatusFilter] = useState("All");
// // //     const [activeTab,     setActiveTab]    = useState("orders");
// // //     const [drawerOrderId, setDrawerOrderId]= useState(null);

// // //     /* ── Stats query ── */
// // //     const {
// // //         data: statsData,
// // //         isLoading: statsLoading,
// // //         isError:   statsError,
// // //         error:     statsErr,
// // //         refetch:   refetchStats,
// // //     } = useGetAdminOrderStatsQuery();

// // //     /* ── Orders list query ── */
// // //     const {
// // //         data: ordersData,
// // //         isLoading: ordersLoading,
// // //         isError:   ordersError,
// // //         error:     ordersErr,
// // //         refetch:   refetchOrders,
// // //     } = useGetAllOrdersQuery({
// // //         page,
// // //         limit: 10,
// // //         ...(search                 ? { search }              : {}),
// // //         ...(statusFilter !== "All" ? { status: statusFilter }: {}),
// // //     });

// // //     // ordersData shape: { orders: [...], total, page, totalPages }
// // //     const orders     = ordersData?.data     ?? [];
// // //     const totalPages = ordersData?.totalPages ?? 1;

// // //     // Handles both ISO string and MongoDB { $date: "..." }
// // //     const formatDate = (dateVal) => {
// // //         const raw = dateVal?.$date ?? dateVal;
// // //         if (!raw) return "—";
// // //         return new Date(raw).toLocaleDateString("en-GB", {
// // //             day: "2-digit", month: "short", year: "numeric",
// // //         });
// // //     };

// // //     return (
// // //         <>
// // //             <style>{`@keyframes ord-spin { to { transform: rotate(360deg); } }`}</style>

// // //             <div className="space-y-6">

// // //                 {/* ── Stat Cards ── */}
// // //                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
// // //                     {statsLoading ? (
// // //                         [...Array(4)].map((_, i) => (
// // //                             <div key={i} style={{
// // //                                 background: "var(--bg-surface)", border: "1px solid var(--border-color)",
// // //                                 borderRadius: 8, padding: 20, display: "flex", alignItems: "center", gap: 10,
// // //                                 color: "var(--text-muted)",
// // //                             }}>
// // //                                 <Spinner /> Loading…
// // //                             </div>
// // //                         ))
// // //                     ) : statsError ? (
// // //                         <div style={{ gridColumn: "1/-1" }}>
// // //                             <Err msg={statsErr?.data?.message ?? "Failed to load stats"} onRetry={refetchStats} />
// // //                         </div>
// // //                     ) : (
// // //                         <>
// // //                             <StatCard label="Total Orders"  value={(statsData?.total     ?? 0).toLocaleString()} />
// // //                             <StatCard label="Pending"       value={(statsData?.pending   ?? 0).toLocaleString()} />
// // //                             <StatCard label="Shipped"       value={(statsData?.shipped   ?? 0).toLocaleString()} />
// // //                             <StatCard label="Cancelled"     value={(statsData?.cancelled ?? 0).toLocaleString()} />
// // //                         </>
// // //                     )}
// // //                 </div>

// // //                 {/* ── Tab Bar ── */}
// // //                 <div style={{ display: "flex", gap: 8 }}>
// // //                     {[
// // //                         { key: "orders",    label: "Orders List" },
// // //                         { key: "analytics", label: "Analytics"   },
// // //                     ].map(({ key, label }) => (
// // //                         <button key={key} onClick={() => setActiveTab(key)} style={{
// // //                             padding: "8px 20px", borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: "pointer",
// // //                             background: activeTab === key ? "var(--color-primary)" : "var(--btn-secondary)",
// // //                             color:      activeTab === key ? "#fff"                 : "var(--text-secondary)",
// // //                             border: `1px solid ${activeTab === key ? "var(--color-primary)" : "var(--border-color)"}`,
// // //                         }}>
// // //                             {label}
// // //                         </button>
// // //                     ))}
// // //                 </div>

// // //                 {/* ══ ANALYTICS TAB ══ */}
// // //                 {activeTab === "analytics" && <Analytics />}

// // //                 {/* ══ ORDERS TAB ══ */}
// // //                 {activeTab === "orders" && (
// // //                     <>
// // //                         {/* Toolbar */}
// // //                         <Card>
// // //                             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
// // //                                 <h2 style={{ margin: 0, fontWeight: 600, color: "var(--color-primary)" }}>Orders List</h2>
// // //                                 <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
// // //                                     <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
// // //                                         {STATUS_FILTERS.map(f => (
// // //                                             <button key={f} onClick={() => { setStatusFilter(f); setPage(1); }} style={{
// // //                                                 padding: "5px 14px", borderRadius: 20, fontSize: 12, cursor: "pointer",
// // //                                                 textTransform: "capitalize",
// // //                                                 background: statusFilter === f ? "var(--color-primary)"  : "var(--btn-secondary)",
// // //                                                 color:      statusFilter === f ? "#fff"                  : "var(--text-secondary)",
// // //                                                 border: `1px solid ${statusFilter === f ? "var(--color-primary)" : "var(--border-color)"}`,
// // //                                             }}>
// // //                                                 {f}
// // //                                             </button>
// // //                                         ))}
// // //                                     </div>
// // //                                     <input className="input" style={{ width: 210 }}
// // //                                         placeholder="Search order, customer…"
// // //                                         value={search}
// // //                                         onChange={e => { setSearch(e.target.value); setPage(1); }} />
// // //                                 </div>
// // //                             </div>
// // //                         </Card>

// // //                         {/* Table */}
// // //                         <Card>
// // //                             {ordersError ? (
// // //                                 <Err msg={ordersErr?.data?.message ?? "Failed to load orders"} onRetry={refetchOrders} />
// // //                             ) : (
// // //                                 <>
// // //                                     <table className="table">
// // //                                         <thead>
// // //                                             <tr>
// // //                                                 {["Invoice", "Customer", "Items", "Date", "Total", "Status", "Payment", "Action"].map(c => (
// // //                                                     <th key={c} style={{ color: "#fff" }}>{c}</th>
// // //                                                 ))}
// // //                                             </tr>
// // //                                         </thead>
// // //                                         <tbody>
// // //                                             {ordersLoading ? (
// // //                                                 <tr>
// // //                                                     <td colSpan={8} style={{ textAlign: "center", padding: 32, color: "var(--text-muted)" }}>
// // //                                                         <Spinner /> <span style={{ marginLeft: 10 }}>Loading orders…</span>
// // //                                                     </td>
// // //                                                 </tr>
// // //                                             ) : orders.length === 0 ? (
// // //                                                 <tr>
// // //                                                     <td colSpan={8} style={{ textAlign: "center", padding: 32, color: "var(--text-muted)" }}>
// // //                                                         No orders found.
// // //                                                     </td>
// // //                                                 </tr>
// // //                                             ) : orders.map(o => (
// // //                                                 <tr key={o._id}>
// // //                                                     {/* Invoice number */}
// // //                                                     <td style={{ fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap" }}>
// // //                                                         {o.invoiceNumber ?? o._id}
// // //                                                     </td>

// // //                                                     {/* Customer — from shippingAddress */}
// // //                                                     <td>
// // //                                                         <p style={{ margin: 0, fontSize: 13, color: "var(--text-primary)" }}>
// // //                                                             {o.shippingAddress?.fullName}
// // //                                                         </p>
// // //                                                         <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>
// // //                                                             {o.shippingAddress?.phone}
// // //                                                         </p>
// // //                                                     </td>

// // //                                                     {/* Item thumbnails */}
// // //                                                     <td>
// // //                                                         <div style={{ display: "flex", gap: 4 }}>
// // //                                                             {o.items?.slice(0, 2).map(item => (
// // //                                                                 <img key={item._id}
// // //                                                                     src={item.imageUrl}
// // //                                                                     alt={item.productName}
// // //                                                                     title={`${item.productName} (${item.size} / ${item.colour})`}
// // //                                                                     style={{
// // //                                                                         width: 32, height: 32, borderRadius: 4,
// // //                                                                         objectFit: "cover", border: "1px solid var(--border-color)",
// // //                                                                     }} />
// // //                                                             ))}
// // //                                                             {o.items?.length > 2 && (
// // //                                                                 <span style={{
// // //                                                                     width: 32, height: 32, borderRadius: 4,
// // //                                                                     background: "var(--bg-surface-light)",
// // //                                                                     border: "1px solid var(--border-color)",
// // //                                                                     display: "flex", alignItems: "center", justifyContent: "center",
// // //                                                                     fontSize: 10, color: "var(--text-muted)",
// // //                                                                 }}>
// // //                                                                     +{o.items.length - 2}
// // //                                                                 </span>
// // //                                                             )}
// // //                                                         </div>
// // //                                                     </td>

// // //                                                     {/* Date — handles $date shape */}
// // //                                                     <td style={{ fontSize: 12, whiteSpace: "nowrap" }}>
// // //                                                         {formatDate(o.createdAt)}
// // //                                                     </td>

// // //                                                     {/* Total */}
// // //                                                     <td style={{ fontSize: 13, fontWeight: 600, color: "var(--color-primary)", whiteSpace: "nowrap" }}>
// // //                                                         ₹{(o.totalAmount ?? 0).toLocaleString()}
// // //                                                     </td>

// // //                                                     <td><Badge label={o.status} /></td>
// // //                                                     <td><Badge label={o.paymentStatus} /></td>

// // //                                                     <td>
// // //                                                         <button className="btn-secondary"
// // //                                                             onClick={() => setDrawerOrderId(o._id)}
// // //                                                             style={{ padding: "4px 14px", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>
// // //                                                             View
// // //                                                         </button>
// // //                                                     </td>
// // //                                                 </tr>
// // //                                             ))}
// // //                                         </tbody>
// // //                                     </table>

// // //                                     {/* Pagination */}
// // //                                     {totalPages > 1 && (
// // //                                         <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 16 }}>
// // //                                             <button className="btn-secondary" disabled={page === 1}
// // //                                                 onClick={() => setPage(p => p - 1)}
// // //                                                 style={{ padding: "6px 16px", borderRadius: 6, cursor: "pointer" }}>
// // //                                                 ← Prev
// // //                                             </button>
// // //                                             <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
// // //                                                 Page {page} of {totalPages}
// // //                                             </span>
// // //                                             <button className="btn-secondary" disabled={page === totalPages}
// // //                                                 onClick={() => setPage(p => p + 1)}
// // //                                                 style={{ padding: "6px 16px", borderRadius: 6, cursor: "pointer" }}>
// // //                                                 Next →
// // //                                             </button>
// // //                                         </div>
// // //                                     )}
// // //                                 </>
// // //                             )}
// // //                         </Card>
// // //                     </>
// // //                 )}
// // //             </div>

// // //             {/* ── Order Detail Drawer ── */}
// // //             {drawerOrderId && (
// // //                 <Drawer
// // //                     orderId={drawerOrderId}
// // //                     onClose={() => setDrawerOrderId(null)}
// // //                 />
// // //             )}
// // //         </>
// // //     );
// // // };

// // // export default Orders;


// // import { useState } from "react";
// // import {
// //     AreaChart, Area, BarChart, Bar,
// //     PieChart, Pie, Cell,
// //     XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// // } from "recharts";
// // import Card from "../../components/ui/Card";
// // import StatCard from "../../components/ui/StatCard";
// // import {
// //     useGetAdminOrderStatsQuery,
// //     useGetAllOrdersQuery,
// //     useGetOrderByIdQuery,
// //     useUpdateOrderStatusMutation,
// //     useUpdateTrackingMutation,
// //     useUpdatePaymentStatusMutation,
// //     useUpdateAdminNotesMutation,
// //     useUpdateItemStatusMutation,
// // } from "./Orderapislice";

// // /* ════════════════════════════════════════════════════════
// //    DESIGN TOKENS
// // ════════════════════════════════════════════════════════ */
// // const STATUS_COLORS = {
// //     pending:   "#f59e0b",
// //     shipped:   "#3b82f6",
// //     delivered: "#10b981",
// //     cancelled: "#ef4444",
// //     refunded:  "#8b5cf6",
// //     paid:      "#10b981",
// //     unpaid:    "#f59e0b",
// //     cod:       "#cfcfcf",
// //     active:    "#10b981",
// // };
// // const col = (key) => STATUS_COLORS[key?.toLowerCase()] ?? "#8a8a8a";

// // /* ════════════════════════════════════════════════════════
// //    MICRO COMPONENTS
// // ════════════════════════════════════════════════════════ */
// // const Spinner = ({ size = 20 }) => (
// //     <span style={{
// //         display: "inline-block", width: size, height: size,
// //         border: "2px solid var(--border-color)",
// //         borderTop: "2px solid var(--color-primary)",
// //         borderRadius: "50%", animation: "ord-spin 0.7s linear infinite",
// //     }} />
// // );

// // const Err = ({ msg, onRetry }) => (
// //     <div style={{ textAlign: "center", padding: 32, color: "#ef4444" }}>
// //         <p style={{ marginBottom: 12 }}>⚠ {msg}</p>
// //         {onRetry && (
// //             <button className="btn-secondary"
// //                 style={{ padding: "6px 18px", borderRadius: 6, cursor: "pointer" }}
// //                 onClick={onRetry}>
// //                 Retry
// //             </button>
// //         )}
// //     </div>
// // );

// // const Badge = ({ label }) => (
// //     <span style={{
// //         display: "inline-block", padding: "2px 10px", borderRadius: 20,
// //         fontSize: 11, fontWeight: 600, letterSpacing: "0.04em",
// //         background: col(label) + "22", color: col(label),
// //         border: `1px solid ${col(label)}44`,
// //         textTransform: "capitalize",
// //     }}>
// //         {label}
// //     </span>
// // );

// // const SectionBox = ({ title, children }) => (
// //     <div style={{ background: "var(--bg-surface-light)", borderRadius: 8, padding: 16, border: "1px solid var(--border-color)" }}>
// //         <p style={{ margin: "0 0 12px", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-primary)", fontWeight: 600 }}>
// //             {title}
// //         </p>
// //         {children}
// //     </div>
// // );

// // const KV = ({ label, value }) => (
// //     <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: 13, borderBottom: "1px solid var(--border-color)" }}>
// //         <span style={{ color: "var(--text-muted)" }}>{label}</span>
// //         <span style={{ color: "var(--text-primary)" }}>{value}</span>
// //     </div>
// // );

// // const chartTitle = {
// //     margin: "0 0 16px", fontSize: 13, color: "var(--color-primary)",
// //     fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em",
// // };

// // /* ════════════════════════════════════════════════════════
// //    CHART TOOLTIP
// // ════════════════════════════════════════════════════════ */
// // const ChartTip = ({ active, payload, label }) => {
// //     if (!active || !payload?.length) return null;
// //     return (
// //         <div style={{ background: "var(--bg-surface)", border: "1px solid var(--border-color)", borderRadius: 8, padding: "10px 16px", fontSize: 12 }}>
// //             <p style={{ color: "var(--text-muted)", marginBottom: 4 }}>{label}</p>
// //             {payload.map(p => (
// //                 <p key={p.name} style={{ color: p.color ?? "#ff3da0", margin: "2px 0" }}>
// //                     {p.name}: <strong>
// //                         {p.name?.toLowerCase().includes("revenue")
// //                             ? `₹${Number(p.value).toLocaleString()}`
// //                             : p.value}
// //                     </strong>
// //                 </p>
// //             ))}
// //         </div>
// //     );
// // };

// // /* ════════════════════════════════════════════════════════
// //    ANALYTICS TAB
// // ════════════════════════════════════════════════════════ */
// // const PIE_COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

// // const Analytics = () => {
// //     const { data: res, isLoading, isError, error, refetch } = useGetAdminOrderStatsQuery();

// //     if (isLoading) return <div style={{ textAlign: "center", padding: 60 }}><Spinner size={36} /></div>;
// //     if (isError)   return <Err msg={error?.data?.message ?? "Failed to load stats"} onRetry={refetch} />;

// //     // stats lives under res.data
// //     const stats = res?.data ?? {};

// //     const pieData = [
// //         { name: "Delivered", value: stats.delivered ?? 0 },
// //         { name: "Shipped",   value: stats.shipped   ?? 0 },
// //         { name: "Pending",   value: stats.pending   ?? 0 },
// //         { name: "Cancelled", value: stats.cancelled ?? 0 },
// //         { name: "Refunded",  value: stats.refunded  ?? 0 },
// //     ].filter(d => d.value > 0);

// //     const revenue  = stats.revenue ?? 0;
// //     const total    = stats.total   ?? 0;
// //     const avgOrder = total ? Math.round(revenue / total) : 0;

// //     return (
// //         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

// //             <Card>
// //                 <p style={chartTitle}>Monthly Orders</p>
// //                 <ResponsiveContainer width="100%" height={200}>
// //                     <AreaChart data={stats.monthly ?? []} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
// //                         <defs>
// //                             <linearGradient id="ordGrad" x1="0" y1="0" x2="0" y2="1">
// //                                 <stop offset="10%" stopColor="#ff3da0" stopOpacity={0.35} />
// //                                 <stop offset="95%" stopColor="#ff3da0" stopOpacity={0} />
// //                             </linearGradient>
// //                         </defs>
// //                         <CartesianGrid stroke="#2b2b2b" strokeDasharray="3 3" />
// //                         <XAxis dataKey="month" tick={{ fill: "#8a8a8a", fontSize: 11 }} axisLine={false} tickLine={false} />
// //                         <YAxis tick={{ fill: "#8a8a8a", fontSize: 11 }} axisLine={false} tickLine={false} />
// //                         <Tooltip content={<ChartTip />} />
// //                         <Area type="monotone" dataKey="orders" name="Orders" stroke="#ff3da0" strokeWidth={2} fill="url(#ordGrad)" dot={false} />
// //                     </AreaChart>
// //                 </ResponsiveContainer>
// //             </Card>

// //             <Card>
// //                 <p style={chartTitle}>Monthly Revenue</p>
// //                 <ResponsiveContainer width="100%" height={200}>
// //                     <BarChart data={stats.monthly ?? []} margin={{ top: 4, right: 8, left: -10, bottom: 0 }}>
// //                         <CartesianGrid stroke="#2b2b2b" strokeDasharray="3 3" vertical={false} />
// //                         <XAxis dataKey="month" tick={{ fill: "#8a8a8a", fontSize: 11 }} axisLine={false} tickLine={false} />
// //                         <YAxis tick={{ fill: "#8a8a8a", fontSize: 11 }} axisLine={false} tickLine={false}
// //                             tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
// //                         <Tooltip content={<ChartTip />} />
// //                         <Bar dataKey="revenue" name="Revenue" fill="#ff3da0" radius={[4, 4, 0, 0]} maxBarSize={36} />
// //                     </BarChart>
// //                 </ResponsiveContainer>
// //             </Card>

// //             <Card>
// //                 <p style={chartTitle}>Status Distribution</p>
// //                 <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
// //                     <ResponsiveContainer width="55%" height={180}>
// //                         <PieChart>
// //                             <Pie data={pieData} dataKey="value" cx="50%" cy="50%"
// //                                 innerRadius={50} outerRadius={78} paddingAngle={3} strokeWidth={0}>
// //                                 {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
// //                             </Pie>
// //                             <Tooltip contentStyle={{ background: "var(--bg-surface)", border: "1px solid var(--border-color)", borderRadius: 8, fontSize: 12 }} />
// //                         </PieChart>
// //                     </ResponsiveContainer>
// //                     <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
// //                         {pieData.map((d, i) => (
// //                             <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
// //                                 <span style={{ width: 10, height: 10, borderRadius: 2, background: PIE_COLORS[i], flexShrink: 0 }} />
// //                                 <span style={{ color: "var(--text-secondary)", flex: 1 }}>{d.name}</span>
// //                                 <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{d.value}</span>
// //                             </div>
// //                         ))}
// //                     </div>
// //                 </div>
// //             </Card>

// //             <Card>
// //                 <p style={chartTitle}>Revenue Summary</p>
// //                 <p style={{ margin: "0 0 4px", fontSize: 40, fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-brand)", lineHeight: 1.1 }}>
// //                     ₹{revenue.toLocaleString()}
// //                 </p>
// //                 <p style={{ margin: "0 0 20px", fontSize: 12, color: "var(--text-muted)" }}>All-time revenue</p>
// //                 <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
// //                     {[
// //                         { label: "Total Orders", value: total.toLocaleString() },
// //                         { label: "Avg Order",    value: `₹${avgOrder.toLocaleString()}` },
// //                         { label: "Delivered",    value: (stats.delivered ?? 0).toLocaleString() },
// //                         { label: "Pending",      value: (stats.pending   ?? 0).toLocaleString() },
// //                     ].map(({ label, value }) => (
// //                         <div key={label} style={{ background: "var(--bg-surface-light)", borderRadius: 8, padding: "10px 14px", border: "1px solid var(--border-color)" }}>
// //                             <p style={{ margin: "0 0 4px", fontSize: 11, color: "var(--text-muted)" }}>{label}</p>
// //                             <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "var(--text-primary)" }}>{value}</p>
// //                         </div>
// //                     ))}
// //                 </div>
// //             </Card>

// //         </div>
// //     );
// // };

// // /* ════════════════════════════════════════════════════════
// //    ORDER DETAIL DRAWER
// // ════════════════════════════════════════════════════════ */
// // const Drawer = ({ orderId, onClose }) => {
// //     // getOrderById response — adjust path if your endpoint wraps in .data too
// //     const { data: res, isLoading, isError, error, refetch } = useGetOrderByIdQuery(orderId);
// //     const order = res?.data ?? res; // handles both { data: {...} } and direct object

// //     const [updateStatus]   = useUpdateOrderStatusMutation();
// //     const [updateTracking] = useUpdateTrackingMutation();
// //     const [updatePayment]  = useUpdatePaymentStatusMutation();
// //     const [updateNotes]    = useUpdateAdminNotesMutation();
// //     const [updateItem]     = useUpdateItemStatusMutation();

// //     const [notes,    setNotes]    = useState("");
// //     const [tracking, setTracking] = useState({ carrier: "", trackingNumber: "" });
// //     const [saving,   setSaving]   = useState(false);

// //     useState(() => {
// //         if (!order) return;
// //         setNotes(order.notes ?? "");
// //         setTracking({
// //             carrier:        order.tracking?.carrier        ?? "",
// //             trackingNumber: order.tracking?.trackingNumber ?? "",
// //         });
// //     }, [order]);

// //     const patch = async (fn) => {
// //         setSaving(true);
// //         try   { await fn().unwrap(); }
// //         catch (e) { alert("Error: " + (e?.data?.message ?? e?.error ?? "Something went wrong")); }
// //         finally   { setSaving(false); }
// //     };

// //     const formatDate = (raw) => {
// //         if (!raw) return "—";
// //         return new Date(raw).toLocaleString("en-GB", {
// //             day: "2-digit", month: "short", year: "numeric",
// //             hour: "2-digit", minute: "2-digit",
// //         });
// //     };

// //     const addr = order?.shippingAddress;
// //     const formattedAddress = addr
// //         ? `${addr.line1}${addr.line2 ? ", " + addr.line2 : ""}, ${addr.city}, ${addr.state} – ${addr.pincode}, ${addr.country}`
// //         : "—";

// //     return (
// //         <>
// //             <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 99 }} />
// //             <div style={{
// //                 position: "fixed", top: 0, right: 0, height: "100vh", width: 520, maxWidth: "95vw",
// //                 background: "var(--bg-surface)", borderLeft: "1px solid var(--border-color)",
// //                 zIndex: 100, overflowY: "auto", padding: 28, boxSizing: "border-box",
// //             }}>
// //                 <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
// //                     <div>
// //                         <h2 style={{ color: "var(--color-primary)", fontFamily: "var(--font-brand)", fontSize: 22, margin: 0 }}>
// //                             Order Detail
// //                         </h2>
// //                         {order?.invoiceNumber && (
// //                             <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--text-muted)" }}>
// //                                 {order.invoiceNumber}
// //                             </p>
// //                         )}
// //                     </div>
// //                     <button onClick={onClose}
// //                         style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 22, cursor: "pointer" }}>
// //                         ✕
// //                     </button>
// //                 </div>

// //                 {isLoading && <div style={{ textAlign: "center", paddingTop: 80 }}><Spinner size={32} /></div>}
// //                 {isError   && <Err msg={error?.data?.message ?? "Failed to load order"} onRetry={refetch} />}

// //                 {order && !isLoading && (
// //                     <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

// //                         {/* Overview */}
// //                         <SectionBox title="Overview">
// //                             <KV label="Invoice"        value={order.invoiceNumber} />
// //                             <KV label="Date"           value={formatDate(order.createdAt)} />
// //                             <KV label="Payment Method" value={<Badge label={order.paymentMethod} />} />
// //                             <KV label="Subtotal"       value={`₹${(order.subtotal ?? 0).toLocaleString()}`} />
// //                             <KV label="Discount"       value={`₹${(order.discountAmount ?? 0).toLocaleString()}`} />
// //                             <KV label="Shipping"       value={order.shippingCharge === 0 ? "Free" : `₹${order.shippingCharge}`} />
// //                             <KV label="Total"          value={
// //                                 <strong style={{ color: "var(--color-primary)" }}>
// //                                     ₹{(order.totalAmount ?? 0).toLocaleString()}
// //                                 </strong>
// //                             } />
// //                             {order.couponCode && <KV label="Coupon" value={order.couponCode} />}
// //                         </SectionBox>

// //                         {/* Customer — from populated user + shippingAddress */}
// //                         <SectionBox title="Customer">
// //                             <KV label="Name"    value={order.user?.name} />
// //                             <KV label="Email"   value={order.user?.email} />
// //                             <KV label="Phone"   value={order.user?.phone} />
// //                         </SectionBox>

// //                         {/* Shipping Address */}
// //                         <SectionBox title="Shipping Address">
// //                             <KV label="Full Name" value={addr?.fullName} />
// //                             <KV label="Phone"     value={addr?.phone} />
// //                             <KV label="Address"   value={formattedAddress} />
// //                         </SectionBox>

// //                         {/* Order Status */}
// //                         <SectionBox title="Order Status">
// //                             <p style={{ margin: "0 0 10px", fontSize: 12, color: "var(--text-muted)" }}>
// //                                 Current: <Badge label={order.status} />
// //                             </p>
// //                             <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
// //                                 {["pending", "shipped", "delivered", "cancelled"].map(s => (
// //                                     <button key={s} disabled={saving || order.status === s}
// //                                         onClick={() => patch(() => updateStatus({ id: order._id, status: s }))}
// //                                         style={{
// //                                             padding: "6px 14px", borderRadius: 20, fontSize: 12,
// //                                             fontWeight: 600, cursor: "pointer", textTransform: "capitalize",
// //                                             background: order.status === s ? col(s) + "33" : "var(--btn-secondary)",
// //                                             color:      order.status === s ? col(s)        : "var(--text-secondary)",
// //                                             border: `1px solid ${order.status === s ? col(s) : "var(--border-color)"}`,
// //                                             opacity: saving ? 0.6 : 1,
// //                                         }}>
// //                                         {s}
// //                                     </button>
// //                                 ))}
// //                             </div>
// //                         </SectionBox>

// //                         {/* Payment Status */}
// //                         <SectionBox title="Payment Status">
// //                             <p style={{ margin: "0 0 10px", fontSize: 12, color: "var(--text-muted)" }}>
// //                                 Current: <Badge label={order.paymentStatus} />
// //                             </p>
// //                             <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
// //                                 {["paid", "unpaid", "refunded"].map(s => (
// //                                     <button key={s} disabled={saving || order.paymentStatus === s}
// //                                         onClick={() => patch(() => updatePayment({ id: order._id, paymentStatus: s }))}
// //                                         style={{
// //                                             padding: "6px 14px", borderRadius: 20, fontSize: 12,
// //                                             fontWeight: 600, cursor: "pointer", textTransform: "capitalize",
// //                                             background: order.paymentStatus === s ? col(s) + "33" : "var(--btn-secondary)",
// //                                             color:      order.paymentStatus === s ? col(s)        : "var(--text-secondary)",
// //                                             border: `1px solid ${order.paymentStatus === s ? col(s) : "var(--border-color)"}`,
// //                                             opacity: saving ? 0.6 : 1,
// //                                         }}>
// //                                         {s}
// //                                     </button>
// //                                 ))}
// //                             </div>
// //                         </SectionBox>

// //                         {/* Tracking */}
// //                         <SectionBox title="Tracking">
// //                             <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
// //                                 <input className="input" placeholder="Carrier (e.g. FedEx, DHL)"
// //                                     value={tracking.carrier}
// //                                     onChange={e => setTracking(t => ({ ...t, carrier: e.target.value }))}
// //                                     style={{ width: "100%", boxSizing: "border-box" }} />
// //                                 <input className="input" placeholder="Tracking Number"
// //                                     value={tracking.trackingNumber}
// //                                     onChange={e => setTracking(t => ({ ...t, trackingNumber: e.target.value }))}
// //                                     style={{ width: "100%", boxSizing: "border-box" }} />
// //                                 <button className="btn-primary" disabled={saving}
// //                                     onClick={() => patch(() => updateTracking({ id: order._id, ...tracking }))}
// //                                     style={{ alignSelf: "flex-start" }}>
// //                                     {saving ? "Saving…" : "Save Tracking"}
// //                                 </button>
// //                             </div>
// //                         </SectionBox>

// //                         {/* Items */}
// //                         <SectionBox title={`Items (${order.items?.length ?? 0})`}>
// //                             {order.items?.map(item => (
// //                                 <div key={item._id} style={{
// //                                     display: "flex", gap: 12, padding: "12px 0",
// //                                     borderBottom: "1px solid var(--border-color)", alignItems: "flex-start",
// //                                 }}>
// //                                     <img src={item.imageUrl} alt={item.productName}
// //                                         style={{ width: 60, height: 60, borderRadius: 6, objectFit: "cover", flexShrink: 0, border: "1px solid var(--border-color)" }} />
// //                                     <div style={{ flex: 1, minWidth: 0 }}>
// //                                         <p style={{ margin: "0 0 2px", fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>
// //                                             {item.productName}
// //                                         </p>
// //                                         <p style={{ margin: "0 0 4px", fontSize: 11, color: "var(--text-muted)" }}>
// //                                             Size: {item.size} · Colour: {item.colour}
// //                                         </p>
// //                                         <p style={{ margin: 0, fontSize: 12, color: "var(--text-secondary)" }}>
// //                                             ₹{item.unitPrice?.toLocaleString()} × {item.quantity}{" "}
// //                                             = <strong style={{ color: "var(--color-primary)" }}>₹{item.totalPrice?.toLocaleString()}</strong>
// //                                         </p>
// //                                     </div>
// //                                     <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
// //                                         <Badge label={item.itemStatus} />
// //                                         <select className="input" style={{ fontSize: 12, padding: "4px 8px" }}
// //                                             value={item.itemStatus} disabled={saving}
// //                                             onChange={e => patch(() => updateItem({ id: order._id, itemId: item._id, status: e.target.value }))}>
// //                                             {["active", "processing", "shipped", "delivered", "cancelled", "returned"].map(s =>
// //                                                 <option key={s} value={s}>{s}</option>
// //                                             )}
// //                                         </select>
// //                                     </div>
// //                                 </div>
// //                             ))}
// //                         </SectionBox>

// //                         {/* Admin Notes */}
// //                         <SectionBox title="Admin Notes">
// //                             <textarea className="input" rows={4} value={notes}
// //                                 onChange={e => setNotes(e.target.value)}
// //                                 placeholder="Internal notes (not visible to customer)…"
// //                                 style={{ width: "100%", boxSizing: "border-box", resize: "vertical" }} />
// //                             <button className="btn-primary" disabled={saving}
// //                                 onClick={() => patch(() => updateNotes({ id: order._id, notes }))}
// //                                 style={{ marginTop: 10 }}>
// //                                 {saving ? "Saving…" : "Save Notes"}
// //                             </button>
// //                         </SectionBox>

// //                     </div>
// //                 )}
// //             </div>
// //         </>
// //     );
// // };

// // /* ════════════════════════════════════════════════════════
// //    MAIN PAGE
// // ════════════════════════════════════════════════════════ */
// // const STATUS_FILTERS = ["All", "pending", "shipped", "delivered", "cancelled"];

// // const Orders = () => {
// //     const [page,          setPage]          = useState(1);
// //     const [search,        setSearch]        = useState("");
// //     const [statusFilter,  setStatusFilter]  = useState("All");
// //     const [activeTab,     setActiveTab]     = useState("orders");
// //     const [drawerOrderId, setDrawerOrderId] = useState(null);

// //     /* ── Stats ── */
// //     const {
// //         data: statsRes,
// //         isLoading: statsLoading,
// //         isError:   statsError,
// //         error:     statsErr,
// //         refetch:   refetchStats,
// //     } = useGetAdminOrderStatsQuery();

// //     // stats lives at statsRes.data
// //     const stats = statsRes?.data ?? {};

// //     /* ── Orders list ── */
// //     const {
// //         data: ordersRes,
// //         isLoading: ordersLoading,
// //         isError:   ordersError,
// //         error:     ordersErr,
// //         refetch:   refetchOrders,
// //     } = useGetAllOrdersQuery({
// //         page,
// //         limit: 10,
// //         ...(search                 ? { search }               : {}),
// //         ...(statusFilter !== "All" ? { status: statusFilter } : {}),
// //     });

// //     /*
// //       Real response shape:
// //       {
// //         success: true,
// //         message: "Orders fetched",
// //         data: {
// //           total: 2,
// //           page: 1,
// //           totalPages: 1,
// //           orders: [ { _id, user: { name, email, phone }, items, shippingAddress, ... } ]
// //         }
// //       }
// //     */
// //     const orders     = ordersRes?.data?.orders     ?? [];
// //     const totalPages = ordersRes?.data?.totalPages ?? 1;

// //     const formatDate = (raw) => {
// //         if (!raw) return "—";
// //         return new Date(raw).toLocaleDateString("en-GB", {
// //             day: "2-digit", month: "short", year: "numeric",
// //         });
// //     };

// //     return (
// //         <>
// //             <style>{`@keyframes ord-spin { to { transform: rotate(360deg); } }`}</style>

// //             <div className="space-y-6">

// //                 {/* ── Stat Cards ── */}
// //                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
// //                     {statsLoading ? (
// //                         [...Array(4)].map((_, i) => (
// //                             <div key={i} style={{
// //                                 background: "var(--bg-surface)", border: "1px solid var(--border-color)",
// //                                 borderRadius: 8, padding: 20, display: "flex", alignItems: "center", gap: 10,
// //                                 color: "var(--text-muted)",
// //                             }}>
// //                                 <Spinner /> Loading…
// //                             </div>
// //                         ))
// //                     ) : statsError ? (
// //                         <div style={{ gridColumn: "1/-1" }}>
// //                             <Err msg={statsErr?.data?.message ?? "Failed to load stats"} onRetry={refetchStats} />
// //                         </div>
// //                     ) : (
// //                         <>
// //                             <StatCard label="Total Orders" value={(stats?.total     ?? 0).toLocaleString()} />
// //                             <StatCard label="Pending"      value={(stats?.pending   ?? 0).toLocaleString()} />
// //                             <StatCard label="Shipped"      value={(stats?.shipped   ?? 0).toLocaleString()} />
// //                             <StatCard label="Cancelled"    value={(stats?.cancelled ?? 0).toLocaleString()} />
// //                         </>
// //                     )}
// //                 </div>

// //                 {/* ── Tab Bar ── */}
// //                 <div style={{ display: "flex", gap: 8 }}>
// //                     {[
// //                         { key: "orders",    label: "Orders List" },
// //                         { key: "analytics", label: "Analytics"   },
// //                     ].map(({ key, label }) => (
// //                         <button key={key} onClick={() => setActiveTab(key)} style={{
// //                             padding: "8px 20px", borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: "pointer",
// //                             background: activeTab === key ? "var(--color-primary)" : "var(--btn-secondary)",
// //                             color:      activeTab === key ? "#fff"                 : "var(--text-secondary)",
// //                             border: `1px solid ${activeTab === key ? "var(--color-primary)" : "var(--border-color)"}`,
// //                         }}>
// //                             {label}
// //                         </button>
// //                     ))}
// //                 </div>

// //                 {/* ══ ANALYTICS TAB ══ */}
// //                 {activeTab === "analytics" && <Analytics />}

// //                 {/* ══ ORDERS TAB ══ */}
// //                 {activeTab === "orders" && (
// //                     <>
// //                         {/* Toolbar */}
// //                         <Card>
// //                             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
// //                                 <h2 style={{ margin: 0, fontWeight: 600, color: "var(--color-primary)" }}>Orders List</h2>
// //                                 <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
// //                                     <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
// //                                         {STATUS_FILTERS.map(f => (
// //                                             <button key={f} onClick={() => { setStatusFilter(f); setPage(1); }} style={{
// //                                                 padding: "5px 14px", borderRadius: 20, fontSize: 12, cursor: "pointer",
// //                                                 textTransform: "capitalize",
// //                                                 background: statusFilter === f ? "var(--color-primary)"  : "var(--btn-secondary)",
// //                                                 color:      statusFilter === f ? "#fff"                  : "var(--text-secondary)",
// //                                                 border: `1px solid ${statusFilter === f ? "var(--color-primary)" : "var(--border-color)"}`,
// //                                             }}>
// //                                                 {f}
// //                                             </button>
// //                                         ))}
// //                                     </div>
// //                                     <input className="input" style={{ width: 210 }}
// //                                         placeholder="Search order, customer…"
// //                                         value={search}
// //                                         onChange={e => { setSearch(e.target.value); setPage(1); }} />
// //                                 </div>
// //                             </div>
// //                         </Card>

// //                         {/* Table */}
// //                         <Card>
// //                             {ordersError ? (
// //                                 <Err msg={ordersErr?.data?.message ?? "Failed to load orders"} onRetry={refetchOrders} />
// //                             ) : (
// //                                 <>
// //                                     <table className="table">
// //                                         <thead>
// //                                             <tr>
// //                                                 {["Invoice", "Customer", "Items", "Date", "Total", "Status", "Payment", "Action"].map(c => (
// //                                                     <th key={c} style={{ color: "#fff" }}>{c}</th>
// //                                                 ))}
// //                                             </tr>
// //                                         </thead>
// //                                         <tbody>
// //                                             {ordersLoading ? (
// //                                                 <tr>
// //                                                     <td colSpan={8} style={{ textAlign: "center", padding: 32, color: "var(--text-muted)" }}>
// //                                                         <Spinner /> <span style={{ marginLeft: 10 }}>Loading orders…</span>
// //                                                     </td>
// //                                                 </tr>
// //                                             ) : orders.length === 0 ? (
// //                                                 <tr>
// //                                                     <td colSpan={8} style={{ textAlign: "center", padding: 32, color: "var(--text-muted)" }}>
// //                                                         No orders found.
// //                                                     </td>
// //                                                 </tr>
// //                                             ) : orders.map(o => (
// //                                                 <tr key={o._id}>

// //                                                     {/* Invoice */}
// //                                                     <td style={{ fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap" }}>
// //                                                         {o.invoiceNumber}
// //                                                     </td>

// //                                                     {/* Customer — from populated o.user */}
// //                                                     <td>
// //                                                         <p style={{ margin: 0, fontSize: 13, color: "var(--text-primary)" }}>
// //                                                             {o.user?.name}
// //                                                         </p>
// //                                                         <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>
// //                                                             {o.user?.email}
// //                                                         </p>
// //                                                     </td>

// //                                                     {/* Item thumbnails */}
// //                                                     <td>
// //                                                         <div style={{ display: "flex", gap: 4 }}>
// //                                                             {o.items?.slice(0, 2).map(item => (
// //                                                                 <img key={item._id}
// //                                                                     src={item.imageUrl}
// //                                                                     alt={item.productName}
// //                                                                     title={`${item.productName} (${item.size} / ${item.colour})`}
// //                                                                     style={{ width: 32, height: 32, borderRadius: 4, objectFit: "cover", border: "1px solid var(--border-color)" }} />
// //                                                             ))}
// //                                                             {o.items?.length > 2 && (
// //                                                                 <span style={{
// //                                                                     width: 32, height: 32, borderRadius: 4,
// //                                                                     background: "var(--bg-surface-light)",
// //                                                                     border: "1px solid var(--border-color)",
// //                                                                     display: "flex", alignItems: "center", justifyContent: "center",
// //                                                                     fontSize: 10, color: "var(--text-muted)",
// //                                                                 }}>
// //                                                                     +{o.items.length - 2}
// //                                                                 </span>
// //                                                             )}
// //                                                         </div>
// //                                                     </td>

// //                                                     {/* Date */}
// //                                                     <td style={{ fontSize: 12, whiteSpace: "nowrap" }}>
// //                                                         {formatDate(o.createdAt)}
// //                                                     </td>

// //                                                     {/* Total */}
// //                                                     <td style={{ fontSize: 13, fontWeight: 600, color: "var(--color-primary)", whiteSpace: "nowrap" }}>
// //                                                         ₹{(o.totalAmount ?? 0).toLocaleString()}
// //                                                     </td>

// //                                                     <td><Badge label={o.status} /></td>
// //                                                     <td><Badge label={o.paymentStatus} /></td>

// //                                                     <td>
// //                                                         <button className="btn-secondary"
// //                                                             onClick={() => setDrawerOrderId(o._id)}
// //                                                             style={{ padding: "4px 14px", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>
// //                                                             View
// //                                                         </button>
// //                                                     </td>
// //                                                 </tr>
// //                                             ))}
// //                                         </tbody>
// //                                     </table>

// //                                     {/* Pagination */}
// //                                     {totalPages > 1 && (
// //                                         <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 16 }}>
// //                                             <button className="btn-secondary" disabled={page === 1}
// //                                                 onClick={() => setPage(p => p - 1)}
// //                                                 style={{ padding: "6px 16px", borderRadius: 6, cursor: "pointer" }}>
// //                                                 ← Prev
// //                                             </button>
// //                                             <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
// //                                                 Page {page} of {totalPages}
// //                                             </span>
// //                                             <button className="btn-secondary" disabled={page === totalPages}
// //                                                 onClick={() => setPage(p => p + 1)}
// //                                                 style={{ padding: "6px 16px", borderRadius: 6, cursor: "pointer" }}>
// //                                                 Next →
// //                                             </button>
// //                                         </div>
// //                                     )}
// //                                 </>
// //                             )}
// //                         </Card>
// //                     </>
// //                 )}
// //             </div>

// //             {/* Drawer */}
// //             {drawerOrderId && (
// //                 <Drawer
// //                     orderId={drawerOrderId}
// //                     onClose={() => setDrawerOrderId(null)}
// //                 />
// //             )}
// //         </>
// //     );
// // };

// // export default Orders;

// import { useState } from "react";
// import {
//     AreaChart, Area, BarChart, Bar,
//     PieChart, Pie, Cell,
//     XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// } from "recharts";
// import Card from "../../components/ui/Card";
// import StatCard from "../../components/ui/StatCard";
// import {
//     useGetAdminOrderStatsQuery,
//     useGetAllOrdersQuery,
//     useGetOrderByIdQuery,
//     useUpdateOrderStatusMutation,
//     useUpdateTrackingMutation,
//     useUpdateAdminNotesMutation,
//     useUpdateItemStatusMutation,
// } from "../../features/orders/Orderapislice";


// const STYLES = `
// @keyframes ord-spin { to { transform: rotate(360deg); } }

// /* table → hidden on mobile, visible on desktop */
// .ord-table-wrap { display: none; }
// @media (min-width: 768px) { .ord-table-wrap { display: block; } }

// /* cards → visible on mobile, hidden on desktop */
// .ord-cards-wrap { display: flex; flex-direction: column; gap: 12px; }
// @media (min-width: 768px) { .ord-cards-wrap { display: none; } }

// /* analytics grid: 1 col mobile → 2 col desktop */
// .ord-analytics-grid {
//   display: grid;
//   grid-template-columns: 1fr;
//   gap: 16px;
// }
// @media (min-width: 768px) {
//   .ord-analytics-grid { grid-template-columns: 1fr 1fr; }
// }

// /* stat cards: 2 col mobile → 4 col desktop */
// .ord-stat-grid {
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 12px;
// }
// @media (min-width: 1024px) {
//   .ord-stat-grid { grid-template-columns: repeat(4, 1fr); }
// }

// /* toolbar: stack on mobile, row on desktop */
// .ord-toolbar {
//   display: flex;
//   flex-direction: column;
//   gap: 12px;
// }
// @media (min-width: 768px) {
//   .ord-toolbar { flex-direction: row; align-items: center; justify-content: space-between; }
// }

// /* filter pills: wrap on mobile */
// .ord-filters { display: flex; gap: 6px; flex-wrap: wrap; }

// /* search: full width mobile, fixed on desktop */
// .ord-search { width: 100%; box-sizing: border-box; }
// @media (min-width: 768px) { .ord-search { width: 200px; } }

// /* drawer: full screen mobile, panel on desktop */
// .ord-drawer {
//   position: fixed; top: 0; right: 0;
//   width: 100vw; height: 100vh;
//   background: var(--bg-surface);
//   border-left: 1px solid var(--border-color);
//   z-index: 100; overflow-y: auto;
//   padding: 20px; box-sizing: border-box;
// }
// @media (min-width: 640px) {
//   .ord-drawer { width: 540px; max-width: 95vw; padding: 28px; }
// }

// /* drawer sections: stack on mobile, 2 cols on desktop where needed */
// .ord-drawer-kv { display: flex; flex-direction: column; gap: 0; }

// /* tabs: scroll on mobile */
// .ord-tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; }
// .ord-tabs::-webkit-scrollbar { height: 0; }

// /* revenue summary mini grid */
// .ord-rev-grid {
//   display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 20px;
// }
// `;

// /* ════════════════════════════════════════════════════════
//    TOKENS
// ════════════════════════════════════════════════════════ */
// const STATUS_COLORS = {
//     pending:          "#f59e0b",
//     confirmed:        "#3b82f6",
//     processing:       "#6366f1",
//     shipped:          "#8b5cf6",
//     delivered:        "#10b981",
//     cancelled:        "#ef4444",
//     return_requested: "#f97316",
//     returned:         "#6b7280",
//     active:           "#10b981",
//     refunded:         "#8b5cf6",
//     not_applicable:   "#6b7280",
// };
// const col = (key) => STATUS_COLORS[key?.toLowerCase()] ?? "#8a8a8a";

// const fmt = (date) =>
//     date ? new Date(date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";
// const fmtFull = (date) =>
//     date ? new Date(date).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";

// /* ════════════════════════════════════════════════════════
//    MICRO COMPONENTS
// ════════════════════════════════════════════════════════ */
// const Spinner = ({ size = 20 }) => (
//     <span style={{
//         display: "inline-block", width: size, height: size,
//         border: "2px solid var(--border-color)",
//         borderTop: "2px solid var(--color-primary)",
//         borderRadius: "50%", animation: "ord-spin 0.7s linear infinite",
//     }} />
// );

// const Err = ({ msg, onRetry }) => (
//     <div style={{ textAlign: "center", padding: 32, color: "#ef4444" }}>
//         <p style={{ marginBottom: 12 }}>⚠ {msg}</p>
//         {onRetry && (
//             <button className="btn-secondary"
//                 style={{ padding: "6px 18px", borderRadius: 6, cursor: "pointer" }}
//                 onClick={onRetry}>
//                 Retry
//             </button>
//         )}
//     </div>
// );

// const Badge = ({ label }) => (
//     <span style={{
//         display: "inline-block", padding: "2px 10px", borderRadius: 20,
//         fontSize: 11, fontWeight: 600, letterSpacing: "0.04em",
//         background: col(label) + "22", color: col(label),
//         border: `1px solid ${col(label)}44`,
//         textTransform: "capitalize", whiteSpace: "nowrap",
//     }}>
//         {(label ?? "—").replace(/_/g, " ")}
//     </span>
// );

// const SectionBox = ({ title, children }) => (
//     <div style={{ background: "var(--bg-surface-light)", borderRadius: 8, padding: 16, border: "1px solid var(--border-color)" }}>
//         <p style={{ margin: "0 0 12px", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-primary)", fontWeight: 600 }}>
//             {title}
//         </p>
//         {children}
//     </div>
// );

// const KV = ({ label, value }) => (
//     <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", fontSize: 13, borderBottom: "1px solid var(--border-color)" }}>
//         <span style={{ color: "var(--text-muted)", flexShrink: 0, marginRight: 8 }}>{label}</span>
//         <span style={{ color: "var(--text-primary)", textAlign: "right" }}>{value ?? "—"}</span>
//     </div>
// );

// const chartTitle = {
//     margin: "0 0 16px", fontSize: 13, color: "var(--color-primary)",
//     fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em",
// };

// /* ════════════════════════════════════════════════════════
//    ORDER CARD  (mobile / tablet view)
// ════════════════════════════════════════════════════════ */
// const OrderCard = ({ o, onView }) => (
//     <div style={{
//         background: "var(--bg-surface)", border: "1px solid var(--border-color)",
//         borderRadius: 10, overflow: "hidden",
//     }}>
//         {/* Card header */}
//         <div style={{
//             display: "flex", justifyContent: "space-between", alignItems: "flex-start",
//             padding: "12px 14px", borderBottom: "1px solid var(--border-color)",
//             flexWrap: "wrap", gap: 8,
//         }}>
//             <div>
//                 <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>
//                     {o.invoiceNumber}
//                 </p>
//                 <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>
//                     {o.orderId}
//                 </p>
//             </div>
//             <Badge label={o.status} />
//         </div>

//         {/* Card body */}
//         <div style={{ padding: "12px 14px" }}>
//             {/* Customer */}
//             <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
//                 <div>
//                     <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>
//                         {o.user?.name}
//                     </p>
//                     <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>{o.user?.email}</p>
//                     <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>{o.user?.phone}</p>
//                 </div>
//                 <div style={{ textAlign: "right" }}>
//                     <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "var(--color-primary)" }}>
//                         ₹{(o.totalAmount ?? 0).toLocaleString()}
//                     </p>
//                     {o.discountAmount > 0 && (
//                         <p style={{ margin: 0, fontSize: 10, color: "#10b981" }}>−₹{o.discountAmount} off</p>
//                     )}
//                     <p style={{ margin: 0, fontSize: 10, color: "var(--text-muted)" }}>
//                         {o.shippingCharge === 0 ? "Free ship" : `+₹${o.shippingCharge}`}
//                     </p>
//                 </div>
//             </div>

//             {/* Item thumbnails */}
//             <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 10 }}>
//                 {o.items?.slice(0, 3).map(item => (
//                     <div key={item._id} style={{ position: "relative" }}>
//                         <img src={item.imageUrl} alt={item.productName}
//                             title={`${item.productName} (${item.size}/${item.colour})`}
//                             onError={e => { e.target.style.display = "none"; }}
//                             style={{ width: 44, height: 44, borderRadius: 6, objectFit: "cover", border: "1px solid var(--border-color)" }} />
//                         {item.itemStatus === "cancelled" && (
//                             <div style={{
//                                 position: "absolute", inset: 0, borderRadius: 6,
//                                 background: "rgba(239,68,68,0.45)",
//                                 display: "flex", alignItems: "center", justifyContent: "center",
//                             }}>
//                                 <span style={{ fontSize: 10, color: "#fff", fontWeight: 700 }}>✕</span>
//                             </div>
//                         )}
//                     </div>
//                 ))}
//                 {o.items?.length > 3 && (
//                     <span style={{
//                         width: 44, height: 44, borderRadius: 6,
//                         background: "var(--bg-surface-light)", border: "1px solid var(--border-color)",
//                         display: "flex", alignItems: "center", justifyContent: "center",
//                         fontSize: 11, color: "var(--text-muted)",
//                     }}>
//                         +{o.items.length - 3}
//                     </span>
//                 )}
//                 <span style={{ fontSize: 11, color: "var(--text-muted)", marginLeft: 4 }}>
//                     {o.items?.length} item{o.items?.length !== 1 ? "s" : ""}
//                 </span>
//             </div>

//             {/* Footer row */}
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
//                 <div>
//                     <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>{fmt(o.createdAt)}</p>
//                     {o.expectedDeliveryAt && !o.deliveredAt && (
//                         <p style={{ margin: 0, fontSize: 10, color: "#f59e0b" }}>
//                             Exp: {fmt(o.expectedDeliveryAt)}
//                         </p>
//                     )}
//                     {o.cancellationReason && (
//                         <p style={{ margin: 0, fontSize: 10, color: "#ef4444" }}>
//                             {o.cancellationReason.slice(0, 30)}{o.cancellationReason.length > 30 ? "…" : ""}
//                         </p>
//                     )}
//                 </div>
//                 <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
//                     {o.refundStatus && o.refundStatus !== "not_applicable" && (
//                         <Badge label={o.refundStatus} />
//                     )}
//                     <button className="btn-secondary"
//                         onClick={() => onView(o._id)}
//                         style={{ padding: "5px 16px", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>
//                         View
//                     </button>
//                 </div>
//             </div>
//         </div>
//     </div>
// );

// /* ════════════════════════════════════════════════════════
//    CHART TOOLTIP
// ════════════════════════════════════════════════════════ */
// const ChartTip = ({ active, payload, label }) => {
//     if (!active || !payload?.length) return null;
//     return (
//         <div style={{ background: "var(--bg-surface)", border: "1px solid var(--border-color)", borderRadius: 8, padding: "10px 16px", fontSize: 12 }}>
//             <p style={{ color: "var(--text-muted)", marginBottom: 4 }}>{label}</p>
//             {payload.map(p => (
//                 <p key={p.name} style={{ color: p.color ?? "#ff3da0", margin: "2px 0" }}>
//                     {p.name}: <strong>
//                         {p.name?.toLowerCase().includes("revenue")
//                             ? `₹${Number(p.value).toLocaleString()}`
//                             : p.value}
//                     </strong>
//                 </p>
//             ))}
//         </div>
//     );
// };

// /* ════════════════════════════════════════════════════════
//    ANALYTICS
// ════════════════════════════════════════════════════════ */
// const PIE_COLORS = ["#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#6b7280"];

// const Analytics = () => {
//     const { data: res, isLoading, isError, error, refetch } = useGetAdminOrderStatsQuery();

//     if (isLoading) return <div style={{ textAlign: "center", padding: 60 }}><Spinner size={36} /></div>;
//     if (isError)   return <Err msg={error?.data?.message ?? "Failed to load stats"} onRetry={refetch} />;

//     const stats    = res?.data ?? res ?? {};
//     const pieData  = [
//         { name: "Delivered", value: stats.delivered ?? 0 },
//         { name: "Shipped",   value: stats.shipped   ?? 0 },
//         { name: "Pending",   value: stats.pending   ?? 0 },
//         { name: "Cancelled", value: stats.cancelled ?? 0 },
//     ].filter(d => d.value > 0);

//     const revenue  = stats.revenue ?? 0;
//     const total    = stats.total   ?? 0;
//     const avgOrder = total ? Math.round(revenue / total) : 0;

//     return (
//         <div className="ord-analytics-grid">

//             <Card>
//                 <p style={chartTitle}>Monthly Orders</p>
//                 <ResponsiveContainer width="100%" height={200}>
//                     <AreaChart data={stats.monthly ?? []} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
//                         <defs>
//                             <linearGradient id="ordGrad" x1="0" y1="0" x2="0" y2="1">
//                                 <stop offset="10%" stopColor="#ff3da0" stopOpacity={0.35} />
//                                 <stop offset="95%" stopColor="#ff3da0" stopOpacity={0} />
//                             </linearGradient>
//                         </defs>
//                         <CartesianGrid stroke="#2b2b2b" strokeDasharray="3 3" />
//                         <XAxis dataKey="month" tick={{ fill: "#8a8a8a", fontSize: 11 }} axisLine={false} tickLine={false} />
//                         <YAxis tick={{ fill: "#8a8a8a", fontSize: 11 }} axisLine={false} tickLine={false} />
//                         <Tooltip content={<ChartTip />} />
//                         <Area type="monotone" dataKey="orders" name="Orders" stroke="#ff3da0" strokeWidth={2} fill="url(#ordGrad)" dot={false} />
//                     </AreaChart>
//                 </ResponsiveContainer>
//             </Card>

//             <Card>
//                 <p style={chartTitle}>Monthly Revenue</p>
//                 <ResponsiveContainer width="100%" height={200}>
//                     <BarChart data={stats.monthly ?? []} margin={{ top: 4, right: 8, left: -10, bottom: 0 }}>
//                         <CartesianGrid stroke="#2b2b2b" strokeDasharray="3 3" vertical={false} />
//                         <XAxis dataKey="month" tick={{ fill: "#8a8a8a", fontSize: 11 }} axisLine={false} tickLine={false} />
//                         <YAxis tick={{ fill: "#8a8a8a", fontSize: 11 }} axisLine={false} tickLine={false}
//                             tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
//                         <Tooltip content={<ChartTip />} />
//                         <Bar dataKey="revenue" name="Revenue" fill="#ff3da0" radius={[4, 4, 0, 0]} maxBarSize={36} />
//                     </BarChart>
//                 </ResponsiveContainer>
//             </Card>

//             <Card>
//                 <p style={chartTitle}>Status Distribution</p>
//                 {pieData.length === 0 ? (
//                     <p style={{ color: "var(--text-muted)", fontSize: 13 }}>No data yet</p>
//                 ) : (
//                     <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
//                         <ResponsiveContainer width="55%" height={180}>
//                             <PieChart>
//                                 <Pie data={pieData} dataKey="value" cx="50%" cy="50%"
//                                     innerRadius={50} outerRadius={78} paddingAngle={3} strokeWidth={0}>
//                                     {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
//                                 </Pie>
//                                 <Tooltip contentStyle={{ background: "var(--bg-surface)", border: "1px solid var(--border-color)", borderRadius: 8, fontSize: 12 }} />
//                             </PieChart>
//                         </ResponsiveContainer>
//                         <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
//                             {pieData.map((d, i) => (
//                                 <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
//                                     <span style={{ width: 10, height: 10, borderRadius: 2, background: PIE_COLORS[i], flexShrink: 0 }} />
//                                     <span style={{ color: "var(--text-secondary)", flex: 1 }}>{d.name}</span>
//                                     <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{d.value}</span>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 )}
//             </Card>

//             <Card>
//                 <p style={chartTitle}>Revenue Summary</p>
//                 <p style={{ margin: "0 0 4px", fontSize: 36, fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-brand)", lineHeight: 1.1 }}>
//                     ₹{revenue.toLocaleString()}
//                 </p>
//                 <p style={{ margin: "0 0 0", fontSize: 12, color: "var(--text-muted)" }}>All-time revenue</p>
//                 <div className="ord-rev-grid">
//                     {[
//                         { label: "Total Orders", value: total.toLocaleString() },
//                         { label: "Avg Order",    value: `₹${avgOrder.toLocaleString()}` },
//                         { label: "Delivered",    value: (stats.delivered ?? 0).toLocaleString() },
//                         { label: "Pending",      value: (stats.pending   ?? 0).toLocaleString() },
//                     ].map(({ label, value }) => (
//                         <div key={label} style={{ background: "var(--bg-surface-light)", borderRadius: 8, padding: "10px 14px", border: "1px solid var(--border-color)" }}>
//                             <p style={{ margin: "0 0 4px", fontSize: 11, color: "var(--text-muted)" }}>{label}</p>
//                             <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "var(--text-primary)" }}>{value}</p>
//                         </div>
//                     ))}
//                 </div>
//             </Card>

//         </div>
//     );
// };

// /* ════════════════════════════════════════════════════════
//    DRAWER
// ════════════════════════════════════════════════════════ */
// const Drawer = ({ orderId: orderMongoId, onClose }) => {
//     const { data: res, isLoading, isError, error, refetch } = useGetOrderByIdQuery(orderMongoId);

//     const [updateStatus]  = useUpdateOrderStatusMutation();
//     const [updateTracking]= useUpdateTrackingMutation();
//     const [updateNotes]   = useUpdateAdminNotesMutation();
//     const [updateItem]    = useUpdateItemStatusMutation();

//     const [notes,    setNotes]    = useState("");
//     const [tracking, setTracking] = useState({ trackingNumber: "", courierPartner: "", trackingUrl: "" });
//     const [saving,   setSaving]   = useState(false);

//     const order = res?.data?.order ?? res?.order ?? res?.data ?? null;

//     if (order && !saving) {
//         if (notes === "" && order.adminNotes) setNotes(order.adminNotes);
//         if (tracking.trackingNumber === "" && order.tracking?.trackingNumber) {
//             setTracking({
//                 trackingNumber: order.tracking.trackingNumber ?? "",
//                 courierPartner: order.tracking.courierPartner ?? "",
//                 trackingUrl:    order.tracking.trackingUrl    ?? "",
//             });
//         }
//     }

//     const patch = async (fn) => {
//         setSaving(true);
//         try   { await fn().unwrap(); refetch(); }
//         catch (e) { alert("Error: " + (e?.data?.message ?? "Something went wrong")); }
//         finally   { setSaving(false); }
//     };

//     const addr = order?.shippingAddress;

//     const timeline = order ? [
//         { label: "Order Placed",     value: order.createdAt,         show: !!order.createdAt },
//         { label: "Confirmed",        value: order.confirmedAt,        show: !!order.confirmedAt },
//         { label: "Shipped",          value: order.shippedAt,          show: !!order.shippedAt },
//         { label: "Delivered",        value: order.deliveredAt,        show: !!order.deliveredAt },
//         { label: "Cancelled",        value: order.cancelledAt,        show: !!order.cancelledAt },
//         { label: "Return Requested", value: order.returnRequestedAt,  show: !!order.returnRequestedAt },
//         { label: "Returned",         value: order.returnedAt,         show: !!order.returnedAt },
//         { label: "Expected By",      value: order.expectedDeliveryAt, show: !!order.expectedDeliveryAt && !order.deliveredAt },
//     ].filter(d => d.show) : [];

//     return (
//         <>
//             <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 99 }} />
//             <div className="ord-drawer">

//                 {/* Header */}
//                 <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
//                     <div>
//                         <h2 style={{ color: "var(--color-primary)", fontFamily: "var(--font-brand)", fontSize: 22, margin: 0 }}>
//                             Order Detail
//                         </h2>
//                         {order?.invoiceNumber && (
//                             <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--text-muted)" }}>
//                                 {order.invoiceNumber} · {order.orderId}
//                             </p>
//                         )}
//                     </div>
//                     <button onClick={onClose}
//                         style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 22, cursor: "pointer", flexShrink: 0 }}>
//                         ✕
//                     </button>
//                 </div>

//                 {isLoading && <div style={{ textAlign: "center", paddingTop: 80 }}><Spinner size={32} /></div>}
//                 {isError   && <Err msg={error?.data?.message ?? "Failed to load order"} onRetry={refetch} />}

//                 {order && !isLoading && (
//                     <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

//                         {/* Overview */}
//                         <SectionBox title="Overview">
//                             <KV label="Order ID"  value={order.orderId} />
//                             <KV label="Invoice"   value={order.invoiceNumber} />
//                             <KV label="Date"      value={fmtFull(order.createdAt)} />
//                             <KV label="Status"    value={<Badge label={order.status} />} />
//                             <KV label="Subtotal"  value={`₹${(order.subtotal ?? 0).toLocaleString()}`} />
//                             <KV label="Discount"  value={`₹${(order.discountAmount ?? 0).toLocaleString()}`} />
//                             <KV label="Shipping"  value={order.shippingCharge === 0 ? "Free" : `₹${order.shippingCharge}`} />
//                             <KV label="Total"     value={
//                                 <strong style={{ color: "var(--color-primary)" }}>
//                                     ₹{(order.totalAmount ?? 0).toLocaleString()}
//                                 </strong>
//                             } />
//                             {order.couponCode        && <KV label="Coupon"         value={order.couponCode} />}
//                             {order.cancellationReason && <KV label="Cancel Reason" value={order.cancellationReason} />}
//                             {order.returnReason       && <KV label="Return Reason" value={order.returnReason} />}
//                             {order.refundStatus && order.refundStatus !== "not_applicable" && (
//                                 <KV label="Refund" value={`${order.refundStatus} · ₹${order.refundAmount ?? 0}`} />
//                             )}
//                         </SectionBox>

//                         {/* Customer */}
//                         <SectionBox title="Customer">
//                             <KV label="Name"  value={order.user?.name} />
//                             <KV label="Email" value={order.user?.email} />
//                             <KV label="Phone" value={order.user?.phone} />
//                         </SectionBox>

//                         {/* Shipping Address */}
//                         <SectionBox title="Shipping Address">
//                             <KV label="Name"    value={addr?.fullName} />
//                             <KV label="Phone"   value={addr?.phone} />
//                             <KV label="Line 1"  value={addr?.line1} />
//                             {addr?.line2     && <KV label="Line 2"   value={addr.line2} />}
//                             {addr?.landmark  && <KV label="Landmark" value={addr.landmark} />}
//                             <KV label="City"    value={`${addr?.city}, ${addr?.state}`} />
//                             <KV label="Pincode" value={addr?.pincode} />
//                             <KV label="Country" value={addr?.country} />
//                             <KV label="Type"    value={addr?.addressType} />
//                         </SectionBox>

//                         {/* Delivery Timeline */}
//                         {timeline.length > 0 && (
//                             <SectionBox title="Delivery Timeline">
//                                 {timeline.map(({ label, value }, idx) => (
//                                     <div key={label} style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 0", borderBottom: "1px solid var(--border-color)" }}>
//                                         <div style={{
//                                             width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
//                                             background: idx === 0 ? "var(--color-primary)" : label === "Expected By" ? "#f59e0b" : "#4b5563",
//                                         }} />
//                                         <span style={{ fontSize: 12, color: "var(--text-muted)", flex: 1 }}>{label}</span>
//                                         <span style={{ fontSize: 12, fontWeight: 600, color: label === "Expected By" ? "#f59e0b" : "var(--text-primary)" }}>
//                                             {fmt(value)}
//                                         </span>
//                                     </div>
//                                 ))}
//                             </SectionBox>
//                         )}

//                         {/* Items */}
//                         <SectionBox title={`Items (${order.items?.length ?? 0})`}>
//                             {order.items?.map(item => (
//                                 <div key={item._id} style={{
//                                     display: "flex", gap: 12, padding: "12px 0",
//                                     borderBottom: "1px solid var(--border-color)", alignItems: "flex-start",
//                                 }}>
//                                     <img src={item.imageUrl} alt={item.productName}
//                                         onError={e => { e.target.style.display = "none"; }}
//                                         style={{ width: 52, height: 52, borderRadius: 6, objectFit: "cover", flexShrink: 0, border: "1px solid var(--border-color)" }} />
//                                     <div style={{ flex: 1, minWidth: 0 }}>
//                                         <p style={{ margin: "0 0 2px", fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>
//                                             {item.productName}
//                                         </p>
//                                         <p style={{ margin: "0 0 3px", fontSize: 11, color: "var(--text-muted)" }}>
//                                             {item.size} · {item.colour}
//                                             {item.sku && ` · ${item.sku}`}
//                                         </p>
//                                         <p style={{ margin: 0, fontSize: 12, color: "var(--text-secondary)" }}>
//                                             ₹{item.unitPrice?.toLocaleString()} × {item.quantity} ={" "}
//                                             <strong style={{ color: "var(--color-primary)" }}>₹{item.totalPrice?.toLocaleString()}</strong>
//                                         </p>
//                                         {item.cancelledAt && (
//                                             <p style={{ margin: "2px 0 0", fontSize: 10, color: "#ef4444" }}>
//                                                 Cancelled {fmtFull(item.cancelledAt)}
//                                             </p>
//                                         )}
//                                     </div>
//                                     <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
//                                         <Badge label={item.itemStatus} />
//                                         <select className="input" style={{ fontSize: 11, padding: "3px 6px" }}
//                                             value={item.itemStatus} disabled={saving}
//                                             onChange={e => patch(() => updateItem({ id: order._id, itemId: item._id, status: e.target.value }))}>
//                                             {["active", "processing", "shipped", "delivered", "cancelled", "returned", "refunded"].map(s =>
//                                                 <option key={s} value={s}>{s}</option>
//                                             )}
//                                         </select>
//                                     </div>
//                                 </div>
//                             ))}
//                         </SectionBox>

//                         {/* Order Status */}
//                         <SectionBox title="Update Order Status">
//                             <p style={{ margin: "0 0 10px", fontSize: 12, color: "var(--text-muted)" }}>
//                                 Current: <Badge label={order.status} />
//                             </p>
//                             <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
//                                 {["pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "return_requested", "returned"].map(s => (
//                                     <button key={s} disabled={saving || order.status === s}
//                                         onClick={() => patch(() => updateStatus({ id: order._id, status: s }))}
//                                         style={{
//                                             padding: "5px 12px", borderRadius: 20, fontSize: 11,
//                                             fontWeight: 600, cursor: "pointer", textTransform: "capitalize",
//                                             background: order.status === s ? col(s) + "33" : "var(--btn-secondary)",
//                                             color:      order.status === s ? col(s)        : "var(--text-secondary)",
//                                             border: `1px solid ${order.status === s ? col(s) : "var(--border-color)"}`,
//                                             opacity: saving ? 0.6 : 1,
//                                         }}>
//                                         {s.replace(/_/g, " ")}
//                                     </button>
//                                 ))}
//                             </div>
//                         </SectionBox>

//                         {/* Tracking */}
//                         <SectionBox title="Tracking">
//                             {order.tracking?.trackingNumber && (
//                                 <div style={{ marginBottom: 12, padding: "8px 12px", background: "var(--bg-surface)", borderRadius: 6, border: "1px solid var(--border-color)" }}>
//                                     <p style={{ margin: "0 0 4px", fontSize: 12, color: "var(--text-primary)", fontWeight: 600 }}>
//                                         {order.tracking.courierPartner} — {order.tracking.trackingNumber}
//                                     </p>
//                                     {order.tracking.trackingUrl && (
//                                         <a href={order.tracking.trackingUrl} target="_blank" rel="noreferrer"
//                                             style={{ fontSize: 11, color: "var(--color-primary)" }}>
//                                             Track Package →
//                                         </a>
//                                     )}
//                                 </div>
//                             )}
//                             <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
//                                 <input className="input" placeholder="Courier Partner (e.g. Delhivery)"
//                                     value={tracking.courierPartner}
//                                     onChange={e => setTracking(t => ({ ...t, courierPartner: e.target.value }))}
//                                     style={{ width: "100%", boxSizing: "border-box" }} />
//                                 <input className="input" placeholder="Tracking Number"
//                                     value={tracking.trackingNumber}
//                                     onChange={e => setTracking(t => ({ ...t, trackingNumber: e.target.value }))}
//                                     style={{ width: "100%", boxSizing: "border-box" }} />
//                                 <input className="input" placeholder="Tracking URL (optional)"
//                                     value={tracking.trackingUrl}
//                                     onChange={e => setTracking(t => ({ ...t, trackingUrl: e.target.value }))}
//                                     style={{ width: "100%", boxSizing: "border-box" }} />
//                                 <button className="btn-primary" disabled={saving}
//                                     onClick={() => patch(() => updateTracking({ id: order._id, ...tracking }))}
//                                     style={{ alignSelf: "flex-start" }}>
//                                     {saving ? "Saving…" : "Save Tracking"}
//                                 </button>
//                             </div>
//                         </SectionBox>

//                         {/* Status History */}
//                         {order.statusHistory?.length > 0 && (
//                             <SectionBox title="Status History">
//                                 {order.statusHistory.map((entry, idx) => (
//                                     <div key={entry._id ?? idx}
//                                         style={{ display: "flex", gap: 12, padding: "8px 0", borderBottom: "1px solid var(--border-color)" }}>
//                                         <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
//                                             <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--color-primary)", flexShrink: 0, marginTop: 3 }} />
//                                             {idx < order.statusHistory.length - 1 && (
//                                                 <div style={{ width: 1, flex: 1, background: "var(--border-color)", marginTop: 4 }} />
//                                             )}
//                                         </div>
//                                         <div style={{ flex: 1, minWidth: 0 }}>
//                                             <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4 }}>
//                                                 <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-primary)", textTransform: "capitalize" }}>
//                                                     {entry.status.replace(/_/g, " ")}
//                                                 </span>
//                                                 <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
//                                                     {fmtFull(entry.changedAt)}
//                                                 </span>
//                                             </div>
//                                             {entry.note && (
//                                                 <p style={{ margin: "2px 0 0", fontSize: 11, color: "var(--text-muted)" }}>
//                                                     {entry.note}
//                                                 </p>
//                                             )}
//                                         </div>
//                                     </div>
//                                 ))}
//                             </SectionBox>
//                         )}

//                         {/* Admin Notes */}
//                         <SectionBox title="Admin Notes">
//                             <textarea className="input" rows={4} value={notes}
//                                 onChange={e => setNotes(e.target.value)}
//                                 placeholder="Internal notes (not visible to customer)…"
//                                 style={{ width: "100%", boxSizing: "border-box", resize: "vertical" }} />
//                             <button className="btn-primary" disabled={saving}
//                                 onClick={() => patch(() => updateNotes({ id: order._id, notes }))}
//                                 style={{ marginTop: 10 }}>
//                                 {saving ? "Saving…" : "Save Notes"}
//                             </button>
//                         </SectionBox>

//                     </div>
//                 )}
//             </div>
//         </>
//     );
// };

// /* ════════════════════════════════════════════════════════
//    MAIN PAGE
// ════════════════════════════════════════════════════════ */
// const STATUS_FILTERS = ["All", "pending", "confirmed", "shipped", "delivered", "cancelled", "return_requested", "returned"];

// const Orders = () => {
//     const [page,          setPage]          = useState(1);
//     const [search,        setSearch]        = useState("");
//     const [statusFilter,  setStatusFilter]  = useState("All");
//     const [activeTab,     setActiveTab]     = useState("orders");
//     const [drawerOrderId, setDrawerOrderId] = useState(null);

//     const {
//         data: statsRes, isLoading: statsLoading, isError: statsError, error: statsErr, refetch: refetchStats,
//     } = useGetAdminOrderStatsQuery();
//     const stats = statsRes?.data ?? statsRes ?? {};

//     const {
//         data: ordersRes, isLoading: ordersLoading, isError: ordersError, error: ordersErr, refetch: refetchOrders,
//     } = useGetAllOrdersQuery({
//         page, limit: 10,
//         ...(search                 ? { search }               : {}),
//         ...(statusFilter !== "All" ? { status: statusFilter } : {}),
//     });

//     const orders     = ordersRes?.data?.orders     ?? [];
//     const totalPages = ordersRes?.data?.totalPages ?? 1;
//     const totalCount = ordersRes?.data?.total      ?? 0;

//     return (
//         <>
//             <style>{STYLES}</style>

//             <div className="space-y-6">

//                 {/* ── Stat Cards ── */}
//                 <div className="ord-stat-grid">
//                     {statsLoading ? (
//                         [...Array(4)].map((_, i) => (
//                             <div key={i} style={{
//                                 background: "var(--bg-surface)", border: "1px solid var(--border-color)",
//                                 borderRadius: 8, padding: 20, display: "flex", alignItems: "center", gap: 10, color: "var(--text-muted)",
//                             }}>
//                                 <Spinner /> Loading…
//                             </div>
//                         ))
//                     ) : statsError ? (
//                         <div style={{ gridColumn: "1/-1" }}>
//                             <Err msg={statsErr?.data?.message ?? "Failed"} onRetry={refetchStats} />
//                         </div>
//                     ) : (
//                         <>
//                             <StatCard label="Total Orders" value={(stats?.total     ?? 0).toLocaleString()} />
//                             <StatCard label="Pending"      value={(stats?.pending   ?? 0).toLocaleString()} />
//                             <StatCard label="Shipped"      value={(stats?.shipped   ?? 0).toLocaleString()} />
//                             <StatCard label="Cancelled"    value={(stats?.cancelled ?? 0).toLocaleString()} />
//                         </>
//                     )}
//                 </div>

//                 {/* ── Tab Bar ── */}
//                 <div className="ord-tabs">
//                     {[{ key: "orders", label: "Orders List" }, { key: "analytics", label: "Analytics" }].map(({ key, label }) => (
//                         <button key={key} onClick={() => setActiveTab(key)} style={{
//                             padding: "8px 20px", borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: "pointer",
//                             whiteSpace: "nowrap", flexShrink: 0,
//                             background: activeTab === key ? "var(--color-primary)" : "var(--btn-secondary)",
//                             color:      activeTab === key ? "#fff"                 : "var(--text-secondary)",
//                             border: `1px solid ${activeTab === key ? "var(--color-primary)" : "var(--border-color)"}`,
//                         }}>
//                             {label}
//                         </button>
//                     ))}
//                 </div>

//                 {/* ══ ANALYTICS ══ */}
//                 {activeTab === "analytics" && <Analytics />}

//                 {/* ══ ORDERS LIST ══ */}
//                 {activeTab === "orders" && (
//                     <>
//                         {/* Toolbar */}
//                         <Card>
//                             <div className="ord-toolbar">
//                                 <div>
//                                     <h2 style={{ margin: 0, fontWeight: 600, color: "var(--color-primary)" }}>Orders List</h2>
//                                     {!ordersLoading && (
//                                         <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--text-muted)" }}>
//                                             {totalCount} total orders
//                                         </p>
//                                     )}
//                                 </div>
//                                 <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
//                                     <div className="ord-filters">
//                                         {STATUS_FILTERS.map(f => (
//                                             <button key={f} onClick={() => { setStatusFilter(f); setPage(1); }} style={{
//                                                 padding: "4px 12px", borderRadius: 20, fontSize: 11, cursor: "pointer",
//                                                 textTransform: "capitalize", whiteSpace: "nowrap",
//                                                 background: statusFilter === f ? "var(--color-primary)"  : "var(--btn-secondary)",
//                                                 color:      statusFilter === f ? "#fff"                  : "var(--text-secondary)",
//                                                 border: `1px solid ${statusFilter === f ? "var(--color-primary)" : "var(--border-color)"}`,
//                                             }}>
//                                                 {f.replace(/_/g, " ")}
//                                             </button>
//                                         ))}
//                                     </div>
//                                     <input className="input ord-search"
//                                         placeholder="Search invoice, order ID…"
//                                         value={search}
//                                         onChange={e => { setSearch(e.target.value); setPage(1); }} />
//                                 </div>
//                             </div>
//                         </Card>

//                         {ordersError ? (
//                             <Err msg={ordersErr?.data?.message ?? "Failed to load orders"} onRetry={refetchOrders} />
//                         ) : ordersLoading ? (
//                             <div style={{ textAlign: "center", padding: 40 }}>
//                                 <Spinner size={28} />
//                                 <p style={{ color: "var(--text-muted)", marginTop: 12, fontSize: 13 }}>Loading orders…</p>
//                             </div>
//                         ) : orders.length === 0 ? (
//                             <Card>
//                                 <p style={{ textAlign: "center", padding: 32, color: "var(--text-muted)" }}>No orders found.</p>
//                             </Card>
//                         ) : (
//                             <>
//                                 {/* ── DESKTOP TABLE ── */}
//                                 <div className="ord-table-wrap">
//                                     <Card>
//                                         <table className="table">
//                                             <thead>
//                                                 <tr>
//                                                     {["Invoice / Order ID", "Customer", "Items", "Date", "Amount", "Status", "Refund", "Action"].map(c => (
//                                                         <th key={c} style={{ color: "#fff" }}>{c}</th>
//                                                     ))}
//                                                 </tr>
//                                             </thead>
//                                             <tbody>
//                                                 {orders.map(o => (
//                                                     <tr key={o._id}>
//                                                         <td>
//                                                             <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "var(--text-primary)" }}>{o.invoiceNumber}</p>
//                                                             <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>{o.orderId}</p>
//                                                         </td>
//                                                         <td>
//                                                             <p style={{ margin: 0, fontSize: 13, color: "var(--text-primary)" }}>{o.user?.name}</p>
//                                                             <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>{o.user?.email}</p>
//                                                             <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>{o.user?.phone}</p>
//                                                         </td>
//                                                         <td>
//                                                             <div style={{ display: "flex", gap: 4 }}>
//                                                                 {o.items?.slice(0, 2).map(item => (
//                                                                     <div key={item._id} style={{ position: "relative" }}>
//                                                                         <img src={item.imageUrl} alt={item.productName}
//                                                                             title={`${item.productName} (${item.size}/${item.colour})`}
//                                                                             onError={e => { e.target.style.display = "none"; }}
//                                                                             style={{ width: 36, height: 36, borderRadius: 4, objectFit: "cover", border: "1px solid var(--border-color)" }} />
//                                                                         {item.itemStatus === "cancelled" && (
//                                                                             <div style={{ position: "absolute", inset: 0, borderRadius: 4, background: "rgba(239,68,68,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
//                                                                                 <span style={{ fontSize: 8, color: "#fff", fontWeight: 700 }}>✕</span>
//                                                                             </div>
//                                                                         )}
//                                                                     </div>
//                                                                 ))}
//                                                                 {o.items?.length > 2 && (
//                                                                     <span style={{ width: 36, height: 36, borderRadius: 4, background: "var(--bg-surface-light)", border: "1px solid var(--border-color)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "var(--text-muted)" }}>
//                                                                         +{o.items.length - 2}
//                                                                     </span>
//                                                                 )}
//                                                             </div>
//                                                             <p style={{ margin: "3px 0 0", fontSize: 10, color: "var(--text-muted)" }}>
//                                                                 {o.items?.length} item{o.items?.length !== 1 ? "s" : ""}
//                                                             </p>
//                                                         </td>
//                                                         <td>
//                                                             <p style={{ margin: 0, fontSize: 12 }}>{fmt(o.createdAt)}</p>
//                                                             {o.expectedDeliveryAt && !o.deliveredAt && (
//                                                                 <p style={{ margin: 0, fontSize: 10, color: "#f59e0b" }}>Exp: {fmt(o.expectedDeliveryAt)}</p>
//                                                             )}
//                                                         </td>
//                                                         <td>
//                                                             <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "var(--color-primary)" }}>₹{(o.totalAmount ?? 0).toLocaleString()}</p>
//                                                             {o.discountAmount > 0 && <p style={{ margin: 0, fontSize: 10, color: "#10b981" }}>−₹{o.discountAmount} off</p>}
//                                                             <p style={{ margin: 0, fontSize: 10, color: "var(--text-muted)" }}>{o.shippingCharge === 0 ? "Free ship" : `+₹${o.shippingCharge}`}</p>
//                                                         </td>
//                                                         <td>
//                                                             <Badge label={o.status} />
//                                                             {o.cancellationReason && (
//                                                                 <p style={{ margin: "3px 0 0", fontSize: 10, color: "var(--text-muted)" }} title={o.cancellationReason}>
//                                                                     {o.cancellationReason.slice(0, 20)}{o.cancellationReason.length > 20 ? "…" : ""}
//                                                                 </p>
//                                                             )}
//                                                         </td>
//                                                         <td>
//                                                             {o.refundStatus && o.refundStatus !== "not_applicable"
//                                                                 ? <Badge label={o.refundStatus} />
//                                                                 : <span style={{ fontSize: 11, color: "var(--text-muted)" }}>—</span>
//                                                             }
//                                                         </td>
//                                                         <td>
//                                                             <button className="btn-secondary"
//                                                                 onClick={() => setDrawerOrderId(o._id)}
//                                                                 style={{ padding: "4px 14px", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>
//                                                                 View
//                                                             </button>
//                                                         </td>
//                                                     </tr>
//                                                 ))}
//                                             </tbody>
//                                         </table>
//                                     </Card>
//                                 </div>

//                                 {/* ── MOBILE / TABLET CARDS ── */}
//                                 <div className="ord-cards-wrap">
//                                     {orders.map(o => (
//                                         <OrderCard key={o._id} o={o} onView={setDrawerOrderId} />
//                                     ))}
//                                 </div>

//                                 {/* ── Pagination ── */}
//                                 {totalPages > 1 && (
//                                     <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 4 }}>
//                                         <button className="btn-secondary" disabled={page === 1}
//                                             onClick={() => setPage(p => p - 1)}
//                                             style={{ padding: "6px 16px", borderRadius: 6, cursor: "pointer" }}>
//                                             ← Prev
//                                         </button>
//                                         <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
//                                             {page} / {totalPages}
//                                         </span>
//                                         <button className="btn-secondary" disabled={page === totalPages}
//                                             onClick={() => setPage(p => p + 1)}
//                                             style={{ padding: "6px 16px", borderRadius: 6, cursor: "pointer" }}>
//                                             Next →
//                                         </button>
//                                     </div>
//                                 )}
//                             </>
//                         )}
//                     </>
//                 )}
//             </div>

//             {drawerOrderId && (
//                 <Drawer orderId={drawerOrderId} onClose={() => setDrawerOrderId(null)} />
//             )}
//         </>
//     );
// };

// export default Orders;

import { useState } from "react";
import "../../styles/theme.css";
import {
    AreaChart, Area, BarChart, Bar,
    PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import Card from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import {
    useGetAdminOrderStatsQuery,
    useGetAllOrdersQuery,
    useGetOrderByIdQuery,
    useUpdateOrderStatusMutation,
    useUpdateTrackingMutation,
    useUpdateAdminNotesMutation,
    useUpdateItemStatusMutation,
} from "../../features/orders/Orderapislice";

/* ════════════════════════════════════════════════════════
   RESPONSIVE STYLES — only layout/breakpoints here,
   all colors come from theme.css variables
════════════════════════════════════════════════════════ */
const STYLES = `
@keyframes ord-spin { to { transform: rotate(360deg); } }

.ord-table-wrap  { display: none; }
@media (min-width: 768px) { .ord-table-wrap { display: block; } }

.ord-cards-wrap  { display: flex; flex-direction: column; gap: 12px; }
@media (min-width: 768px) { .ord-cards-wrap { display: none; } }

.ord-analytics-grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
@media (min-width: 768px) { .ord-analytics-grid { grid-template-columns: 1fr 1fr; } }

.ord-stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
@media (min-width: 1024px) { .ord-stat-grid { grid-template-columns: repeat(4, 1fr); } }

.ord-toolbar { display: flex; flex-direction: column; gap: 12px; }
@media (min-width: 768px) { .ord-toolbar { flex-direction: row; align-items: center; justify-content: space-between; } }

.ord-filters { display: flex; gap: 6px; flex-wrap: wrap; }

.ord-search { width: 100%; box-sizing: border-box; }
@media (min-width: 768px) { .ord-search { width: 200px; } }

.ord-tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; }
.ord-tabs::-webkit-scrollbar { height: 0; }

.ord-rev-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 20px; }

/* Order detail modal */
.ord-modal-overlay {
  position: fixed; inset: 0; z-index: 50;
  background: rgba(0,0,0,0.7);
  display: flex; align-items: center; justify-content: center;
  padding: 16px;
}
.ord-modal {
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  width: 100%; max-width: 780px;
  max-height: 90vh; overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0,0,0,0.5);
}
.ord-modal-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 16px 28px; border-bottom: 1px solid var(--border-color);
  position: sticky; top: 0;
  background: var(--bg-surface); z-index: 10;
}
.ord-modal-body { padding: 24px 28px; }
.ord-modal-2col {
  display: grid; grid-template-columns: 1fr; gap: 20px;
}
@media (min-width: 640px) {
  .ord-modal-2col { grid-template-columns: 1fr 1fr; }
}
`;


const fmt = (date) =>
    date ? new Date(date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";
const fmtFull = (date) =>
    date ? new Date(date).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";

/* ════════════════════════════════════════════════════════
   MICRO COMPONENTS — all colors via theme.css vars
════════════════════════════════════════════════════════ */
const Spinner = ({ size = 20 }) => (
    <span style={{
        display: "inline-block", width: size, height: size,
        border: "2px solid var(--border-color)",
        borderTop: "2px solid var(--color-primary)",
        borderRadius: "50%", animation: "ord-spin 0.7s linear infinite",
    }} />
);

const Err = ({ msg, onRetry }) => (
    <div style={{ textAlign: "center", padding: 32, color: "#ef4444" }}>
        <p style={{ marginBottom: 12 }}>⚠ {msg}</p>
        {onRetry && (
            <button className="btn-secondary"
                style={{ padding: "6px 18px", borderRadius: 6, cursor: "pointer" }}
                onClick={onRetry}>
                Retry
            </button>
        )}
    </div>
);

const Badge = ({ label }) => {
    const cls = label ? label.toLowerCase().replace(/_/g, "-") : "";
    return (
        <span className={`status-badge status-${cls}`}>
            {(label ?? "—").replace(/_/g, " ")}
        </span>
    );
};

const SectionBox = ({ title, children }) => (
    <div style={{
        background: "var(--bg-surface-light)", borderRadius: 8,
        padding: 16, border: "1px solid var(--border-color)",
    }}>
        <p style={{
            margin: "0 0 12px", fontSize: 11, textTransform: "uppercase",
            letterSpacing: "0.1em", color: "var(--color-primary)", fontWeight: 600,
        }}>
            {title}
        </p>
        {children}
    </div>
);

const KV = ({ label, value }) => (
    <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "6px 0", fontSize: 13, borderBottom: "1px solid var(--border-color)",
    }}>
        <span style={{ color: "var(--text-muted)", flexShrink: 0, marginRight: 8 }}>{label}</span>
        <span style={{ color: "var(--text-primary)", textAlign: "right" }}>{value ?? "—"}</span>
    </div>
);

const chartTitle = {
    margin: "0 0 16px", fontSize: 13, color: "var(--color-primary)",
    fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em",
};

/* ════════════════════════════════════════════════════════
   ORDER CARD — mobile view
════════════════════════════════════════════════════════ */
const OrderCard = ({ o, onView }) => (
    <div className="surface" style={{ borderRadius: 10, overflow: "hidden" }}>
        <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "flex-start",
            padding: "12px 14px", borderBottom: "1px solid var(--border-color)",
            flexWrap: "wrap", gap: 8,
        }}>
            <div>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>{o.invoiceNumber}</p>
                <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>{o.orderId}</p>
            </div>
            <Badge label={o.status} />
        </div>

        <div style={{ padding: "12px 14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <div>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{o.user?.name}</p>
                    <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>{o.user?.email}</p>
                    <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>{o.user?.phone}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                    <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "var(--color-primary)" }}>
                        ₹{(o.totalAmount ?? 0).toLocaleString()}
                    </p>
                    {o.discountAmount > 0 && (
                        <p style={{ margin: 0, fontSize: 10, color: "#10b981" }}>−₹{o.discountAmount} off</p>
                    )}
                    <p style={{ margin: 0, fontSize: 10, color: "var(--text-muted)" }}>
                        {o.shippingCharge === 0 ? "Free ship" : `+₹${o.shippingCharge}`}
                    </p>
                </div>
            </div>

            <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 10 }}>
                {o.items?.slice(0, 3).map(item => (
                    <div key={item._id} style={{ position: "relative" }}>
                        <img src={item.imageUrl} alt={item.productName}
                            title={`${item.productName} (${item.size}/${item.colour})`}
                            onError={e => { e.target.style.display = "none"; }}
                            style={{ width: 44, height: 44, borderRadius: 6, objectFit: "cover", border: "1px solid var(--border-color)" }} />
                        {item.itemStatus === "cancelled" && (
                            <div style={{ position: "absolute", inset: 0, borderRadius: 6, background: "rgba(239,68,68,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <span style={{ fontSize: 10, color: "#fff", fontWeight: 700 }}>✕</span>
                            </div>
                        )}
                    </div>
                ))}
                {o.items?.length > 3 && (
                    <span style={{ width: 44, height: 44, borderRadius: 6, background: "var(--bg-surface-light)", border: "1px solid var(--border-color)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "var(--text-muted)" }}>
                        +{o.items.length - 3}
                    </span>
                )}
                <span style={{ fontSize: 11, color: "var(--text-muted)", marginLeft: 4 }}>
                    {o.items?.length} item{o.items?.length !== 1 ? "s" : ""}
                </span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <div>
                    <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>{fmt(o.createdAt)}</p>
                    {o.expectedDeliveryAt && !o.deliveredAt && (
                        <p style={{ margin: 0, fontSize: 10, color: "#f59e0b" }}>Exp: {fmt(o.expectedDeliveryAt)}</p>
                    )}
                    {o.cancellationReason && (
                        <p style={{ margin: 0, fontSize: 10, color: "#ef4444" }}>
                            {o.cancellationReason.slice(0, 30)}{o.cancellationReason.length > 30 ? "…" : ""}
                        </p>
                    )}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {o.refundStatus && o.refundStatus !== "not_applicable" && <Badge label={o.refundStatus} />}
                    <button className="btn-secondary"
                        onClick={() => onView(o._id)}
                        style={{ padding: "5px 16px", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>
                        View
                    </button>
                </div>
            </div>
        </div>
    </div>
);

/* ════════════════════════════════════════════════════════
   CHART TOOLTIP
════════════════════════════════════════════════════════ */
const ChartTip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div style={{ background: "var(--bg-surface)", border: "1px solid var(--border-color)", borderRadius: 8, padding: "10px 16px", fontSize: 12 }}>
            <p style={{ color: "var(--text-muted)", marginBottom: 4 }}>{label}</p>
            {payload.map(p => (
                <p key={p.name} style={{ color: p.color ?? "var(--color-primary)", margin: "2px 0" }}>
                    {p.name}: <strong>
                        {p.name?.toLowerCase().includes("revenue") ? `₹${Number(p.value).toLocaleString()}` : p.value}
                    </strong>
                </p>
            ))}
        </div>
    );
};

/* ════════════════════════════════════════════════════════
   ANALYTICS
════════════════════════════════════════════════════════ */
const PIE_COLORS = ["#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#6b7280"];

const Analytics = () => {
    const { data: res, isLoading, isError, error, refetch } = useGetAdminOrderStatsQuery();
    if (isLoading) return <div style={{ textAlign: "center", padding: 60 }}><Spinner size={36} /></div>;
    if (isError)   return <Err msg={error?.data?.message ?? "Failed to load stats"} onRetry={refetch} />;

    const stats    = res?.data ?? res ?? {};
    const pieData  = [
        { name: "Delivered", value: stats.delivered ?? 0 },
        { name: "Shipped",   value: stats.shipped   ?? 0 },
        { name: "Pending",   value: stats.pending   ?? 0 },
        { name: "Cancelled", value: stats.cancelled ?? 0 },
    ].filter(d => d.value > 0);
    const revenue  = stats.revenue ?? 0;
    const total    = stats.total   ?? 0;
    const avgOrder = total ? Math.round(revenue / total) : 0;

    return (
        <div className="ord-analytics-grid">

            <Card>
                <p style={chartTitle}>Monthly Orders</p>
                <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={stats.monthly ?? []} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="ordGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="10%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                                <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid stroke="var(--border-color)" strokeDasharray="3 3" />
                        <XAxis dataKey="month" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                        <Tooltip content={<ChartTip />} />
                        <Area type="monotone" dataKey="orders" name="Orders" stroke="var(--color-primary)" strokeWidth={2} fill="url(#ordGrad)" dot={false} />
                    </AreaChart>
                </ResponsiveContainer>
            </Card>

            <Card>
                <p style={chartTitle}>Monthly Revenue</p>
                <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={stats.monthly ?? []} margin={{ top: 4, right: 8, left: -10, bottom: 0 }}>
                        <CartesianGrid stroke="var(--border-color)" strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="month" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
                        <Tooltip content={<ChartTip />} />
                        <Bar dataKey="revenue" name="Revenue" fill="var(--color-primary)" radius={[4, 4, 0, 0]} maxBarSize={36} />
                    </BarChart>
                </ResponsiveContainer>
            </Card>

            <Card>
                <p style={chartTitle}>Status Distribution</p>
                {pieData.length === 0 ? (
                    <p style={{ color: "var(--text-muted)", fontSize: 13 }}>No data yet</p>
                ) : (
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                        <ResponsiveContainer width="55%" height={180}>
                            <PieChart>
                                <Pie data={pieData} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={78} paddingAngle={3} strokeWidth={0}>
                                    {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                                </Pie>
                                <Tooltip contentStyle={{ background: "var(--bg-surface)", border: "1px solid var(--border-color)", borderRadius: 8, fontSize: 12 }} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                            {pieData.map((d, i) => (
                                <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
                                    <span style={{ width: 10, height: 10, borderRadius: 2, background: PIE_COLORS[i], flexShrink: 0 }} />
                                    <span style={{ color: "var(--text-secondary)", flex: 1 }}>{d.name}</span>
                                    <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{d.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </Card>

            <Card>
                <p style={chartTitle}>Revenue Summary</p>
                <p style={{ margin: "0 0 4px", fontSize: 36, fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-brand)", lineHeight: 1.1 }}>
                    ₹{revenue.toLocaleString()}
                </p>
                <p style={{ margin: 0, fontSize: 12, color: "var(--text-muted)" }}>All-time revenue</p>
                <div className="ord-rev-grid">
                    {[
                        { label: "Total Orders", value: total.toLocaleString() },
                        { label: "Avg Order",    value: `₹${avgOrder.toLocaleString()}` },
                        { label: "Delivered",    value: (stats.delivered ?? 0).toLocaleString() },
                        { label: "Pending",      value: (stats.pending   ?? 0).toLocaleString() },
                    ].map(({ label, value }) => (
                        <div key={label} className="surface-light" style={{ borderRadius: 8, padding: "10px 14px", border: "1px solid var(--border-color)" }}>
                            <p style={{ margin: "0 0 4px", fontSize: 11, color: "var(--text-muted)" }}>{label}</p>
                            <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "var(--text-primary)" }}>{value}</p>
                        </div>
                    ))}
                </div>
            </Card>

        </div>
    );
};

/* ════════════════════════════════════════════════════════
   DRAWER
════════════════════════════════════════════════════════ */
const Drawer = ({ orderId: orderMongoId, onClose }) => {
    const { data: res, isLoading, isError, error, refetch } = useGetOrderByIdQuery(orderMongoId);
    const [updateStatus]  = useUpdateOrderStatusMutation();
    const [updateTracking]= useUpdateTrackingMutation();
    const [updateNotes]   = useUpdateAdminNotesMutation();
    const [updateItem]    = useUpdateItemStatusMutation();

    const [notes,    setNotes]    = useState("");
    const [tracking, setTracking] = useState({ trackingNumber: "", courierPartner: "", trackingUrl: "" });
    const [saving,   setSaving]   = useState(false);

    const order = res?.data?.order ?? res?.order ?? res?.data ?? null;

    if (order && !saving) {
        if (notes === "" && order.adminNotes) setNotes(order.adminNotes);
        if (tracking.trackingNumber === "" && order.tracking?.trackingNumber) {
            setTracking({
                trackingNumber: order.tracking.trackingNumber ?? "",
                courierPartner: order.tracking.courierPartner ?? "",
                trackingUrl:    order.tracking.trackingUrl    ?? "",
            });
        }
    }

    const patch = async (fn) => {
        setSaving(true);
        try   { await fn().unwrap(); refetch(); }
        catch (e) { alert("Error: " + (e?.data?.message ?? "Something went wrong")); }
        finally   { setSaving(false); }
    };

    const addr = order?.shippingAddress;
    const timeline = order ? [
        { label: "Order Placed",     value: order.createdAt,         show: !!order.createdAt },
        { label: "Confirmed",        value: order.confirmedAt,        show: !!order.confirmedAt },
        { label: "Shipped",          value: order.shippedAt,          show: !!order.shippedAt },
        { label: "Delivered",        value: order.deliveredAt,        show: !!order.deliveredAt },
        { label: "Cancelled",        value: order.cancelledAt,        show: !!order.cancelledAt },
        { label: "Return Requested", value: order.returnRequestedAt,  show: !!order.returnRequestedAt },
        { label: "Returned",         value: order.returnedAt,         show: !!order.returnedAt },
        { label: "Expected By",      value: order.expectedDeliveryAt, show: !!order.expectedDeliveryAt && !order.deliveredAt },
    ].filter(d => d.show) : [];

    return (
        <div className="ord-modal-overlay" onClick={onClose}>
            <div className="ord-modal" onClick={e => e.stopPropagation()}>

                {/* Sticky Header */}
                <div className="ord-modal-header">
                    <div>
                        <h2 style={{ color: "var(--color-primary)", fontFamily: "var(--font-brand)", fontSize: 22, margin: 0 }}>
                            Order Detail
                        </h2>
                        {order?.invoiceNumber && (
                            <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--text-muted)" }}>
                                {order.invoiceNumber} · {order.orderId}
                            </p>
                        )}
                    </div>
                    <button onClick={onClose}
                        style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 24, cursor: "pointer", lineHeight: 1 }}>
                        ✕
                    </button>
                </div>

                <div className="ord-modal-body">
                {isLoading && <div style={{ textAlign: "center", paddingTop: 60 }}><Spinner size={32} /></div>}
                {isError   && <Err msg={error?.data?.message ?? "Failed to load order"} onRetry={refetch} />}

                {order && !isLoading && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

                        {/* Overview */}
                        <SectionBox title="Overview">
                            <KV label="Order ID" value={order.orderId} />
                            <KV label="Invoice"  value={order.invoiceNumber} />
                            <KV label="Date"     value={fmtFull(order.createdAt)} />
                            <KV label="Status"   value={<Badge label={order.status} />} />
                            <KV label="Subtotal" value={`₹${(order.subtotal ?? 0).toLocaleString()}`} />
                            <KV label="Discount" value={`₹${(order.discountAmount ?? 0).toLocaleString()}`} />
                            <KV label="Shipping" value={order.shippingCharge === 0 ? "Free" : `₹${order.shippingCharge}`} />
                            <KV label="Total"    value={<strong style={{ color: "var(--color-primary)" }}>₹{(order.totalAmount ?? 0).toLocaleString()}</strong>} />
                            {order.couponCode         && <KV label="Coupon"        value={order.couponCode} />}
                            {order.cancellationReason && <KV label="Cancel Reason" value={order.cancellationReason} />}
                            {order.returnReason       && <KV label="Return Reason" value={order.returnReason} />}
                            {order.refundStatus && order.refundStatus !== "not_applicable" && (
                                <KV label="Refund" value={`${order.refundStatus} · ₹${order.refundAmount ?? 0}`} />
                            )}
                        </SectionBox>

                        {/* Customer */}
                        <SectionBox title="Customer">
                            <KV label="Name"  value={order.user?.name} />
                            <KV label="Email" value={order.user?.email} />
                            <KV label="Phone" value={order.user?.phone} />
                        </SectionBox>

                        {/* Shipping Address */}
                        <SectionBox title="Shipping Address">
                            <KV label="Name"    value={addr?.fullName} />
                            <KV label="Phone"   value={addr?.phone} />
                            <KV label="Line 1"  value={addr?.line1} />
                            {addr?.line2    && <KV label="Line 2"   value={addr.line2} />}
                            {addr?.landmark && <KV label="Landmark" value={addr.landmark} />}
                            <KV label="City"    value={`${addr?.city}, ${addr?.state}`} />
                            <KV label="Pincode" value={addr?.pincode} />
                            <KV label="Country" value={addr?.country} />
                            <KV label="Type"    value={addr?.addressType} />
                        </SectionBox>

                        {/* Timeline */}
                        {timeline.length > 0 && (
                            <SectionBox title="Delivery Timeline">
                                {timeline.map(({ label, value }, idx) => (
                                    <div key={label} style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 0", borderBottom: "1px solid var(--border-color)" }}>
                                        <div style={{ width: 8, height: 8, borderRadius: "50%", flexShrink: 0, background: idx === 0 ? "var(--color-primary)" : label === "Expected By" ? "#f59e0b" : "var(--border-light)" }} />
                                        <span style={{ fontSize: 12, color: "var(--text-muted)", flex: 1 }}>{label}</span>
                                        <span style={{ fontSize: 12, fontWeight: 600, color: label === "Expected By" ? "#f59e0b" : "var(--text-primary)" }}>{fmt(value)}</span>
                                    </div>
                                ))}
                            </SectionBox>
                        )}

                        {/* Items */}
                        <SectionBox title={`Items (${order.items?.length ?? 0})`}>
                            {order.items?.map(item => (
                                <div key={item._id} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: "1px solid var(--border-color)", alignItems: "flex-start" }}>
                                    <img src={item.imageUrl} alt={item.productName}
                                        onError={e => { e.target.style.display = "none"; }}
                                        style={{ width: 52, height: 52, borderRadius: 6, objectFit: "cover", flexShrink: 0, border: "1px solid var(--border-color)" }} />
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <p style={{ margin: "0 0 2px", fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{item.productName}</p>
                                        <p style={{ margin: "0 0 3px", fontSize: 11, color: "var(--text-muted)" }}>
                                            {item.size} · {item.colour}{item.sku && ` · ${item.sku}`}
                                        </p>
                                        <p style={{ margin: 0, fontSize: 12, color: "var(--text-secondary)" }}>
                                            ₹{item.unitPrice?.toLocaleString()} × {item.quantity} ={" "}
                                            <strong style={{ color: "var(--color-primary)" }}>₹{item.totalPrice?.toLocaleString()}</strong>
                                        </p>
                                        {item.cancelledAt && (
                                            <p style={{ margin: "2px 0 0", fontSize: 10, color: "#ef4444" }}>Cancelled {fmtFull(item.cancelledAt)}</p>
                                        )}
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
                                        <Badge label={item.itemStatus} />
                                        <select className="input" style={{ fontSize: 11, padding: "3px 6px" }}
                                            value={item.itemStatus} disabled={saving}
                                            onChange={e => patch(() => updateItem({ id: order._id, itemId: item._id, status: e.target.value }))}>
                                            {["active", "processing", "shipped", "delivered", "cancelled", "returned", "refunded"].map(s =>
                                                <option key={s} value={s}>{s}</option>
                                            )}
                                        </select>
                                    </div>
                                </div>
                            ))}
                        </SectionBox>

                        {/* Update Status */}
                        <SectionBox title="Update Order Status">
                            <p style={{ margin: "0 0 10px", fontSize: 12, color: "var(--text-muted)" }}>
                                Current: <Badge label={order.status} />
                            </p>
                            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                                {["pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "return_requested", "returned"].map(s => {
                                    const cls = s.replace(/_/g, "-");
                                    return (
                                        <button key={s} disabled={saving || order.status === s}
                                            onClick={() => patch(() => updateStatus({ id: order._id, status: s }))}
                                            className={`status-btn${order.status === s ? ` active status-${cls}` : ""}`}
                                            style={{ opacity: saving ? 0.6 : 1 }}>
                                            {s.replace(/_/g, " ")}
                                        </button>
                                    );
                                })}
                            </div>
                        </SectionBox>

                        {/* Tracking */}
                        <SectionBox title="Tracking">
                            {order.tracking?.trackingNumber && (
                                <div className="surface" style={{ marginBottom: 12, padding: "8px 12px", borderRadius: 6 }}>
                                    <p style={{ margin: "0 0 4px", fontSize: 12, color: "var(--text-primary)", fontWeight: 600 }}>
                                        {order.tracking.courierPartner} — {order.tracking.trackingNumber}
                                    </p>
                                    {order.tracking.trackingUrl && (
                                        <a href={order.tracking.trackingUrl} target="_blank" rel="noreferrer"
                                            style={{ fontSize: 11, color: "var(--color-primary)" }}>
                                            Track Package →
                                        </a>
                                    )}
                                </div>
                            )}
                            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                <input className="input" placeholder="Courier Partner"
                                    value={tracking.courierPartner}
                                    onChange={e => setTracking(t => ({ ...t, courierPartner: e.target.value }))}
                                    style={{ width: "100%", boxSizing: "border-box" }} />
                                <input className="input" placeholder="Tracking Number"
                                    value={tracking.trackingNumber}
                                    onChange={e => setTracking(t => ({ ...t, trackingNumber: e.target.value }))}
                                    style={{ width: "100%", boxSizing: "border-box" }} />
                                <input className="input" placeholder="Tracking URL (optional)"
                                    value={tracking.trackingUrl}
                                    onChange={e => setTracking(t => ({ ...t, trackingUrl: e.target.value }))}
                                    style={{ width: "100%", boxSizing: "border-box" }} />
                                <button className="btn-primary" disabled={saving}
                                    onClick={() => patch(() => updateTracking({ id: order._id, ...tracking }))}
                                    style={{ alignSelf: "flex-start" }}>
                                    {saving ? "Saving…" : "Save Tracking"}
                                </button>
                            </div>
                        </SectionBox>

                        {/* Status History */}
                        {order.statusHistory?.length > 0 && (
                            <SectionBox title="Status History">
                                {order.statusHistory.map((entry, idx) => (
                                    <div key={entry._id ?? idx} style={{ display: "flex", gap: 12, padding: "8px 0", borderBottom: "1px solid var(--border-color)" }}>
                                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                                            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--color-primary)", flexShrink: 0, marginTop: 3 }} />
                                            {idx < order.statusHistory.length - 1 && (
                                                <div style={{ width: 1, flex: 1, background: "var(--border-color)", marginTop: 4 }} />
                                            )}
                                        </div>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4 }}>
                                                <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-primary)", textTransform: "capitalize" }}>
                                                    {entry.status.replace(/_/g, " ")}
                                                </span>
                                                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{fmtFull(entry.changedAt)}</span>
                                            </div>
                                            {entry.note && (
                                                <p style={{ margin: "2px 0 0", fontSize: 11, color: "var(--text-muted)" }}>{entry.note}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </SectionBox>
                        )}

                        {/* Admin Notes */}
                        <SectionBox title="Admin Notes">
                            <textarea className="input" rows={4} value={notes}
                                onChange={e => setNotes(e.target.value)}
                                placeholder="Internal notes (not visible to customer)…"
                                style={{ width: "100%", boxSizing: "border-box", resize: "vertical" }} />
                            <button className="btn-primary" disabled={saving}
                                onClick={() => patch(() => updateNotes({ id: order._id, notes }))}
                                style={{ marginTop: 10 }}>
                                {saving ? "Saving…" : "Save Notes"}
                            </button>
                        </SectionBox>

                    </div>
                )}
                </div>{/* ord-modal-body */}
            </div>{/* ord-modal */}
        </div>
    );
};

/* ════════════════════════════════════════════════════════
   MAIN PAGE
════════════════════════════════════════════════════════ */
const STATUS_FILTERS = ["All", "pending", "confirmed", "shipped", "delivered", "cancelled", "return_requested", "returned"];

const Orders = () => {
    const [page,          setPage]          = useState(1);
    const [search,        setSearch]        = useState("");
    const [statusFilter,  setStatusFilter]  = useState("All");
    const [activeTab,     setActiveTab]     = useState("orders");
    const [drawerOrderId, setDrawerOrderId] = useState(null);

    const { data: statsRes, isLoading: statsLoading, isError: statsError, error: statsErr, refetch: refetchStats } = useGetAdminOrderStatsQuery();
    const stats = statsRes?.data ?? statsRes ?? {};

    const { data: ordersRes, isLoading: ordersLoading, isError: ordersError, error: ordersErr, refetch: refetchOrders } = useGetAllOrdersQuery({
        page, limit: 10,
        ...(search                 ? { search }               : {}),
        ...(statusFilter !== "All" ? { status: statusFilter } : {}),
    });

    const orders     = ordersRes?.data?.orders     ?? [];
    const totalPages = ordersRes?.data?.totalPages ?? 1;
    const totalCount = ordersRes?.data?.total      ?? 0;

    return (
        <>
            <style>{STYLES}</style>

            <div className="space-y-6">

                {/* Stat Cards */}
                <div className="ord-stat-grid">
                    {statsLoading ? (
                        [...Array(4)].map((_, i) => (
                            <div key={i} className="surface" style={{ borderRadius: 8, padding: 20, display: "flex", alignItems: "center", gap: 10, color: "var(--text-muted)" }}>
                                <Spinner /> Loading…
                            </div>
                        ))
                    ) : statsError ? (
                        <div style={{ gridColumn: "1/-1" }}>
                            <Err msg={statsErr?.data?.message ?? "Failed"} onRetry={refetchStats} />
                        </div>
                    ) : (
                        <>
                            <StatCard label="Total Orders" value={(stats?.total     ?? 0).toLocaleString()} />
                            <StatCard label="Pending"      value={(stats?.pending   ?? 0).toLocaleString()} />
                            <StatCard label="Shipped"      value={(stats?.shipped   ?? 0).toLocaleString()} />
                            <StatCard label="Cancelled"    value={(stats?.cancelled ?? 0).toLocaleString()} />
                        </>
                    )}
                </div>

                {/* Tab Bar */}
                <div className="ord-tabs">
                    {[{ key: "orders", label: "Orders List" }, { key: "analytics", label: "Analytics" }].map(({ key, label }) => (
                        <button key={key} onClick={() => setActiveTab(key)} style={{
                            padding: "8px 20px", borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: "pointer",
                            whiteSpace: "nowrap", flexShrink: 0, border: "1px solid",
                            background:   activeTab === key ? "var(--color-primary)" : "var(--btn-secondary)",
                            color:        activeTab === key ? "#fff"                 : "var(--text-secondary)",
                            borderColor:  activeTab === key ? "var(--color-primary)" : "var(--border-color)",
                        }}>
                            {label}
                        </button>
                    ))}
                </div>

                {/* Analytics */}
                {activeTab === "analytics" && <Analytics />}

                {/* Orders List */}
                {activeTab === "orders" && (
                    <>
                        {/* Toolbar */}
                        <Card>
                            <div className="ord-toolbar">
                                <div>
                                    <h2 style={{ margin: 0, fontWeight: 600, color: "var(--color-primary)" }}>Orders List</h2>
                                    {!ordersLoading && (
                                        <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--text-muted)" }}>{totalCount} total orders</p>
                                    )}
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                    <div className="ord-filters">
                                        {STATUS_FILTERS.map(f => (
                                            <button key={f} onClick={() => { setStatusFilter(f); setPage(1); }} style={{
                                                padding: "4px 12px", borderRadius: 20, fontSize: 11, cursor: "pointer",
                                                textTransform: "capitalize", whiteSpace: "nowrap", border: "1px solid",
                                                background:  statusFilter === f ? "var(--color-primary)"  : "var(--btn-secondary)",
                                                color:       statusFilter === f ? "#fff"                  : "var(--text-secondary)",
                                                borderColor: statusFilter === f ? "var(--color-primary)"  : "var(--border-color)",
                                            }}>
                                                {f.replace(/_/g, " ")}
                                            </button>
                                        ))}
                                    </div>
                                    <input className="input ord-search"
                                        placeholder="Search invoice, order ID…"
                                        value={search}
                                        onChange={e => { setSearch(e.target.value); setPage(1); }} />
                                </div>
                            </div>
                        </Card>

                        {ordersError ? (
                            <Err msg={ordersErr?.data?.message ?? "Failed to load orders"} onRetry={refetchOrders} />
                        ) : ordersLoading ? (
                            <div style={{ textAlign: "center", padding: 40 }}>
                                <Spinner size={28} />
                                <p style={{ color: "var(--text-muted)", marginTop: 12, fontSize: 13 }}>Loading orders…</p>
                            </div>
                        ) : orders.length === 0 ? (
                            <Card>
                                <p style={{ textAlign: "center", padding: 32, color: "var(--text-muted)" }}>No orders found.</p>
                            </Card>
                        ) : (
                            <>
                                {/* Desktop Table */}
                                <div className="ord-table-wrap">
                                    <Card>
                                        <table className="table">
                                            <thead>
                                                <tr>
                                                    {["Invoice / Order ID", "Customer", "Items", "Date", "Amount", "Status", "Refund", "Action"].map(c => (
                                                        <th key={c} style={{ color: "#fff" }}>{c}</th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {orders.map(o => (
                                                    <tr key={o._id}>
                                                        <td>
                                                            <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "var(--text-primary)" }}>{o.invoiceNumber}</p>
                                                            <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>{o.orderId}</p>
                                                        </td>
                                                        <td>
                                                            <p style={{ margin: 0, fontSize: 13, color: "var(--text-primary)" }}>{o.user?.name}</p>
                                                            <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>{o.user?.email}</p>
                                                            <p style={{ margin: 0, fontSize: 11, color: "var(--text-muted)" }}>{o.user?.phone}</p>
                                                        </td>
                                                        <td>
                                                            <div style={{ display: "flex", gap: 4 }}>
                                                                {o.items?.slice(0, 2).map(item => (
                                                                    <div key={item._id} style={{ position: "relative" }}>
                                                                        <img src={item.imageUrl} alt={item.productName}
                                                                            title={`${item.productName} (${item.size}/${item.colour})`}
                                                                            onError={e => { e.target.style.display = "none"; }}
                                                                            style={{ width: 36, height: 36, borderRadius: 4, objectFit: "cover", border: "1px solid var(--border-color)" }} />
                                                                        {item.itemStatus === "cancelled" && (
                                                                            <div style={{ position: "absolute", inset: 0, borderRadius: 4, background: "rgba(239,68,68,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                                                                <span style={{ fontSize: 8, color: "#fff", fontWeight: 700 }}>✕</span>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                ))}
                                                                {o.items?.length > 2 && (
                                                                    <span className="surface-light" style={{ width: 36, height: 36, borderRadius: 4, border: "1px solid var(--border-color)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "var(--text-muted)" }}>
                                                                        +{o.items.length - 2}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <p style={{ margin: "3px 0 0", fontSize: 10, color: "var(--text-muted)" }}>
                                                                {o.items?.length} item{o.items?.length !== 1 ? "s" : ""}
                                                            </p>
                                                        </td>
                                                        <td>
                                                            <p style={{ margin: 0, fontSize: 12, color: "var(--text-primary)" }}>{fmt(o.createdAt)}</p>
                                                            {o.expectedDeliveryAt && !o.deliveredAt && (
                                                                <p style={{ margin: 0, fontSize: 10, color: "#f59e0b" }}>Exp: {fmt(o.expectedDeliveryAt)}</p>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "var(--color-primary)" }}>₹{(o.totalAmount ?? 0).toLocaleString()}</p>
                                                            {o.discountAmount > 0 && <p style={{ margin: 0, fontSize: 10, color: "#10b981" }}>−₹{o.discountAmount} off</p>}
                                                            <p style={{ margin: 0, fontSize: 10, color: "var(--text-muted)" }}>{o.shippingCharge === 0 ? "Free ship" : `+₹${o.shippingCharge}`}</p>
                                                        </td>
                                                        <td>
                                                            <Badge label={o.status} />
                                                            {o.cancellationReason && (
                                                                <p style={{ margin: "3px 0 0", fontSize: 10, color: "var(--text-muted)" }} title={o.cancellationReason}>
                                                                    {o.cancellationReason.slice(0, 20)}{o.cancellationReason.length > 20 ? "…" : ""}
                                                                </p>
                                                            )}
                                                        </td>
                                                        <td>
                                                            {o.refundStatus && o.refundStatus !== "not_applicable"
                                                                ? <Badge label={o.refundStatus} />
                                                                : <span style={{ fontSize: 11, color: "var(--text-muted)" }}>—</span>
                                                            }
                                                        </td>
                                                        <td>
                                                            <button className="btn-secondary"
                                                                onClick={() => setDrawerOrderId(o._id)}
                                                                style={{ padding: "4px 14px", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>
                                                                View
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </Card>
                                </div>

                                {/* Mobile Cards */}
                                <div className="ord-cards-wrap">
                                    {orders.map(o => (
                                        <OrderCard key={o._id} o={o} onView={setDrawerOrderId} />
                                    ))}
                                </div>

                                {/* Pagination */}
                                {totalPages > 1 && (
                                    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 4 }}>
                                        <button className="btn-secondary" disabled={page === 1}
                                            onClick={() => setPage(p => p - 1)}
                                            style={{ padding: "6px 16px", borderRadius: 6, cursor: "pointer", opacity: page === 1 ? 0.4 : 1 }}>
                                            ← Prev
                                        </button>
                                        <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{page} / {totalPages}</span>
                                        <button className="btn-secondary" disabled={page === totalPages}
                                            onClick={() => setPage(p => p + 1)}
                                            style={{ padding: "6px 16px", borderRadius: 6, cursor: "pointer", opacity: page === totalPages ? 0.4 : 1 }}>
                                            Next →
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </>
                )}
            </div>

            {drawerOrderId && (
                <Drawer orderId={drawerOrderId} onClose={() => setDrawerOrderId(null)} />
            )}
        </>
    );
};

export default Orders;
