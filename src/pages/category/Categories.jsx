// // import { useState } from "react";
// // import {
// //   useAdminGetAllCategoriesQuery,
// //   useDeleteCategoryMutation,
// // } from "../../features/category/categoryApiSlice.js"
// // import CategoryModal from "./Categorymodal"

// // // ─── Helpers ──────────────────────────────────────────────────────────────────

// // const Badge = ({ active }) => (
// //   <span className={`text-xs font-bold px-3 py-1 rounded-full ${
// //     active ? "bg-teal-100 text-teal-700" : "bg-gray-100 text-gray-400"
// //   }`}>
// //     {active ? "Active" : "Inactive"}
// //   </span>
// // );

// // // ─── Categories Page ──────────────────────────────────────────────────────────

// // const Categories = () => {
// //   const [modal, setModal]       = useState(null);   // null | "create" | "edit" | "delete"
// //   const [selected, setSelected] = useState(null);
// //   const [search, setSearch]     = useState("");
// //   const [filterParent, setFilterParent] = useState("all");  // "all" | "top" | "sub"
// //   const [toast, setToast]       = useState("");

// //   const { data: res, isLoading, isError } = useAdminGetAllCategoriesQuery();
// //   const [deleteCategory, { isLoading: toggling }] = useDeleteCategoryMutation();

// //   const categories = res?.data?.categories || [];

// //   // Derived stats
// //   const topLevel   = categories.filter((c) => !c.parent);
// //   const subLevel   = categories.filter((c) => !!c.parent);
// //   const activeCount = categories.filter((c) => c.isActive).length;

// //   const showToast = (msg) => {
// //     setToast(msg);
// //     setTimeout(() => setToast(""), 3000);
// //   };

// //   const closeModal = () => { setModal(null); setSelected(null); };

// //   const handleToggle = async (cat) => {
// //     try {
// //       const res = await deleteCategory(cat._id).unwrap();
// //       showToast(res.message || "Status updated");
// //     } catch (e) {
// //       showToast(e?.data?.message || "Error updating status");
// //     }
// //   };

// //   // Filter + search
// //   const filtered = categories
// //     .filter((c) => {
// //       if (filterParent === "top") return !c.parent;
// //       if (filterParent === "sub") return !!c.parent;
// //       return true;
// //     })
// //     .filter((c) =>
// //       c.name.toLowerCase().includes(search.toLowerCase()) ||
// //       (c.slug || "").toLowerCase().includes(search.toLowerCase())
// //     );

// //   // Group: top-level first, then subs indented under their parent
// //   const grouped = [];
// //   const topCats = filtered.filter((c) => !c.parent);
// //   const subCats = filtered.filter((c) => !!c.parent);

// //   topCats.forEach((top) => {
// //     grouped.push({ ...top, _isTop: true });
// //     subCats
// //       .filter((s) => s.parent === top.name)
// //       .forEach((sub) => grouped.push({ ...sub, _isTop: false }));
// //   });
// //   // Orphaned subs (parent filtered out or not found)
// //   const orphans = subCats.filter(
// //     (s) => !topCats.find((t) => t.name === s.parent)
// //   );
// //   orphans.forEach((o) => grouped.push({ ...o, _isTop: false }));

// //   return (
// //     <div className="p-6 bg-gray-50 min-h-screen">

// //       {/* Toast */}
// //       {toast && (
// //         <div className="fixed top-5 right-5 z-50 bg-gray-800 text-white text-sm font-semibold px-5 py-3 rounded-xl shadow-lg transition">
// //           {toast}
// //         </div>
// //       )}

