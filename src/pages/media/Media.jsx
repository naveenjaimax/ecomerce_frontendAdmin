// import { useState, useMemo } from "react";
// import DataTable from "../../components/ui/DataTable";
// import {
//   useGetAllMediaQuery,
//   useDeleteMediaMutation,
// } from "../../features/media/mediaApiSlice";
// import UploadMediaModal from "../../components/media/UploadMediaModal";
// import ViewMediaModal from "../../components/media/ViewMediaModal";
// import ConfirmDeleteModal from "../../components/ui/ConfirmDeleteModal";

// import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
// import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
// import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
// import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
// import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
// import CollectionsOutlinedIcon from "@mui/icons-material/CollectionsOutlined";
// import FilterListIcon from "@mui/icons-material/FilterList";
// import SearchIcon from "@mui/icons-material/Search";
// import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";

// const LIMIT = 10;

// const Media = () => {
//   const [page, setPage] = useState(1);
//   const [showUpload, setShowUpload] = useState(false);
//   const [selectedEntity, setSelectedEntity] = useState(null);
//   const [deleteId, setDeleteId] = useState(null);
//   const [editMedia, setEditMedia] = useState(null);
//   const [filterType, setFilterType] = useState("all");
//   const [search, setSearch] = useState("");

//   const { data, isLoading } = useGetAllMediaQuery({ page, limit: LIMIT });
//   const [deleteMedia] = useDeleteMediaMutation();

//   const allItems = data?.data || [];
//   const total = data?.total || allItems.length;
//   const totalPages = data?.totalPages || Math.ceil(total / LIMIT) || 1;

//   // derive unique entity types from current data for filter dropdown
//   const entityTypes = useMemo(() => {
//     const types = [...new Set(allItems.map(i => i.entityType).filter(Boolean))];
//     return types.sort();
//   }, [allItems]);

//   // client-side filter + search on current page data
//   const filtered = allItems.filter(item => {
//     const matchType = filterType === "all" || item.entityType === filterType;
//     const matchSearch = !search ||
//       item.baseName?.toLowerCase().includes(search.toLowerCase()) ||
//       item.entityId?.toLowerCase().includes(search.toLowerCase()) ||
//       item.entityType?.toLowerCase().includes(search.toLowerCase());
//     return matchType && matchSearch;
//   });

//   // ── columns for desktop table ──
//   const columns = ["Preview", "Base Name", "Entity Type", "Entity ID", "Alt Text", "Images", "Actions"];
//   const rows = filtered.map(item => {
//     const primary = item.images?.find(img => img.isPrimary) || item.images?.[0];
//     const imgCount = item.images?.length || 0;
//     return [
//       primary?.url ? (
//         <img src={primary.url} alt={primary.altText}
//           className="w-12 h-12 object-cover rounded-lg border border-[var(--border-color)]" />
//       ) : (
//         <div className="w-12 h-12 rounded-lg bg-[var(--bg-surface-light)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-muted)]">
//           <ImageOutlinedIcon sx={{ fontSize: 20 }} />
//         </div>
//       ),
//       <span className="text-xs font-semibold text-[var(--text-primary)]">{item.baseName || "—"}</span>,
//       /* Entity Type */
//       <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] uppercase tracking-wide">
//         {item.entityType || "—"}
//       </span>,
//       /* Entity ID */
//       <span className="font-mono text-[11px] text-[var(--text-muted)] bg-[var(--bg-surface-light)] border border-[var(--border-color)] px-2 py-0.5 rounded max-w-[100px] truncate block">
//         {item.entityId || "—"}
//       </span>,
//       /* Alt */
//       <span className="text-xs text-[var(--text-muted)]">{primary?.altText || "—"}</span>,
//       /* Image count */
//       <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
//         <FolderOutlinedIcon sx={{ fontSize: 13 }} /> {imgCount}
//       </span>,
//       /* Actions */
//       <div className="flex gap-1.5">
//         <button className="btn-secondary text-xs px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1"
//           onClick={() => setSelectedEntity(item._id)}>
//           <VisibilityOutlinedIcon sx={{ fontSize: 12 }} /> View
//         </button>
//         <button className="btn-secondary text-xs px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1"
//           onClick={() => setEditMedia(item)}>
//           <EditOutlinedIcon sx={{ fontSize: 12 }} /> Edit
//         </button>
//         <button className="text-xs px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1 bg-red-500/10 text-red-400 border border-red-500/30"
//           onClick={() => setDeleteId(item._id)}>
//           <DeleteOutlineIcon sx={{ fontSize: 12 }} /> Del
//         </button>
//       </div>,
//     ];
//   });

//   if (isLoading) return (
//     <div className="flex items-center justify-center h-64">
//       <div className="w-8 h-8 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
//     </div>
//   );

//   return (
//     <div className="p-4 md:p-6 min-h-screen bg-[var(--bg-main)] flex flex-col gap-5">

//       {/* ── Header ── */}
//       <div className="surface rounded-xl px-5 py-4 flex flex-wrap items-center justify-between gap-3">
//         <div className="flex items-center gap-3">
//           <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center text-[var(--color-primary)]">
//             <CollectionsOutlinedIcon sx={{ fontSize: 20 }} />
//           </div>
//           <div>
//             <h2 className="text-sm font-bold text-[var(--text-primary)] m-0">Media Library</h2>
//             <p className="text-xs text-[var(--text-muted)] m-0">
//               {filtered.length} of {allItems.length} folder{allItems.length !== 1 ? "s" : ""}
//               {filterType !== "all" && ` · ${filterType}`}
//             </p>
//           </div>
//         </div>
//         <button onClick={() => setShowUpload(true)}
//           className="btn-primary flex items-center gap-2 text-sm font-bold cursor-pointer whitespace-nowrap">
//           <CloudUploadOutlinedIcon sx={{ fontSize: 17 }} /> Upload Media
//         </button>
//       </div>

//       {/* ── Filters ── */}
//       <div className="surface rounded-xl px-5 py-3.5 flex flex-wrap gap-3 items-center">

//         {/* Search */}
//         <div className="flex items-center gap-2 surface-light border border-[var(--border-color)] rounded-xl px-3 py-2 flex-1 min-w-[160px] max-w-xs">
//           <SearchIcon sx={{ fontSize: 16, color: "var(--text-muted)" }} />
//           <input
//             className="flex-1 bg-transparent text-sm text-[var(--text-primary)] outline-none border-none placeholder:text-[var(--text-muted)]"
//             placeholder="Search by name, type, ID..."
//             value={search}
//             onChange={e => { setSearch(e.target.value); setPage(1); }}
//           />
//         </div>

//         {/* Entity Type filter */}
//         <div className="flex items-center gap-2">
//           <FilterListIcon sx={{ fontSize: 15, color: "var(--text-muted)" }} />
//           <select
//             className="input text-sm cursor-pointer pr-3"
//             value={filterType}
//             onChange={e => { setFilterType(e.target.value); setPage(1); }}
//           >
//             <option value="all">All Types</option>
//             {entityTypes.map(type => (
//               <option key={type} value={type}>{type}</option>
//             ))}
//           </select>
//         </div>

//         {/* Entity type chips — quick filters */}
//         <div className="flex flex-wrap gap-2 ml-0 md:ml-2">
//           {["all", ...entityTypes].map(type => (
//             <button key={type}
//               onClick={() => { setFilterType(type); setPage(1); }}
//               className={`text-[11px] font-semibold px-3 py-1 rounded-full border cursor-pointer transition-all ${filterType === type
//                 ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
//                 : "bg-[var(--bg-surface-light)] text-[var(--text-muted)] border-[var(--border-color)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
//                 }`}>
//               {type === "all" ? "All" : type}
//               {type !== "all" && (
//                 <span className="ml-1 opacity-70">
//                   ({allItems.filter(i => i.entityType === type).length})
//                 </span>
//               )}
//             </button>
//           ))}
//         </div>