// //       {/* Stat cards */}
// //       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
// //         {[
// //           { label: "Total",       value: categories.length, color: "text-gray-800" },
// //           { label: "Active",      value: activeCount,       color: "text-teal-600" },
// //           { label: "Top-level",   value: topLevel.length,   color: "text-blue-600" },
// //           { label: "Sub-categories", value: subLevel.length, color: "text-purple-600" },
// //         ].map(({ label, value, color }) => (
// //           <div key={label} className="bg-white rounded-xl border border-gray-200 p-5">
// //             <p className="text-xs text-gray-400 font-semibold mb-1 uppercase tracking-wide">{label}</p>
// //             <p className={`text-2xl font-bold ${color}`}>{isLoading ? "—" : value}</p>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Toolbar */}
// //       <div className="bg-white rounded-xl border border-gray-200 px-5 py-4 mb-5 flex flex-wrap items-center justify-between gap-3">
// //         <h2 className="text-sm font-bold text-gray-700">Categories</h2>
// //         <div className="flex flex-wrap items-center gap-3">
// //           <input
// //             type="text"
// //             placeholder="Search by name or slug..."
// //             value={search}
// //             onChange={(e) => setSearch(e.target.value)}
// //             className="px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-pink-400 w-52"
// //           />
// //           <select
// //             value={filterParent}
// //             onChange={(e) => setFilterParent(e.target.value)}
// //             className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white outline-none focus:border-pink-400"
// //           >
// //             <option value="all">All Types</option>
// //             <option value="top">Top-level only</option>
// //             <option value="sub">Sub-categories only</option>
// //           </select>
// //           <button
// //             type="button"
// //             onClick={() => setModal("create")}
// //             className="px-4 py-2 bg-pink-500 text-white text-sm font-bold rounded-lg hover:bg-pink-600 transition"
// //           >
// //             + Add Category
// //           </button>
// //         </div>
// //       </div>

// //       {/* Table */}
// //       <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
// //         {isLoading ? (
// //           <div className="text-center py-16 text-gray-400 text-sm">Loading categories...</div>
// //         ) : isError ? (
// //           <div className="text-center py-16 text-red-400 text-sm">Failed to load categories.</div>
// //         ) : (
// //           <div className="overflow-x-auto">
// //             <table className="w-full text-sm">
// //               <thead>
// //                 <tr className="bg-gray-50 border-b border-gray-100">
// //                   {["", "Name", "Slug", "Parent", "Sort", "Status", "Actions"].map((h) => (
// //                     <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
// //                   ))}
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {grouped.length === 0 ? (
// //                   <tr>
// //                     <td colSpan={7} className="text-center py-12 text-gray-400 text-sm">
// //                       No categories found
// //                     </td>
// //                   </tr>
// //                 ) : (
// //                   grouped.map((cat) => (
// //                     <tr
// //                       key={cat._id}
// //                       className={`border-b border-gray-50 hover:bg-gray-50 transition ${
// //                         !cat._isTop ? "bg-gray-50/40" : ""
// //                       }`}
// //                     >
// //                       {/* Thumbnail */}
// //                       <td className="px-4 py-3 w-12">
// //                         {cat.thumbnail ? (
// //                           <img
// //                             src={cat.thumbnail}
// //                             alt={cat.name}
// //                             className="w-10 h-10 object-cover rounded-lg border border-gray-100"
// //                           />
// //                         ) : (
// //                           <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-base">
// //                             🗂️
// //                           </div>
// //                         )}
// //                       </td>

// //                       {/* Name */}
// //                       <td className="px-4 py-3">
// //                         <div className="flex items-center gap-2">
// //                           {!cat._isTop && (
// //                             <span className="text-gray-300 text-base select-none">└</span>
// //                           )}
// //                           <div>
// //                             <p className={`font-semibold text-xs ${cat._isTop ? "text-gray-800" : "text-gray-600"}`}>
// //                               {cat.name}
// //                             </p>
// //                           </div>
// //                         </div>
// //                       </td>

// //                       {/* Slug */}
// //                       <td className="px-4 py-3">
// //                         <span className="font-mono text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
// //                           {cat.slug}
// //                         </span>
// //                       </td>

// //                       {/* Parent */}
// //                       <td className="px-4 py-3 text-xs text-gray-500">
// //                         {cat.parent || <span className="text-gray-300">—</span>}
// //                       </td>

// //                       {/* Sort */}
// //                       <td className="px-4 py-3 text-xs text-gray-400 text-center">
// //                         {cat.sortOrder}
// //                       </td>

// //                       {/* Status */}
// //                       <td className="px-4 py-3">
// //                         <Badge active={cat.isActive} />
// //                       </td>

// //                       {/* Actions */}
// //                       <td className="px-4 py-3">
// //                         <div className="flex gap-2">
// //                           <button
// //                             type="button"
// //                             onClick={() => { setSelected(cat); setModal("edit"); }}
// //                             className="px-3 py-1 text-xs font-semibold text-gray-700 border border-gray-200 rounded-md hover:bg-gray-50 transition"
// //                           >
// //                             Edit
// //                           </button>
// //                           <button
// //                             type="button"
// //                             disabled={toggling}
// //                             onClick={() => handleToggle(cat)}
// //                             className={`px-3 py-1 text-xs font-semibold rounded-md transition disabled:opacity-50 ${
// //                               cat.isActive
// //                                 ? "border border-red-100 bg-red-50 text-red-500 hover:bg-red-100"
// //                                 : "border border-teal-100 bg-teal-50 text-teal-600 hover:bg-teal-100"
// //                             }`}
// //                           >
// //                             {cat.isActive ? "Deactivate" : "Activate"}
// //                           </button>
// //                         </div>
// //                       </td>
// //                     </tr>
// //                   ))
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>
// //         )}
// //       </div>

// //       {/* Modals */}
// //       {modal === "create" && (
// //         <CategoryModal close={closeModal} />
// //       )}

// //       {modal === "edit" && selected && (
// //         <CategoryModal close={closeModal} category={selected} />
// //       )}

// //     </div>
// //   );
// // };

// // export default Categories;

// import { useState } from "react";
// import {
//   useAdminGetAllCategoriesQuery,
//   useDeleteCategoryMutation,
// } from "../../features/category/categoryApiSlice.js";
// import CategoryModal from "./Categorymodal";
// import "../../styles/theme.css";

// // ─── Badge ────────────────────────────────────────────────────────────────────
// const Badge = ({ active }) => (
//   <span style={{
//     fontSize: 11, fontWeight: 700, padding: "3px 12px", borderRadius: 20,
//     background: active ? "rgba(16,185,129,0.15)" : "rgba(138,138,138,0.15)",
//     color: active ? "#10b981" : "var(--text-muted)",
//     border: `1px solid ${active ? "#10b98144" : "var(--border-color)"}`,
//     textTransform: "uppercase", letterSpacing: "0.05em",
//   }}>
//     {active ? "Active" : "Inactive"}
//   </span>
// );

// // ─── Categories Page ──────────────────────────────────────────────────────────
// const Categories = () => {
//   const [modal, setModal] = useState(null);
//   const [selected, setSelected] = useState(null);
//   const [search, setSearch] = useState("");
//   const [filterParent, setFilterParent] = useState("all");
//   const [toast, setToast] = useState("");

//   const { data: res, isLoading, isError } = useAdminGetAllCategoriesQuery();
//   const [deleteCategory, { isLoading: toggling }] = useDeleteCategoryMutation();

//   const categories = res?.data?.categories || [];
//   const topLevel = categories.filter((c) => !c.parent);
//   const subLevel = categories.filter((c) => !!c.parent);
//   const activeCount = categories.filter((c) => c.isActive).length;

//   const showToast = (msg) => {
//     setToast(msg);
//     setTimeout(() => setToast(""), 3000);
//   };

//   const closeModal = () => { setModal(null); setSelected(null); };

//   const handleToggle = async (cat) => {
//     try {
//       const r = await deleteCategory(cat._id).unwrap();
//       showToast(r.message || "Status updated");
//     } catch (e) {
//       showToast(e?.data?.message || "Error updating status");
//     }
//   };

//   // Filter + search
//   const filtered = categories
//     .filter((c) => {
//       if (filterParent === "top") return !c.parent;
//       if (filterParent === "sub") return !!c.parent;
//       return true;
//     })
//     .filter((c) =>
//       c.name.toLowerCase().includes(search.toLowerCase()) ||
//       (c.slug || "").toLowerCase().includes(search.toLowerCase())
//     );

//   // Group: top-level first, then subs under their parent
//   const grouped = [];
//   const topCats = filtered.filter((c) => !c.parent);
//   const subCats = filtered.filter((c) => !!c.parent);
//   topCats.forEach((top) => {
//     grouped.push({ ...top, _isTop: true });
//     subCats
//       .filter((s) => s.parent === top.name)
//       .forEach((sub) => grouped.push({ ...sub, _isTop: false }));
//   });
//   const orphans = subCats.filter((s) => !topCats.find((t) => t.name === s.parent));
//   orphans.forEach((o) => grouped.push({ ...o, _isTop: false }));

//   return (
//     <div style={{ padding: 24, background: "var(--bg-main)", minHeight: "100vh" }}>

//       {/* Toast */}
//       {toast && (
//         <div style={{
//           position: "fixed", top: 20, right: 20, zIndex: 50,
//           background: "var(--bg-surface)", color: "var(--text-primary)",
//           border: "1px solid var(--border-color)", borderRadius: 10,
//           padding: "12px 20px", fontSize: 13, fontWeight: 600,
//           boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
//         }}>
//           {toast}
//         </div>
//       )}

//       {/* Stat Cards */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
//         {[
//           { label: "Total", value: categories.length, color: "var(--text-primary)" },
//           { label: "Active", value: activeCount, color: "#10b981" },
//           { label: "Top-level", value: topLevel.length, color: "#3b82f6" },
//           { label: "Sub-categories", value: subLevel.length, color: "var(--color-primary)" },
//         ].map(({ label, value, color }) => (
//           <div key={label} className="surface" style={{ borderRadius: 10, padding: 20 }}>
//             <p style={{ margin: "0 0 6px", fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>
//               {label}
//             </p>
//             <p style={{ margin: 0, fontSize: 28, fontWeight: 700, color }}>
//               {isLoading ? "—" : value}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* Toolbar */}
//       <div className="surface" style={{ borderRadius: 10, padding: "14px 20px", marginBottom: 20, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
//         <h2 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "var(--text-primary)" }}>
//           Categories
//         </h2>
//         <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
//           <input
//             className="input"
//             type="text"
//             placeholder="Search by name or slug..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             style={{ width: 210, fontSize: 13 }}
//           />
//           <select
//             className="input"
//             value={filterParent}
//             onChange={(e) => setFilterParent(e.target.value)}
//             style={{ fontSize: 13 }}
//           >
//             <option value="all">All Types</option>
//             <option value="top">Top-level only</option>
//             <option value="sub">Sub-categories only</option>
//           </select>
//           <button
//             className="btn-primary"
//             type="button"
//             onClick={() => setModal("create")}
//             style={{ fontSize: 13, fontWeight: 700 }}
//           >
//             + Add Category
//           </button>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="surface" style={{ borderRadius: 10, overflow: "hidden" }}>
//         {isLoading ? (
//           <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)", fontSize: 13 }}>
//             Loading categories...
//           </div>
//         ) : isError ? (
//           <div style={{ textAlign: "center", padding: "60px 0", color: "#ef4444", fontSize: 13 }}>
//             Failed to load categories.
//           </div>
//         ) : (
//           <div style={{ overflowX: "auto" }}>
//             <table className="table">
//               <thead>
//                 <tr>
//                   {["", "Name", "Slug", "Parent", "Sort", "Status", "Actions"].map((h) => (
//                     <th key={h}>{h}</th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 {grouped.length === 0 ? (
//                   <tr>
//                     <td colSpan={7} style={{ textAlign: "center", padding: 48, color: "var(--text-muted)" }}>
//                       No categories found
//                     </td>
//                   </tr>
//                 ) : (
//                   grouped.map((cat) => (
//                     <tr
//                       key={cat._id}
//                       style={{ background: !cat._isTop ? "var(--bg-surface-light)" : undefined }}
//                     >
//                       {/* Thumbnail */}
//                       <td style={{ width: 48 }}>
//                         {cat.thumbnail ? (
//                           <img
//                             src={cat.thumbnail}
//                             alt={cat.name}
//                             style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 8, border: "1px solid var(--border-color)" }}
//                           />
//                         ) : (
//                           <div style={{
//                             width: 40, height: 40, borderRadius: 8,
//                             background: "var(--bg-surface-light)",
//                             border: "1px solid var(--border-color)",
//                             display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
//                           }}>

//                           </div>
//                         )}
//                       </td>

//                       {/* Name */}
//                       <td>
//                         <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
//                           {!cat._isTop && (
//                             <span style={{ color: "var(--text-muted)", fontSize: 16 }}>└</span>
//                           )}
//                           <span style={{
//                             fontSize: 13, fontWeight: 600,
//                             color: cat._isTop ? "var(--text-primary)" : "var(--text-secondary)",
//                           }}>
//                             {cat.name}
//                           </span>
//                         </div>
//                       </td>

//                       {/* Slug */}
//                       <td>
//                         <span style={{
//                           fontFamily: "monospace", fontSize: 11,
//                           color: "var(--text-muted)", background: "var(--bg-surface-light)",
//                           border: "1px solid var(--border-color)", padding: "2px 8px", borderRadius: 4,
//                         }}>
//                           {cat.slug}
//                         </span>
//                       </td>

//                       {/* Parent */}
//                       <td style={{ fontSize: 12, color: "var(--text-muted)" }}>
//                         {cat.parent || <span style={{ color: "var(--border-light)" }}>—</span>}
//                       </td>

//                       {/* Sort */}
//                       <td style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center" }}>
//                         {cat.sortOrder}
//                       </td>

//                       {/* Status */}
//                       <td><Badge active={cat.isActive} /></td>

//                       {/* Actions */}
//                       <td>
//                         <div style={{ display: "flex", gap: 8 }}>
//                           <button
//                             className="btn-secondary"
//                             type="button"
//                             onClick={() => { setSelected(cat); setModal("edit"); }}
//                             style={{ padding: "4px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}
//                           >
//                             Edit
//                           </button>
//                           <button
//                             type="button"
//                             disabled={toggling}
//                             onClick={() => handleToggle(cat)}
//                             style={{
//                               padding: "4px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600,
//                               cursor: "pointer", border: "1px solid",
//                               background: cat.isActive ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
//                               color: cat.isActive ? "#ef4444" : "#10b981",
//                               borderColor: cat.isActive ? "#ef444444" : "#10b98144",
//                               opacity: toggling ? 0.6 : 1,
//                             }}
//                           >
//                             {cat.isActive ? "Deactivate" : "Activate"}
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* Modals */}
//       {modal === "create" && <CategoryModal close={closeModal} />}
//       {modal === "edit" && selected && <CategoryModal close={closeModal} category={selected} />}

//     </div>
//   );
// };

// export default Categories;

import { useState } from "react";
import {
  useAdminGetAllCategoriesQuery,
  useDeleteCategoryMutation,
} from "../../features/category/categoryApiSlice.js";
import CategoryModal from "./Categorymodal";
import "../../styles/theme.css";

const Badge = ({ active }) => (
  <span className={`text-[11px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wide border ${active
      ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
      : "bg-gray-500/15 text-gray-400 border-gray-500/30"
    }`}>
    {active ? "Active" : "Inactive"}
  </span>
);

const Categories = () => {
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [filterParent, setFilterParent] = useState("all");
  const [toast, setToast] = useState("");

  const { data: res, isLoading, isError } = useAdminGetAllCategoriesQuery();
  const [deleteCategory, { isLoading: toggling }] = useDeleteCategoryMutation();

  const categories = res?.data?.categories || [];
  const topLevel = categories.filter((c) => !c.parent);
  const subLevel = categories.filter((c) => !!c.parent);
  const activeCount = categories.filter((c) => c.isActive).length;

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };
  const closeModal = () => { setModal(null); setSelected(null); };

  const handleToggle = async (cat) => {
    try {
      const r = await deleteCategory(cat._id).unwrap();
      showToast(r.message || "Status updated");
    } catch (e) {
      showToast(e?.data?.message || "Error updating status");
    }
  };

  const filtered = categories
    .filter((c) => {
      if (filterParent === "top") return !c.parent;
      if (filterParent === "sub") return !!c.parent;
      return true;
    })
    .filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      (c.slug || "").toLowerCase().includes(search.toLowerCase())
    );

  // Grouped: top-level first, subs indented under their parent
  const grouped = [];
  const topCats = filtered.filter((c) => !c.parent);
  const subCats = filtered.filter((c) => !!c.parent);
  topCats.forEach((top) => {
    grouped.push({ ...top, _isTop: true });
    subCats
      .filter((s) => s.parent === top.name)
      .forEach((sub) => grouped.push({ ...sub, _isTop: false }));
  });
  const orphans = subCats.filter((s) => !topCats.find((t) => t.name === s.parent));
  orphans.forEach((o) => grouped.push({ ...o, _isTop: false }));

  const Thumb = ({ cat, serial }) =>
    cat.thumbnail ? (
      <img src={cat.thumbnail} alt={cat.name}
        className="w-10 h-10 object-cover rounded-lg border border-[var(--border-color)] flex-shrink-0" />
    ) : (
      <div className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center text-xs font-bold bg-[var(--bg-surface-light)] border border-[var(--border-color)] text-[var(--text-muted)]">
        {serial}
      </div>
    );

  return (
    <div className="p-4 md:p-6 min-h-screen bg-[var(--bg-main)]">

      {/* Toast */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-color)] rounded-xl px-5 py-3 text-sm font-semibold shadow-2xl">
          {toast}
        </div>
      )}

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
        {[
          { label: "Total", value: categories.length, color: "text-[var(--text-primary)]" },
          { label: "Active", value: activeCount, color: "text-emerald-500" },
          { label: "Top-level", value: topLevel.length, color: "text-blue-500" },
          { label: "Sub-categories", value: subLevel.length, color: "text-[var(--color-primary)]" },
        ].map(({ label, value, color }) => (
          <div key={label} className="surface rounded-xl p-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1">{label}</p>
            <p className={`text-3xl font-bold ${color} m-0`}>{isLoading ? "—" : value}</p>
          </div>
        ))}
      </div>

      {/* ── Toolbar ── */}
      <div className="surface rounded-xl px-5 py-3.5 mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 flex-wrap">
        <h2 className="text-sm font-bold text-[var(--text-primary)] m-0">Categories</h2>
        <div className="flex flex-wrap items-center gap-2.5">
          <input
            className="input text-sm w-full sm:w-52"
            type="text"
            placeholder="Search name or slug..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="input text-sm"
            value={filterParent}
            onChange={(e) => setFilterParent(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="top">Top-level only</option>
            <option value="sub">Sub-categories only</option>
          </select>
          <button className="btn-primary text-sm font-bold whitespace-nowrap" type="button" onClick={() => setModal("create")}>
            + Add Category
          </button>
        </div>
      </div>

      {/* ── Content ── */}
      {isLoading ? (
        <div className="surface rounded-xl p-16 text-center text-sm text-[var(--text-muted)]">
          Loading categories...
        </div>
      ) : isError ? (
        <div className="surface rounded-xl p-16 text-center text-sm text-red-500">
          Failed to load categories.
        </div>
      ) : grouped.length === 0 ? (
        <div className="surface rounded-xl p-16 text-center text-sm text-[var(--text-muted)]">
          No categories found
        </div>
      ) : (
        <>
          {/* ════ DESKTOP TABLE ════ */}
          <div className="hidden md:block surface rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    {["S.No", "Name", "Slug", "Parent", "Sort", "Status", "Actions"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {grouped.map((cat, i) => (
                    <tr key={cat._id} className={!cat._isTop ? "bg-[var(--bg-surface-light)]" : ""}>

                      {/* S.No / Thumb */}
                      <td className="w-12">
                        <Thumb cat={cat} serial={i + 1} />
                      </td>

                      {/* Name */}
                      <td>
                        <div className="flex items-center gap-1.5">
                          {!cat._isTop && <span className="text-[var(--text-muted)] text-base">└</span>}
                          <span className={`text-[13px] font-semibold ${cat._isTop ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"}`}>
                            {cat.name}
                          </span>
                        </div>
                      </td>

                      {/* Slug */}
                      <td>
                        <span className="font-mono text-[11px] text-[var(--text-muted)] bg-[var(--bg-surface-light)] border border-[var(--border-color)] px-2 py-0.5 rounded">
                          {cat.slug}
                        </span>
                      </td>

                      {/* Parent */}
                      <td className="text-xs text-[var(--text-muted)]">
                        {cat.parent || <span className="text-[var(--border-light)]">—</span>}
                      </td>

                      {/* Sort */}
                      <td className="text-xs text-[var(--text-muted)] text-center">{cat.sortOrder}</td>

                      {/* Status */}
                      <td><Badge active={cat.isActive} /></td>

                      {/* Actions */}
                      <td>
                        <div className="flex gap-2">
                          <button className="btn-secondary text-xs font-semibold px-3.5 py-1 rounded-md cursor-pointer"
                            type="button" onClick={() => { setSelected(cat); setModal("edit"); }}>
                            Edit
                          </button>
                          <button
                            type="button"
                            disabled={toggling}
                            onClick={() => handleToggle(cat)}
                            className={`text-xs font-semibold px-3.5 py-1 rounded-md cursor-pointer border transition-opacity ${toggling ? "opacity-50" : ""} ${cat.isActive
                                ? "bg-red-500/10 text-red-500 border-red-500/30"
                                : "bg-emerald-500/10 text-emerald-500 border-emerald-500/30"
                              }`}
                          >
                            {cat.isActive ? "Deactivate" : "Activate"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ════ MOBILE CARDS ════ */}
          <div className="flex flex-col gap-3 md:hidden">
            {grouped.map((cat, i) => (
              <div key={cat._id}
                className={`surface rounded-xl p-4 flex flex-col gap-3 ${!cat._isTop ? "border-l-4 border-l-[var(--color-primary)]" : ""}`}>

                {/* Top row */}
                <div className="flex items-start gap-3">
                  <Thumb cat={cat} serial={i + 1} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      {!cat._isTop && <span className="text-[var(--text-muted)]">└</span>}
                      <p className={`text-sm font-bold m-0 truncate ${cat._isTop ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"}`}>
                        {cat.name}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] bg-[var(--bg-surface-light)] border border-[var(--border-color)] px-2 py-0.5 rounded">
                      {cat.slug}
                    </span>
                  </div>
                  <Badge active={cat.isActive} />
                </div>

                {/* Meta grid */}
                <div className="grid grid-cols-3 gap-2 text-[11px]">
                  <div>
                    <p className="text-[var(--text-muted)] font-semibold uppercase tracking-wider mb-0.5">Parent</p>
                    <p className="text-[var(--text-primary)] font-medium m-0">{cat.parent || "—"}</p>
                  </div>
                  <div>
                    <p className="text-[var(--text-muted)] font-semibold uppercase tracking-wider mb-0.5">Sort</p>
                    <p className="text-[var(--text-primary)] font-medium m-0">{cat.sortOrder}</p>
                  </div>
                  <div>
                    <p className="text-[var(--text-muted)] font-semibold uppercase tracking-wider mb-0.5">Type</p>
                    <p className="text-[var(--text-primary)] font-medium m-0">{cat._isTop ? "Top-level" : "Sub"}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-1 border-t border-[var(--border-color)]">
                  <button className="btn-secondary flex-1 text-xs font-semibold py-2 rounded-lg cursor-pointer"
                    type="button" onClick={() => { setSelected(cat); setModal("edit"); }}>
                    Edit
                  </button>
                  <button
                    type="button"
                    disabled={toggling}
                    onClick={() => handleToggle(cat)}
                    className={`flex-1 text-xs font-semibold py-2 rounded-lg cursor-pointer border transition-opacity ${toggling ? "opacity-50" : ""} ${cat.isActive
                        ? "bg-red-500/10 text-red-500 border-red-500/30"
                        : "bg-emerald-500/10 text-emerald-500 border-emerald-500/30"
                      }`}
                  >
                    {cat.isActive ? "Deactivate" : "Activate"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Modals */}
      {modal === "create" && <CategoryModal close={closeModal} />}
      {modal === "edit" && selected && <CategoryModal close={closeModal} category={selected} />}

    </div>
  );
};

export default Categories;