//         {/* Clear */}
//         {(search || filterType !== "all") && (
//           <button onClick={() => { setSearch(""); setFilterType("all"); setPage(1); }}
//             className="btn-secondary text-xs px-3 py-2 rounded-xl cursor-pointer text-[var(--text-muted)] ml-auto">
//             Clear ×
//           </button>
//         )}
//       </div>

//       {/* ── Content ── */}
//       {filtered.length === 0 ? (
//         <div className="surface rounded-xl flex flex-col items-center justify-center gap-3 py-20 text-[var(--text-muted)]">
//           <ImageOutlinedIcon sx={{ fontSize: 48, opacity: 0.3 }} />
//           <p className="text-sm m-0">{search || filterType !== "all" ? "No results match your filters" : "No media uploaded yet"}</p>
//           {!search && filterType === "all" && (
//             <button onClick={() => setShowUpload(true)} className="btn-primary text-sm font-bold cursor-pointer mt-1">
//               Upload your first media
//             </button>
//           )}
//         </div>
//       ) : (
//         <>
//           {/* ════ DESKTOP TABLE ════ */}
//           <div className="hidden md:block surface rounded-xl overflow-hidden">
//             <DataTable columns={columns} data={rows} />
//           </div>

//           {/* ════ MOBILE / TABLET CARDS ════ */}
//           <div className="flex flex-col gap-3 md:hidden">
//             {filtered.map(item => {
//               const primary = item.images?.find(img => img.isPrimary) || item.images?.[0];
//               const extraCount = (item.images?.length || 1) - 1;

//               return (
//                 <div key={item._id} className="surface rounded-xl p-4 flex flex-col gap-3">

//                   {/* Top row */}
//                   <div className="flex items-start gap-3">
//                     <div className="relative flex-shrink-0">
//                       {primary?.url ? (
//                         <img src={primary.url} alt={primary.altText}
//                           className="w-16 h-16 object-cover rounded-xl border border-[var(--border-color)]" />
//                       ) : (
//                         <div className="w-16 h-16 rounded-xl bg-[var(--bg-surface-light)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-muted)]">
//                           <ImageOutlinedIcon sx={{ fontSize: 24 }} />
//                         </div>
//                       )}
//                       {extraCount > 0 && (
//                         <span className="absolute -bottom-1.5 -right-1.5 bg-[var(--color-primary)] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
//                           +{extraCount}
//                         </span>
//                       )}
//                     </div>

//                     <div className="flex-1 min-w-0">
//                       <p className="text-sm font-bold text-[var(--text-primary)] m-0 truncate">{item.baseName || "—"}</p>
//                       <div className="flex flex-wrap gap-1.5 mt-1.5">
//                         {item.entityType && (
//                           <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] uppercase tracking-wide">
//                             {item.entityType}
//                           </span>
//                         )}
//                         {item.entityId && (
//                           <span className="font-mono text-[10px] text-[var(--text-muted)] bg-[var(--bg-surface-light)] border border-[var(--border-color)] px-2 py-0.5 rounded-full truncate max-w-[130px]">
//                             {item.entityId}
//                           </span>
//                         )}
//                         <span className="text-[10px] text-[var(--text-muted)] flex items-center gap-0.5">
//                           <FolderOutlinedIcon sx={{ fontSize: 11 }} />
//                           {item.images?.length || 0} images
//                         </span>
//                       </div>
//                       {primary?.altText && (
//                         <p className="text-[11px] text-[var(--text-muted)] m-0 mt-1 truncate">
//                           Alt: {primary.altText}
//                         </p>
//                       )}
//                     </div>
//                   </div>

//                   {/* Image strip */}
//                   {item.images?.length > 1 && (
//                     <div className="flex gap-1.5 overflow-x-auto pb-1">
//                       {item.images.slice(0, 6).map((img, i) => (
//                         <img key={i} src={img.url} alt={img.altText}
//                           className="w-10 h-10 object-cover rounded-lg flex-shrink-0 border border-[var(--border-color)]" />
//                       ))}
//                       {item.images.length > 6 && (
//                         <div className="w-10 h-10 rounded-lg flex-shrink-0 bg-[var(--bg-surface-light)] border border-[var(--border-color)] flex items-center justify-center text-[10px] font-bold text-[var(--text-muted)]">
//                           +{item.images.length - 6}
//                         </div>
//                       )}
//                     </div>
//                   )}

//                   {/* Actions */}
//                   <div className="flex gap-2 pt-1 border-t border-[var(--border-color)]">
//                     <button onClick={() => setSelectedEntity(item.entityId)}
//                       className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold btn-secondary text-[var(--text-secondary)] cursor-pointer">
//                       <VisibilityOutlinedIcon sx={{ fontSize: 14 }} /> View
//                     </button>
//                     <button onClick={() => setEditMedia(item)}
//                       className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold btn-secondary text-[var(--text-secondary)] cursor-pointer">
//                       <EditOutlinedIcon sx={{ fontSize: 14 }} /> Update
//                     </button>
//                     <button onClick={() => setDeleteId(item._id)}
//                       className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/30 cursor-pointer">
//                       <DeleteOutlineIcon sx={{ fontSize: 14 }} /> Delete
//                     </button>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* ════ PAGINATION ════ */}
//           {totalPages > 1 && (
//             <div className="surface rounded-xl px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
//               <span className="text-xs text-[var(--text-muted)]">
//                 Page {page} of {totalPages} · {total} total
//               </span>
//               <div className="flex items-center gap-1.5">
//                 <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
//                   className="btn-secondary px-3 py-1.5 rounded-lg text-xs cursor-pointer disabled:opacity-40">
//                   ← Prev
//                 </button>
//                 {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//                   const p = page <= 3 ? i + 1 : page - 2 + i;
//                   if (p < 1 || p > totalPages) return null;
//                   return (
//                     <button key={p} onClick={() => setPage(p)}
//                       className={`w-8 h-8 rounded-lg text-xs font-bold cursor-pointer border transition-all ${p === page
//                         ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
//                         : "btn-secondary text-[var(--text-secondary)]"
//                         }`}>
//                       {p}
//                     </button>
//                   );
//                 })}
//                 <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
//                   className="btn-secondary px-3 py-1.5 rounded-lg text-xs cursor-pointer disabled:opacity-40">
//                   Next →
//                 </button>
//               </div>
//             </div>
//           )}
//         </>
//       )}

//       {/* Modals */}
//       {(showUpload || editMedia) && (
//         <UploadMediaModal media={editMedia} close={() => { setShowUpload(false); setEditMedia(null); }} />
//       )}
//       {selectedEntity && (
//         <ViewMediaModal entityId={selectedEntity} close={() => setSelectedEntity(null)} />
//       )}
//       {deleteId && (
//         <ConfirmDeleteModal
//           title="Delete Media"
//           message="Are you sure you want to delete this media folder?"
//           confirmText="Delete"
//           onCancel={() => setDeleteId(null)}
//           onConfirm={async () => { await deleteMedia(deleteId).unwrap(); setDeleteId(null); }}
//         />
//       )}
//     </div>
//   );
// };

// export default Media;

import { useState, useMemo } from "react";
import "../../styles/theme.css";
import DataTable from "../../components/ui/DataTable";
import {
  useGetAllMediaQuery,
  useDeleteMediaMutation,
} from "../../features/media/mediaApiSlice";
import UploadMediaModal from "../../components/media/UploadMediaModal";
import ViewMediaModal from "../../components/media/ViewMediaModal";
import ConfirmDeleteModal from "../../components/ui/ConfirmDeleteModal";

import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import CollectionsOutlinedIcon from "@mui/icons-material/CollectionsOutlined";
import FilterListIcon from "@mui/icons-material/FilterList";
import SearchIcon from "@mui/icons-material/Search";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";

const LIMIT = 10;

const Media = () => {
  const [page, setPage] = useState(1);
  const [showUpload, setShowUpload] = useState(false);
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [editMedia, setEditMedia] = useState(null);
  const [filterType, setFilterType] = useState("all");
  const [search, setSearch] = useState("");

  const { data, isLoading } = useGetAllMediaQuery({ page, limit: LIMIT });
  const [deleteMedia] = useDeleteMediaMutation();

  // API: { success, message, data: { data: [...], pagination: { total, page, limit, totalPages } } }
  const allItems = data?.data?.data || [];
  const total = data?.data?.pagination?.total || allItems.length;
  const totalPages = data?.data?.pagination?.totalPages || Math.ceil(total / LIMIT) || 1;

  // derive unique entity types from current page data for filter dropdown
  const entityTypes = useMemo(() => {
    const types = [...new Set(allItems.map((i) => i.entityType).filter(Boolean))];
    return types.sort();
  }, [allItems]);

  // client-side filter + search on current page data
  const filtered = allItems.filter((item) => {
    const matchType = filterType === "all" || item.entityType === filterType;
    const matchSearch = !search ||
      item.baseName?.toLowerCase().includes(search.toLowerCase()) ||
      item.entityId?.toLowerCase().includes(search.toLowerCase()) ||
      item.entityType?.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  // ── columns for desktop table ──
  const columns = ["Preview", "Base Name", "Entity Type", "Entity ID", "Alt Text", "Images", "Actions"];
  const rows = filtered.map((item) => {
    const primary = item.images?.find((img) => img.isPrimary) || item.images?.[0];
    const imgCount = item.images?.length || 0;

    return [
      primary?.url ? (
        <img
          src={primary.url}
          alt={primary.altText}
          className="w-12 h-12 object-cover rounded-lg border border-[var(--border-color)]"
        />
      ) : (
        <div className="w-12 h-12 rounded-lg bg-[var(--bg-surface-light)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-muted)]">
          <ImageOutlinedIcon sx={{ fontSize: 20 }} />
        </div>
      ),

      <span className="text-xs font-semibold text-[var(--text-primary)]">
        {item.baseName || "—"}
      </span>,

      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] uppercase tracking-wide">
        {item.entityType || "—"}
      </span>,

      <span className="font-mono text-[11px] text-[var(--text-muted)] bg-[var(--bg-surface-light)] border border-[var(--border-color)] px-2 py-0.5 rounded max-w-[100px] truncate block">
        {item.entityId || "—"}
      </span>,

      <span className="text-xs text-[var(--text-muted)]">{primary?.altText || "—"}</span>,

      <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
        <FolderOutlinedIcon sx={{ fontSize: 13 }} /> {imgCount}
      </span>,

      <div className="flex gap-1.5">
        <button
          className="btn-secondary text-xs px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1"
          onClick={() => setSelectedEntity(item._id)}
        >
          <VisibilityOutlinedIcon sx={{ fontSize: 12 }} /> View
        </button>
        <button
          className="btn-secondary text-xs px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1"
          onClick={() => setEditMedia(item)}
        >
          <EditOutlinedIcon sx={{ fontSize: 12 }} /> Edit
        </button>
        <button
          className="text-xs px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1"
          style={{ background: "rgba(239,68,68,0.1)", color: "var(--status-cancelled)", border: "1px solid rgba(239,68,68,0.3)" }}
          onClick={() => setDeleteId(item._id)}
        >
          <DeleteOutlineIcon sx={{ fontSize: 12 }} /> Del
        </button>
      </div>,
    ];
  });

  if (isLoading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="p-4 md:p-6 min-h-screen bg-[var(--bg-main)] flex flex-col gap-5">

      {/* ── Header ── */}
      <div className="surface rounded-xl px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center text-[var(--color-primary)]">
            <CollectionsOutlinedIcon sx={{ fontSize: 20 }} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[var(--text-primary)] m-0">Media Library</h2>
            <p className="text-xs text-[var(--text-muted)] m-0">
              {filtered.length} of {allItems.length} folder{allItems.length !== 1 ? "s" : ""}
              {filterType !== "all" && ` · ${filterType}`}
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          className="btn-primary flex items-center gap-2 text-sm font-bold cursor-pointer whitespace-nowrap"
        >
          <CloudUploadOutlinedIcon sx={{ fontSize: 17 }} /> Upload Media
        </button>
      </div>

      {/* ── Filters ── */}
      <div className="surface rounded-xl px-5 py-3.5 flex flex-wrap gap-3 items-center">

        {/* Search */}
        <div className="flex items-center gap-2 surface-light border border-[var(--border-color)] rounded-xl px-3 py-2 flex-1 min-w-[160px] max-w-xs">
          <SearchIcon sx={{ fontSize: 16, color: "var(--text-muted)" }} />
          <input
            className="flex-1 bg-transparent text-sm text-[var(--text-primary)] outline-none border-none placeholder:text-[var(--text-muted)]"
            placeholder="Search by name, type, ID..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>

        {/* Entity Type filter */}
        <div className="flex items-center gap-2">
          <FilterListIcon sx={{ fontSize: 15, color: "var(--text-muted)" }} />
          <select
            className="input text-sm cursor-pointer pr-3"
            value={filterType}
            onChange={(e) => { setFilterType(e.target.value); setPage(1); }}
          >
            <option value="all">All Types</option>
            {entityTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Entity type chips */}
        <div className="flex flex-wrap gap-2 ml-0 md:ml-2">
          {["all", ...entityTypes].map((type) => (
            <button
              key={type}
              onClick={() => { setFilterType(type); setPage(1); }}
              className={`text-[11px] font-semibold px-3 py-1 rounded-full border cursor-pointer transition-all ${filterType === type
                  ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                  : "bg-[var(--bg-surface-light)] text-[var(--text-muted)] border-[var(--border-color)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                }`}
            >
              {type === "all" ? "All" : type}
              {type !== "all" && (
                <span className="ml-1 opacity-70">
                  ({allItems.filter((i) => i.entityType === type).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Clear */}
        {(search || filterType !== "all") && (
          <button
            onClick={() => { setSearch(""); setFilterType("all"); setPage(1); }}
            className="btn-secondary text-xs px-3 py-2 rounded-xl cursor-pointer text-[var(--text-muted)] ml-auto"
          >
            Clear ×
          </button>
        )}
      </div>

      {/* ── Content ── */}
      {filtered.length === 0 ? (
        <div className="surface rounded-xl flex flex-col items-center justify-center gap-3 py-20 text-[var(--text-muted)]">
          <ImageOutlinedIcon sx={{ fontSize: 48, opacity: 0.3 }} />
          <p className="text-sm m-0">
            {search || filterType !== "all" ? "No results match your filters" : "No media uploaded yet"}
          </p>
          {!search && filterType === "all" && (
            <button onClick={() => setShowUpload(true)} className="btn-primary text-sm font-bold cursor-pointer mt-1">
              Upload your first media
            </button>
          )}
        </div>
      ) : (
        <>
          {/* ════ DESKTOP TABLE ════ */}
          <div className="hidden md:block surface rounded-xl overflow-hidden">
            <DataTable columns={columns} data={rows} />
          </div>

          {/* ════ MOBILE CARDS ════ */}
          <div className="flex flex-col gap-3 md:hidden">
            {filtered.map((item) => {
              const primary = item.images?.find((img) => img.isPrimary) || item.images?.[0];
              const extraCount = (item.images?.length || 1) - 1;

              return (
                <div key={item._id} className="surface rounded-xl p-4 flex flex-col gap-3">

                  <div className="flex items-start gap-3">
                    <div className="relative flex-shrink-0">
                      {primary?.url ? (
                        <img
                          src={primary.url}
                          alt={primary.altText}
                          className="w-16 h-16 object-cover rounded-xl border border-[var(--border-color)]"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-xl bg-[var(--bg-surface-light)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-muted)]">
                          <ImageOutlinedIcon sx={{ fontSize: 24 }} />
                        </div>
                      )}
                      {extraCount > 0 && (
                        <span className="absolute -bottom-1.5 -right-1.5 bg-[var(--color-primary)] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                          +{extraCount}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[var(--text-primary)] m-0 truncate">
                        {item.baseName || "—"}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {item.entityType && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] uppercase tracking-wide">
                            {item.entityType}
                          </span>
                        )}
                        {item.entityId && (
                          <span className="font-mono text-[10px] text-[var(--text-muted)] bg-[var(--bg-surface-light)] border border-[var(--border-color)] px-2 py-0.5 rounded-full truncate max-w-[130px]">
                            {item.entityId}
                          </span>
                        )}
                        <span className="text-[10px] text-[var(--text-muted)] flex items-center gap-0.5">
                          <FolderOutlinedIcon sx={{ fontSize: 11 }} />
                          {item.images?.length || 0} images
                        </span>
                      </div>
                      {primary?.altText && (
                        <p className="text-[11px] text-[var(--text-muted)] m-0 mt-1 truncate">
                          Alt: {primary.altText}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Image strip */}
                  {item.images?.length > 1 && (
                    <div className="flex gap-1.5 overflow-x-auto pb-1">
                      {item.images.slice(0, 6).map((img, i) => (
                        <img
                          key={i}
                          src={img.url}
                          alt={img.altText}
                          className="w-10 h-10 object-cover rounded-lg flex-shrink-0 border border-[var(--border-color)]"
                        />
                      ))}
                      {item.images.length > 6 && (
                        <div className="w-10 h-10 rounded-lg flex-shrink-0 bg-[var(--bg-surface-light)] border border-[var(--border-color)] flex items-center justify-center text-[10px] font-bold text-[var(--text-muted)]">
                          +{item.images.length - 6}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-1 border-t border-[var(--border-color)]">
                    <button
                      onClick={() => setSelectedEntity(item._id)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold btn-secondary text-[var(--text-secondary)] cursor-pointer"
                    >
                      <VisibilityOutlinedIcon sx={{ fontSize: 14 }} /> View
                    </button>
                    <button
                      onClick={() => setEditMedia(item)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold btn-secondary text-[var(--text-secondary)] cursor-pointer"
                    >
                      <EditOutlinedIcon sx={{ fontSize: 14 }} /> Update
                    </button>
                    <button
                      onClick={() => setDeleteId(item._id)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                      style={{ background: "rgba(239,68,68,0.1)", color: "var(--status-cancelled)", border: "1px solid rgba(239,68,68,0.3)" }}
                    >
                      <DeleteOutlineIcon sx={{ fontSize: 14 }} /> Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ════ PAGINATION ════ */}
          {totalPages > 1 && (
            <div className="surface rounded-xl px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-[var(--text-muted)]">
                Page {page} of {totalPages} · {total} total
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="btn-secondary px-3 py-1.5 rounded-lg text-xs cursor-pointer disabled:opacity-40"
                >
                  ← Prev
                </button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const p = page <= 3 ? i + 1 : page - 2 + i;
                  if (p < 1 || p > totalPages) return null;
                  return (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-8 h-8 rounded-lg text-xs font-bold cursor-pointer border transition-all ${p === page
                          ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                          : "btn-secondary text-[var(--text-secondary)]"
                        }`}
                    >
                      {p}
                    </button>
                  );
                })}
                <button
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="btn-secondary px-3 py-1.5 rounded-lg text-xs cursor-pointer disabled:opacity-40"
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Modals */}
      {(showUpload || editMedia) && (
        <UploadMediaModal
          media={editMedia}
          close={() => { setShowUpload(false); setEditMedia(null); }}
        />
      )}
      {selectedEntity && (
        <ViewMediaModal entityId={selectedEntity} close={() => setSelectedEntity(null)} />
      )}
      {deleteId && (
        <ConfirmDeleteModal
          title="Delete Media"
          message="Are you sure you want to delete this media folder?"
          confirmText="Delete"
          onCancel={() => setDeleteId(null)}
          onConfirm={async () => { await deleteMedia(deleteId).unwrap(); setDeleteId(null); }}
        />
      )}
    </div>
  );
};

export default Media;