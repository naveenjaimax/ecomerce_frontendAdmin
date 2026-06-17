

// // // // import { useState } from "react";
// // // // import "../../styles/theme.css";
// // // // import {
// // // //   useAdminGetAllProductsQuery,
// // // //   useGetLowStockProductsQuery,
// // // //   useCreateProductMutation,
// // // //   useUpdateProductMutation,
// // // //   useDeleteProductMutation,
// // // //   useGetCategoriesQuery,
// // // //   useGetAllMediaQuery,
// // // //   useGetMediaByEntityQuery,
// // // // } from "../../features/products/Productapislice.js";


// // // // /* ════════════════════════════════════════════════════════
// // // //    RESPONSIVE LAYOUT — colors from theme.css only
// // // // ════════════════════════════════════════════════════════ */
// // // // const STYLES = `
// // // // @keyframes prd-pulse { 0%,100%{opacity:1}50%{opacity:0.4} }

// // // // .prd-page { padding: 24px; background: var(--bg-main); min-height: 100vh; display: flex; flex-direction: column; gap: 20px; }

// // // // .prd-stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
// // // // @media(min-width:768px){ .prd-stat-grid { grid-template-columns: repeat(4,1fr); } }

// // // // .prd-toolbar { border-radius:10px; padding:14px 20px; display:flex; flex-direction:column; gap:12px; }
// // // // @media(min-width:768px){ .prd-toolbar { flex-direction:row; align-items:center; justify-content:space-between; } }
// // // // .prd-toolbar-controls { display:flex; flex-wrap:wrap; align-items:center; gap:10px; }
// // // // .prd-search { width:100%; box-sizing:border-box; }
// // // // @media(min-width:768px){ .prd-search { width:220px; } }

// // // // .prd-table-wrap { display:none; overflow-x:auto; }
// // // // @media(min-width:768px){ .prd-table-wrap { display:block; } }

// // // // .prd-cards-wrap { display:flex; flex-direction:column; gap:12px; padding:12px; }
// // // // @media(min-width:768px){ .prd-cards-wrap { display:none; } }

// // // // .prd-card { border-radius:10px; padding:14px; display:flex; flex-direction:column; gap:12px; background:var(--bg-surface-light); border:1px solid var(--border-color); }
// // // // .prd-card-top { display:flex; align-items:flex-start; gap:12px; }
// // // // .prd-card-img { width:52px; height:52px; object-fit:cover; border-radius:8px; border:1px solid var(--border-color); flex-shrink:0; }
// // // // .prd-card-img-ph { width:52px; height:52px; border-radius:8px; flex-shrink:0; background:var(--bg-surface); border:1px solid var(--border-color); display:flex; align-items:center; justify-content:center; }
// // // // .prd-card-meta { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
// // // // .prd-card-meta-lbl { font-size:10px; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:var(--text-muted); margin-bottom:2px; }
// // // // .prd-card-meta-val { font-size:12px; color:var(--text-primary); }
// // // // .prd-card-actions { display:flex; gap:8px; padding-top:10px; border-top:1px solid var(--border-color); }
// // // // .prd-card-actions button { flex:1; padding:7px; border-radius:7px; font-size:12px; font-weight:600; cursor:pointer; }

// // // // .prd-stock-ok  { color:var(--status-delivered); font-weight:700; font-size:12px; }
// // // // .prd-stock-low { color:var(--status-pending);   font-weight:700; font-size:12px; }
// // // // .prd-stock-out { color:var(--status-cancelled); font-weight:700; font-size:12px; }

// // // // .prd-deactivate { background:rgba(239,68,68,0.1); color:var(--status-cancelled); border:1px solid rgba(239,68,68,0.3); }
// // // // .prd-activate   { background:rgba(16,185,129,0.1); color:var(--status-delivered); border:1px solid rgba(16,185,129,0.3); }

// // // // .prd-skeleton { height:14px; background:var(--bg-surface-light); border-radius:6px; animation:prd-pulse 1.5s ease-in-out infinite; }

// // // // .prd-pagination { display:flex; flex-direction:column; align-items:center; gap:10px; padding:14px 20px; border-top:1px solid var(--border-color); }
// // // // @media(min-width:640px){ .prd-pagination { flex-direction:row; justify-content:flex-end; } }

// // // // .prd-state { text-align:center; padding:60px 20px; font-size:13px; }
// // // // `;

// // // // /* ════════════════════════════════════════════════════════
// // // //    REUSABLE UI — all styled via theme.css variables
// // // // ════════════════════════════════════════════════════════ */

// // // // const FieldLabel = ({ children }) => (
// // // //   <label style={{
// // // //     display: "block", marginBottom: 5,
// // // //     fontSize: 11, fontWeight: 600,
// // // //     color: "var(--text-muted)",
// // // //     textTransform: "uppercase", letterSpacing: "0.07em",
// // // //   }}>
// // // //     {children}
// // // //   </label>
// // // // );

// // // // const FieldWrap = ({ label, children }) => (
// // // //   <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
// // // //     <FieldLabel>{label}</FieldLabel>
// // // //     {children}
// // // //   </div>
// // // // );

// // // // const ThemedInput = ({ value, onChange, placeholder, type = "text", ...rest }) => (
// // // //   <input
// // // //     type={type}
// // // //     value={value ?? ""}
// // // //     onChange={onChange}
// // // //     placeholder={placeholder}
// // // //     className="input"
// // // //     style={{ width: "100%", boxSizing: "border-box", fontSize: 13 }}
// // // //     {...rest}
// // // //   />
// // // // );

// // // // const ThemedSelect = ({ value, onChange, children }) => (
// // // //   <select
// // // //     value={value ?? ""}
// // // //     onChange={onChange}
// // // //     className="input"
// // // //     style={{ width: "100%", boxSizing: "border-box", fontSize: 13 }}
// // // //   >
// // // //     {children}
// // // //   </select>
// // // // );

// // // // const ThemedTextarea = ({ value, onChange, placeholder }) => (
// // // //   <textarea
// // // //     value={value ?? ""}
// // // //     onChange={onChange}
// // // //     placeholder={placeholder}
// // // //     rows={3}
// // // //     className="input"
// // // //     style={{ width: "100%", boxSizing: "border-box", fontSize: 13, resize: "vertical" }}
// // // //   />
// // // // );

// // // // // StatusBadge uses theme.css .status-badge classes — no inline colors
// // // // const StatusBadge = ({ value }) => (
// // // //   <span className={`status-badge status-${value || "inactive"}`}>{value || "—"}</span>
// // // // );

// // // // /* ════════════════════════════════════════════════════════
// // // //    MODAL WRAPPER
// // // // ════════════════════════════════════════════════════════ */
// // // // const Modal = ({ title, onClose, children }) => (
// // // //   <div style={{
// // // //     position: "fixed", inset: 0, zIndex: 50,
// // // //     background: "rgba(0,0,0,0.7)",
// // // //     display: "flex", alignItems: "center", justifyContent: "center",
// // // //     padding: 16,
// // // //   }}>
// // // //     <div style={{
// // // //       background: "var(--bg-surface)",
// // // //       border: "1px solid var(--border-color)",
// // // //       borderRadius: 12, width: "100%", maxWidth: 780,
// // // //       maxHeight: "90vh", overflowY: "auto",
// // // //       boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
// // // //     }}>
// // // //       <div style={{
// // // //         display: "flex", alignItems: "center", justifyContent: "space-between",
// // // //         padding: "16px 28px", borderBottom: "1px solid var(--border-color)",
// // // //         position: "sticky", top: 0, background: "var(--bg-surface)", zIndex: 10,
// // // //       }}>
// // // //         <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "var(--text-primary)" }}>{title}</h3>
// // // //         <button type="button" onClick={onClose}
// // // //           style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 22, cursor: "pointer" }}>
// // // //           ✕
// // // //         </button>
// // // //       </div>
// // // //       <div style={{ padding: "24px 28px" }}>{children}</div>
// // // //     </div>
// // // //   </div>
// // // // );

// // // // /* ════════════════════════════════════════════════════════
// // // //    CONSTANTS
// // // // ════════════════════════════════════════════════════════ */
// // // // const EMPTY_FORM = {
// // // //   name: "", slug: "", shortDescription: "", description: "",
// // // //   brand: "", category: "", subCategory: "",
// // // //   tags: "", badges: "",
// // // //   isFeatured: "false", visibility: "public", status: "active",
// // // //   seoTitle: "", seoDescription: "",
// // // //   material: "", fit: "", sleeve: "", washCare: "",
// // // // };

// // // // const EMPTY_VARIANT = {
// // // //   sku: "", size: "", colour: "", hex: "#000000",
// // // //   mrp: "", price: "", stockQty: "", lowStockThreshold: "5",
// // // // };

// // // // const TABS = ["Basic Info", "Cloth Details", "Variants", "Images", "SEO"];

// // // // /* ════════════════════════════════════════════════════════
// // // //    MEDIA PICKER
// // // // ════════════════════════════════════════════════════════ */
// // // // function MediaPicker({ selectedImages, setSelectedImages }) {
// // // //   const [selectedFolder, setSelectedFolder] = useState("");

// // // //   const { data: mediaFolders, isLoading: foldersLoading } = useGetAllMediaQuery({ page: 1, limit: 50 });
// // // //   const { data: mediaEntityRes, isFetching: imagesLoading } = useGetMediaByEntityQuery(
// // // //     selectedFolder, { skip: !selectedFolder }
// // // //   );
// // // //   const folderImages = mediaEntityRes?.data?.images || [];

// // // //   const toggleImage = (img) => {
// // // //     const exists = selectedImages.find((i) => i._id === img._id);
// // // //     if (exists) {
// // // //       const updated = selectedImages
// // // //         .filter((i) => i._id !== img._id)
// // // //         .map((i, idx) => ({ ...i, sortOrder: idx + 1, isPrimary: idx === 0 }));
// // // //       setSelectedImages(updated);
// // // //     } else {
// // // //       setSelectedImages([
// // // //         ...selectedImages,
// // // //         { ...img, sortOrder: selectedImages.length + 1, isPrimary: selectedImages.length === 0 },
// // // //       ]);
// // // //     }
// // // //   };

// // // //   const removeSelected = (imgId) => {
// // // //     const updated = selectedImages
// // // //       .filter((i) => i._id !== imgId)
// // // //       .map((i, idx) => ({ ...i, sortOrder: idx + 1, isPrimary: idx === 0 }));
// // // //     setSelectedImages(updated);
// // // //   };

// // // //   const setPrimary = (imgId) =>
// // // //     setSelectedImages(selectedImages.map((i) => ({ ...i, isPrimary: i._id === imgId })));

// // // //   return (
// // // //     <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

// // // //       <FieldWrap label="Select Media Folder">
// // // //         <ThemedSelect value={selectedFolder} onChange={(e) => setSelectedFolder(e.target.value)}>
// // // //           <option value="">-- Choose a folder --</option>
// // // //           {foldersLoading
// // // //             ? <option disabled>Loading...</option>
// // // //             : mediaFolders?.data?.map((folder) => (
// // // //                 <option key={folder._id} value={folder.entityId}>
// // // //                   {folder.baseName} ({folder.entityType})
// // // //                 </option>
// // // //               ))
// // // //           }
// // // //         </ThemedSelect>
// // // //       </FieldWrap>

// // // //       {selectedFolder && (
// // // //         <div>
// // // //           <p style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>
// // // //             Click images to select
// // // //           </p>
// // // //           {imagesLoading ? (
// // // //             <div style={{ textAlign: "center", padding: "32px 0", color: "var(--text-muted)", fontSize: 13 }}>
// // // //               Loading images...
// // // //             </div>
// // // //           ) : folderImages.length === 0 ? (
// // // //             <div style={{
// // // //               textAlign: "center", padding: "32px 0",
// // // //               color: "var(--text-muted)", fontSize: 13,
// // // //               border: `2px dashed var(--border-light)`, borderRadius: 10,
// // // //             }}>
// // // //               No images in this folder
// // // //             </div>
// // // //           ) : (
// // // //             <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8 }}>
// // // //               {folderImages.map((img) => {
// // // //                 const isSelected = !!selectedImages.find((i) => i._id === img._id);
// // // //                 const selIndex   = selectedImages.findIndex((i) => i._id === img._id);
// // // //                 return (
// // // //                   <button key={img._id} type="button" onClick={() => toggleImage(img)}
// // // //                     style={{
// // // //                       padding: 0, cursor: "pointer", borderRadius: 8, overflow: "hidden",
// // // //                       border: `2px solid ${isSelected ? "var(--color-primary)" : "var(--border-color)"}`,
// // // //                       background: "none", position: "relative",
// // // //                     }}>
// // // //                     <img src={img.url} alt={img.altText || "media"}
// // // //                       style={{ width: "100%", height: 80, objectFit: "cover", display: "block" }} />
// // // //                     {isSelected && (
// // // //                       <div style={{
// // // //                         position: "absolute", top: 4, right: 4,
// // // //                         background: "var(--color-primary)", color: "#fff",
// // // //                         fontSize: 10, fontWeight: 700,
// // // //                         width: 20, height: 20, borderRadius: "50%",
// // // //                         display: "flex", alignItems: "center", justifyContent: "center",
// // // //                       }}>
// // // //                         {selIndex + 1}
// // // //                       </div>
// // // //                     )}
// // // //                     {isSelected && selIndex === 0 && (
// // // //                       <div style={{
// // // //                         position: "absolute", bottom: 0, left: 0, right: 0,
// // // //                         background: "rgba(255,61,160,0.85)", color: "#fff",
// // // //                         fontSize: 9, fontWeight: 700, textAlign: "center", padding: "2px 0",
// // // //                       }}>
// // // //                         PRIMARY
// // // //                       </div>
// // // //                     )}
// // // //                   </button>
// // // //                 );
// // // //               })}
// // // //             </div>
// // // //           )}
// // // //         </div>
// // // //       )}

// // // //       {selectedImages.length > 0 && (
// // // //         <div>
// // // //           <p style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>
// // // //             Selected Images ({selectedImages.length})
// // // //           </p>
// // // //           <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
// // // //             {selectedImages.map((img, index) => (
// // // //               <div key={img._id} style={{ position: "relative" }}>
// // // //                 <img src={img.url} alt={img.altText || "selected"}
// // // //                   style={{
// // // //                     width: 80, height: 80, objectFit: "cover", borderRadius: 8,
// // // //                     border: `2px solid ${img.isPrimary ? "var(--color-primary)" : "var(--border-color)"}`,
// // // //                     display: "block",
// // // //                   }} />
// // // //                 {img.isPrimary && (
// // // //                   <span style={{
// // // //                     position: "absolute", bottom: 0, left: 0, right: 0,
// // // //                     background: "var(--color-primary)", color: "#fff",
// // // //                     fontSize: 9, fontWeight: 700, textAlign: "center", padding: "2px 0", borderRadius: "0 0 6px 6px",
// // // //                   }}>
// // // //                     PRIMARY
// // // //                   </span>
// // // //                 )}
// // // //                 {!img.isPrimary && (
// // // //                   <button type="button" onClick={() => setPrimary(img._id)}
// // // //                     style={{
// // // //                       position: "absolute", bottom: 0, left: 0, right: 0,
// // // //                       background: "rgba(0,0,0,0.6)", color: "#fff",
// // // //                       fontSize: 9, fontWeight: 700, textAlign: "center", padding: "2px 0",
// // // //                       borderRadius: "0 0 6px 6px", border: "none", cursor: "pointer",
// // // //                     }}>
// // // //                     Set Primary
// // // //                   </button>
// // // //                 )}
// // // //                 <button type="button" onClick={() => removeSelected(img._id)}
// // // //                   style={{
// // // //                     position: "absolute", top: -6, right: -6,
// // // //                     background: "var(--status-cancelled)", color: "#fff",
// // // //                     width: 20, height: 20, borderRadius: "50%",
// // // //                     border: "none", cursor: "pointer",
// // // //                     display: "flex", alignItems: "center", justifyContent: "center",
// // // //                     fontSize: 13, fontWeight: 700, lineHeight: 1,
// // // //                   }}>
// // // //                   ×
// // // //                 </button>
// // // //                 <span style={{
// // // //                   position: "absolute", top: 4, left: 4,
// // // //                   background: "rgba(0,0,0,0.5)", color: "#fff",
// // // //                   fontSize: 10, fontWeight: 700,
// // // //                   width: 16, height: 16, borderRadius: "50%",
// // // //                   display: "flex", alignItems: "center", justifyContent: "center",
// // // //                 }}>
// // // //                   {index + 1}
// // // //                 </span>
// // // //               </div>
// // // //             ))}
// // // //           </div>
// // // //           <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 8 }}>
// // // //             Hover an image to set it as primary. First selected is primary by default.
// // // //           </p>
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }

// // // // /* ════════════════════════════════════════════════════════
// // // //    PRODUCT FORM
// // // // ════════════════════════════════════════════════════════ */
// // // // function ProductForm({ initial, onSubmit, onClose, loading, categories = [] }) {
// // // //   const [tab,            setTab]            = useState(0);
// // // //   const [form,           setForm]           = useState({ ...EMPTY_FORM, ...initial });
// // // //   const [variants,       setVariants]       = useState(initial?.variants || []);
// // // //   const [selectedImages, setSelectedImages] = useState(
// // // //     initial?.images?.map((img, idx) => ({ ...img, sortOrder: idx + 1 })) || []
// // // //   );
// // // //   const [newV,         setNewV]         = useState(EMPTY_VARIANT);
// // // //   const [variantError, setVariantError] = useState("");
// // // //   const [formError,    setFormError]    = useState("");

// // // //   const set  = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
// // // //   const setN = (key) => (e) => setNewV((v) => ({ ...v, [key]: e.target.value }));

// // // //   const addVariant = () => {
// // // //     if (!newV.sku.trim())  { setVariantError("SKU is required");  return; }
// // // //     if (!newV.size.trim()) { setVariantError("Size is required"); return; }
// // // //     setVariantError("");
// // // //     setVariants((v) => [...v, { ...newV }]);
// // // //     setNewV(EMPTY_VARIANT);
// // // //   };

// // // //   const handleSubmit = async () => {
// // // //     if (!form.name.trim() || !form.slug.trim() || !form.category) {
// // // //       setFormError("Name, Slug and Category are required.");
// // // //       setTab(0);
// // // //       return;
// // // //     }
// // // //     setFormError("");
// // // //     const payload = {
// // // //       ...form,
// // // //       isFeatured: form.isFeatured === "true",
// // // //       tags:    typeof form.tags    === "string" ? form.tags.split(",").map((t) => t.trim()).filter(Boolean)    : form.tags,
// // // //       badges:  typeof form.badges  === "string" ? form.badges.split(",").map((b) => b.trim()).filter(Boolean)  : form.badges,
// // // //       clothDetails: { material: form.material, fit: form.fit, sleeve: form.sleeve, washCare: form.washCare },
// // // //       variants,
// // // //       images: selectedImages.map((img) => ({
// // // //         url: img.url, key: img.key, alt: img.altText || "",
// // // //         isPrimary: img.isPrimary, sortOrder: img.sortOrder,
// // // //       })),
// // // //     };
// // // //     delete payload.material; delete payload.fit;
// // // //     delete payload.sleeve;   delete payload.washCare;
// // // //     await onSubmit(payload);
// // // //   };

// // // //   // tab pill style
// // // //   const tabStyle = (i) => ({
// // // //     padding: "6px 16px", borderRadius: 20, fontSize: 12, fontWeight: 700,
// // // //     cursor: "pointer", border: "none",
// // // //     background: tab === i ? "var(--color-primary)" : "var(--bg-surface-light)",
// // // //     color:      tab === i ? "#fff"                 : "var(--text-muted)",
// // // //     transition: "background 0.15s",
// // // //   });

// // // //   // 2-col grid style
// // // //   const grid2 = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 };

// // // //   return (
// // // //     <div>
// // // //       {/* Tab bar */}
// // // //       <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
// // // //         {TABS.map((t, i) => (
// // // //           <button key={t} type="button" onClick={() => setTab(i)} style={tabStyle(i)}>
// // // //             {t}
// // // //             {i === 3 && selectedImages.length > 0 && (
// // // //               <span style={{
// // // //                 marginLeft: 6, background: "#fff", color: "var(--color-primary)",
// // // //                 borderRadius: 20, padding: "0 6px", fontSize: 10, fontWeight: 700,
// // // //               }}>
// // // //                 {selectedImages.length}
// // // //               </span>
// // // //             )}
// // // //           </button>
// // // //         ))}
// // // //       </div>

// // // //       {/* ── Basic Info ── */}
// // // //       {tab === 0 && (
// // // //         <div style={grid2}>
// // // //           {formError && (
// // // //             <div style={{
// // // //               gridColumn: "1 / -1", background: "rgba(239,68,68,0.1)",
// // // //               border: "1px solid rgba(239,68,68,0.3)", color: "var(--status-cancelled)",
// // // //               fontSize: 12, fontWeight: 600, padding: "10px 14px", borderRadius: 8,
// // // //             }}>
// // // //               {formError}
// // // //             </div>
// // // //           )}
// // // //           <FieldWrap label="Name *"><ThemedInput value={form.name} onChange={set("name")} placeholder="Product name" /></FieldWrap>
// // // //           <FieldWrap label="Slug *"><ThemedInput value={form.slug} onChange={set("slug")} placeholder="product-slug" /></FieldWrap>
// // // //           <FieldWrap label="Brand"><ThemedInput value={form.brand} onChange={set("brand")} placeholder="Brand name" /></FieldWrap>
// // // //           <FieldWrap label="Category *">
// // // //             <ThemedSelect value={form.category} onChange={set("category")}>
// // // //               <option value="">Select category</option>
// // // //               {categories.filter((c) => c.isActive).sort((a, b) => a.sortOrder - b.sortOrder).map((c) => (
// // // //                 <option key={c._id} value={c.name}>{c.name}</option>
// // // //               ))}
// // // //             </ThemedSelect>
// // // //           </FieldWrap>
// // // //           <FieldWrap label="Sub Category"><ThemedInput value={form.subCategory} onChange={set("subCategory")} placeholder="e.g. T-shirts" /></FieldWrap>
// // // //           <FieldWrap label="Status">
// // // //             <ThemedSelect value={form.status} onChange={set("status")}>
// // // //               <option value="active">Active</option>
// // // //               <option value="inactive">Inactive</option>
// // // //               <option value="draft">Draft</option>
// // // //             </ThemedSelect>
// // // //           </FieldWrap>
// // // //           <FieldWrap label="Visibility">
// // // //             <ThemedSelect value={form.visibility} onChange={set("visibility")}>
// // // //               <option value="public">Public</option>
// // // //               <option value="private">Private</option>
// // // //             </ThemedSelect>
// // // //           </FieldWrap>
// // // //           <FieldWrap label="Featured">
// // // //             <ThemedSelect value={form.isFeatured} onChange={set("isFeatured")}>
// // // //               <option value="false">No</option>
// // // //               <option value="true">Yes</option>
// // // //             </ThemedSelect>
// // // //           </FieldWrap>
// // // //           <FieldWrap label="Tags (comma separated)"><ThemedInput value={form.tags} onChange={set("tags")} placeholder="cotton, summer" /></FieldWrap>
// // // //           <FieldWrap label="Badges (comma separated)"><ThemedInput value={form.badges} onChange={set("badges")} placeholder="New, Sale" /></FieldWrap>
// // // //           <div style={{ gridColumn: "1 / -1" }}>
// // // //             <FieldWrap label="Short Description"><ThemedInput value={form.shortDescription} onChange={set("shortDescription")} placeholder="One liner" /></FieldWrap>
// // // //           </div>
// // // //           <div style={{ gridColumn: "1 / -1" }}>
// // // //             <FieldWrap label="Description"><ThemedTextarea value={form.description} onChange={set("description")} placeholder="Full product description" /></FieldWrap>
// // // //           </div>
// // // //         </div>
// // // //       )}

// // // //       {/* ── Cloth Details ── */}
// // // //       {tab === 1 && (
// // // //         <div style={grid2}>
// // // //           <FieldWrap label="Material"><ThemedInput value={form.material} onChange={set("material")} placeholder="e.g. 100% Cotton" /></FieldWrap>
// // // //           <FieldWrap label="Fit">
// // // //             <ThemedSelect value={form.fit} onChange={set("fit")}>
// // // //               <option value="">Select fit</option>
// // // //               {["Slim", "Fit", "Regular", "Oversize"].map((o) => <option key={o} value={o}>{o}</option>)}
// // // //             </ThemedSelect>
// // // //           </FieldWrap>
// // // //           <FieldWrap label="Sleeve">
// // // //             <ThemedSelect value={form.sleeve} onChange={set("sleeve")}>
// // // //               <option value="">Select sleeve</option>
// // // //               {["Half", "Full", "Sleeveless"].map((o) => <option key={o} value={o}>{o}</option>)}
// // // //             </ThemedSelect>
// // // //           </FieldWrap>
// // // //           <FieldWrap label="Wash Care"><ThemedInput value={form.washCare} onChange={set("washCare")} placeholder="e.g. Machine wash cold" /></FieldWrap>
// // // //         </div>
// // // //       )}

// // // //       {/* ── Variants ── */}
// // // //       {tab === 2 && (
// // // //         <div>
// // // //           <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 12 }}>
// // // //             <FieldWrap label="SKU *"><ThemedInput value={newV.sku} onChange={setN("sku")} placeholder="SKU-001" /></FieldWrap>
// // // //             <FieldWrap label="Size *"><ThemedInput value={newV.size} onChange={setN("size")} placeholder="M" /></FieldWrap>
// // // //             <FieldWrap label="Colour"><ThemedInput value={newV.colour} onChange={setN("colour")} placeholder="Blue" /></FieldWrap>
// // // //             <FieldWrap label="Hex Colour">
// // // //               <input type="color" value={newV.hex} onChange={setN("hex")}
// // // //                 style={{ width: "100%", height: 40, border: "1px solid var(--border-color)", borderRadius: 6, cursor: "pointer", padding: 4, background: "var(--bg-surface-light)" }} />
// // // //             </FieldWrap>
// // // //             <FieldWrap label="MRP"><ThemedInput type="number" value={newV.mrp} onChange={setN("mrp")} placeholder="999" /></FieldWrap>
// // // //             <FieldWrap label="Price"><ThemedInput type="number" value={newV.price} onChange={setN("price")} placeholder="799" /></FieldWrap>
// // // //             <FieldWrap label="Stock Qty"><ThemedInput type="number" value={newV.stockQty} onChange={setN("stockQty")} placeholder="50" /></FieldWrap>
// // // //             <FieldWrap label="Low Stock Threshold"><ThemedInput type="number" value={newV.lowStockThreshold} onChange={setN("lowStockThreshold")} placeholder="5" /></FieldWrap>
// // // //           </div>

// // // //           {variantError && <p style={{ color: "var(--status-cancelled)", fontSize: 12, fontWeight: 600, marginBottom: 10 }}>{variantError}</p>}

// // // //           <button type="button" onClick={addVariant} className="btn-primary"
// // // //             style={{ marginBottom: 20, fontSize: 12, fontWeight: 700 }}>
// // // //             + Add Variant
// // // //           </button>

// // // //           {variants.length === 0 && (
// // // //             <p style={{ color: "var(--text-muted)", fontSize: 12 }}>
// // // //               No variants added yet. Fill SKU & Size above then click Add Variant.
// // // //             </p>
// // // //           )}

// // // //           {variants.length > 0 && (
// // // //             <div style={{ border: "1px solid var(--border-color)", borderRadius: 8, overflow: "hidden" }}>
// // // //               <table className="table">
// // // //                 <thead>
// // // //                   <tr>
// // // //                     {["SKU", "Size", "Colour", "MRP", "Price", "Stock", ""].map((h) => (
// // // //                       <th key={h}>{h}</th>
// // // //                     ))}
// // // //                   </tr>
// // // //                 </thead>
// // // //                 <tbody>
// // // //                   {variants.map((v, i) => (
// // // //                     <tr key={i}>
// // // //                       <td style={{ fontFamily: "monospace" }}>{v.sku}</td>
// // // //                       <td>{v.size}</td>
// // // //                       <td>
// // // //                         <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
// // // //                           <span style={{ width: 12, height: 12, borderRadius: "50%", background: v.hex, border: "1px solid var(--border-color)", flexShrink: 0 }} />
// // // //                           {v.colour}
// // // //                         </span>
// // // //                       </td>
// // // //                       <td>₹{v.mrp}</td>
// // // //                       <td>₹{v.price}</td>
// // // //                       <td>{v.stockQty}</td>
// // // //                       <td>
// // // //                         <button type="button"
// // // //                           onClick={() => setVariants((vl) => vl.filter((_, idx) => idx !== i))}
// // // //                           style={{ background: "none", border: "none", cursor: "pointer", color: "var(--status-cancelled)", fontSize: 18, fontWeight: 700, lineHeight: 1 }}>
// // // //                           ×
// // // //                         </button>
// // // //                       </td>
// // // //                     </tr>
// // // //                   ))}
// // // //                 </tbody>
// // // //               </table>
// // // //             </div>
// // // //           )}
// // // //         </div>
// // // //       )}

// // // //       {/* ── Images ── */}
// // // //       {tab === 3 && (
// // // //         <MediaPicker selectedImages={selectedImages} setSelectedImages={setSelectedImages} />
// // // //       )}

// // // //       {/* ── SEO ── */}
// // // //       {tab === 4 && (
// // // //         <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
// // // //           <FieldWrap label="SEO Title"><ThemedInput value={form.seoTitle} onChange={set("seoTitle")} placeholder="SEO Title" /></FieldWrap>
// // // //           <FieldWrap label="SEO Description"><ThemedTextarea value={form.seoDescription} onChange={set("seoDescription")} placeholder="Meta description" /></FieldWrap>
// // // //         </div>
// // // //       )}

// // // //       {/* Footer */}
// // // //       <div style={{
// // // //         display: "flex", justifyContent: "space-between", alignItems: "center",
// // // //         marginTop: 28, paddingTop: 20, borderTop: "1px solid var(--border-color)",
// // // //       }}>
// // // //         <button type="button"
// // // //           onClick={() => setTab((t) => Math.max(0, t - 1))}
// // // //           className="btn-secondary"
// // // //           style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", visibility: tab === 0 ? "hidden" : "visible" }}>
// // // //           ← Back
// // // //         </button>
// // // //         <div style={{ display: "flex", gap: 10 }}>
// // // //           <button type="button" onClick={onClose} className="btn-secondary"
// // // //             style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
// // // //             Cancel
// // // //           </button>
// // // //           {tab < TABS.length - 1 ? (
// // // //             <button type="button"
// // // //               onClick={() => {
// // // //                 if (tab === 0 && (!form.name.trim() || !form.slug.trim() || !form.category)) {
// // // //                   setFormError("Name, Slug and Category are required.");
// // // //                   return;
// // // //                 }
// // // //                 setFormError("");
// // // //                 setTab((t) => t + 1);
// // // //               }}
// // // //               className="btn-primary"
// // // //               style={{ padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
// // // //               Next →
// // // //             </button>
// // // //           ) : (
// // // //             <button type="button" onClick={handleSubmit} disabled={loading}
// // // //               className="btn-primary"
// // // //               style={{ padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", opacity: loading ? 0.6 : 1 }}>
// // // //               {loading ? "Saving..." : "Save Product"}
// // // //             </button>
// // // //           )}
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // /* ════════════════════════════════════════════════════════
// // // //    LOW STOCK MODAL
// // // // ════════════════════════════════════════════════════════ */
// // // // function LowStockModal({ data, onClose }) {
// // // //   return (
// // // //     <Modal title="Low Stock Products" onClose={onClose}>
// // // //       {!data?.length ? (
// // // //         <p style={{ textAlign: "center", color: "var(--text-muted)", padding: "40px 0", fontSize: 13 }}>
// // // //           All products are well stocked!
// // // //         </p>
// // // //       ) : (
// // // //         <div style={{ border: "1px solid var(--border-color)", borderRadius: 8, overflow: "hidden" }}>
// // // //           <table className="table">
// // // //             <thead>
// // // //               <tr>
// // // //                 {["Product", "SKU", "Size", "Colour", "Stock", "Threshold"].map((h) => (
// // // //                   <th key={h}>{h}</th>
// // // //                 ))}
// // // //               </tr>
// // // //             </thead>
// // // //             <tbody>
// // // //               {data.flatMap((p) =>
// // // //                 p.variants
// // // //                   .filter((v) => v.stockQty <= v.lowStockThreshold)
// // // //                   .map((v, i) => (
// // // //                     <tr key={`${p._id}-${i}`}>
// // // //                       <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{p.name}</td>
// // // //                       <td style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{v.sku}</td>
// // // //                       <td>{v.size}</td>
// // // //                       <td>
// // // //                         <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
// // // //                           <span style={{ width: 12, height: 12, borderRadius: "50%", background: v.hex, border: "1px solid var(--border-color)" }} />
// // // //                           {v.colour}
// // // //                         </span>
// // // //                       </td>
// // // //                       <td style={{ fontWeight: 700, color: "var(--status-cancelled)" }}>{v.stockQty}</td>
// // // //                       <td style={{ fontWeight: 600, color: "var(--status-pending)" }}>{v.lowStockThreshold}</td>
// // // //                     </tr>
// // // //                   ))
// // // //               )}
// // // //             </tbody>
// // // //           </table>
// // // //         </div>
// // // //       )}
// // // //       <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: 20, marginTop: 20, borderTop: "1px solid var(--border-color)" }}>
// // // //         <button type="button" onClick={onClose} className="btn-secondary"
// // // //           style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
// // // //           Close
// // // //         </button>
// // // //       </div>
// // // //     </Modal>
// // // //   );
// // // // }

// // // // /* ════════════════════════════════════════════════════════
// // // //    DELETE / TOGGLE MODAL
// // // // ════════════════════════════════════════════════════════ */
// // // // function DeleteModal({ product, onConfirm, onClose, loading }) {
// // // //   return (
// // // //     <Modal title="Toggle Product Status" onClose={onClose}>
// // // //       <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 24 }}>
// // // //         Are you sure you want to toggle status for{" "}
// // // //         <strong style={{ color: "var(--text-primary)" }}>{product.name}</strong>?{" "}
// // // //         {product.status === "active" ? "It will be marked inactive." : "It will be reactivated."}
// // // //       </p>
// // // //       <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
// // // //         <button type="button" onClick={onClose} className="btn-secondary"
// // // //           style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
// // // //           Cancel
// // // //         </button>
// // // //         <button type="button" onClick={onConfirm} disabled={loading}
// // // //           style={{
// // // //             padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700,
// // // //             cursor: "pointer", border: "none", color: "#fff", opacity: loading ? 0.6 : 1,
// // // //             background: product.status === "active" ? "var(--status-cancelled)" : "var(--status-delivered)",
// // // //           }}>
// // // //           {loading ? "Processing..." : product.status === "active" ? "Deactivate" : "Activate"}
// // // //         </button>
// // // //       </div>
// // // //     </Modal>
// // // //   );
// // // // }

// // // // /* ════════════════════════════════════════════════════════

// // // // /* ════════════════════════════════════════════════════════
// // // //    MAIN PRODUCTS PAGE
// // // // ════════════════════════════════════════════════════════ */
// // // // const Products = () => {
// // // //   const [page,         setPage]         = useState(1);
// // // //   const [search,       setSearch]       = useState("");
// // // //   const [statusFilter, setStatusFilter] = useState("");
// // // //   const [modal,        setModal]        = useState(null);
// // // //   const [selected,     setSelected]     = useState(null);
// // // //   const [toast,        setToast]        = useState("");

// // // //   const { data, isLoading, isError } = useAdminGetAllProductsQuery({ page, limit: 20, status: statusFilter || undefined });
// // // //   const { data: lowStockRes }        = useGetLowStockProductsQuery();
// // // //   const { data: categoriesRes }      = useGetCategoriesQuery();

// // // //   const [createProduct, { isLoading: creating }] = useCreateProductMutation();
// // // //   const [updateProduct, { isLoading: updating }] = useUpdateProductMutation();
// // // //   const [deleteProduct, { isLoading: deleting }] = useDeleteProductMutation();

// // // //   const products   = data?.data?.products   || [];
// // // //   const pagination = data?.data?.pagination || {};
// // // //   const lowStock   = lowStockRes?.data       || [];
// // // //   const categories = categoriesRes?.data     || [];

// // // //   const showToast  = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };
// // // //   const closeModal = () => { setModal(null); setSelected(null); };

// // // //   const filtered = products.filter(
// // // //     (p) =>
// // // //       p.name.toLowerCase().includes(search.toLowerCase()) ||
// // // //       (p.brand || "").toLowerCase().includes(search.toLowerCase())
// // // //   );

// // // //   const handleCreate = async (payload) => {
// // // //     try   { await createProduct(payload).unwrap(); closeModal(); showToast("Product created!"); }
// // // //     catch (e) { showToast(e?.data?.message || "Error creating product"); }
// // // //   };
// // // //   const handleUpdate = async (payload) => {
// // // //     try   { await updateProduct({ id: selected._id, ...payload }).unwrap(); closeModal(); showToast("Product updated!"); }
// // // //     catch (e) { showToast(e?.data?.message || "Error updating product"); }
// // // //   };
// // // //   const handleDelete = async () => {
// // // //     try   { await deleteProduct(selected._id).unwrap(); closeModal(); showToast(selected.status === "active" ? "Product deactivated" : "Product activated!"); }
// // // //     catch (e) { showToast(e?.data?.message || "Error updating product"); }
// // // //   };

// // // //   const inStock    = products.filter((p) => p.totalStock > 0).length;
// // // //   const outOfStock = products.filter((p) => p.totalStock === 0).length;

// // // //   /* ── stock colour helper ── */
// // // //   const stockCls = (qty) =>
// // // //     qty === 0 ? "prd-stock-out" : qty <= 10 ? "prd-stock-low" : "prd-stock-ok";

// // // //   /* ── product thumbnail ── */
// // // //   const Thumb = ({ p, size = 40 }) =>
// // // //     p.images?.[0]?.url ? (
// // // //       <img src={p.images[0].url} alt={p.name}
// // // //         className="prd-card-img"
// // // //         style={{ width: size, height: size }} />
// // // //     ) : (
// // // //       <div className="prd-card-img-ph" style={{ width: size, height: size }}>
// // // //         <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
// // // //           stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
// // // //           <rect x="3" y="3" width="18" height="18" rx="2"/>
// // // //           <circle cx="8.5" cy="8.5" r="1.5"/>
// // // //           <path d="M21 15l-5-5L5 21"/>
// // // //         </svg>
// // // //       </div>
// // // //     );

// // // //   return (
// // // //     <>
// // // //       <style>{STYLES}</style>
// // // //       <div className="prd-page">

// // // //         {/* Toast */}
// // // //         {toast && (
// // // //           <div style={{
// // // //             position: "fixed", top: 20, right: 20, zIndex: 999,
// // // //             background: "var(--bg-surface)", color: "var(--text-primary)",
// // // //             border: "1px solid var(--border-color)", borderRadius: 10,
// // // //             padding: "12px 20px", fontSize: 13, fontWeight: 600,
// // // //             boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
// // // //           }}>
// // // //             {toast}
// // // //           </div>
// // // //         )}

// // // //         {/* ── Stat Cards ── */}
// // // //         <div className="prd-stat-grid">
// // // //           {[
// // // //             { label: "Total Products",   value: pagination.total || 0, cls: "var(--text-primary)",    action: null },
// // // //             { label: "In Stock",         value: inStock,               cls: "var(--status-delivered)", action: null },
// // // //             { label: "Out of Stock",     value: outOfStock,            cls: "var(--status-cancelled)", action: null },
// // // //             { label: "Low Stock Alerts", value: lowStock.length,       cls: "var(--status-pending)",   action: () => setModal("lowstock") },
// // // //           ].map(({ label, value, cls, action }) => (
// // // //             <div key={label} className="surface"
// // // //               onClick={action}
// // // //               style={{ borderRadius: 10, padding: 20, cursor: action ? "pointer" : "default" }}>
// // // //               <p style={{ margin: "0 0 6px", fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>
// // // //                 {label}
// // // //               </p>
// // // //               <p style={{ margin: 0, fontSize: 28, fontWeight: 700, color: cls }}>
// // // //                 {isLoading ? "—" : value}
// // // //               </p>
// // // //             </div>
// // // //           ))}
// // // //         </div>

// // // //         {/* ── Toolbar ── */}
// // // //         <div className="prd-toolbar surface">
// // // //           <h2 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "var(--text-primary)" }}>
// // // //             Products List
// // // //           </h2>
// // // //           <div className="prd-toolbar-controls">
// // // //             <input className="input prd-search" type="text"
// // // //               placeholder="Search by name or brand..."
// // // //               value={search} onChange={(e) => setSearch(e.target.value)}
// // // //               style={{ fontSize: 13 }} />
// // // //             <select className="input" value={statusFilter}
// // // //               onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
// // // //               style={{ fontSize: 13 }}>
// // // //               <option value="">All Status</option>
// // // //               <option value="active">Active</option>
// // // //               <option value="inactive">Inactive</option>
// // // //               <option value="draft">Draft</option>
// // // //             </select>
// // // //             <button type="button" onClick={() => setModal("create")} className="btn-primary"
// // // //               style={{ fontSize: 13, fontWeight: 700, whiteSpace: "nowrap" }}>
// // // //               + Add Product
// // // //             </button>
// // // //           </div>
// // // //         </div>

// // // //         {/* ── Table + Cards container ── */}
// // // //         <div className="surface" style={{ borderRadius: 10, overflow: "hidden" }}>

// // // //           {isLoading ? (
// // // //             <div className="prd-state" style={{ color: "var(--text-muted)" }}>
// // // //               {/* skeleton rows */}
// // // //               <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "20px 24px" }}>
// // // //                 {Array.from({ length: 5 }).map((_, i) => (
// // // //                   <div key={i} className="prd-skeleton" style={{ width: `${50 + (i * 11) % 40}%` }} />
// // // //                 ))}
// // // //               </div>
// // // //             </div>
// // // //           ) : isError ? (
// // // //             <div className="prd-state" style={{ color: "var(--status-cancelled)" }}>
// // // //               Failed to load products.
// // // //             </div>
// // // //           ) : (
// // // //             <>
// // // //               {/* ════ DESKTOP TABLE ════ */}
// // // //               <div className="prd-table-wrap">
// // // //                 <table className="table">
// // // //                   <thead>
// // // //                     <tr>
// // // //                       {["Product", "Brand", "Category", "Price", "Stock", "Status", "Visibility", "Actions"].map((h) => (
// // // //                         <th key={h}>{h}</th>
// // // //                       ))}
// // // //                     </tr>
// // // //                   </thead>
// // // //                   <tbody>
// // // //                     {filtered.length === 0 ? (
// // // //                       <tr>
// // // //                         <td colSpan={8} style={{ textAlign: "center", padding: 48, color: "var(--text-muted)" }}>
// // // //                           No products found
// // // //                         </td>
// // // //                       </tr>
// // // //                     ) : filtered.map((p) => (
// // // //                       <tr key={p._id}>
// // // //                         {/* Product */}
// // // //                         <td>
// // // //                           <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
// // // //                             <Thumb p={p} size={40} />
// // // //                             <div>
// // // //                               <p style={{ margin: 0, fontWeight: 600, color: "var(--text-primary)", fontSize: 12, lineHeight: 1.3 }}>{p.name}</p>
// // // //                               <p style={{ margin: 0, color: "var(--text-muted)", fontSize: 11, marginTop: 2, fontFamily: "monospace" }}>{p.slug}</p>
// // // //                             </div>
// // // //                           </div>
// // // //                         </td>
// // // //                         <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{p.brand || "—"}</td>
// // // //                         <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{p.category?.name || p.category || "—"}</td>
// // // //                         <td>
// // // //                           <span style={{ fontWeight: 700, color: "var(--text-primary)", fontSize: 12 }}>₹{p.minPrice}</span>
// // // //                           {p.mrp > p.minPrice && (
// // // //                             <span style={{ color: "var(--text-muted)", fontSize: 11, marginLeft: 6, textDecoration: "line-through" }}>₹{p.mrp}</span>
// // // //                           )}
// // // //                         </td>
// // // //                         <td><span className={stockCls(p.totalStock)}>{p.totalStock}</span></td>
// // // //                         <td>
// // // //                           <span className={`status-badge status-${p.status}`}>{p.status}</span>
// // // //                         </td>
// // // //                         <td style={{ color: "var(--text-muted)", fontSize: 12, textTransform: "capitalize" }}>{p.visibility}</td>
// // // //                         <td>
// // // //                           <div style={{ display: "flex", gap: 8 }}>
// // // //                             <button type="button" onClick={() => { setSelected(p); setModal("edit"); }}
// // // //                               className="btn-secondary"
// // // //                               style={{ padding: "4px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
// // // //                               Edit
// // // //                             </button>
// // // //                             <button type="button" onClick={() => { setSelected(p); setModal("delete"); }}
// // // //                               className={p.status === "active" ? "prd-deactivate" : "prd-activate"}
// // // //                               style={{ padding: "4px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
// // // //                               {p.status === "active" ? "Deactivate" : "Activate"}
// // // //                             </button>
// // // //                           </div>
// // // //                         </td>
// // // //                       </tr>
// // // //                     ))}
// // // //                   </tbody>
// // // //                 </table>
// // // //               </div>

// // // //               {/* ════ MOBILE CARDS ════ */}
// // // //               <div className="prd-cards-wrap">
// // // //                 {filtered.length === 0 ? (
// // // //                   <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-muted)", fontSize: 13 }}>
// // // //                     No products found
// // // //                   </div>
// // // //                 ) : filtered.map((p) => (
// // // //                   <div key={p._id} className="prd-card">
// // // //                     {/* Top row: image + name + badges */}
// // // //                     <div className="prd-card-top">
// // // //                       <Thumb p={p} size={52} />
// // // //                       <div style={{ flex: 1, minWidth: 0 }}>
// // // //                         <p className="prd-card-name">{p.name}</p>
// // // //                         <p className="prd-card-slug">{p.slug}</p>
// // // //                         <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
// // // //                           <span className={`status-badge status-${p.status}`}>{p.status}</span>
// // // //                           <span style={{ fontSize: 10, color: "var(--text-muted)", alignSelf: "center", textTransform: "capitalize" }}>
// // // //                             {p.visibility}
// // // //                           </span>
// // // //                         </div>
// // // //                       </div>
// // // //                     </div>

// // // //                     {/* Meta grid */}
// // // //                     <div className="prd-card-meta">
// // // //                       <div>
// // // //                         <p className="prd-card-meta-lbl">Brand</p>
// // // //                         <p className="prd-card-meta-val">{p.brand || "—"}</p>
// // // //                       </div>
// // // //                       <div>
// // // //                         <p className="prd-card-meta-lbl">Category</p>
// // // //                         <p className="prd-card-meta-val">{p.category?.name || p.category || "—"}</p>
// // // //                       </div>
// // // //                       <div>
// // // //                         <p className="prd-card-meta-lbl">Price</p>
// // // //                         <p className="prd-card-meta-val">
// // // //                           <span style={{ fontWeight: 700 }}>₹{p.minPrice}</span>
// // // //                           {p.mrp > p.minPrice && (
// // // //                             <span style={{ color: "var(--text-muted)", fontSize: 11, marginLeft: 5, textDecoration: "line-through" }}>₹{p.mrp}</span>
// // // //                           )}
// // // //                         </p>
// // // //                       </div>
// // // //                       <div>
// // // //                         <p className="prd-card-meta-lbl">Stock</p>
// // // //                         <p className={stockCls(p.totalStock)}>{p.totalStock} units</p>
// // // //                       </div>
// // // //                     </div>

// // // //                     {/* Actions */}
// // // //                     <div className="prd-card-actions">
// // // //                       <button type="button" onClick={() => { setSelected(p); setModal("edit"); }}
// // // //                         className="btn-secondary" style={{ flex: 1, borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer", padding: "7px 0" }}>
// // // //                         Edit
// // // //                       </button>
// // // //                       <button type="button" onClick={() => { setSelected(p); setModal("delete"); }}
// // // //                         className={p.status === "active" ? "prd-deactivate" : "prd-activate"}
// // // //                         style={{ flex: 1, borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer", padding: "7px 0" }}>
// // // //                         {p.status === "active" ? "Deactivate" : "Activate"}
// // // //                       </button>
// // // //                     </div>
// // // //                   </div>
// // // //                 ))}
// // // //               </div>

// // // //               {/* ════ PAGINATION ════ */}
// // // //               {pagination.totalPages > 1 && (
// // // //                 <div className="prd-pagination">
// // // //                   <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
// // // //                     Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
// // // //                   </span>
// // // //                   <div style={{ display: "flex", gap: 8 }}>
// // // //                     <button type="button" disabled={page === 1} onClick={() => setPage((p) => p - 1)}
// // // //                       className="btn-secondary"
// // // //                       style={{ padding: "5px 14px", borderRadius: 6, fontSize: 12, cursor: "pointer", opacity: page === 1 ? 0.4 : 1 }}>
// // // //                       ← Prev
// // // //                     </button>
// // // //                     <button type="button" disabled={page >= pagination.totalPages} onClick={() => setPage((p) => p + 1)}
// // // //                       className="btn-secondary"
// // // //                       style={{ padding: "5px 14px", borderRadius: 6, fontSize: 12, cursor: "pointer", opacity: page >= pagination.totalPages ? 0.4 : 1 }}>
// // // //                       Next →
// // // //                     </button>
// // // //                   </div>
// // // //                 </div>
// // // //               )}
// // // //             </>
// // // //           )}
// // // //         </div>

// // // //       </div>

// // // //       {/* ── Modals ── */}
// // // //       {modal === "create" && (
// // // //         <Modal title="Create Product" onClose={closeModal}>
// // // //           <ProductForm categories={categories} onSubmit={handleCreate} onClose={closeModal} loading={creating} />
// // // //         </Modal>
// // // //       )}
// // // //       {modal === "edit" && selected && (
// // // //         <Modal title="Edit Product" onClose={closeModal}>
// // // //           <ProductForm
// // // //             categories={categories}
// // // //             initial={{
// // // //               ...selected,
// // // //               tags:       Array.isArray(selected.tags)   ? selected.tags.join(", ")   : selected.tags   || "",
// // // //               badges:     Array.isArray(selected.badges) ? selected.badges.join(", ") : selected.badges || "",
// // // //               isFeatured: String(selected.isFeatured),
// // // //               material:   selected.clothDetails?.material || "",
// // // //               fit:        selected.clothDetails?.fit      || "",
// // // //               sleeve:     selected.clothDetails?.sleeve   || "",
// // // //               washCare:   selected.clothDetails?.washCare || "",
// // // //             }}
// // // //             onSubmit={handleUpdate}
// // // //             onClose={closeModal}
// // // //             loading={updating}
// // // //           />
// // // //         </Modal>
// // // //       )}
// // // //       {modal === "delete"   && selected && <DeleteModal  product={selected} onConfirm={handleDelete} onClose={closeModal} loading={deleting} />}
// // // //       {modal === "lowstock" && <LowStockModal data={lowStock} onClose={closeModal} />}
// // // //     </>
// // // //   );
// // // // };

// // // // export default Products;


// // // import { useState } from "react";
// // // import "../../styles/theme.css";
// // // import Pagination from "../pagination/pagination.jsx"
// // // import {
// // //   useAdminGetAllProductsQuery,
// // //   useGetLowStockProductsQuery,
// // //   useCreateProductMutation,
// // //   useUpdateProductMutation,
// // //   useDeleteProductMutation,
// // //   useGetCategoriesQuery,
// // //   useGetAllMediaQuery,
// // //   useGetMediaByEntityQuery,
// // // } from "../../features/products/Productapislice.js";

// // // /* ════════════════════════════════════════════════════
// // //    CONSTANTS
// // // ════════════════════════════════════════════════════ */
// // // const EMPTY_FORM = {
// // //   name: "", slug: "", shortDescription: "", description: "",
// // //   brand: "", category: "", subCategory: "",
// // //   tags: "", badges: "",
// // //   isFeatured: "false", visibility: "public", status: "active",
// // //   seoTitle: "", seoDescription: "",
// // //   material: "", fit: "", sleeve: "", washCare: "",
// // // };

// // // const EMPTY_VARIANT = {
// // //   sku: "", size: "", colour: "", hex: "#000000",
// // //   mrp: "", price: "", stockQty: "", lowStockThreshold: "5",
// // // };

// // // const TABS = ["Basic Info", "Cloth Details", "Variants", "Images", "SEO"];

// // // /* ════════════════════════════════════════════════════
// // //    REUSABLE FIELD COMPONENTS  (theme.css .input class)
// // // ════════════════════════════════════════════════════ */
// // // const FieldLabel = ({ children }) => (
// // //   <label style={{
// // //     display: "block", marginBottom: 5,
// // //     fontSize: 11, fontWeight: 600,
// // //     color: "var(--text-muted)",
// // //     textTransform: "uppercase", letterSpacing: "0.07em",
// // //   }}>
// // //     {children}
// // //   </label>
// // // );

// // // const FieldWrap = ({ label, children }) => (
// // //   <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
// // //     <FieldLabel>{label}</FieldLabel>
// // //     {children}
// // //   </div>
// // // );

// // // const ThemedInput = ({ value, onChange, placeholder, type = "text", ...rest }) => (
// // //   <input
// // //     type={type}
// // //     value={value ?? ""}
// // //     onChange={onChange}
// // //     placeholder={placeholder}
// // //     className="input"
// // //     style={{ width: "100%", boxSizing: "border-box", fontSize: 13 }}
// // //     {...rest}
// // //   />
// // // );

// // // const ThemedSelect = ({ value, onChange, children }) => (
// // //   <select
// // //     value={value ?? ""}
// // //     onChange={onChange}
// // //     className="input"
// // //     style={{ width: "100%", boxSizing: "border-box", fontSize: 13 }}
// // //   >
// // //     {children}
// // //   </select>
// // // );

// // // const ThemedTextarea = ({ value, onChange, placeholder }) => (
// // //   <textarea
// // //     value={value ?? ""}
// // //     onChange={onChange}
// // //     placeholder={placeholder}
// // //     rows={3}
// // //     className="input"
// // //     style={{ width: "100%", boxSizing: "border-box", fontSize: 13, resize: "vertical" }}
// // //   />
// // // );

// // // /* ════════════════════════════════════════════════════
// // //    MODAL WRAPPER  (theme.css .surface variables)
// // // ════════════════════════════════════════════════════ */
// // // const Modal = ({ title, onClose, children }) => (
// // //   <div
// // //     className="fixed inset-0 z-50 flex items-center justify-center p-4"
// // //     style={{ background: "rgba(0,0,0,0.72)" }}
// // //     onClick={onClose}
// // //   >
// // //     <div
// // //       className="surface w-full rounded-xl flex flex-col"
// // //       style={{ maxWidth: 800, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
// // //       onClick={(e) => e.stopPropagation()}
// // //     >
// // //       {/* sticky header */}
// // //       <div
// // //         className="surface flex items-center justify-between px-6 py-4 flex-shrink-0 sticky top-0 z-10"
// // //         style={{ borderBottom: "1px solid var(--border-color)" }}
// // //       >
// // //         <h3 className="m-0 text-sm font-bold" style={{ color: "var(--text-primary)" }}>{title}</h3>
// // //         <button
// // //           type="button"
// // //           onClick={onClose}
// // //           style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 22, cursor: "pointer", lineHeight: 1 }}
// // //         >
// // //           ✕
// // //         </button>
// // //       </div>
// // //       <div className="px-6 py-6">{children}</div>
// // //     </div>
// // //   </div>
// // // );

// // // /* ════════════════════════════════════════════════════
// // //    MEDIA PICKER
// // // ════════════════════════════════════════════════════ */
// // // function MediaPicker({ selectedImages, setSelectedImages }) {
// // //   const [selectedFolder, setSelectedFolder] = useState("");

// // //   const { data: mediaFolders, isLoading: foldersLoading } = useGetAllMediaQuery({ page: 1, limit: 10 });
// // //   const { data: mediaEntityRes, isFetching: imagesLoading } = useGetMediaByEntityQuery(
// // //     selectedFolder, { skip: !selectedFolder }
// // //   );

// // //   // API: { data: { data: [...] } } for folders, { data: { images: [...] } } for entity
// // //   const folders = mediaFolders?.data?.data || [];
// // //   const folderImages = mediaEntityRes?.data?.images || [];

// // //   const toggleImage = (img) => {
// // //     const exists = selectedImages.find((i) => i._id === img._id);
// // //     if (exists) {
// // //       const updated = selectedImages
// // //         .filter((i) => i._id !== img._id)
// // //         .map((i, idx) => ({ ...i, sortOrder: idx + 1, isPrimary: idx === 0 }));
// // //       setSelectedImages(updated);
// // //     } else {
// // //       setSelectedImages([
// // //         ...selectedImages,
// // //         { ...img, sortOrder: selectedImages.length + 1, isPrimary: selectedImages.length === 0 },
// // //       ]);
// // //     }
// // //   };

// // //   const removeSelected = (imgId) => {
// // //     const updated = selectedImages
// // //       .filter((i) => i._id !== imgId)
// // //       .map((i, idx) => ({ ...i, sortOrder: idx + 1, isPrimary: idx === 0 }));
// // //     setSelectedImages(updated);
// // //   };

// // //   const setPrimary = (imgId) =>
// // //     setSelectedImages(selectedImages.map((i) => ({ ...i, isPrimary: i._id === imgId })));

// // //   return (
// // //     <div className="flex flex-col gap-5">
// // //       <FieldWrap label="Select Media Folder">
// // //         <ThemedSelect value={selectedFolder} onChange={(e) => setSelectedFolder(e.target.value)}>
// // //           <option value="">-- Choose a folder --</option>
// // //           {foldersLoading
// // //             ? <option disabled>Loading...</option>
// // //             : folders.map((folder) => (
// // //               <option key={folder._id} value={folder._id}>
// // //                 {folder.baseName} ({folder.entityType})
// // //               </option>
// // //             ))}
// // //         </ThemedSelect>
// // //       </FieldWrap>

// // //       {selectedFolder && (
// // //         <div>
// // //           <p className="text-[11px] font-semibold uppercase tracking-widest mb-2.5"
// // //             style={{ color: "var(--text-muted)" }}>
// // //             Click images to select
// // //           </p>
// // //           {imagesLoading ? (
// // //             <div className="text-center py-8 text-sm" style={{ color: "var(--text-muted)" }}>
// // //               Loading images...
// // //             </div>
// // //           ) : folderImages.length === 0 ? (
// // //             <div className="text-center py-8 text-sm rounded-xl"
// // //               style={{ color: "var(--text-muted)", border: "2px dashed var(--border-light)" }}>
// // //               No images in this folder
// // //             </div>
// // //           ) : (
// // //             <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
// // //               {folderImages.map((img) => {
// // //                 const isSelected = !!selectedImages.find((i) => i._id === img._id);
// // //                 const selIndex = selectedImages.findIndex((i) => i._id === img._id);
// // //                 return (
// // //                   <button key={img._id} type="button" onClick={() => toggleImage(img)}
// // //                     className="relative overflow-hidden rounded-lg cursor-pointer"
// // //                     style={{
// // //                       padding: 0, background: "none",
// // //                       border: `2px solid ${isSelected ? "var(--color-primary)" : "var(--border-color)"}`,
// // //                     }}
// // //                   >
// // //                     <img src={img.url} alt={img.altText || "media"}
// // //                       className="w-full object-cover block" style={{ height: 72 }} />
// // //                     {isSelected && (
// // //                       <div className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
// // //                         style={{ background: "var(--color-primary)" }}>
// // //                         {selIndex + 1}
// // //                       </div>
// // //                     )}
// // //                     {isSelected && selIndex === 0 && (
// // //                       <div className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-bold py-0.5"
// // //                         style={{ background: "rgba(255,61,160,0.85)" }}>
// // //                         PRIMARY
// // //                       </div>
// // //                     )}
// // //                   </button>
// // //                 );
// // //               })}
// // //             </div>
// // //           )}
// // //         </div>
// // //       )}

// // //       {selectedImages.length > 0 && (
// // //         <div>
// // //           <p className="text-[11px] font-semibold uppercase tracking-widest mb-2.5"
// // //             style={{ color: "var(--text-muted)" }}>
// // //             Selected Images ({selectedImages.length})
// // //           </p>
// // //           <div className="flex flex-wrap gap-3">
// // //             {selectedImages.map((img, index) => (
// // //               <div key={img._id} className="relative">
// // //                 <img src={img.url} alt={img.altText || "selected"}
// // //                   className="w-20 h-20 object-cover rounded-lg block"
// // //                   style={{ border: `2px solid ${img.isPrimary ? "var(--color-primary)" : "var(--border-color)"}` }}
// // //                 />
// // //                 {img.isPrimary ? (
// // //                   <span className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-bold py-0.5 rounded-b-lg"
// // //                     style={{ background: "var(--color-primary)" }}>
// // //                     PRIMARY
// // //                   </span>
// // //                 ) : (
// // //                   <button type="button" onClick={() => setPrimary(img._id)}
// // //                     className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-bold py-0.5 rounded-b-lg border-none cursor-pointer"
// // //                     style={{ background: "rgba(0,0,0,0.6)" }}>
// // //                     Set Primary
// // //                   </button>
// // //                 )}
// // //                 <button type="button" onClick={() => removeSelected(img._id)}
// // //                   className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full border-none cursor-pointer flex items-center justify-center text-[13px] font-bold text-white leading-none"
// // //                   style={{ background: "var(--status-cancelled)" }}>
// // //                   ×
// // //                 </button>
// // //                 <span className="absolute top-1 left-1 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
// // //                   style={{ background: "rgba(0,0,0,0.5)" }}>
// // //                   {index + 1}
// // //                 </span>
// // //               </div>
// // //             ))}
// // //           </div>
// // //           <p className="text-[11px] mt-2" style={{ color: "var(--text-muted)" }}>
// // //             Click "Set Primary" to change the primary image.
// // //           </p>
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // /* ════════════════════════════════════════════════════
// // //    PRODUCT FORM
// // // ════════════════════════════════════════════════════ */
// // // function ProductForm({ initial, onSubmit, onClose, loading, categories = [] }) {
// // //   const [tab, setTab] = useState(0);
// // //   const [form, setForm] = useState({ ...EMPTY_FORM, ...initial });
// // //   const [variants, setVariants] = useState(initial?.variants || []);
// // //   const [selectedImages, setSelectedImages] = useState(
// // //     initial?.images?.map((img, idx) => ({ ...img, sortOrder: idx + 1 })) || []
// // //   );
// // //   const [newV, setNewV] = useState(EMPTY_VARIANT);
// // //   const [variantError, setVariantError] = useState("");
// // //   const [formError, setFormError] = useState("");

// // //   const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
// // //   const setN = (key) => (e) => setNewV((v) => ({ ...v, [key]: e.target.value }));

// // //   const addVariant = () => {
// // //     if (!newV.sku.trim()) { setVariantError("SKU is required"); return; }
// // //     if (!newV.size.trim()) { setVariantError("Size is required"); return; }
// // //     setVariantError("");
// // //     setVariants((v) => [...v, { ...newV }]);
// // //     setNewV(EMPTY_VARIANT);
// // //   };

// // //   const handleSubmit = async () => {
// // //     if (!form.name.trim() || !form.slug.trim() || !form.category) {
// // //       setFormError("Name, Slug and Category are required.");
// // //       setTab(0);
// // //       return;
// // //     }
// // //     setFormError("");
// // //     const payload = {
// // //       ...form,
// // //       isFeatured: form.isFeatured === "true",
// // //       tags: typeof form.tags === "string" ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : form.tags,
// // //       badges: typeof form.badges === "string" ? form.badges.split(",").map((b) => b.trim()).filter(Boolean) : form.badges,
// // //       clothDetails: { material: form.material, fit: form.fit, sleeve: form.sleeve, washCare: form.washCare },
// // //       variants,
// // //       images: selectedImages.map((img) => ({
// // //         url: img.url, key: img.key, alt: img.altText || "",
// // //         isPrimary: img.isPrimary, sortOrder: img.sortOrder,
// // //       })),
// // //     };
// // //     delete payload.material; delete payload.fit;
// // //     delete payload.sleeve; delete payload.washCare;
// // //     await onSubmit(payload);
// // //   };

// // //   return (
// // //     <div>
// // //       {/* Tab bar */}
// // //       <div className="flex flex-wrap gap-2 mb-6">
// // //         {TABS.map((t, i) => (
// // //           <button key={t} type="button" onClick={() => setTab(i)}
// // //             className="px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer border-none transition-colors"
// // //             style={{
// // //               background: tab === i ? "var(--color-primary)" : "var(--bg-surface-light)",
// // //               color: tab === i ? "#fff" : "var(--text-muted)",
// // //             }}
// // //           >
// // //             {t}
// // //             {i === 3 && selectedImages.length > 0 && (
// // //               <span className="ml-1.5 px-1.5 rounded-full text-[10px] font-bold"
// // //                 style={{ background: "#fff", color: "var(--color-primary)" }}>
// // //                 {selectedImages.length}
// // //               </span>
// // //             )}
// // //           </button>
// // //         ))}
// // //       </div>

// // //       {/* ── Basic Info ── */}
// // //       {tab === 0 && (
// // //         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// // //           {formError && (
// // //             <div className="col-span-full rounded-lg px-4 py-2.5 text-xs font-semibold"
// // //               style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "var(--status-cancelled)" }}>
// // //               {formError}
// // //             </div>
// // //           )}
// // //           <FieldWrap label="Name *"><ThemedInput value={form.name} onChange={set("name")} placeholder="Product name" /></FieldWrap>
// // //           <FieldWrap label="Slug *"><ThemedInput value={form.slug} onChange={set("slug")} placeholder="product-slug" /></FieldWrap>
// // //           <FieldWrap label="Brand"><ThemedInput value={form.brand} onChange={set("brand")} placeholder="Brand name" /></FieldWrap>
// // //           <FieldWrap label="Category *">
// // //             <ThemedSelect value={form.category} onChange={set("category")}>
// // //               <option value="">Select category</option>
// // //               {categories.filter((c) => c.isActive).sort((a, b) => a.sortOrder - b.sortOrder).map((c) => (
// // //                 <option key={c._id} value={c.name}>{c.name}</option>
// // //               ))}
// // //             </ThemedSelect>
// // //           </FieldWrap>
// // //           <FieldWrap label="Sub Category"><ThemedInput value={form.subCategory} onChange={set("subCategory")} placeholder="e.g. T-shirts" /></FieldWrap>
// // //           <FieldWrap label="Status">
// // //             <ThemedSelect value={form.status} onChange={set("status")}>
// // //               <option value="active">Active</option>
// // //               <option value="inactive">Inactive</option>
// // //               <option value="draft">Draft</option>
// // //             </ThemedSelect>
// // //           </FieldWrap>
// // //           <FieldWrap label="Visibility">
// // //             <ThemedSelect value={form.visibility} onChange={set("visibility")}>
// // //               <option value="public">Public</option>
// // //               <option value="private">Private</option>
// // //             </ThemedSelect>
// // //           </FieldWrap>
// // //           <FieldWrap label="Featured">
// // //             <ThemedSelect value={form.isFeatured} onChange={set("isFeatured")}>
// // //               <option value="false">No</option>
// // //               <option value="true">Yes</option>
// // //             </ThemedSelect>
// // //           </FieldWrap>
// // //           <FieldWrap label="Tags (comma separated)"><ThemedInput value={form.tags} onChange={set("tags")} placeholder="cotton, summer" /></FieldWrap>
// // //           <FieldWrap label="Badges (comma separated)"><ThemedInput value={form.badges} onChange={set("badges")} placeholder="New, Sale" /></FieldWrap>
// // //           <div className="col-span-full">
// // //             <FieldWrap label="Short Description"><ThemedInput value={form.shortDescription} onChange={set("shortDescription")} placeholder="One liner" /></FieldWrap>
// // //           </div>
// // //           <div className="col-span-full">
// // //             <FieldWrap label="Description"><ThemedTextarea value={form.description} onChange={set("description")} placeholder="Full product description" /></FieldWrap>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* ── Cloth Details ── */}
// // //       {tab === 1 && (
// // //         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// // //           <FieldWrap label="Material"><ThemedInput value={form.material} onChange={set("material")} placeholder="e.g. 100% Cotton" /></FieldWrap>
// // //           <FieldWrap label="Fit">
// // //             <ThemedSelect value={form.fit} onChange={set("fit")}>
// // //               <option value="">Select fit</option>
// // //               {["Slim", "Fit", "Regular", "Oversize"].map((o) => <option key={o} value={o}>{o}</option>)}
// // //             </ThemedSelect>
// // //           </FieldWrap>
// // //           <FieldWrap label="Sleeve">
// // //             <ThemedSelect value={form.sleeve} onChange={set("sleeve")}>
// // //               <option value="">Select sleeve</option>
// // //               {["Half", "Full", "Sleeveless"].map((o) => <option key={o} value={o}>{o}</option>)}
// // //             </ThemedSelect>
// // //           </FieldWrap>
// // //           <FieldWrap label="Wash Care"><ThemedInput value={form.washCare} onChange={set("washCare")} placeholder="e.g. Machine wash cold" /></FieldWrap>
// // //         </div>
// // //       )}

// // //       {/* ── Variants ── */}
// // //       {tab === 2 && (
// // //         <div>
// // //           <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
// // //             <FieldWrap label="SKU *"><ThemedInput value={newV.sku} onChange={setN("sku")} placeholder="SKU-001" /></FieldWrap>
// // //             <FieldWrap label="Size *"><ThemedInput value={newV.size} onChange={setN("size")} placeholder="M" /></FieldWrap>
// // //             <FieldWrap label="Colour"><ThemedInput value={newV.colour} onChange={setN("colour")} placeholder="Blue" /></FieldWrap>
// // //             <FieldWrap label="Hex Colour">
// // //               <input type="color" value={newV.hex} onChange={setN("hex")}
// // //                 className="input"
// // //                 style={{ width: "100%", height: 40, cursor: "pointer", padding: 4 }} />
// // //             </FieldWrap>
// // //             <FieldWrap label="MRP"><ThemedInput type="number" value={newV.mrp} onChange={setN("mrp")} placeholder="999" /></FieldWrap>
// // //             <FieldWrap label="Price"><ThemedInput type="number" value={newV.price} onChange={setN("price")} placeholder="799" /></FieldWrap>
// // //             <FieldWrap label="Stock Qty"><ThemedInput type="number" value={newV.stockQty} onChange={setN("stockQty")} placeholder="50" /></FieldWrap>
// // //             <FieldWrap label="Low Stock Threshold"><ThemedInput type="number" value={newV.lowStockThreshold} onChange={setN("lowStockThreshold")} placeholder="5" /></FieldWrap>
// // //           </div>

// // //           {variantError && (
// // //             <p className="text-xs font-semibold mb-2.5" style={{ color: "var(--status-cancelled)" }}>{variantError}</p>
// // //           )}

// // //           <button type="button" onClick={addVariant} className="btn-primary mb-5"
// // //             style={{ fontSize: 12, fontWeight: 700 }}>
// // //             + Add Variant
// // //           </button>

// // //           {variants.length === 0 && (
// // //             <p className="text-xs" style={{ color: "var(--text-muted)" }}>
// // //               No variants added yet. Fill SKU & Size above then click Add Variant.
// // //             </p>
// // //           )}

// // //           {variants.length > 0 && (
// // //             <div className="overflow-x-auto rounded-lg" style={{ border: "1px solid var(--border-color)" }}>
// // //               <table className="table">
// // //                 <thead>
// // //                   <tr>{["SKU", "Size", "Colour", "MRP", "Price", "Stock", ""].map((h) => <th key={h}>{h}</th>)}</tr>
// // //                 </thead>
// // //                 <tbody>
// // //                   {variants.map((v, i) => (
// // //                     <tr key={i}>
// // //                       <td style={{ fontFamily: "monospace" }}>{v.sku}</td>
// // //                       <td>{v.size}</td>
// // //                       <td>
// // //                         <span className="flex items-center gap-1.5">
// // //                           <span className="w-3 h-3 rounded-full flex-shrink-0"
// // //                             style={{ background: v.hex, border: "1px solid var(--border-color)" }} />
// // //                           {v.colour}
// // //                         </span>
// // //                       </td>
// // //                       <td>₹{v.mrp}</td>
// // //                       <td>₹{v.price}</td>
// // //                       <td>{v.stockQty}</td>
// // //                       <td>
// // //                         <button type="button"
// // //                           onClick={() => setVariants((vl) => vl.filter((_, idx) => idx !== i))}
// // //                           style={{ background: "none", border: "none", cursor: "pointer", color: "var(--status-cancelled)", fontSize: 18, fontWeight: 700 }}>
// // //                           ×
// // //                         </button>
// // //                       </td>
// // //                     </tr>
// // //                   ))}
// // //                 </tbody>
// // //               </table>
// // //             </div>
// // //           )}
// // //         </div>
// // //       )}

// // //       {/* ── Images ── */}
// // //       {tab === 3 && (
// // //         <MediaPicker selectedImages={selectedImages} setSelectedImages={setSelectedImages} />
// // //       )}

// // //       {/* ── SEO ── */}
// // //       {tab === 4 && (
// // //         <div className="flex flex-col gap-4">
// // //           <FieldWrap label="SEO Title"><ThemedInput value={form.seoTitle} onChange={set("seoTitle")} placeholder="SEO Title" /></FieldWrap>
// // //           <FieldWrap label="SEO Description"><ThemedTextarea value={form.seoDescription} onChange={set("seoDescription")} placeholder="Meta description" /></FieldWrap>
// // //         </div>
// // //       )}

// // //       {/* Form footer */}
// // //       <div className="flex items-center justify-between mt-7 pt-5"
// // //         style={{ borderTop: "1px solid var(--border-color)" }}>
// // //         <button type="button" onClick={() => setTab((t) => Math.max(0, t - 1))}
// // //           className="btn-secondary"
// // //           style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", visibility: tab === 0 ? "hidden" : "visible" }}>
// // //           ← Back
// // //         </button>
// // //         <div className="flex gap-2.5">
// // //           <button type="button" onClick={onClose} className="btn-secondary"
// // //             style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
// // //             Cancel
// // //           </button>
// // //           {tab < TABS.length - 1 ? (
// // //             <button type="button"
// // //               onClick={() => {
// // //                 if (tab === 0 && (!form.name.trim() || !form.slug.trim() || !form.category)) {
// // //                   setFormError("Name, Slug and Category are required.");
// // //                   return;
// // //                 }
// // //                 setFormError("");
// // //                 setTab((t) => t + 1);
// // //               }}
// // //               className="btn-primary"
// // //               style={{ padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
// // //               Next →
// // //             </button>
// // //           ) : (
// // //             <button type="button" onClick={handleSubmit} disabled={loading}
// // //               className="btn-primary"
// // //               style={{ padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", opacity: loading ? 0.6 : 1 }}>
// // //               {loading ? "Saving..." : "Save Product"}
// // //             </button>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // /* ════════════════════════════════════════════════════
// // //    LOW STOCK MODAL
// // // ════════════════════════════════════════════════════ */
// // // function LowStockModal({ data, onClose }) {
// // //   return (
// // //     <Modal title="Low Stock Products" onClose={onClose}>
// // //       {!data?.length ? (
// // //         <p className="text-center text-sm py-10" style={{ color: "var(--text-muted)" }}>
// // //           All products are well stocked!
// // //         </p>
// // //       ) : (
// // //         <div className="overflow-x-auto rounded-lg" style={{ border: "1px solid var(--border-color)" }}>
// // //           <table className="table">
// // //             <thead>
// // //               <tr>{["Product", "SKU", "Size", "Colour", "Stock", "Threshold"].map((h) => <th key={h}>{h}</th>)}</tr>
// // //             </thead>
// // //             <tbody>
// // //               {data.flatMap((p) =>
// // //                 p.variants
// // //                   .filter((v) => v.stockQty <= v.lowStockThreshold)
// // //                   .map((v, i) => (
// // //                     <tr key={`${p._id}-${i}`}>
// // //                       <td className="font-semibold" style={{ color: "var(--text-primary)" }}>{p.name}</td>
// // //                       <td style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{v.sku}</td>
// // //                       <td>{v.size}</td>
// // //                       <td>
// // //                         <span className="flex items-center gap-1.5">
// // //                           <span className="w-3 h-3 rounded-full"
// // //                             style={{ background: v.hex, border: "1px solid var(--border-color)" }} />
// // //                           {v.colour}
// // //                         </span>
// // //                       </td>
// // //                       <td className="font-bold" style={{ color: "var(--status-cancelled)" }}>{v.stockQty}</td>
// // //                       <td className="font-semibold" style={{ color: "var(--status-pending)" }}>{v.lowStockThreshold}</td>
// // //                     </tr>
// // //                   ))
// // //               )}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       )}
// // //       <div className="flex justify-end pt-5 mt-5" style={{ borderTop: "1px solid var(--border-color)" }}>
// // //         <button type="button" onClick={onClose} className="btn-secondary"
// // //           style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
// // //           Close
// // //         </button>
// // //       </div>
// // //     </Modal>
// // //   );
// // // }

// // // /* ════════════════════════════════════════════════════
// // //    DELETE / TOGGLE MODAL
// // // ════════════════════════════════════════════════════ */
// // // function DeleteModal({ product, onConfirm, onClose, loading }) {
// // //   return (
// // //     <Modal title="Toggle Product Status" onClose={onClose}>
// // //       <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
// // //         Are you sure you want to toggle status for{" "}
// // //         <strong style={{ color: "var(--text-primary)" }}>{product.name}</strong>?{" "}
// // //         {product.status === "active" ? "It will be marked inactive." : "It will be reactivated."}
// // //       </p>
// // //       <div className="flex justify-end gap-2.5">
// // //         <button type="button" onClick={onClose} className="btn-secondary"
// // //           style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
// // //           Cancel
// // //         </button>
// // //         <button type="button" onClick={onConfirm} disabled={loading}
// // //           style={{
// // //             padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700,
// // //             cursor: "pointer", border: "none", color: "#fff", opacity: loading ? 0.6 : 1,
// // //             background: product.status === "active" ? "var(--status-cancelled)" : "var(--status-delivered)",
// // //           }}>
// // //           {loading ? "Processing..." : product.status === "active" ? "Deactivate" : "Activate"}
// // //         </button>
// // //       </div>
// // //     </Modal>
// // //   );
// // // }

// // // /* ════════════════════════════════════════════════════
// // //    PRODUCT THUMBNAIL
// // // ════════════════════════════════════════════════════ */
// // // const Thumb = ({ p, size = 40 }) =>
// // //   p.images?.[0]?.url ? (
// // //     <img src={p.images[0].url} alt={p.name}
// // //       className="object-cover rounded-lg flex-shrink-0"
// // //       style={{ width: size, height: size, border: "1px solid var(--border-color)" }} />
// // //   ) : (
// // //     <div className="rounded-lg flex-shrink-0 flex items-center justify-center"
// // //       style={{ width: size, height: size, background: "var(--bg-surface)", border: "1px solid var(--border-color)" }}>
// // //       <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
// // //         stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
// // //         <rect x="3" y="3" width="18" height="18" rx="2" />
// // //         <circle cx="8.5" cy="8.5" r="1.5" />
// // //         <path d="M21 15l-5-5L5 21" />
// // //       </svg>
// // //     </div>
// // //   );

// // // /* ════════════════════════════════════════════════════
// // //    STOCK LABEL
// // // ════════════════════════════════════════════════════ */
// // // const StockLabel = ({ qty }) => {
// // //   const color = qty === 0
// // //     ? "var(--status-cancelled)"
// // //     : qty <= 10
// // //       ? "var(--status-pending)"
// // //       : "var(--status-delivered)";
// // //   return <span style={{ color, fontWeight: 700, fontSize: 12 }}>{qty}</span>;
// // // };

// // // /* ════════════════════════════════════════════════════
// // //    MAIN PRODUCTS PAGE
// // // ════════════════════════════════════════════════════ */
// // // const Products = () => {
// // //   const [page, setPage] = useState(1);
// // //   const [search, setSearch] = useState("");
// // //   const [statusFilter, setStatusFilter] = useState("");
// // //   const [modal, setModal] = useState(null);
// // //   const [selected, setSelected] = useState(null);
// // //   const [toast, setToast] = useState("");

// // //   const { data, isLoading, isError } = useAdminGetAllProductsQuery({ page, limit: 10, status: statusFilter || undefined });
// // //   const { data: lowStockRes } = useGetLowStockProductsQuery();
// // //   const { data: categoriesRes } = useGetCategoriesQuery();

// // //   const [createProduct, { isLoading: creating }] = useCreateProductMutation();
// // //   const [updateProduct, { isLoading: updating }] = useUpdateProductMutation();
// // //   const [deleteProduct, { isLoading: deleting }] = useDeleteProductMutation();

// // //   const products = data?.data?.products || [];
// // //   const pagination = data?.data?.pagination || {};
// // //   const lowStock = lowStockRes?.data || [];
// // //   const categories = categoriesRes?.data || [];

// // //   const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };
// // //   const closeModal = () => { setModal(null); setSelected(null); };

// // //   const filtered = products.filter(
// // //     (p) =>
// // //       p.name.toLowerCase().includes(search.toLowerCase()) ||
// // //       (p.brand || "").toLowerCase().includes(search.toLowerCase())
// // //   );

// // //   const handleCreate = async (payload) => {
// // //     try { await createProduct(payload).unwrap(); closeModal(); showToast("Product created!"); }
// // //     catch (e) { showToast(e?.data?.message || "Error creating product"); }
// // //   };
// // //   const handleUpdate = async (payload) => {
// // //     try { await updateProduct({ id: selected._id, ...payload }).unwrap(); closeModal(); showToast("Product updated!"); }
// // //     catch (e) { showToast(e?.data?.message || "Error updating product"); }
// // //   };
// // //   const handleDelete = async () => {
// // //     try { await deleteProduct(selected._id).unwrap(); closeModal(); showToast(selected.status === "active" ? "Product deactivated" : "Product activated!"); }
// // //     catch (e) { showToast(e?.data?.message || "Error updating product"); }
// // //   };

// // //   const inStock = products.filter((p) => p.totalStock > 0).length;
// // //   const outOfStock = products.filter((p) => p.totalStock === 0).length;

// // //   return (
// // //     <>
// // //       {/* ── Toast ── */}
// // //       {toast && (
// // //         <div className="fixed top-5 right-5 z-[999] surface rounded-xl px-5 py-3 text-sm font-semibold"
// // //           style={{ color: "var(--text-primary)", boxShadow: "0 4px 20px rgba(0,0,0,0.4)" }}>
// // //           {toast}
// // //         </div>
// // //       )}

// // //       <div className="p-4 md:p-6 min-h-screen flex flex-col gap-5"
// // //         style={{ background: "var(--bg-main)" }}>

// // //         {/* ── Stat Cards ── */}
// // //         <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
// // //           {[
// // //             { label: "Total Products", value: pagination.total || 0, color: "var(--text-primary)", action: null },
// // //             { label: "In Stock", value: inStock, color: "var(--status-delivered)", action: null },
// // //             { label: "Out of Stock", value: outOfStock, color: "var(--status-cancelled)", action: null },
// // //             { label: "Low Stock Alerts", value: lowStock.length, color: "var(--status-pending)", action: () => setModal("lowstock") },
// // //           ].map(({ label, value, color, action }) => (
// // //             <div key={label} className="surface rounded-xl p-4 md:p-5"
// // //               style={{ cursor: action ? "pointer" : "default" }}
// // //               onClick={action}>
// // //               <p className="m-0 mb-1.5 text-[11px] font-semibold uppercase tracking-widest"
// // //                 style={{ color: "var(--text-muted)" }}>
// // //                 {label}
// // //               </p>
// // //               <p className="m-0 text-2xl md:text-3xl font-bold" style={{ color }}>
// // //                 {isLoading ? "—" : value}
// // //               </p>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {/* ── Toolbar ── */}
// // //         <div className="surface rounded-xl px-4 md:px-5 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
// // //           <h2 className="m-0 text-sm font-bold" style={{ color: "var(--text-primary)" }}>
// // //             Products List
// // //           </h2>
// // //           <div className="flex flex-wrap items-center gap-2.5">
// // //             <input
// // //               className="input text-sm flex-1 min-w-[160px] md:w-56 md:flex-none"
// // //               type="text"
// // //               placeholder="Search by name or brand..."
// // //               value={search}
// // //               onChange={(e) => setSearch(e.target.value)}
// // //             />
// // //             <select
// // //               className="input text-sm cursor-pointer"
// // //               value={statusFilter}
// // //               onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
// // //             >
// // //               <option value="">All Status</option>
// // //               <option value="active">Active</option>
// // //               <option value="inactive">Inactive</option>
// // //               <option value="draft">Draft</option>
// // //             </select>
// // //             <button type="button" onClick={() => setModal("create")}
// // //               className="btn-primary text-sm font-bold whitespace-nowrap cursor-pointer">
// // //               + Add Product
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {/* ── Table + Cards ── */}
// // //         <div className="surface rounded-xl overflow-hidden">
// // //           {isLoading ? (
// // //             <div className="flex flex-col gap-3 p-5">
// // //               {Array.from({ length: 5 }).map((_, i) => (
// // //                 <div key={i} className="h-3.5 rounded-lg animate-pulse"
// // //                   style={{ width: `${50 + (i * 11) % 40}%`, background: "var(--bg-surface-light)" }} />
// // //               ))}
// // //             </div>
// // //           ) : isError ? (
// // //             <div className="text-center py-14 text-sm" style={{ color: "var(--status-cancelled)" }}>
// // //               Failed to load products.
// // //             </div>
// // //           ) : (
// // //             <>
// // //               {/* ════ DESKTOP TABLE ════ */}
// // //               <div className="hidden md:block overflow-x-auto">
// // //                 <table className="table">
// // //                   <thead>
// // //                     <tr>
// // //                       {["Product", "Brand", "Category", "Price", "Stock", "Status", "Visibility", "Actions"].map((h) => (
// // //                         <th key={h}>{h}</th>
// // //                       ))}
// // //                     </tr>
// // //                   </thead>
// // //                   <tbody>
// // //                     {filtered.length === 0 ? (
// // //                       <tr>
// // //                         <td colSpan={8} className="text-center py-12" style={{ color: "var(--text-muted)" }}>
// // //                           No products found
// // //                         </td>
// // //                       </tr>
// // //                     ) : filtered.map((p) => (
// // //                       <tr key={p._id}>
// // //                         <td>
// // //                           <div className="flex items-center gap-3">
// // //                             <Thumb p={p} size={40} />
// // //                             <div>
// // //                               <p className="m-0 font-semibold text-xs leading-tight" style={{ color: "var(--text-primary)" }}>{p.name}</p>
// // //                               <p className="m-0 text-[11px] mt-0.5" style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{p.slug}</p>
// // //                             </div>
// // //                           </div>
// // //                         </td>
// // //                         <td className="text-xs" style={{ color: "var(--text-muted)" }}>{p.brand || "—"}</td>
// // //                         <td className="text-xs" style={{ color: "var(--text-muted)" }}>{p.category?.name || p.category || "—"}</td>
// // //                         <td>
// // //                           <span className="font-bold text-xs" style={{ color: "var(--text-primary)" }}>₹{p.minPrice}</span>
// // //                           {p.mrp > p.minPrice && (
// // //                             <span className="text-[11px] ml-1.5 line-through" style={{ color: "var(--text-muted)" }}>₹{p.mrp}</span>
// // //                           )}
// // //                         </td>
// // //                         <td><StockLabel qty={p.totalStock} /></td>
// // //                         <td><span className={`status-badge status-${p.status}`}>{p.status}</span></td>
// // //                         <td className="text-xs capitalize" style={{ color: "var(--text-muted)" }}>{p.visibility}</td>
// // //                         <td>
// // //                           <div className="flex gap-2">
// // //                             <button type="button"
// // //                               onClick={() => { setSelected(p); setModal("edit"); }}
// // //                               className="btn-secondary"
// // //                               style={{ padding: "4px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
// // //                               Edit
// // //                             </button>
// // //                             <button type="button"
// // //                               onClick={() => { setSelected(p); setModal("delete"); }}
// // //                               style={{
// // //                                 padding: "4px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer",
// // //                                 background: p.status === "active" ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
// // //                                 color: p.status === "active" ? "var(--status-cancelled)" : "var(--status-delivered)",
// // //                                 border: p.status === "active" ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(16,185,129,0.3)",
// // //                               }}>
// // //                               {p.status === "active" ? "Deactivate" : "Activate"}
// // //                             </button>
// // //                           </div>
// // //                         </td>
// // //                       </tr>
// // //                     ))}
// // //                   </tbody>
// // //                 </table>
// // //               </div>

// // //               {/* ════ MOBILE CARDS ════ */}
// // //               <div className="flex flex-col gap-3 p-3 md:hidden">
// // //                 {filtered.length === 0 ? (
// // //                   <div className="text-center py-10 text-sm" style={{ color: "var(--text-muted)" }}>
// // //                     No products found
// // //                   </div>
// // //                 ) : filtered.map((p) => (
// // //                   <div key={p._id} className="rounded-xl p-3.5 flex flex-col gap-3"
// // //                     style={{ background: "var(--bg-surface-light)", border: "1px solid var(--border-color)" }}>

// // //                     {/* Top row */}
// // //                     <div className="flex items-start gap-3">
// // //                       <Thumb p={p} size={52} />
// // //                       <div className="flex-1 min-w-0">
// // //                         <p className="m-0 font-semibold text-sm leading-tight truncate" style={{ color: "var(--text-primary)" }}>{p.name}</p>
// // //                         <p className="m-0 text-[11px] mt-0.5 truncate" style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{p.slug}</p>
// // //                         <div className="flex flex-wrap gap-1.5 mt-1.5">
// // //                           <span className={`status-badge status-${p.status}`}>{p.status}</span>
// // //                           <span className="text-[10px] capitalize self-center" style={{ color: "var(--text-muted)" }}>{p.visibility}</span>
// // //                         </div>
// // //                       </div>
// // //                     </div>

// // //                     {/* Meta grid */}
// // //                     <div className="grid grid-cols-2 gap-2">
// // //                       {[
// // //                         { label: "Brand", value: p.brand || "—" },
// // //                         { label: "Category", value: p.category?.name || p.category || "—" },
// // //                       ].map(({ label, value }) => (
// // //                         <div key={label}>
// // //                           <p className="m-0 mb-0.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>{label}</p>
// // //                           <p className="m-0 text-xs" style={{ color: "var(--text-primary)" }}>{value}</p>
// // //                         </div>
// // //                       ))}
// // //                       <div>
// // //                         <p className="m-0 mb-0.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Price</p>
// // //                         <p className="m-0 text-xs">
// // //                           <span className="font-bold" style={{ color: "var(--text-primary)" }}>₹{p.minPrice}</span>
// // //                           {p.mrp > p.minPrice && (
// // //                             <span className="text-[11px] ml-1 line-through" style={{ color: "var(--text-muted)" }}>₹{p.mrp}</span>
// // //                           )}
// // //                         </p>
// // //                       </div>
// // //                       <div>
// // //                         <p className="m-0 mb-0.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Stock</p>
// // //                         <StockLabel qty={p.totalStock} />
// // //                         <span className="text-[11px] ml-1" style={{ color: "var(--text-muted)" }}>units</span>
// // //                       </div>
// // //                     </div>

// // //                     {/* Actions */}
// // //                     <div className="flex gap-2 pt-2.5" style={{ borderTop: "1px solid var(--border-color)" }}>
// // //                       <button type="button"
// // //                         onClick={() => { setSelected(p); setModal("edit"); }}
// // //                         className="btn-secondary flex-1 text-xs font-semibold cursor-pointer"
// // //                         style={{ padding: "7px 0", borderRadius: 7 }}>
// // //                         Edit
// // //                       </button>
// // //                       <button type="button"
// // //                         onClick={() => { setSelected(p); setModal("delete"); }}
// // //                         className="flex-1 text-xs font-semibold cursor-pointer"
// // //                         style={{
// // //                           padding: "7px 0", borderRadius: 7,
// // //                           background: p.status === "active" ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
// // //                           color: p.status === "active" ? "var(--status-cancelled)" : "var(--status-delivered)",
// // //                           border: p.status === "active" ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(16,185,129,0.3)",
// // //                         }}>
// // //                         {p.status === "active" ? "Deactivate" : "Activate"}
// // //                       </button>
// // //                     </div>
// // //                   </div>
// // //                 ))}
// // //               </div>

// // //               {/* ════ PAGINATION ════ */}
// // //               <Pagination
// // //                 page={page}
// // //                 totalPages={pagination.totalPages}
// // //                 total={pagination.total}
// // //                 onPageChange={(p) => setPage(p)}
// // //               />
// // //             </>
// // //           )}
// // //         </div>
// // //       </div>

// // //       {/* ── Modals ── */}
// // //       {modal === "create" && (
// // //         <Modal title="Create Product" onClose={closeModal}>
// // //           <ProductForm categories={categories} onSubmit={handleCreate} onClose={closeModal} loading={creating} />
// // //         </Modal>
// // //       )}
// // //       {modal === "edit" && selected && (
// // //         <Modal title="Edit Product" onClose={closeModal}>
// // //           <ProductForm
// // //             categories={categories}
// // //             initial={{
// // //               ...selected,
// // //               tags: Array.isArray(selected.tags) ? selected.tags.join(", ") : selected.tags || "",
// // //               badges: Array.isArray(selected.badges) ? selected.badges.join(", ") : selected.badges || "",
// // //               isFeatured: String(selected.isFeatured),
// // //               material: selected.clothDetails?.material || "",
// // //               fit: selected.clothDetails?.fit || "",
// // //               sleeve: selected.clothDetails?.sleeve || "",
// // //               washCare: selected.clothDetails?.washCare || "",
// // //             }}
// // //             onSubmit={handleUpdate}
// // //             onClose={closeModal}
// // //             loading={updating}
// // //           />
// // //         </Modal>
// // //       )}
// // //       {modal === "delete" && selected && <DeleteModal product={selected} onConfirm={handleDelete} onClose={closeModal} loading={deleting} />}
// // //       {modal === "lowstock" && <LowStockModal data={lowStock} onClose={closeModal} />}
// // //     </>
// // //   );
// // // };

// // // export default Products;


// // import { useState } from "react";
// // import "../../styles/theme.css";
// // import Pagination from "../pagination/pagination.jsx"
// // import {
// //   useAdminGetAllProductsQuery,
// //   useGetLowStockProductsQuery,
// //   useCreateProductMutation,
// //   useUpdateProductMutation,
// //   useDeleteProductMutation,
// //   useGetCategoriesQuery,
// //   useGetAllMediaQuery,
// //   useGetMediaByEntityQuery,
// // } from "../../features/products/Productapislice.js";

// // /* ════════════════════════════════════════════════════
// //    CONSTANTS
// // ════════════════════════════════════════════════════ */
// // const EMPTY_FORM = {
// //   name: "", slug: "", shortDescription: "", description: "",
// //   brand: "", category: "", subCategory: "",
// //   tags: "", badges: "",
// //   isFeatured: "false", visibility: "public", status: "active",
// //   seoTitle: "", seoDescription: "",
// //   material: "", fit: "", sleeve: "", washCare: "",
// // };

// // const EMPTY_VARIANT = {
// //   sku: "", size: "", colour: "", hex: "#000000",
// //   mrp: "", price: "", stockQty: "", lowStockThreshold: "5",
// // };

// // const TABS = ["Basic Info", "Cloth Details", "Variants", "Images", "SEO"];

// // /* ════════════════════════════════════════════════════
// //    REUSABLE FIELD COMPONENTS  (theme.css .input class)
// // ════════════════════════════════════════════════════ */
// // const FieldLabel = ({ children }) => (
// //   <label style={{
// //     display: "block", marginBottom: 5,
// //     fontSize: 11, fontWeight: 600,
// //     color: "var(--text-muted)",
// //     textTransform: "uppercase", letterSpacing: "0.07em",
// //   }}>
// //     {children}
// //   </label>
// // );

// // const FieldWrap = ({ label, children }) => (
// //   <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
// //     <FieldLabel>{label}</FieldLabel>
// //     {children}
// //   </div>
// // );

// // const ThemedInput = ({ value, onChange, placeholder, type = "text", ...rest }) => (
// //   <input
// //     type={type}
// //     value={value ?? ""}
// //     onChange={onChange}
// //     placeholder={placeholder}
// //     className="input"
// //     style={{ width: "100%", boxSizing: "border-box", fontSize: 13 }}
// //     {...rest}
// //   />
// // );

// // const ThemedSelect = ({ value, onChange, children }) => (
// //   <select
// //     value={value ?? ""}
// //     onChange={onChange}
// //     className="input"
// //     style={{ width: "100%", boxSizing: "border-box", fontSize: 13 }}
// //   >
// //     {children}
// //   </select>
// // );

// // const ThemedTextarea = ({ value, onChange, placeholder }) => (
// //   <textarea
// //     value={value ?? ""}
// //     onChange={onChange}
// //     placeholder={placeholder}
// //     rows={3}
// //     className="input"
// //     style={{ width: "100%", boxSizing: "border-box", fontSize: 13, resize: "vertical" }}
// //   />
// // );

// // /* ════════════════════════════════════════════════════
// //    MODAL WRAPPER  (theme.css .surface variables)
// // ════════════════════════════════════════════════════ */
// // const Modal = ({ title, onClose, children }) => (
// //   <div
// //     className="fixed inset-0 z-50 flex items-center justify-center p-4"
// //     style={{ background: "rgba(0,0,0,0.72)" }}
// //     onClick={onClose}
// //   >
// //     <div
// //       className="surface w-full rounded-xl flex flex-col"
// //       style={{ maxWidth: 800, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
// //       onClick={(e) => e.stopPropagation()}
// //     >
// //       {/* sticky header */}
// //       <div
// //         className="surface flex items-center justify-between px-6 py-4 flex-shrink-0 sticky top-0 z-10"
// //         style={{ borderBottom: "1px solid var(--border-color)" }}
// //       >
// //         <h3 className="m-0 text-sm font-bold" style={{ color: "var(--text-primary)" }}>{title}</h3>
// //         <button
// //           type="button"
// //           onClick={onClose}
// //           style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 22, cursor: "pointer", lineHeight: 1 }}
// //         >
// //           ✕
// //         </button>
// //       </div>
// //       <div className="px-6 py-6">{children}</div>
// //     </div>
// //   </div>
// // );

// // /* ════════════════════════════════════════════════════
// //    MEDIA PICKER
// // ════════════════════════════════════════════════════ */
// // function MediaPicker({ selectedImages, setSelectedImages }) {
// //   const [selectedFolder, setSelectedFolder] = useState("");

// //   const { data: mediaFolders, isLoading: foldersLoading } = useGetAllMediaQuery({ page: 1, limit: 10 });
// //   const { data: mediaEntityRes, isFetching: imagesLoading } = useGetMediaByEntityQuery(
// //     selectedFolder, { skip: !selectedFolder }
// //   );

// //   // API: { data: { data: [...] } } for folders, { data: { images: [...] } } for entity
// //   const folders = mediaFolders?.data?.data || [];
// //   const folderImages = mediaEntityRes?.data?.images || [];

// //   const toggleImage = (img) => {
// //     const exists = selectedImages.find((i) => i._id === img._id);
// //     if (exists) {
// //       const updated = selectedImages
// //         .filter((i) => i._id !== img._id)
// //         .map((i, idx) => ({ ...i, sortOrder: idx + 1, isPrimary: idx === 0 }));
// //       setSelectedImages(updated);
// //     } else {
// //       setSelectedImages([
// //         ...selectedImages,
// //         { ...img, sortOrder: selectedImages.length + 1, isPrimary: selectedImages.length === 0 },
// //       ]);
// //     }
// //   };

// //   const removeSelected = (imgId) => {
// //     const updated = selectedImages
// //       .filter((i) => i._id !== imgId)
// //       .map((i, idx) => ({ ...i, sortOrder: idx + 1, isPrimary: idx === 0 }));
// //     setSelectedImages(updated);
// //   };

// //   const setPrimary = (imgId) =>
// //     setSelectedImages(selectedImages.map((i) => ({ ...i, isPrimary: i._id === imgId })));

// //   return (
// //     <div className="flex flex-col gap-5">
// //       <FieldWrap label="Select Media Folder">
// //         <ThemedSelect value={selectedFolder} onChange={(e) => setSelectedFolder(e.target.value)}>
// //           <option value="">-- Choose a folder --</option>
// //           {foldersLoading
// //             ? <option disabled>Loading...</option>
// //             : folders.map((folder) => (
// //               <option key={folder._id} value={folder._id}>
// //                 {folder.baseName} ({folder.entityType})
// //               </option>
// //             ))}
// //         </ThemedSelect>
// //       </FieldWrap>

// //       {selectedFolder && (
// //         <div>
// //           <p className="text-[11px] font-semibold uppercase tracking-widest mb-2.5"
// //             style={{ color: "var(--text-muted)" }}>
// //             Click images to select
// //           </p>
// //           {imagesLoading ? (
// //             <div className="text-center py-8 text-sm" style={{ color: "var(--text-muted)" }}>
// //               Loading images...
// //             </div>
// //           ) : folderImages.length === 0 ? (
// //             <div className="text-center py-8 text-sm rounded-xl"
// //               style={{ color: "var(--text-muted)", border: "2px dashed var(--border-light)" }}>
// //               No images in this folder
// //             </div>
// //           ) : (
// //             <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
// //               {folderImages.map((img) => {
// //                 const isSelected = !!selectedImages.find((i) => i._id === img._id);
// //                 const selIndex = selectedImages.findIndex((i) => i._id === img._id);
// //                 return (
// //                   <button key={img._id} type="button" onClick={() => toggleImage(img)}
// //                     className="relative overflow-hidden rounded-lg cursor-pointer"
// //                     style={{
// //                       padding: 0, background: "none",
// //                       border: `2px solid ${isSelected ? "#ff3da0" : "var(--border-color)"}`,
// //                     }}
// //                   >
// //                     <img src={img.url} alt={img.altText || "media"}
// //                       className="w-full object-cover block" style={{ height: 72 }} />
// //                     {isSelected && (
// //                       <div className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
// //                         style={{ background: "#ff3da0" }}>
// //                         {selIndex + 1}
// //                       </div>
// //                     )}
// //                     {isSelected && selIndex === 0 && (
// //                       <div className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-bold py-0.5"
// //                         style={{ background: "rgba(255,61,160,0.85)" }}>
// //                         PRIMARY
// //                       </div>
// //                     )}
// //                   </button>
// //                 );
// //               })}
// //             </div>
// //           )}
// //         </div>
// //       )}

// //       {selectedImages.length > 0 && (
// //         <div>
// //           <p className="text-[11px] font-semibold uppercase tracking-widest mb-2.5"
// //             style={{ color: "var(--text-muted)" }}>
// //             Selected Images ({selectedImages.length})
// //           </p>
// //           <div className="flex flex-wrap gap-3">
// //             {selectedImages.map((img, index) => (
// //               <div key={img._id} className="relative">
// //                 <img src={img.url} alt={img.altText || "selected"}
// //                   className="w-20 h-20 object-cover rounded-lg block"
// //                   style={{ border: `2px solid ${img.isPrimary ? "#ff3da0" : "var(--border-color)"}` }}
// //                 />
// //                 {img.isPrimary ? (
// //                   <span className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-bold py-0.5 rounded-b-lg"
// //                     style={{ background: "#ff3da0" }}>
// //                     PRIMARY
// //                   </span>
// //                 ) : (
// //                   <button type="button" onClick={() => setPrimary(img._id)}
// //                     className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-bold py-0.5 rounded-b-lg border-none cursor-pointer"
// //                     style={{ background: "rgba(0,0,0,0.6)" }}>
// //                     Set Primary
// //                   </button>
// //                 )}
// //                 <button type="button" onClick={() => removeSelected(img._id)}
// //                   className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full border-none cursor-pointer flex items-center justify-center text-[13px] font-bold text-white leading-none"
// //                   style={{ background: "var(--status-cancelled)" }}>
// //                   ×
// //                 </button>
// //                 <span className="absolute top-1 left-1 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
// //                   style={{ background: "rgba(0,0,0,0.5)" }}>
// //                   {index + 1}
// //                 </span>
// //               </div>
// //             ))}
// //           </div>
// //           <p className="text-[11px] mt-2" style={{ color: "var(--text-muted)" }}>
// //             Click "Set Primary" to change the primary image.
// //           </p>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // /* ════════════════════════════════════════════════════
// //    PRODUCT FORM
// // ════════════════════════════════════════════════════ */
// // function ProductForm({ initial, onSubmit, onClose, loading, categories = [] }) {
// //   const [tab, setTab] = useState(0);
// //   const [form, setForm] = useState({ ...EMPTY_FORM, ...initial });
// //   const [variants, setVariants] = useState(initial?.variants || []);
// //   const [selectedImages, setSelectedImages] = useState(
// //     initial?.images?.map((img, idx) => ({ ...img, sortOrder: idx + 1 })) || []
// //   );
// //   const [newV, setNewV] = useState(EMPTY_VARIANT);
// //   const [variantError, setVariantError] = useState("");
// //   const [formError, setFormError] = useState("");

// //   const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
// //   const setN = (key) => (e) => setNewV((v) => ({ ...v, [key]: e.target.value }));

// //   const addVariant = () => {
// //     if (!newV.sku.trim()) { setVariantError("SKU is required"); return; }
// //     if (!newV.size.trim()) { setVariantError("Size is required"); return; }
// //     setVariantError("");
// //     setVariants((v) => [...v, { ...newV }]);
// //     setNewV(EMPTY_VARIANT);
// //   };

// //   const handleSubmit = async () => {
// //     if (!form.name.trim() || !form.slug.trim() || !form.category) {
// //       setFormError("Name, Slug and Category are required.");
// //       setTab(0);
// //       return;
// //     }
// //     setFormError("");
// //     const payload = {
// //       ...form,
// //       isFeatured: form.isFeatured === "true",
// //       tags: typeof form.tags === "string" ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : form.tags,
// //       badges: typeof form.badges === "string" ? form.badges.split(",").map((b) => b.trim()).filter(Boolean) : form.badges,
// //       clothDetails: { material: form.material, fit: form.fit, sleeve: form.sleeve, washCare: form.washCare },
// //       variants,
// //       images: selectedImages.map((img) => ({
// //         url: img.url, key: img.key, alt: img.altText || "",
// //         isPrimary: img.isPrimary, sortOrder: img.sortOrder,
// //       })),
// //     };
// //     delete payload.material; delete payload.fit;
// //     delete payload.sleeve; delete payload.washCare;
// //     await onSubmit(payload);
// //   };

// //   return (
// //     <div>
// //       {/* Tab bar */}
// //       <div className="flex flex-wrap gap-2 mb-6">
// //         {TABS.map((t, i) => (
// //           <button key={t} type="button" onClick={() => setTab(i)}
// //             className="px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer border-none transition-colors"
// //             style={{
// //               background: tab === i ? "#ff3da0" : "var(--bg-surface-light)",
// //               color: tab === i ? "#fff" : "var(--text-muted)",
// //             }}
// //           >
// //             {t}
// //             {i === 3 && selectedImages.length > 0 && (
// //               <span className="ml-1.5 px-1.5 rounded-full text-[10px] font-bold"
// //                 style={{ background: "#fff", color: "#ff3da0" }}>
// //                 {selectedImages.length}
// //               </span>
// //             )}
// //           </button>
// //         ))}
// //       </div>

// //       {/* ── Basic Info ── */}
// //       {tab === 0 && (
// //         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //           {formError && (
// //             <div className="col-span-full rounded-lg px-4 py-2.5 text-xs font-semibold"
// //               style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "var(--status-cancelled)" }}>
// //               {formError}
// //             </div>
// //           )}
// //           <FieldWrap label="Name *"><ThemedInput value={form.name} onChange={set("name")} placeholder="Product name" /></FieldWrap>
// //           <FieldWrap label="Slug *"><ThemedInput value={form.slug} onChange={set("slug")} placeholder="product-slug" /></FieldWrap>
// //           <FieldWrap label="Brand"><ThemedInput value={form.brand} onChange={set("brand")} placeholder="Brand name" /></FieldWrap>
// //           <FieldWrap label="Category *">
// //             <ThemedSelect value={form.category} onChange={set("category")}>
// //               <option value="">Select category</option>
// //               {/* Parent categories (parent === null) become optgroups;
// //                   subcategories are listed under their parent */}
// //               {categories
// //                 .filter((c) => c.isActive && c.parent === null)
// //                 .sort((a, b) => a.sortOrder - b.sortOrder)
// //                 .map((parent) => {
// //                   const subs = categories
// //                     .filter((c) => c.isActive && c.parent === parent.name)
// //                     .sort((a, b) => a.sortOrder - b.sortOrder);
// //                   return subs.length > 0 ? (
// //                     <optgroup key={parent._id} label={parent.name}>
// //                       {subs.map((sub) => (
// //                         <option key={sub._id} value={sub.name}>
// //                           {sub.name}
// //                         </option>
// //                       ))}
// //                     </optgroup>
// //                   ) : (
// //                     <option key={parent._id} value={parent.name}>
// //                       {parent.name}
// //                     </option>
// //                   );
// //                 })}
// //             </ThemedSelect>
// //           </FieldWrap>
// //           <FieldWrap label="Status">
// //             <ThemedSelect value={form.status} onChange={set("status")}>
// //               <option value="active">Active</option>
// //               <option value="inactive">Inactive</option>
// //               <option value="draft">Draft</option>
// //             </ThemedSelect>
// //           </FieldWrap>
// //           <FieldWrap label="Visibility">
// //             <ThemedSelect value={form.visibility} onChange={set("visibility")}>
// //               <option value="public">Public</option>
// //               <option value="private">Private</option>
// //             </ThemedSelect>
// //           </FieldWrap>
// //           <FieldWrap label="Featured">
// //             <ThemedSelect value={form.isFeatured} onChange={set("isFeatured")}>
// //               <option value="false">No</option>
// //               <option value="true">Yes</option>
// //             </ThemedSelect>
// //           </FieldWrap>
// //           <FieldWrap label="Tags (comma separated)"><ThemedInput value={form.tags} onChange={set("tags")} placeholder="cotton, summer" /></FieldWrap>
// //           <FieldWrap label="Badges (comma separated)"><ThemedInput value={form.badges} onChange={set("badges")} placeholder="New, Sale" /></FieldWrap>
// //           <div className="col-span-full">
// //             <FieldWrap label="Short Description"><ThemedInput value={form.shortDescription} onChange={set("shortDescription")} placeholder="One liner" /></FieldWrap>
// //           </div>
// //           <div className="col-span-full">
// //             <FieldWrap label="Description"><ThemedTextarea value={form.description} onChange={set("description")} placeholder="Full product description" /></FieldWrap>
// //           </div>
// //         </div>
// //       )}

// //       {/* ── Cloth Details ── */}
// //       {tab === 1 && (
// //         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //           <FieldWrap label="Material"><ThemedInput value={form.material} onChange={set("material")} placeholder="e.g. 100% Cotton" /></FieldWrap>
// //           <FieldWrap label="Fit">
// //             <ThemedSelect value={form.fit} onChange={set("fit")}>
// //               <option value="">Select fit</option>
// //               {["Slim", "Fit", "Regular", "Oversize"].map((o) => <option key={o} value={o}>{o}</option>)}
// //             </ThemedSelect>
// //           </FieldWrap>
// //           <FieldWrap label="Sleeve">
// //             <ThemedSelect value={form.sleeve} onChange={set("sleeve")}>
// //               <option value="">Select sleeve</option>
// //               {["Half", "Full", "Sleeveless"].map((o) => <option key={o} value={o}>{o}</option>)}
// //             </ThemedSelect>
// //           </FieldWrap>
// //           <FieldWrap label="Wash Care"><ThemedInput value={form.washCare} onChange={set("washCare")} placeholder="e.g. Machine wash cold" /></FieldWrap>
// //         </div>
// //       )}

// //       {/* ── Variants ── */}
// //       {tab === 2 && (
// //         <div>
// //           <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
// //             <FieldWrap label="SKU *"><ThemedInput value={newV.sku} onChange={setN("sku")} placeholder="SKU-001" /></FieldWrap>
// //             <FieldWrap label="Size *"><ThemedInput value={newV.size} onChange={setN("size")} placeholder="M" /></FieldWrap>
// //             <FieldWrap label="Colour"><ThemedInput value={newV.colour} onChange={setN("colour")} placeholder="Blue" /></FieldWrap>
// //             <FieldWrap label="Hex Colour">
// //               <input type="color" value={newV.hex} onChange={setN("hex")}
// //                 className="input"
// //                 style={{ width: "100%", height: 40, cursor: "pointer", padding: 4 }} />
// //             </FieldWrap>
// //             <FieldWrap label="MRP"><ThemedInput type="number" value={newV.mrp} onChange={setN("mrp")} placeholder="999" /></FieldWrap>
// //             <FieldWrap label="Price"><ThemedInput type="number" value={newV.price} onChange={setN("price")} placeholder="799" /></FieldWrap>
// //             <FieldWrap label="Stock Qty"><ThemedInput type="number" value={newV.stockQty} onChange={setN("stockQty")} placeholder="50" /></FieldWrap>
// //             <FieldWrap label="Low Stock Threshold"><ThemedInput type="number" value={newV.lowStockThreshold} onChange={setN("lowStockThreshold")} placeholder="5" /></FieldWrap>
// //           </div>

// //           {variantError && (
// //             <p className="text-xs font-semibold mb-2.5" style={{ color: "var(--status-cancelled)" }}>{variantError}</p>
// //           )}

// //           <button type="button" onClick={addVariant} className="btn-primary mb-5"
// //             style={{ fontSize: 12, fontWeight: 700 }}>
// //             + Add Variant
// //           </button>

// //           {variants.length === 0 && (
// //             <p className="text-xs" style={{ color: "var(--text-muted)" }}>
// //               No variants added yet. Fill SKU & Size above then click Add Variant.
// //             </p>
// //           )}

// //           {variants.length > 0 && (
// //             <div className="overflow-x-auto rounded-lg" style={{ border: "1px solid var(--border-color)" }}>
// //               <table className="table">
// //                 <thead>
// //                   <tr>{["SKU", "Size", "Colour", "MRP", "Price", "Stock", ""].map((h) => <th key={h}>{h}</th>)}</tr>
// //                 </thead>
// //                 <tbody>
// //                   {variants.map((v, i) => (
// //                     <tr key={i}>
// //                       <td style={{ fontFamily: "monospace" }}>{v.sku}</td>
// //                       <td>{v.size}</td>
// //                       <td>
// //                         <span className="flex items-center gap-1.5">
// //                           <span className="w-3 h-3 rounded-full flex-shrink-0"
// //                             style={{ background: v.hex, border: "1px solid var(--border-color)" }} />
// //                           {v.colour}
// //                         </span>
// //                       </td>
// //                       <td>₹{v.mrp}</td>
// //                       <td>₹{v.price}</td>
// //                       <td>{v.stockQty}</td>
// //                       <td>
// //                         <button type="button"
// //                           onClick={() => setVariants((vl) => vl.filter((_, idx) => idx !== i))}
// //                           style={{ background: "none", border: "none", cursor: "pointer", color: "var(--status-cancelled)", fontSize: 18, fontWeight: 700 }}>
// //                           ×
// //                         </button>
// //                       </td>
// //                     </tr>
// //                   ))}
// //                 </tbody>
// //               </table>
// //             </div>
// //           )}
// //         </div>
// //       )}

// //       {/* ── Images ── */}
// //       {tab === 3 && (
// //         <MediaPicker selectedImages={selectedImages} setSelectedImages={setSelectedImages} />
// //       )}

// //       {/* ── SEO ── */}
// //       {tab === 4 && (
// //         <div className="flex flex-col gap-4">
// //           <FieldWrap label="SEO Title"><ThemedInput value={form.seoTitle} onChange={set("seoTitle")} placeholder="SEO Title" /></FieldWrap>
// //           <FieldWrap label="SEO Description"><ThemedTextarea value={form.seoDescription} onChange={set("seoDescription")} placeholder="Meta description" /></FieldWrap>
// //         </div>
// //       )}

// //       {/* Form footer */}
// //       <div className="flex items-center justify-between mt-7 pt-5"
// //         style={{ borderTop: "1px solid var(--border-color)" }}>
// //         <button type="button" onClick={() => setTab((t) => Math.max(0, t - 1))}
// //           className="btn-secondary"
// //           style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", visibility: tab === 0 ? "hidden" : "visible" }}>
// //           ← Back
// //         </button>
// //         <div className="flex gap-2.5">
// //           <button type="button" onClick={onClose} className="btn-secondary"
// //             style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
// //             Cancel
// //           </button>
// //           {tab < TABS.length - 1 ? (
// //             <button type="button"
// //               onClick={() => {
// //                 if (tab === 0 && (!form.name.trim() || !form.slug.trim() || !form.category)) {
// //                   setFormError("Name, Slug and Category are required.");
// //                   return;
// //                 }
// //                 setFormError("");
// //                 setTab((t) => t + 1);
// //               }}
// //               className="btn-primary"
// //               style={{ padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
// //               Next →
// //             </button>
// //           ) : (
// //             <button type="button" onClick={handleSubmit} disabled={loading}
// //               className="btn-primary"
// //               style={{ padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", opacity: loading ? 0.6 : 1 }}>
// //               {loading ? "Saving..." : "Save Product"}
// //             </button>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // /* ════════════════════════════════════════════════════
// //    LOW STOCK MODAL
// // ════════════════════════════════════════════════════ */
// // function LowStockModal({ data, onClose }) {
// //   return (
// //     <Modal title="Low Stock Products" onClose={onClose}>
// //       {!data?.length ? (
// //         <p className="text-center text-sm py-10" style={{ color: "var(--text-muted)" }}>
// //           All products are well stocked!
// //         </p>
// //       ) : (
// //         <div className="overflow-x-auto rounded-lg" style={{ border: "1px solid var(--border-color)" }}>
// //           <table className="table">
// //             <thead>
// //               <tr>{["Product", "SKU", "Size", "Colour", "Stock", "Threshold"].map((h) => <th key={h}>{h}</th>)}</tr>
// //             </thead>
// //             <tbody>
// //               {data.flatMap((p) =>
// //                 p.variants
// //                   .filter((v) => v.stockQty <= v.lowStockThreshold)
// //                   .map((v, i) => (
// //                     <tr key={`${p._id}-${i}`}>
// //                       <td className="font-semibold" style={{ color: "var(--text-primary)" }}>{p.name}</td>
// //                       <td style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{v.sku}</td>
// //                       <td>{v.size}</td>
// //                       <td>
// //                         <span className="flex items-center gap-1.5">
// //                           <span className="w-3 h-3 rounded-full"
// //                             style={{ background: v.hex, border: "1px solid var(--border-color)" }} />
// //                           {v.colour}
// //                         </span>
// //                       </td>
// //                       <td className="font-bold" style={{ color: "var(--status-cancelled)" }}>{v.stockQty}</td>
// //                       <td className="font-semibold" style={{ color: "var(--status-pending)" }}>{v.lowStockThreshold}</td>
// //                     </tr>
// //                   ))
// //               )}
// //             </tbody>
// //           </table>
// //         </div>
// //       )}
// //       <div className="flex justify-end pt-5 mt-5" style={{ borderTop: "1px solid var(--border-color)" }}>
// //         <button type="button" onClick={onClose} className="btn-secondary"
// //           style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
// //           Close
// //         </button>
// //       </div>
// //     </Modal>
// //   );
// // }

// // /* ════════════════════════════════════════════════════
// //    DELETE / TOGGLE MODAL
// // ════════════════════════════════════════════════════ */
// // function DeleteModal({ product, onConfirm, onClose, loading }) {
// //   return (
// //     <Modal title="Toggle Product Status" onClose={onClose}>
// //       <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
// //         Are you sure you want to toggle status for{" "}
// //         <strong style={{ color: "var(--text-primary)" }}>{product.name}</strong>?{" "}
// //         {product.status === "active" ? "It will be marked inactive." : "It will be reactivated."}
// //       </p>
// //       <div className="flex justify-end gap-2.5">
// //         <button type="button" onClick={onClose} className="btn-secondary"
// //           style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
// //           Cancel
// //         </button>
// //         <button type="button" onClick={onConfirm} disabled={loading}
// //           style={{
// //             padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700,
// //             cursor: "pointer", border: "none", color: "#fff", opacity: loading ? 0.6 : 1,
// //             background: product.status === "active" ? "var(--status-cancelled)" : "#ff3da0",
// //           }}>
// //           {loading ? "Processing..." : product.status === "active" ? "Deactivate" : "Activate"}
// //         </button>
// //       </div>
// //     </Modal>
// //   );
// // }

// // /* ════════════════════════════════════════════════════
// //    PRODUCT THUMBNAIL
// // ════════════════════════════════════════════════════ */
// // const Thumb = ({ p, size = 40 }) =>
// //   p.images?.[0]?.url ? (
// //     <img src={p.images[0].url} alt={p.name}
// //       className="object-cover rounded-lg flex-shrink-0"
// //       style={{ width: size, height: size, border: "1px solid var(--border-color)" }} />
// //   ) : (
// //     <div className="rounded-lg flex-shrink-0 flex items-center justify-center"
// //       style={{ width: size, height: size, background: "var(--bg-surface)", border: "1px solid var(--border-color)" }}>
// //       <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
// //         stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
// //         <rect x="3" y="3" width="18" height="18" rx="2" />
// //         <circle cx="8.5" cy="8.5" r="1.5" />
// //         <path d="M21 15l-5-5L5 21" />
// //       </svg>
// //     </div>
// //   );

// // /* ════════════════════════════════════════════════════
// //    STOCK LABEL
// // ════════════════════════════════════════════════════ */
// // const StockLabel = ({ qty }) => {
// //   const color = qty === 0
// //     ? "var(--status-cancelled)"
// //     : qty <= 10
// //       ? "var(--status-pending)"
// //       : "#ff3da0";
// //   return <span style={{ color, fontWeight: 700, fontSize: 12 }}>{qty}</span>;
// // };

// // /* ════════════════════════════════════════════════════
// //    MAIN PRODUCTS PAGE
// // ════════════════════════════════════════════════════ */
// // const Products = () => {
// //   const [page, setPage] = useState(1);
// //   const [search, setSearch] = useState("");
// //   const [statusFilter, setStatusFilter] = useState("");
// //   const [modal, setModal] = useState(null);
// //   const [selected, setSelected] = useState(null);
// //   const [toast, setToast] = useState("");

// //   const { data, isLoading, isError } = useAdminGetAllProductsQuery({ page, limit: 10, status: statusFilter || undefined });
// //   const { data: lowStockRes } = useGetLowStockProductsQuery();
// //   const { data: categoriesRes } = useGetCategoriesQuery();

// //   const [createProduct, { isLoading: creating }] = useCreateProductMutation();
// //   const [updateProduct, { isLoading: updating }] = useUpdateProductMutation();
// //   const [deleteProduct, { isLoading: deleting }] = useDeleteProductMutation();

// //   const products = data?.data?.products || [];
// //   const pagination = data?.data?.pagination || {};
// //   const lowStock = lowStockRes?.data || [];
// //   const categories = categoriesRes?.data || [];

// //   const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };
// //   const closeModal = () => { setModal(null); setSelected(null); };

// //   const filtered = products.filter(
// //     (p) =>
// //       p.name.toLowerCase().includes(search.toLowerCase()) ||
// //       (p.brand || "").toLowerCase().includes(search.toLowerCase())
// //   );

// //   const handleCreate = async (payload) => {
// //     try { await createProduct(payload).unwrap(); closeModal(); showToast("Product created!"); }
// //     catch (e) { showToast(e?.data?.message || "Error creating product"); }
// //   };
// //   const handleUpdate = async (payload) => {
// //     try { await updateProduct({ id: selected._id, ...payload }).unwrap(); closeModal(); showToast("Product updated!"); }
// //     catch (e) { showToast(e?.data?.message || "Error updating product"); }
// //   };
// //   const handleDelete = async () => {
// //     try { await deleteProduct(selected._id).unwrap(); closeModal(); showToast(selected.status === "active" ? "Product deactivated" : "Product activated!"); }
// //     catch (e) { showToast(e?.data?.message || "Error updating product"); }
// //   };

// //   const inStock = products.filter((p) => p.totalStock > 0).length;
// //   const outOfStock = products.filter((p) => p.totalStock === 0).length;

// //   return (
// //     <>
// //       {/* ── Toast ── */}
// //       {toast && (
// //         <div className="fixed top-5 right-5 z-[999] surface rounded-xl px-5 py-3 text-sm font-semibold"
// //           style={{ color: "var(--text-primary)", boxShadow: "0 4px 20px rgba(0,0,0,0.4)" }}>
// //           {toast}
// //         </div>
// //       )}

// //       <div className="p-4 md:p-6 min-h-screen flex flex-col gap-5"
// //         style={{ background: "var(--bg-main)" }}>

// //         {/* ── Stat Cards ── */}
// //         <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
// //           {[
// //             { label: "Total Products", value: pagination.total || 0, color: "var(--text-primary)", action: null },
// //             { label: "In Stock", value: inStock, color: "#ff3da0", action: null },
// //             { label: "Out of Stock", value: outOfStock, color: "var(--status-cancelled)", action: null },
// //             { label: "Low Stock Alerts", value: lowStock.length, color: "var(--status-pending)", action: () => setModal("lowstock") },
// //           ].map(({ label, value, color, action }) => (
// //             <div key={label} className="surface rounded-xl p-4 md:p-5"
// //               style={{ cursor: action ? "pointer" : "default" }}
// //               onClick={action}>
// //               <p className="m-0 mb-1.5 text-[11px] font-semibold uppercase tracking-widest"
// //                 style={{ color: "var(--text-muted)" }}>
// //                 {label}
// //               </p>
// //               <p className="m-0 text-2xl md:text-3xl font-bold" style={{ color }}>
// //                 {isLoading ? "—" : value}
// //               </p>
// //             </div>
// //           ))}
// //         </div>

// //         {/* ── Toolbar ── */}
// //         <div className="surface rounded-xl px-4 md:px-5 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
// //           <h2 className="m-0 text-sm font-bold" style={{ color: "var(--text-primary)" }}>
// //             Products List
// //           </h2>
// //           <div className="flex flex-wrap items-center gap-2.5">
// //             <input
// //               className="input text-sm flex-1 min-w-[160px] md:w-56 md:flex-none"
// //               type="text"
// //               placeholder="Search by name or brand..."
// //               value={search}
// //               onChange={(e) => setSearch(e.target.value)}
// //             />
// //             <select
// //               className="input text-sm cursor-pointer"
// //               value={statusFilter}
// //               onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
// //             >
// //               <option value="">All Status</option>
// //               <option value="active">Active</option>
// //               <option value="inactive">Inactive</option>
// //               <option value="draft">Draft</option>
// //             </select>
// //             <button type="button" onClick={() => setModal("create")}
// //               className="btn-primary text-sm font-bold whitespace-nowrap cursor-pointer">
// //               + Add Product
// //             </button>
// //           </div>
// //         </div>

// //         {/* ── Table + Cards ── */}
// //         <div className="surface rounded-xl overflow-hidden">
// //           {isLoading ? (
// //             <div className="flex flex-col gap-3 p-5">
// //               {Array.from({ length: 5 }).map((_, i) => (
// //                 <div key={i} className="h-3.5 rounded-lg animate-pulse"
// //                   style={{ width: `${50 + (i * 11) % 40}%`, background: "var(--bg-surface-light)" }} />
// //               ))}
// //             </div>
// //           ) : isError ? (
// //             <div className="text-center py-14 text-sm" style={{ color: "var(--status-cancelled)" }}>
// //               Failed to load products.
// //             </div>
// //           ) : (
// //             <>
// //               {/* ════ DESKTOP TABLE ════ */}
// //               <div className="hidden md:block overflow-x-auto">
// //                 <table className="table">
// //                   <thead>
// //                     <tr>
// //                       {["Product", "Brand", "Category", "Price", "Stock", "Status", "Visibility", "Actions"].map((h) => (
// //                         <th key={h}>{h}</th>
// //                       ))}
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     {filtered.length === 0 ? (
// //                       <tr>
// //                         <td colSpan={8} className="text-center py-12" style={{ color: "var(--text-muted)" }}>
// //                           No products found
// //                         </td>
// //                       </tr>
// //                     ) : filtered.map((p) => (
// //                       <tr key={p._id}>
// //                         <td>
// //                           <div className="flex items-center gap-3">
// //                             <Thumb p={p} size={40} />
// //                             <div>
// //                               <p className="m-0 font-semibold text-xs leading-tight" style={{ color: "var(--text-primary)" }}>{p.name}</p>
// //                               <p className="m-0 text-[11px] mt-0.5" style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{p.slug}</p>
// //                             </div>
// //                           </div>
// //                         </td>
// //                         <td className="text-xs" style={{ color: "var(--text-muted)" }}>{p.brand || "—"}</td>
// //                         <td className="text-xs" style={{ color: "var(--text-muted)" }}>{p.category?.name || p.category || "—"}</td>
// //                         <td>
// //                           <span className="font-bold text-xs" style={{ color: "var(--text-primary)" }}>₹{p.minPrice}</span>
// //                           {p.mrp > p.minPrice && (
// //                             <span className="text-[11px] ml-1.5 line-through" style={{ color: "var(--text-muted)" }}>₹{p.mrp}</span>
// //                           )}
// //                         </td>
// //                         <td><StockLabel qty={p.totalStock} /></td>
// //                         <td><span className={`status-badge status-${p.status}`}>{p.status}</span></td>
// //                         <td className="text-xs capitalize" style={{ color: "var(--text-muted)" }}>{p.visibility}</td>
// //                         <td>
// //                           <div className="flex gap-2">
// //                             <button type="button"
// //                               onClick={() => { setSelected(p); setModal("edit"); }}
// //                               className="btn-secondary"
// //                               style={{ padding: "4px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
// //                               Edit
// //                             </button>
// //                             <button type="button"
// //                               onClick={() => { setSelected(p); setModal("delete"); }}
// //                               style={{
// //                                 padding: "4px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer",
// //                                 background: p.status === "active" ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
// //                                 color: p.status === "active" ? "var(--status-cancelled)" : "#ff3da0",
// //                                 border: p.status === "active" ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(16,185,129,0.3)",
// //                               }}>
// //                               {p.status === "active" ? "Deactivate" : "Activate"}
// //                             </button>
// //                           </div>
// //                         </td>
// //                       </tr>
// //                     ))}
// //                   </tbody>
// //                 </table>
// //               </div>

// //               {/* ════ MOBILE CARDS ════ */}
// //               <div className="flex flex-col gap-3 p-3 md:hidden">
// //                 {filtered.length === 0 ? (
// //                   <div className="text-center py-10 text-sm" style={{ color: "var(--text-muted)" }}>
// //                     No products found
// //                   </div>
// //                 ) : filtered.map((p) => (
// //                   <div key={p._id} className="rounded-xl p-3.5 flex flex-col gap-3"
// //                     style={{ background: "var(--bg-surface-light)", border: "1px solid var(--border-color)" }}>

// //                     {/* Top row */}
// //                     <div className="flex items-start gap-3">
// //                       <Thumb p={p} size={52} />
// //                       <div className="flex-1 min-w-0">
// //                         <p className="m-0 font-semibold text-sm leading-tight truncate" style={{ color: "var(--text-primary)" }}>{p.name}</p>
// //                         <p className="m-0 text-[11px] mt-0.5 truncate" style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{p.slug}</p>
// //                         <div className="flex flex-wrap gap-1.5 mt-1.5">
// //                           <span className={`status-badge status-${p.status}`}>{p.status}</span>
// //                           <span className="text-[10px] capitalize self-center" style={{ color: "var(--text-muted)" }}>{p.visibility}</span>
// //                         </div>
// //                       </div>
// //                     </div>

// //                     {/* Meta grid */}
// //                     <div className="grid grid-cols-2 gap-2">
// //                       {[
// //                         { label: "Brand", value: p.brand || "—" },
// //                         { label: "Category", value: p.category?.name || p.category || "—" },
// //                       ].map(({ label, value }) => (
// //                         <div key={label}>
// //                           <p className="m-0 mb-0.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>{label}</p>
// //                           <p className="m-0 text-xs" style={{ color: "var(--text-primary)" }}>{value}</p>
// //                         </div>
// //                       ))}
// //                       <div>
// //                         <p className="m-0 mb-0.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Price</p>
// //                         <p className="m-0 text-xs">
// //                           <span className="font-bold" style={{ color: "var(--text-primary)" }}>₹{p.minPrice}</span>
// //                           {p.mrp > p.minPrice && (
// //                             <span className="text-[11px] ml-1 line-through" style={{ color: "var(--text-muted)" }}>₹{p.mrp}</span>
// //                           )}
// //                         </p>
// //                       </div>
// //                       <div>
// //                         <p className="m-0 mb-0.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Stock</p>
// //                         <StockLabel qty={p.totalStock} />
// //                         <span className="text-[11px] ml-1" style={{ color: "var(--text-muted)" }}>units</span>
// //                       </div>
// //                     </div>

// //                     {/* Actions */}
// //                     <div className="flex gap-2 pt-2.5" style={{ borderTop: "1px solid var(--border-color)" }}>
// //                       <button type="button"
// //                         onClick={() => { setSelected(p); setModal("edit"); }}
// //                         className="btn-secondary flex-1 text-xs font-semibold cursor-pointer"
// //                         style={{ padding: "7px 0", borderRadius: 7 }}>
// //                         Edit
// //                       </button>
// //                       <button type="button"
// //                         onClick={() => { setSelected(p); setModal("delete"); }}
// //                         className="flex-1 text-xs font-semibold cursor-pointer"
// //                         style={{
// //                           padding: "7px 0", borderRadius: 7,
// //                           background: p.status === "active" ? "#ff3da0" : "#ff3da0",
// //                           color: p.status === "active" ? "#ff3da0" : "#ff3da0",
// //                           border: p.status === "active" ? "1px solid #ff3da0" : "1px solid #ff3da0",
// //                         }}
                        
// //                         >
// //                         {p.status === "active" ? "Deactivate" : "Activate"}
// //                       </button>
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>

// //               {/* ════ PAGINATION ════ */}
// //               <Pagination
// //                 page={page}
// //                 totalPages={pagination.totalPages}
// //                 total={pagination.total}
// //                 onPageChange={(p) => setPage(p)}
// //               />
// //             </>
// //           )}
// //         </div>
// //       </div>

// //       {/* ── Modals ── */}
// //       {modal === "create" && (
// //         <Modal title="Create Product" onClose={closeModal}>
// //           <ProductForm categories={categories} onSubmit={handleCreate} onClose={closeModal} loading={creating} />
// //         </Modal>
// //       )}
// //       {modal === "edit" && selected && (
// //         <Modal title="Edit Product" onClose={closeModal}>
// //           <ProductForm
// //             categories={categories}
// //             initial={{
// //               ...selected,
// //               tags: Array.isArray(selected.tags) ? selected.tags.join(", ") : selected.tags || "",
// //               badges: Array.isArray(selected.badges) ? selected.badges.join(", ") : selected.badges || "",
// //               isFeatured: String(selected.isFeatured),
// //               material: selected.clothDetails?.material || "",
// //               fit: selected.clothDetails?.fit || "",
// //               sleeve: selected.clothDetails?.sleeve || "",
// //               washCare: selected.clothDetails?.washCare || "",
// //             }}
// //             onSubmit={handleUpdate}
// //             onClose={closeModal}
// //             loading={updating}
// //           />
// //         </Modal>
// //       )}
// //       {modal === "delete" && selected && <DeleteModal product={selected} onConfirm={handleDelete} onClose={closeModal} loading={deleting} />}
// //       {modal === "lowstock" && <LowStockModal data={lowStock} onClose={closeModal} />}
// //     </>
// //   );
// // };

// // export default Products;

// import { useState } from "react";
// import "../../styles/theme.css";
// import Pagination from "../pagination/pagination.jsx"
// import {
//   useAdminGetAllProductsQuery,
//   useGetLowStockProductsQuery,
//   useCreateProductMutation,
//   useUpdateProductMutation,
//   useDeleteProductMutation,
//   useGetCategoriesQuery,
//   useGetAllMediaQuery,
//   useGetMediaByEntityQuery,
// } from "../../features/products/Productapislice.js";

// /* ════════════════════════════════════════════════════
//    CONSTANTS
// ════════════════════════════════════════════════════ */
// const EMPTY_FORM = {
//   name: "", slug: "", shortDescription: "", description: "",
//   brand: "", category: "", subCategory: "",
//   tags: "", badges: "",
//   isFeatured: "false", visibility: "public", status: "active",
//   seoTitle: "", seoDescription: "",
//   material: "", fit: "", sleeve: "", washCare: "",
// };

// const EMPTY_VARIANT = {
//   sku: "", size: "", colour: "", hex: "#000000",
//   mrp: "", price: "", stockQty: "", lowStockThreshold: "5",
// };

// const TABS = ["Basic Info", "Cloth Details", "Variants", "Images", "SEO"];

// /* ════════════════════════════════════════════════════
//    REUSABLE FIELD COMPONENTS  (theme.css .input class)
// ════════════════════════════════════════════════════ */
// const FieldLabel = ({ children }) => (
//   <label style={{
//     display: "block", marginBottom: 5,
//     fontSize: 11, fontWeight: 600,
//     color: "var(--text-muted)",
//     textTransform: "uppercase", letterSpacing: "0.07em",
//   }}>
//     {children}
//   </label>
// );

// const FieldWrap = ({ label, children }) => (
//   <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
//     <FieldLabel>{label}</FieldLabel>
//     {children}
//   </div>
// );

// const ThemedInput = ({ value, onChange, placeholder, type = "text", ...rest }) => (
//   <input
//     type={type}
//     value={value ?? ""}
//     onChange={onChange}
//     placeholder={placeholder}
//     className="input"
//     style={{ width: "100%", boxSizing: "border-box", fontSize: 13 }}
//     {...rest}
//   />
// );

// const ThemedSelect = ({ value, onChange, children }) => (
//   <select
//     value={value ?? ""}
//     onChange={onChange}
//     className="input"
//     style={{ width: "100%", boxSizing: "border-box", fontSize: 13 }}
//   >
//     {children}
//   </select>
// );

// const ThemedTextarea = ({ value, onChange, placeholder }) => (
//   <textarea
//     value={value ?? ""}
//     onChange={onChange}
//     placeholder={placeholder}
//     rows={3}
//     className="input"
//     style={{ width: "100%", boxSizing: "border-box", fontSize: 13, resize: "vertical" }}
//   />
// );

// /* ════════════════════════════════════════════════════
//    MODAL WRAPPER  (theme.css .surface variables)
// ════════════════════════════════════════════════════ */
// const Modal = ({ title, onClose, children }) => (
//   <div
//     className="fixed inset-0 z-50 flex items-center justify-center p-4"
//     style={{ background: "rgba(0,0,0,0.72)" }}
//     onClick={onClose}
//   >
//     <div
//       className="surface w-full rounded-xl flex flex-col"
//       style={{ maxWidth: 800, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
//       onClick={(e) => e.stopPropagation()}
//     >
//       {/* sticky header */}
//       <div
//         className="surface flex items-center justify-between px-6 py-4 flex-shrink-0 sticky top-0 z-10"
//         style={{ borderBottom: "1px solid var(--border-color)" }}
//       >
//         <h3 className="m-0 text-sm font-bold" style={{ color: "var(--text-primary)" }}>{title}</h3>
//         <button
//           type="button"
//           onClick={onClose}
//           style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 22, cursor: "pointer", lineHeight: 1 }}
//         >
//           ✕
//         </button>
//       </div>
//       <div className="px-6 py-6">{children}</div>
//     </div>
//   </div>
// );

// /* ════════════════════════════════════════════════════
//    MEDIA PICKER
// ════════════════════════════════════════════════════ */
// function MediaPicker({ selectedImages, setSelectedImages }) {
//   const [selectedFolder, setSelectedFolder] = useState("");

//   const { data: mediaFolders, isLoading: foldersLoading } = useGetAllMediaQuery({ page: 1, limit: 10 });
//   const { data: mediaEntityRes, isFetching: imagesLoading } = useGetMediaByEntityQuery(
//     selectedFolder, { skip: !selectedFolder }
//   );

//   // API: { data: { data: [...] } } for folders, { data: { images: [...] } } for entity
//   const folders      = mediaFolders?.data?.data || [];
//   const folderImages = mediaEntityRes?.data?.images || [];

//   const toggleImage = (img) => {
//     const exists = selectedImages.find((i) => i._id === img._id);
//     if (exists) {
//       const updated = selectedImages
//         .filter((i) => i._id !== img._id)
//         .map((i, idx) => ({ ...i, sortOrder: idx + 1, isPrimary: idx === 0 }));
//       setSelectedImages(updated);
//     } else {
//       setSelectedImages([
//         ...selectedImages,
//         { ...img, sortOrder: selectedImages.length + 1, isPrimary: selectedImages.length === 0 },
//       ]);
//     }
//   };

//   const removeSelected = (imgId) => {
//     const updated = selectedImages
//       .filter((i) => i._id !== imgId)
//       .map((i, idx) => ({ ...i, sortOrder: idx + 1, isPrimary: idx === 0 }));
//     setSelectedImages(updated);
//   };

//   const setPrimary = (imgId) =>
//     setSelectedImages(selectedImages.map((i) => ({ ...i, isPrimary: i._id === imgId })));

//   return (
//     <div className="flex flex-col gap-5">
//       <FieldWrap label="Select Media Folder">
//         <ThemedSelect value={selectedFolder} onChange={(e) => setSelectedFolder(e.target.value)}>
//           <option value="">-- Choose a folder --</option>
//           {foldersLoading
//             ? <option disabled>Loading...</option>
//             : folders.map((folder) => (
//                 <option key={folder._id} value={folder._id}>
//                   {folder.baseName} ({folder.entityType})
//                 </option>
//               ))}
//         </ThemedSelect>
//       </FieldWrap>

//       {selectedFolder && (
//         <div>
//           <p className="text-[11px] font-semibold uppercase tracking-widest mb-2.5"
//             style={{ color: "var(--text-muted)" }}>
//             Click images to select
//           </p>
//           {imagesLoading ? (
//             <div className="text-center py-8 text-sm" style={{ color: "var(--text-muted)" }}>
//               Loading images...
//             </div>
//           ) : folderImages.length === 0 ? (
//             <div className="text-center py-8 text-sm rounded-xl"
//               style={{ color: "var(--text-muted)", border: "2px dashed var(--border-light)" }}>
//               No images in this folder
//             </div>
//           ) : (
//             <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
//               {folderImages.map((img) => {
//                 const isSelected = !!selectedImages.find((i) => i._id === img._id);
//                 const selIndex   = selectedImages.findIndex((i) => i._id === img._id);
//                 return (
//                   <button key={img._id} type="button" onClick={() => toggleImage(img)}
//                     className="relative overflow-hidden rounded-lg cursor-pointer"
//                     style={{
//                       padding: 0, background: "none",
//                       border: `2px solid ${isSelected ? "#ff3da0" : "var(--border-color)"}`,
//                     }}
//                   >
//                     <img src={img.url} alt={img.altText || "media"}
//                       className="w-full object-cover block" style={{ height: 72 }} />
//                     {isSelected && (
//                       <div className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
//                         style={{ background: "#ff3da0" }}>
//                         {selIndex + 1}
//                       </div>
//                     )}
//                     {isSelected && selIndex === 0 && (
//                       <div className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-bold py-0.5"
//                         style={{ background: "rgba(255,61,160,0.85)" }}>
//                         PRIMARY
//                       </div>
//                     )}
//                   </button>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       )}

//       {selectedImages.length > 0 && (
//         <div>
//           <p className="text-[11px] font-semibold uppercase tracking-widest mb-2.5"
//             style={{ color: "var(--text-muted)" }}>
//             Selected Images ({selectedImages.length})
//           </p>
//           <div className="flex flex-wrap gap-3">
//             {selectedImages.map((img, index) => (
//               <div key={img._id} className="relative">
//                 <img src={img.url} alt={img.altText || "selected"}
//                   className="w-20 h-20 object-cover rounded-lg block"
//                   style={{ border: `2px solid ${img.isPrimary ? "#ff3da0" : "var(--border-color)"}` }}
//                 />
//                 {img.isPrimary ? (
//                   <span className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-bold py-0.5 rounded-b-lg"
//                     style={{ background: "#ff3da0" }}>
//                     PRIMARY
//                   </span>
//                 ) : (
//                   <button type="button" onClick={() => setPrimary(img._id)}
//                     className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-bold py-0.5 rounded-b-lg border-none cursor-pointer"
//                     style={{ background: "rgba(0,0,0,0.6)" }}>
//                     Set Primary
//                   </button>
//                 )}
//                 <button type="button" onClick={() => removeSelected(img._id)}
//                   className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full border-none cursor-pointer flex items-center justify-center text-[13px] font-bold text-white leading-none"
//                   style={{ background: "var(--status-cancelled)" }}>
//                   ×
//                 </button>
//                 <span className="absolute top-1 left-1 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
//                   style={{ background: "rgba(0,0,0,0.5)" }}>
//                   {index + 1}
//                 </span>
//               </div>
//             ))}
//           </div>
//           <p className="text-[11px] mt-2" style={{ color: "var(--text-muted)" }}>
//             Click "Set Primary" to change the primary image.
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ════════════════════════════════════════════════════
//    PRODUCT FORM
// ════════════════════════════════════════════════════ */
// function ProductForm({ initial, onSubmit, onClose, loading, categories = [] }) {
//   const [tab,            setTab]            = useState(0);
//   const [form,           setForm]           = useState({ ...EMPTY_FORM, ...initial });
//   const [variants,       setVariants]       = useState(initial?.variants || []);
//   const [selectedImages, setSelectedImages] = useState(
//     initial?.images?.map((img, idx) => ({ ...img, sortOrder: idx + 1 })) || []
//   );
//   const [newV,         setNewV]         = useState(EMPTY_VARIANT);
//   const [variantError, setVariantError] = useState("");
//   const [formError,    setFormError]    = useState("");

//   const set  = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
//   const setN = (key) => (e) => setNewV((v) => ({ ...v, [key]: e.target.value }));

//   const addVariant = () => {
//     if (!newV.sku.trim())  { setVariantError("SKU is required");  return; }
//     if (!newV.size.trim()) { setVariantError("Size is required"); return; }
//     setVariantError("");
//     setVariants((v) => [...v, { ...newV }]);
//     setNewV(EMPTY_VARIANT);
//   };

//   const handleSubmit = async () => {
//     if (!form.name.trim() || !form.slug.trim() || !form.category) {
//       setFormError("Name, Slug and Category are required.");
//       setTab(0);
//       return;
//     }
//     setFormError("");
//     const payload = {
//       ...form,
//       isFeatured: form.isFeatured === "true",
//       tags:   typeof form.tags   === "string" ? form.tags.split(",").map((t) => t.trim()).filter(Boolean)   : form.tags,
//       badges: typeof form.badges === "string" ? form.badges.split(",").map((b) => b.trim()).filter(Boolean) : form.badges,
//       clothDetails: { material: form.material, fit: form.fit, sleeve: form.sleeve, washCare: form.washCare },
//       variants,
//       images: selectedImages.map((img) => ({
//         url: img.url, key: img.key, alt: img.altText || "",
//         isPrimary: img.isPrimary, sortOrder: img.sortOrder,
//       })),
//     };
//     delete payload.material; delete payload.fit;
//     delete payload.sleeve;   delete payload.washCare;
//     await onSubmit(payload);
//   };

//   return (
//     <div>
//       {/* Tab bar */}
//       <div className="flex flex-wrap gap-2 mb-6">
//         {TABS.map((t, i) => (
//           <button key={t} type="button" onClick={() => setTab(i)}
//             className="px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer border-none transition-colors"
//             style={{
//               background: tab === i ? "#ff3da0" : "var(--bg-surface-light)",
//               color:      tab === i ? "#fff"                 : "var(--text-muted)",
//             }}
//           >
//             {t}
//             {i === 3 && selectedImages.length > 0 && (
//               <span className="ml-1.5 px-1.5 rounded-full text-[10px] font-bold"
//                 style={{ background: "#fff", color: "#ff3da0" }}>
//                 {selectedImages.length}
//               </span>
//             )}
//           </button>
//         ))}
//       </div>

//       {/* ── Basic Info ── */}
//       {tab === 0 && (
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//           {formError && (
//             <div className="col-span-full rounded-lg px-4 py-2.5 text-xs font-semibold"
//               style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "var(--status-cancelled)" }}>
//               {formError}
//             </div>
//           )}
//           <FieldWrap label="Name *"><ThemedInput value={form.name} onChange={set("name")} placeholder="Product name" /></FieldWrap>
//           <FieldWrap label="Slug *"><ThemedInput value={form.slug} onChange={set("slug")} placeholder="product-slug" /></FieldWrap>
//           <FieldWrap label="Brand"><ThemedInput value={form.brand} onChange={set("brand")} placeholder="Brand name" /></FieldWrap>
//           <FieldWrap label="Category *">
//             <ThemedSelect value={form.category} onChange={(e) => {
//               setForm((f) => ({ ...f, category: e.target.value, subCategory: "" }));
//             }}>
//               <option value="">Select main category</option>
//               {/* Only top-level categories (parent === null) */}
//               {categories
//                 .filter((c) => c.isActive && c.parent === null)
//                 .sort((a, b) => a.sortOrder - b.sortOrder)
//                 .map((c) => (
//                   <option key={c._id} value={c.name}>{c.name}</option>
//                 ))}
//             </ThemedSelect>
//           </FieldWrap>
//           <FieldWrap label="Sub Category">
//             <ThemedSelect
//               value={form.subCategory}
//               onChange={set("subCategory")}
//               disabled={!form.category}
//             >
//               <option value="">
//                 {form.category ? "Select sub category" : "Select a category first"}
//               </option>
//               {categories
//                 .filter((c) => c.isActive && c.parent === form.category)
//                 .sort((a, b) => a.sortOrder - b.sortOrder)
//                 .map((c) => (
//                   <option key={c._id} value={c.name}>{c.name}</option>
//                 ))}
//             </ThemedSelect>
//           </FieldWrap>
//           <FieldWrap label="Status">
//             <ThemedSelect value={form.status} onChange={set("status")}>
//               <option value="active">Active</option>
//               <option value="inactive">Inactive</option>
//               <option value="draft">Draft</option>
//             </ThemedSelect>
//           </FieldWrap>
//           <FieldWrap label="Visibility">
//             <ThemedSelect value={form.visibility} onChange={set("visibility")}>
//               <option value="public">Public</option>
//               <option value="private">Private</option>
//             </ThemedSelect>
//           </FieldWrap>
//           <FieldWrap label="Featured">
//             <ThemedSelect value={form.isFeatured} onChange={set("isFeatured")}>
//               <option value="false">No</option>
//               <option value="true">Yes</option>
//             </ThemedSelect>
//           </FieldWrap>
//           <FieldWrap label="Tags (comma separated)"><ThemedInput value={form.tags} onChange={set("tags")} placeholder="cotton, summer" /></FieldWrap>
//           <FieldWrap label="Badges (comma separated)"><ThemedInput value={form.badges} onChange={set("badges")} placeholder="New, Sale" /></FieldWrap>
//           <div className="col-span-full">
//             <FieldWrap label="Short Description"><ThemedInput value={form.shortDescription} onChange={set("shortDescription")} placeholder="One liner" /></FieldWrap>
//           </div>
//           <div className="col-span-full">
//             <FieldWrap label="Description"><ThemedTextarea value={form.description} onChange={set("description")} placeholder="Full product description" /></FieldWrap>
//           </div>
//         </div>
//       )}

//       {/* ── Cloth Details ── */}
//       {tab === 1 && (
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//           <FieldWrap label="Material"><ThemedInput value={form.material} onChange={set("material")} placeholder="e.g. 100% Cotton" /></FieldWrap>
//           <FieldWrap label="Fit">
//             <ThemedSelect value={form.fit} onChange={set("fit")}>
//               <option value="">Select fit</option>
//               {["Slim", "Fit", "Regular", "Oversize"].map((o) => <option key={o} value={o}>{o}</option>)}
//             </ThemedSelect>
//           </FieldWrap>
//           <FieldWrap label="Sleeve">
//             <ThemedSelect value={form.sleeve} onChange={set("sleeve")}>
//               <option value="">Select sleeve</option>
//               {["Half", "Full", "Sleeveless"].map((o) => <option key={o} value={o}>{o}</option>)}
//             </ThemedSelect>
//           </FieldWrap>
//           <FieldWrap label="Wash Care"><ThemedInput value={form.washCare} onChange={set("washCare")} placeholder="e.g. Machine wash cold" /></FieldWrap>
//         </div>
//       )}

//       {/* ── Variants ── */}
//       {tab === 2 && (
//         <div>
//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
//             <FieldWrap label="SKU *"><ThemedInput value={newV.sku} onChange={setN("sku")} placeholder="SKU-001" /></FieldWrap>
//             <FieldWrap label="Size *"><ThemedInput value={newV.size} onChange={setN("size")} placeholder="M" /></FieldWrap>
//             <FieldWrap label="Colour"><ThemedInput value={newV.colour} onChange={setN("colour")} placeholder="Blue" /></FieldWrap>
//             <FieldWrap label="Hex Colour">
//               <input type="color" value={newV.hex} onChange={setN("hex")}
//                 className="input"
//                 style={{ width: "100%", height: 40, cursor: "pointer", padding: 4 }} />
//             </FieldWrap>
//             <FieldWrap label="MRP"><ThemedInput type="number" value={newV.mrp} onChange={setN("mrp")} placeholder="999" /></FieldWrap>
//             <FieldWrap label="Price"><ThemedInput type="number" value={newV.price} onChange={setN("price")} placeholder="799" /></FieldWrap>
//             <FieldWrap label="Stock Qty"><ThemedInput type="number" value={newV.stockQty} onChange={setN("stockQty")} placeholder="50" /></FieldWrap>
//             <FieldWrap label="Low Stock Threshold"><ThemedInput type="number" value={newV.lowStockThreshold} onChange={setN("lowStockThreshold")} placeholder="5" /></FieldWrap>
//           </div>

//           {variantError && (
//             <p className="text-xs font-semibold mb-2.5" style={{ color: "var(--status-cancelled)" }}>{variantError}</p>
//           )}

//           <button type="button" onClick={addVariant} className="btn-primary mb-5"
//             style={{ fontSize: 12, fontWeight: 700 }}>
//             + Add Variant
//           </button>

//           {variants.length === 0 && (
//             <p className="text-xs" style={{ color: "var(--text-muted)" }}>
//               No variants added yet. Fill SKU & Size above then click Add Variant.
//             </p>
//           )}

//           {variants.length > 0 && (
//             <div className="overflow-x-auto rounded-lg" style={{ border: "1px solid var(--border-color)" }}>
//               <table className="table">
//                 <thead>
//                   <tr>{["SKU", "Size", "Colour", "MRP", "Price", "Stock", ""].map((h) => <th key={h}>{h}</th>)}</tr>
//                 </thead>
//                 <tbody>
//                   {variants.map((v, i) => (
//                     <tr key={i}>
//                       <td style={{ fontFamily: "monospace" }}>{v.sku}</td>
//                       <td>{v.size}</td>
//                       <td>
//                         <span className="flex items-center gap-1.5">
//                           <span className="w-3 h-3 rounded-full flex-shrink-0"
//                             style={{ background: v.hex, border: "1px solid var(--border-color)" }} />
//                           {v.colour}
//                         </span>
//                       </td>
//                       <td>₹{v.mrp}</td>
//                       <td>₹{v.price}</td>
//                       <td>{v.stockQty}</td>
//                       <td>
//                         <button type="button"
//                           onClick={() => setVariants((vl) => vl.filter((_, idx) => idx !== i))}
//                           style={{ background: "none", border: "none", cursor: "pointer", color: "var(--status-cancelled)", fontSize: 18, fontWeight: 700 }}>
//                           ×
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       )}

//       {/* ── Images ── */}
//       {tab === 3 && (
//         <MediaPicker selectedImages={selectedImages} setSelectedImages={setSelectedImages} />
//       )}

//       {/* ── SEO ── */}
//       {tab === 4 && (
//         <div className="flex flex-col gap-4">
//           <FieldWrap label="SEO Title"><ThemedInput value={form.seoTitle} onChange={set("seoTitle")} placeholder="SEO Title" /></FieldWrap>
//           <FieldWrap label="SEO Description"><ThemedTextarea value={form.seoDescription} onChange={set("seoDescription")} placeholder="Meta description" /></FieldWrap>
//         </div>
//       )}

//       {/* Form footer */}
//       <div className="flex items-center justify-between mt-7 pt-5"
//         style={{ borderTop: "1px solid var(--border-color)" }}>
//         <button type="button" onClick={() => setTab((t) => Math.max(0, t - 1))}
//           className="btn-secondary"
//           style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", visibility: tab === 0 ? "hidden" : "visible" }}>
//           ← Back
//         </button>
//         <div className="flex gap-2.5">
//           <button type="button" onClick={onClose} className="btn-secondary"
//             style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
//             Cancel
//           </button>
//           {tab < TABS.length - 1 ? (
//             <button type="button"
//               onClick={() => {
//                 if (tab === 0 && (!form.name.trim() || !form.slug.trim() || !form.category)) {
//                   setFormError("Name, Slug and Category are required.");
//                   return;
//                 }
//                 setFormError("");
//                 setTab((t) => t + 1);
//               }}
//               className="btn-primary"
//               style={{ padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
//               Next →
//             </button>
//           ) : (
//             <button type="button" onClick={handleSubmit} disabled={loading}
//               className="btn-primary"
//               style={{ padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", opacity: loading ? 0.6 : 1 }}>
//               {loading ? "Saving..." : "Save Product"}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ════════════════════════════════════════════════════
//    LOW STOCK MODAL
// ════════════════════════════════════════════════════ */
// function LowStockModal({ data, onClose }) {
//   return (
//     <Modal title="Low Stock Products" onClose={onClose}>
//       {!data?.length ? (
//         <p className="text-center text-sm py-10" style={{ color: "var(--text-muted)" }}>
//           All products are well stocked!
//         </p>
//       ) : (
//         <div className="overflow-x-auto rounded-lg" style={{ border: "1px solid var(--border-color)" }}>
//           <table className="table">
//             <thead>
//               <tr>{["Product", "SKU", "Size", "Colour", "Stock", "Threshold"].map((h) => <th key={h}>{h}</th>)}</tr>
//             </thead>
//             <tbody>
//               {data.flatMap((p) =>
//                 p.variants
//                   .filter((v) => v.stockQty <= v.lowStockThreshold)
//                   .map((v, i) => (
//                     <tr key={`${p._id}-${i}`}>
//                       <td className="font-semibold" style={{ color: "var(--text-primary)" }}>{p.name}</td>
//                       <td style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{v.sku}</td>
//                       <td>{v.size}</td>
//                       <td>
//                         <span className="flex items-center gap-1.5">
//                           <span className="w-3 h-3 rounded-full"
//                             style={{ background: v.hex, border: "1px solid var(--border-color)" }} />
//                           {v.colour}
//                         </span>
//                       </td>
//                       <td className="font-bold" style={{ color: "var(--status-cancelled)" }}>{v.stockQty}</td>
//                       <td className="font-semibold" style={{ color: "var(--status-pending)" }}>{v.lowStockThreshold}</td>
//                     </tr>
//                   ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//       <div className="flex justify-end pt-5 mt-5" style={{ borderTop: "1px solid var(--border-color)" }}>
//         <button type="button" onClick={onClose} className="btn-secondary"
//           style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
//           Close
//         </button>
//       </div>
//     </Modal>
//   );
// }

// /* ════════════════════════════════════════════════════
//    DELETE / TOGGLE MODAL
// ════════════════════════════════════════════════════ */
// function DeleteModal({ product, onConfirm, onClose, loading }) {
//   return (
//     <Modal title="Toggle Product Status" onClose={onClose}>
//       <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
//         Are you sure you want to toggle status for{" "}
//         <strong style={{ color: "var(--text-primary)" }}>{product.name}</strong>?{" "}
//         {product.status === "active" ? "It will be marked inactive." : "It will be reactivated."}
//       </p>
//       <div className="flex justify-end gap-2.5">
//         <button type="button" onClick={onClose} className="btn-secondary"
//           style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
//           Cancel
//         </button>
//         <button type="button" onClick={onConfirm} disabled={loading}
//           style={{
//             padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700,
//             cursor: "pointer", border: "none", color: "#fff", opacity: loading ? 0.6 : 1,
//             background: product.status === "active" ? "var(--status-cancelled)" : "#ff3da0",
//           }}>
//           {loading ? "Processing..." : product.status === "active" ? "Deactivate" : "Activate"}
//         </button>
//       </div>
//     </Modal>
//   );
// }

// /* ════════════════════════════════════════════════════
//    PRODUCT THUMBNAIL
// ════════════════════════════════════════════════════ */
// const Thumb = ({ p, size = 40 }) =>
//   p.images?.[0]?.url ? (
//     <img src={p.images[0].url} alt={p.name}
//       className="object-cover rounded-lg flex-shrink-0"
//       style={{ width: size, height: size, border: "1px solid var(--border-color)" }} />
//   ) : (
//     <div className="rounded-lg flex-shrink-0 flex items-center justify-center"
//       style={{ width: size, height: size, background: "var(--bg-surface)", border: "1px solid var(--border-color)" }}>
//       <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
//         stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
//         <rect x="3" y="3" width="18" height="18" rx="2"/>
//         <circle cx="8.5" cy="8.5" r="1.5"/>
//         <path d="M21 15l-5-5L5 21"/>
//       </svg>
//     </div>
//   );

// /* ════════════════════════════════════════════════════
//    STOCK LABEL
// ════════════════════════════════════════════════════ */
// const StockLabel = ({ qty }) => {
//   const color = qty === 0
//     ? "var(--status-cancelled)"
//     : qty <= 10
//     ? "var(--status-pending)"
//     : "#ff3da0";
//   return <span style={{ color, fontWeight: 700, fontSize: 12 }}>{qty}</span>;
// };

// /* ════════════════════════════════════════════════════
//    MAIN PRODUCTS PAGE
// ════════════════════════════════════════════════════ */
// const Products = () => {
//   const [page,         setPage]         = useState(1);
//   const [search,       setSearch]       = useState("");
//   const [statusFilter, setStatusFilter] = useState("");
//   const [modal,        setModal]        = useState(null);
//   const [selected,     setSelected]     = useState(null);
//   const [toast,        setToast]        = useState("");

//   const { data, isLoading, isError } = useAdminGetAllProductsQuery({ page, limit: 10, status: statusFilter || undefined });
//   const { data: lowStockRes }        = useGetLowStockProductsQuery();
//   const { data: categoriesRes }      = useGetCategoriesQuery();

//   const [createProduct, { isLoading: creating }] = useCreateProductMutation();
//   const [updateProduct, { isLoading: updating }] = useUpdateProductMutation();
//   const [deleteProduct, { isLoading: deleting }] = useDeleteProductMutation();

//   const products   = data?.data?.products   || [];
//   const pagination = data?.data?.pagination || {};
//   const lowStock   = lowStockRes?.data       || [];
//   const categories = categoriesRes?.data || [];

//   const showToast  = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };
//   const closeModal = () => { setModal(null); setSelected(null); };

//   const filtered = products.filter(
//     (p) =>
//       p.name.toLowerCase().includes(search.toLowerCase()) ||
//       (p.brand || "").toLowerCase().includes(search.toLowerCase())
//   );

//   const handleCreate = async (payload) => {
//     try   { await createProduct(payload).unwrap(); closeModal(); showToast("Product created!"); }
//     catch (e) { showToast(e?.data?.message || "Error creating product"); }
//   };
//   const handleUpdate = async (payload) => {
//     try   { await updateProduct({ id: selected._id, ...payload }).unwrap(); closeModal(); showToast("Product updated!"); }
//     catch (e) { showToast(e?.data?.message || "Error updating product"); }
//   };
//   const handleDelete = async () => {
//     try   { await deleteProduct(selected._id).unwrap(); closeModal(); showToast(selected.status === "active" ? "Product deactivated" : "Product activated!"); }
//     catch (e) { showToast(e?.data?.message || "Error updating product"); }
//   };

//   const inStock    = products.filter((p) => p.totalStock > 0).length;
//   const outOfStock = products.filter((p) => p.totalStock === 0).length;

//   return (
//     <>
//       {/* ── Toast ── */}
//       {toast && (
//         <div className="fixed top-5 right-5 z-[999] surface rounded-xl px-5 py-3 text-sm font-semibold"
//           style={{ color: "var(--text-primary)", boxShadow: "0 4px 20px rgba(0,0,0,0.4)" }}>
//           {toast}
//         </div>
//       )}

//       <div className="p-4 md:p-6 min-h-screen flex flex-col gap-5"
//         style={{ background: "var(--bg-main)" }}>

//         {/* ── Stat Cards ── */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
//           {[
//             { label: "Total Products",   value: pagination.total || 0, color: "var(--text-primary)",    action: null },
//             { label: "In Stock",         value: inStock,               color: "#ff3da0", action: null },
//             { label: "Out of Stock",     value: outOfStock,            color: "var(--status-cancelled)", action: null },
//             { label: "Low Stock Alerts", value: lowStock.length,       color: "var(--status-pending)",   action: () => setModal("lowstock") },
//           ].map(({ label, value, color, action }) => (
//             <div key={label} className="surface rounded-xl p-4 md:p-5"
//               style={{ cursor: action ? "pointer" : "default" }}
//               onClick={action}>
//               <p className="m-0 mb-1.5 text-[11px] font-semibold uppercase tracking-widest"
//                 style={{ color: "var(--text-muted)" }}>
//                 {label}
//               </p>
//               <p className="m-0 text-2xl md:text-3xl font-bold" style={{ color }}>
//                 {isLoading ? "—" : value}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* ── Toolbar ── */}
//         <div className="surface rounded-xl px-4 md:px-5 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
//           <h2 className="m-0 text-sm font-bold" style={{ color: "var(--text-primary)" }}>
//             Products List
//           </h2>
//           <div className="flex flex-wrap items-center gap-2.5">
//             <input
//               className="input text-sm flex-1 min-w-[160px] md:w-56 md:flex-none"
//               type="text"
//               placeholder="Search by name or brand..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//             <select
//               className="input text-sm cursor-pointer"
//               value={statusFilter}
//               onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
//             >
//               <option value="">All Status</option>
//               <option value="active">Active</option>
//               <option value="inactive">Inactive</option>
//               <option value="draft">Draft</option>
//             </select>
//             <button type="button" onClick={() => setModal("create")}
//               className="btn-primary text-sm font-bold whitespace-nowrap cursor-pointer">
//               + Add Product
//             </button>
//           </div>
//         </div>

//         {/* ── Table + Cards ── */}
//         <div className="surface rounded-xl overflow-hidden">
//           {isLoading ? (
//             <div className="flex flex-col gap-3 p-5">
//               {Array.from({ length: 5 }).map((_, i) => (
//                 <div key={i} className="h-3.5 rounded-lg animate-pulse"
//                   style={{ width: `${50 + (i * 11) % 40}%`, background: "var(--bg-surface-light)" }} />
//               ))}
//             </div>
//           ) : isError ? (
//             <div className="text-center py-14 text-sm" style={{ color: "var(--status-cancelled)" }}>
//               Failed to load products.
//             </div>
//           ) : (
//             <>
//               {/* ════ DESKTOP TABLE ════ */}
//               <div className="hidden md:block overflow-x-auto">
//                 <table className="table">
//                   <thead>
//                     <tr>
//                       {["Product", "Brand", "Category", "Price", "Stock", "Status", "Visibility", "Actions"].map((h) => (
//                         <th key={h}>{h}</th>
//                       ))}
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {filtered.length === 0 ? (
//                       <tr>
//                         <td colSpan={8} className="text-center py-12" style={{ color: "var(--text-muted)" }}>
//                           No products found
//                         </td>
//                       </tr>
//                     ) : filtered.map((p) => (
//                       <tr key={p._id}>
//                         <td>
//                           <div className="flex items-center gap-3">
//                             <Thumb p={p} size={40} />
//                             <div>
//                               <p className="m-0 font-semibold text-xs leading-tight" style={{ color: "var(--text-primary)" }}>{p.name}</p>
//                               <p className="m-0 text-[11px] mt-0.5" style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{p.slug}</p>
//                             </div>
//                           </div>
//                         </td>
//                         <td className="text-xs" style={{ color: "var(--text-muted)" }}>{p.brand || "—"}</td>
//                         <td className="text-xs" style={{ color: "var(--text-muted)" }}>{p.category?.name || p.category || "—"}</td>
//                         <td>
//                           <span className="font-bold text-xs" style={{ color: "var(--text-primary)" }}>₹{p.minPrice}</span>
//                           {p.mrp > p.minPrice && (
//                             <span className="text-[11px] ml-1.5 line-through" style={{ color: "var(--text-muted)" }}>₹{p.mrp}</span>
//                           )}
//                         </td>
//                         <td><StockLabel qty={p.totalStock} /></td>
//                         <td><span className={`status-badge status-${p.status}`}>{p.status}</span></td>
//                         <td className="text-xs capitalize" style={{ color: "var(--text-muted)" }}>{p.visibility}</td>
//                         <td>
//                           <div className="flex gap-2">
//                             <button type="button"
//                               onClick={() => { setSelected(p); setModal("edit"); }}
//                               className="btn-secondary"
//                               style={{ padding: "4px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
//                               Edit
//                             </button>
//                             <button type="button"
//                               onClick={() => { setSelected(p); setModal("delete"); }}
//                               style={{
//                                 padding: "4px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer",
//                                 background: p.status === "active" ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
//                                 color:      p.status === "active" ? "var(--status-cancelled)" : "#ff3da0",
//                                 border:     p.status === "active" ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(16,185,129,0.3)",
//                               }}>
//                               {p.status === "active" ? "Deactivate" : "Activate"}
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {/* ════ MOBILE CARDS ════ */}
//               <div className="flex flex-col gap-3 p-3 md:hidden">
//                 {filtered.length === 0 ? (
//                   <div className="text-center py-10 text-sm" style={{ color: "var(--text-muted)" }}>
//                     No products found
//                   </div>
//                 ) : filtered.map((p) => (
//                   <div key={p._id} className="rounded-xl p-3.5 flex flex-col gap-3"
//                     style={{ background: "var(--bg-surface-light)", border: "1px solid var(--border-color)" }}>

//                     {/* Top row */}
//                     <div className="flex items-start gap-3">
//                       <Thumb p={p} size={52} />
//                       <div className="flex-1 min-w-0">
//                         <p className="m-0 font-semibold text-sm leading-tight truncate" style={{ color: "var(--text-primary)" }}>{p.name}</p>
//                         <p className="m-0 text-[11px] mt-0.5 truncate" style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{p.slug}</p>
//                         <div className="flex flex-wrap gap-1.5 mt-1.5">
//                           <span className={`status-badge status-${p.status}`}>{p.status}</span>
//                           <span className="text-[10px] capitalize self-center" style={{ color: "var(--text-muted)" }}>{p.visibility}</span>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Meta grid */}
//                     <div className="grid grid-cols-2 gap-2">
//                       {[
//                         { label: "Brand",    value: p.brand || "—" },
//                         { label: "Category", value: p.category?.name || p.category || "—" },
//                       ].map(({ label, value }) => (
//                         <div key={label}>
//                           <p className="m-0 mb-0.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>{label}</p>
//                           <p className="m-0 text-xs" style={{ color: "var(--text-primary)" }}>{value}</p>
//                         </div>
//                       ))}
//                       <div>
//                         <p className="m-0 mb-0.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Price</p>
//                         <p className="m-0 text-xs">
//                           <span className="font-bold" style={{ color: "var(--text-primary)" }}>₹{p.minPrice}</span>
//                           {p.mrp > p.minPrice && (
//                             <span className="text-[11px] ml-1 line-through" style={{ color: "var(--text-muted)" }}>₹{p.mrp}</span>
//                           )}
//                         </p>
//                       </div>
//                       <div>
//                         <p className="m-0 mb-0.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Stock</p>
//                         <StockLabel qty={p.totalStock} />
//                         <span className="text-[11px] ml-1" style={{ color: "var(--text-muted)" }}>units</span>
//                       </div>
//                     </div>

//                     {/* Actions */}
//                     <div className="flex gap-2 pt-2.5" style={{ borderTop: "1px solid var(--border-color)" }}>
//                       <button type="button"
//                         onClick={() => { setSelected(p); setModal("edit"); }}
//                         className="btn-secondary flex-1 text-xs font-semibold cursor-pointer"
//                         style={{ padding: "7px 0", borderRadius: 7 }}>
//                         Edit
//                       </button>
//                       <button type="button"
//                         onClick={() => { setSelected(p); setModal("delete"); }}
//                         className="flex-1 text-xs font-semibold cursor-pointer"
//                         style={{
//                           padding: "7px 0", borderRadius: 7,
//                           background: p.status === "active" ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
//                           color:      p.status === "active" ? "var(--status-cancelled)" : "#ff3da0",
//                           border:     p.status === "active" ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(16,185,129,0.3)",
//                         }}>
//                         {p.status === "active" ? "Deactivate" : "Activate"}
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* ════ PAGINATION ════ */}
//               <Pagination
//                 page={page}
//                 totalPages={pagination.totalPages}
//                 total={pagination.total}
//                 onPageChange={(p) => setPage(p)}
//               />
//             </>
//           )}
//         </div>
//       </div>

//       {/* ── Modals ── */}
//       {modal === "create" && (
//         <Modal title="Create Product" onClose={closeModal}>
//           <ProductForm categories={categories} onSubmit={handleCreate} onClose={closeModal} loading={creating} />
//         </Modal>
//       )}
//       {modal === "edit" && selected && (
//         <Modal title="Edit Product" onClose={closeModal}>
//           <ProductForm
//             categories={categories}
//             initial={{
//               ...selected,
//               tags:       Array.isArray(selected.tags)   ? selected.tags.join(", ")   : selected.tags   || "",
//               badges:     Array.isArray(selected.badges) ? selected.badges.join(", ") : selected.badges || "",
//               isFeatured: String(selected.isFeatured),
//               material:   selected.clothDetails?.material || "",
//               fit:        selected.clothDetails?.fit      || "",
//               sleeve:     selected.clothDetails?.sleeve   || "",
//               washCare:   selected.clothDetails?.washCare || "",
//             }}
//             onSubmit={handleUpdate}
//             onClose={closeModal}
//             loading={updating}
//           />
//         </Modal>
//       )}
//       {modal === "delete"   && selected && <DeleteModal product={selected} onConfirm={handleDelete} onClose={closeModal} loading={deleting} />}
//       {modal === "lowstock" && <LowStockModal data={lowStock} onClose={closeModal} />}
//     </>
//   );
// };

// export default Products;
import { useState } from "react";
import "../../styles/theme.css";
import Pagination from  "../pagination/pagination.jsx"
import {
  useAdminGetAllProductsQuery,
  // useGetLowStockProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetCategoriesQuery,
  useGetAllMediaQuery,
  useGetMediaByEntityQuery,
} from "../../features/products/Productapislice.js";

/* ════════════════════════════════════════════════════
   CONSTANTS
════════════════════════════════════════════════════ */
const EMPTY_FORM = {
  name: "", slug: "", shortDescription: "", description: "",
  brand: "", category: "", subCategory: "",
  tags: "", badges: "",
  isFeatured: "false", visibility: "public", status: "active",
  seoTitle: "", seoDescription: "",
  material: "", fit: "", sleeve: "", washCare: "",
};

const EMPTY_VARIANT = {
  sku: "", size: "", colour: "", hex: "#000000",
  mrp: "", price: "", stockQty: "", lowStockThreshold: "5",
};

const TABS = ["Basic Info", "Cloth Details", "Variants", "Images", "SEO"];

/* ════════════════════════════════════════════════════
   REUSABLE FIELD COMPONENTS  (theme.css .input class)
════════════════════════════════════════════════════ */
const FieldLabel = ({ children }) => (
  <label style={{
    display: "block", marginBottom: 5,
    fontSize: 11, fontWeight: 600,
    color: "var(--text-muted)",
    textTransform: "uppercase", letterSpacing: "0.07em",
  }}>
    {children}
  </label>
);

const FieldWrap = ({ label, children }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
    <FieldLabel>{label}</FieldLabel>
    {children}
  </div>
);

const ThemedInput = ({ value, onChange, placeholder, type = "text", ...rest }) => (
  <input
    type={type}
    value={value ?? ""}
    onChange={onChange}
    placeholder={placeholder}
    className="input"
    style={{ width: "100%", boxSizing: "border-box", fontSize: 13 }}
    {...rest}
  />
);

const ThemedSelect = ({ value, onChange, children }) => (
  <select
    value={value ?? ""}
    onChange={onChange}
    className="input"
    style={{ width: "100%", boxSizing: "border-box", fontSize: 13 }}
  >
    {children}
  </select>
);

const ThemedTextarea = ({ value, onChange, placeholder, maxLength }) => (
  <textarea
    value={value ?? ""}
    onChange={onChange}
    placeholder={placeholder}
    rows={3}
    maxLength={maxLength}
    className="input"
    style={{ width: "100%", boxSizing: "border-box", fontSize: 13, resize: "vertical" }}
  />
);

/* ════════════════════════════════════════════════════
   MODAL WRAPPER  (theme.css .surface variables)
════════════════════════════════════════════════════ */
const Modal = ({ title, onClose, children }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center p-4"
    style={{ background: "rgba(0,0,0,0.72)" }}
    onClick={onClose}
  >
    <div
      className="surface w-full rounded-xl flex flex-col"
      style={{ maxWidth: 800, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* sticky header */}
      <div
        className="surface flex items-center justify-between px-6 py-4 flex-shrink-0 sticky top-0 z-10"
        style={{ borderBottom: "1px solid var(--border-color)" }}
      >
        <h3 className="m-0 text-sm font-bold" style={{ color: "var(--text-primary)" }}>{title}</h3>
        <button
          type="button"
          onClick={onClose}
          style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 22, cursor: "pointer", lineHeight: 1 }}
        >
          ✕
        </button>
      </div>
      <div className="px-6 py-6">{children}</div>
    </div>
  </div>
);

/* ════════════════════════════════════════════════════
   MEDIA PICKER
════════════════════════════════════════════════════ */
function MediaPicker({ selectedImages, setSelectedImages }) {
  const [selectedFolder, setSelectedFolder] = useState("");

  const { data: mediaFolders, isLoading: foldersLoading } = useGetAllMediaQuery({ page: 1, limit: 10 });
  const { data: mediaEntityRes, isFetching: imagesLoading } = useGetMediaByEntityQuery(
    selectedFolder, { skip: !selectedFolder }
  );

  // API: { data: { data: [...] } } for folders, { data: { images: [...] } } for entity
  const folders      = mediaFolders?.data?.data || [];
  const folderImages = mediaEntityRes?.data?.images || [];

  const toggleImage = (img) => {
    const exists = selectedImages.find((i) => i._id === img._id);
    if (exists) {
      const updated = selectedImages
        .filter((i) => i._id !== img._id)
        .map((i, idx) => ({ ...i, sortOrder: idx + 1, isPrimary: idx === 0 }));
      setSelectedImages(updated);
    } else {
      setSelectedImages([
        ...selectedImages,
        { ...img, sortOrder: selectedImages.length + 1, isPrimary: selectedImages.length === 0 },
      ]);
    }
  };

  const removeSelected = (imgId) => {
    const updated = selectedImages
      .filter((i) => i._id !== imgId)
      .map((i, idx) => ({ ...i, sortOrder: idx + 1, isPrimary: idx === 0 }));
    setSelectedImages(updated);
  };

  const setPrimary = (imgId) =>
    setSelectedImages(selectedImages.map((i) => ({ ...i, isPrimary: i._id === imgId })));

  return (
    <div className="flex flex-col gap-5">
      <FieldWrap label="Select Media Folder">
        <ThemedSelect value={selectedFolder} onChange={(e) => setSelectedFolder(e.target.value)}>
          <option value="">-- Choose a folder --</option>
          {foldersLoading
            ? <option disabled>Loading...</option>
            : folders.map((folder) => (
                <option key={folder._id} value={folder._id}>
                  {folder.baseName} ({folder.entityType})
                </option>
              ))}
        </ThemedSelect>
      </FieldWrap>

      {selectedFolder && (
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest mb-2.5"
            style={{ color: "var(--text-muted)" }}>
            Click images to select
          </p>
          {imagesLoading ? (
            <div className="text-center py-8 text-sm" style={{ color: "var(--text-muted)" }}>
              Loading images...
            </div>
          ) : folderImages.length === 0 ? (
            <div className="text-center py-8 text-sm rounded-xl"
              style={{ color: "var(--text-muted)", border: "2px dashed var(--border-light)" }}>
              No images in this folder
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {folderImages.map((img) => {
                const isSelected = !!selectedImages.find((i) => i._id === img._id);
                const selIndex   = selectedImages.findIndex((i) => i._id === img._id);
                return (
                  <button key={img._id} type="button" onClick={() => toggleImage(img)}
                    className="relative overflow-hidden rounded-lg cursor-pointer"
                    style={{
                      padding: 0, background: "none",
                      border: `2px solid ${isSelected ? "#ff3da0" : "var(--border-color)"}`,
                    }}
                  >
                    <img src={img.url} alt={img.altText || "media"}
                      className="w-full object-cover block" style={{ height: 72 }} />
                    {isSelected && (
                      <div className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                        style={{ background: "#ff3da0" }}>
                        {selIndex + 1}
                      </div>
                    )}
                    {isSelected && selIndex === 0 && (
                      <div className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-bold py-0.5"
                        style={{ background: "rgba(255,61,160,0.85)" }}>
                        PRIMARY
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {selectedImages.length > 0 && (
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest mb-2.5"
            style={{ color: "var(--text-muted)" }}>
            Selected Images ({selectedImages.length})
          </p>
          <div className="flex flex-wrap gap-3">
            {selectedImages.map((img, index) => (
              <div key={img._id} className="relative">
                <img src={img.url} alt={img.altText || "selected"}
                  className="w-20 h-20 object-cover rounded-lg block"
                  style={{ border: `2px solid ${img.isPrimary ? "#ff3da0" : "var(--border-color)"}` }}
                />
                {img.isPrimary ? (
                  <span className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-bold py-0.5 rounded-b-lg"
                    style={{ background: "#ff3da0" }}>
                    PRIMARY
                  </span>
                ) : (
                  <button type="button" onClick={() => setPrimary(img._id)}
                    className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-bold py-0.5 rounded-b-lg border-none cursor-pointer"
                    style={{ background: "rgba(0,0,0,0.6)" }}>
                    Set Primary
                  </button>
                )}
                <button type="button" onClick={() => removeSelected(img._id)}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full border-none cursor-pointer flex items-center justify-center text-[13px] font-bold text-white leading-none"
                  style={{ background: "var(--status-cancelled)" }}>
                  ×
                </button>
                <span className="absolute top-1 left-1 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                  style={{ background: "rgba(0,0,0,0.5)" }}>
                  {index + 1}
                </span>
              </div>
            ))}
          </div>
          <p className="text-[11px] mt-2" style={{ color: "var(--text-muted)" }}>
            Click "Set Primary" to change the primary image.
          </p>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════
   PRODUCT FORM
════════════════════════════════════════════════════ */
function ProductForm({ initial, onSubmit, onClose, loading, categories = [] }) {
  const [tab,            setTab]            = useState(0);
  const [form,           setForm]           = useState({ ...EMPTY_FORM, ...initial });
  const [variants,       setVariants]       = useState(initial?.variants || []);
  const [selectedImages, setSelectedImages] = useState(
    initial?.images?.map((img, idx) => ({ ...img, sortOrder: idx + 1 })) || []
  );
  const [newV,         setNewV]         = useState(EMPTY_VARIANT);
  const [variantError, setVariantError] = useState("");
  const [formError,    setFormError]    = useState("");

  const set  = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const setN = (key) => (e) => setNewV((v) => ({ ...v, [key]: e.target.value }));

  const addVariant = () => {
    if (!newV.sku.trim())  { setVariantError("SKU is required");  return; }
    if (!newV.size.trim()) { setVariantError("Size is required"); return; }
    setVariantError("");
    setVariants((v) => [...v, { ...newV }]);
    setNewV(EMPTY_VARIANT);
  };

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.slug.trim() || !form.category) {
      setFormError("Name, Slug and Category are required.");
      setTab(0);
      return;
    }
    setFormError("");
    const payload = {
      ...form,
      isFeatured: form.isFeatured === "true",
      tags:   typeof form.tags   === "string" ? form.tags.split(",").map((t) => t.trim()).filter(Boolean)   : form.tags,
      badges: typeof form.badges === "string" ? form.badges.split(",").map((b) => b.trim()).filter(Boolean) : form.badges,
      clothDetails: { material: form.material, fit: form.fit, sleeve: form.sleeve, washCare: form.washCare },
      variants,
      images: selectedImages.map((img) => ({
        url: img.url, key: img.key, alt: img.altText || "",
        isPrimary: img.isPrimary, sortOrder: img.sortOrder,
      })),
    };
    delete payload.material; delete payload.fit;
    delete payload.sleeve;   delete payload.washCare;
    await onSubmit(payload);
  };

  return (
    <div>
      {/* Tab bar */}
      <div className="flex flex-wrap gap-2 mb-6">
        {TABS.map((t, i) => (
          <button key={t} type="button" onClick={() => setTab(i)}
            className="px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer border-none transition-colors"
            style={{
              background: tab === i ? "#ff3da0" : "var(--bg-surface-light)",
              color:      tab === i ? "#fff"                 : "var(--text-muted)",
            }}
          >
            {t}
            {i === 3 && selectedImages.length > 0 && (
              <span className="ml-1.5 px-1.5 rounded-full text-[10px] font-bold"
                style={{ background: "#fff", color: "#ff3da0" }}>
                {selectedImages.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Basic Info ── */}
      {tab === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {formError && (
            <div className="col-span-full rounded-lg px-4 py-2.5 text-xs font-semibold"
              style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "var(--status-cancelled)" }}>
              {formError}
            </div>
          )}
          <FieldWrap label="Name *"><ThemedInput value={form.name} onChange={set("name")} placeholder="Product name" /></FieldWrap>
          <FieldWrap label="Slug *"><ThemedInput value={form.slug} onChange={set("slug")} placeholder="product-slug" /></FieldWrap>
          <FieldWrap label="Brand"><ThemedInput value={form.brand} onChange={set("brand")} placeholder="Brand name" /></FieldWrap>
          <FieldWrap label="Category *">
            <ThemedSelect value={form.category} onChange={(e) => {
              setForm((f) => ({ ...f, category: e.target.value, subCategory: "" }));
            }}>
              <option value="">Select main category</option>
              {/* Only top-level categories (parent === null) */}
              {categories
                .filter((c) => c.isActive && c.parent === null)
                .sort((a, b) => a.sortOrder - b.sortOrder)
                .map((c) => (
                  <option key={c._id} value={c.name}>{c.name}</option>
                ))}
            </ThemedSelect>
          </FieldWrap>
          <FieldWrap label="Sub Category">
            <ThemedSelect
              value={form.subCategory}
              onChange={set("subCategory")}
              disabled={!form.category}
            >
              <option value="">
                {form.category ? "Select sub category" : "Select a category first"}
              </option>
              {categories
                .filter((c) => c.isActive && c.parent === form.category)
                .sort((a, b) => a.sortOrder - b.sortOrder)
                .map((c) => (
                  <option key={c._id} value={c.name}>{c.name}</option>
                ))}
            </ThemedSelect>
          </FieldWrap>
          <FieldWrap label="Status">
            <ThemedSelect value={form.status} onChange={set("status")}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="draft">Draft</option>
            </ThemedSelect>
          </FieldWrap>
          <FieldWrap label="Visibility">
            <ThemedSelect value={form.visibility} onChange={set("visibility")}>
              <option value="public">Public</option>
              <option value="private">Private</option>
            </ThemedSelect>
          </FieldWrap>
          <FieldWrap label="Featured">
            <ThemedSelect value={form.isFeatured} onChange={set("isFeatured")}>
              <option value="false">No</option>
              <option value="true">Yes</option>
            </ThemedSelect>
          </FieldWrap>
          <FieldWrap label="Tags (comma separated)"><ThemedInput value={form.tags} onChange={set("tags")} placeholder="cotton, summer" /></FieldWrap>
          <FieldWrap label="Badges (comma separated)"><ThemedInput value={form.badges} onChange={set("badges")} placeholder="New, Sale" /></FieldWrap>
          <div className="col-span-full">
            <FieldWrap label="Short Description"><ThemedInput value={form.shortDescription} onChange={set("shortDescription")} placeholder="One liner" /></FieldWrap>
          </div>
          <div className="col-span-full">
            <FieldWrap label="Description"><ThemedTextarea value={form.description} onChange={set("description")} placeholder="Full product description" /></FieldWrap>
          </div>
        </div>
      )}

      {/* ── Cloth Details ── */}
      {tab === 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrap label="Material"><ThemedInput value={form.material} onChange={set("material")} placeholder="e.g. 100% Cotton" /></FieldWrap>
          <FieldWrap label="Fit">
            <ThemedSelect value={form.fit} onChange={set("fit")}>
              <option value="">Select fit</option>
              {["Slim", "Fit", "Regular", "Oversize"].map((o) => <option key={o} value={o}>{o}</option>)}
            </ThemedSelect>
          </FieldWrap>
          <FieldWrap label="Sleeve">
            <ThemedSelect value={form.sleeve} onChange={set("sleeve")}>
              <option value="">Select sleeve</option>
              {["Half", "Full", "Sleeveless"].map((o) => <option key={o} value={o}>{o}</option>)}
            </ThemedSelect>
          </FieldWrap>
          <FieldWrap label="Wash Care"><ThemedInput value={form.washCare} onChange={set("washCare")} placeholder="e.g. Machine wash cold" /></FieldWrap>
        </div>
      )}

      {/* ── Variants ── */}
      {tab === 2 && (
        <div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
            <FieldWrap label="SKU *"><ThemedInput value={newV.sku} onChange={setN("sku")} placeholder="SKU-001" /></FieldWrap>
            <FieldWrap label="Size *"><ThemedInput value={newV.size} onChange={setN("size")} placeholder="M" /></FieldWrap>
            <FieldWrap label="Colour"><ThemedInput value={newV.colour} onChange={setN("colour")} placeholder="Blue" /></FieldWrap>
            <FieldWrap label="Hex Colour">
              <input type="color" value={newV.hex} onChange={setN("hex")}
                className="input"
                style={{ width: "100%", height: 40, cursor: "pointer", padding: 4 }} />
            </FieldWrap>
            <FieldWrap label="MRP"><ThemedInput type="number" value={newV.mrp} onChange={setN("mrp")} placeholder="999" /></FieldWrap>
            <FieldWrap label="Price"><ThemedInput type="number" value={newV.price} onChange={setN("price")} placeholder="799" /></FieldWrap>
            <FieldWrap label="Stock Qty"><ThemedInput type="number" value={newV.stockQty} onChange={setN("stockQty")} placeholder="50" /></FieldWrap>
            {/* <FieldWrap label="Low Stock Threshold"><ThemedInput type="number" value={newV.lowStockThreshold} onChange={setN("lowStockThreshold")} placeholder="5" /></FieldWrap> */}
          </div>

          {variantError && (
            <p className="text-xs font-semibold mb-2.5" style={{ color: "var(--status-cancelled)" }}>{variantError}</p>
          )}

          <button type="button" onClick={addVariant} className="btn-primary mb-5"
            style={{ fontSize: 12, fontWeight: 700 }}>
            + Add Variant
          </button>

          {variants.length === 0 && (
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              No variants added yet. Fill SKU & Size above then click Add Variant.
            </p>
          )}

          {variants.length > 0 && (
            <div className="overflow-x-auto rounded-lg" style={{ border: "1px solid var(--border-color)" }}>
              <table className="table">
                <thead>
                  <tr>{["SKU", "Size", "Colour", "Hex", "MRP", "Price", "Stock", "Threshold", ""].map((h) => <th key={h}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {variants.map((v, i) => {
                    // inline updater for any field of a variant row
                    const updateV = (field) => (e) =>
                      setVariants((vl) =>
                        vl.map((row, idx) => idx === i ? { ...row, [field]: e.target.value } : row)
                      );
                    const cellInput = (field, type = "text", placeholder = "") => (
                      <input
                        type={type}
                        value={v[field] ?? ""}
                        onChange={updateV(field)}
                        placeholder={placeholder}
                        className="input"
                        style={{ width: type === "number" ? 80 : 90, fontSize: 12, padding: "4px 8px", boxSizing: "border-box" }}
                      />
                    );
                    return (
                      <tr key={i}>
                        <td>{cellInput("sku", "text", "SKU")}</td>
                        <td>{cellInput("size", "text", "Size")}</td>
                        <td>{cellInput("colour", "text", "Colour")}</td>
                        <td>
                          <input
                            type="color"
                            value={v.hex || "#000000"}
                            onChange={updateV("hex")}
                            style={{ width: 36, height: 28, border: "1px solid var(--border-color)", borderRadius: 5, cursor: "pointer", padding: 2, background: "var(--bg-surface-light)" }}
                          />
                        </td>
                        <td>{cellInput("mrp", "number", "MRP")}</td>
                        <td>{cellInput("price", "number", "Price")}</td>
                        <td>{cellInput("stockQty", "number", "Stock")}</td>
                        {/* <td>{cellInput("lowStockThreshold", "number", "Min")}</td> */}
                        <td>
                          <button type="button"
                            onClick={() => setVariants((vl) => vl.filter((_, idx) => idx !== i))}
                            style={{ background: "none", border: "none", cursor: "pointer", color: "var(--status-cancelled)", fontSize: 18, fontWeight: 700 }}>
                            ×
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ── Images ── */}
      {tab === 3 && (
        <MediaPicker selectedImages={selectedImages} setSelectedImages={setSelectedImages} />
      )}

      {/* ── SEO ── */}
      {tab === 4 && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <FieldLabel>SEO Title</FieldLabel>
              <span className="text-[11px]" style={{
                color: form.seoTitle.length > 70
                  ? "var(--status-cancelled)"
                  : form.seoTitle.length > 60
                  ? "var(--status-pending)"
                  : "var(--text-muted)"
              }}>
                {form.seoTitle.length} / 70
              </span>
            </div>
            <ThemedInput
              value={form.seoTitle}
              onChange={set("seoTitle")}
              placeholder="SEO Title"
              maxLength={70}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <FieldLabel>SEO Description</FieldLabel>
              <span className="text-[11px]" style={{
                color: form.seoDescription.length > 160
                  ? "var(--status-cancelled)"
                  : form.seoDescription.length > 140
                  ? "var(--status-pending)"
                  : "var(--text-muted)"
              }}>
                {form.seoDescription.length} / 160
              </span>
            </div>
            <ThemedTextarea
              value={form.seoDescription}
              onChange={set("seoDescription")}
              placeholder="Meta description"
              maxLength={160}
            />
          </div>
        </div>
      )}

      {/* Form footer */}
      <div className="flex items-center justify-between mt-7 pt-5"
        style={{ borderTop: "1px solid var(--border-color)" }}>
        <button type="button" onClick={() => setTab((t) => Math.max(0, t - 1))}
          className="btn-secondary"
          style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", visibility: tab === 0 ? "hidden" : "visible" }}>
          ← Back
        </button>
        <div className="flex gap-2.5">
          <button type="button" onClick={onClose} className="btn-secondary"
            style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            Cancel
          </button>
          {tab < TABS.length - 1 ? (
            <button type="button"
              onClick={() => {
                if (tab === 0 && (!form.name.trim() || !form.slug.trim() || !form.category)) {
                  setFormError("Name, Slug and Category are required.");
                  return;
                }
                setFormError("");
                setTab((t) => t + 1);
              }}
              className="btn-primary"
              style={{ padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
              Next →
            </button>
          ) : (
            <button type="button" onClick={handleSubmit} disabled={loading}
              className="btn-primary"
              style={{ padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", opacity: loading ? 0.6 : 1 }}>
              {loading ? "Saving..." : "Save Product"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   LOW STOCK MODAL
════════════════════════════════════════════════════ */
// function LowStockModal({ data, onClose }) {
//   return (
//     <Modal title="Low Stock Products" onClose={onClose}>
//       {!data?.length ? (
//         <p className="text-center text-sm py-10" style={{ color: "var(--text-muted)" }}>
//           All products are well stocked!
//         </p>
//       ) : (
//         <div className="overflow-x-auto rounded-lg" style={{ border: "1px solid var(--border-color)" }}>
//           <table className="table">
//             <thead>
//               <tr>{["Product", "SKU", "Size", "Colour", "Stock", "Threshold"].map((h) => <th key={h}>{h}</th>)}</tr>
//             </thead>
//             <tbody>
//               {data.flatMap((p) =>
//                 p.variants
//                   // .filter((v) => v.stockQty <= v.lowStockThreshold)
//                   .map((v, i) => (
//                     <tr key={`${p._id}-${i}`}>
//                       <td className="font-semibold" style={{ color: "var(--text-primary)" }}>{p.name}</td>
//                       <td style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{v.sku}</td>
//                       <td>{v.size}</td>
//                       <td>
//                         <span className="flex items-center gap-1.5">
//                           <span className="w-3 h-3 rounded-full"
//                             style={{ background: v.hex, border: "1px solid var(--border-color)" }} />
//                           {v.colour}
//                         </span>
//                       </td>
//                       <td className="font-bold" style={{ color: "var(--status-cancelled)" }}>{v.stockQty}</td>
//                       {/* <td className="font-semibold" style={{ color: "var(--status-pending)" }}>{v.lowStockThreshold}</td> */}
//                     </tr>
//                   ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//       <div className="flex justify-end pt-5 mt-5" style={{ borderTop: "1px solid var(--border-color)" }}>
//         <button type="button" onClick={onClose} className="btn-secondary"
//           style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
//           Close
//         </button>
//       </div>
//     </Modal>
//   );
// }

/* ════════════════════════════════════════════════════
   DELETE / TOGGLE MODAL
════════════════════════════════════════════════════ */
function DeleteModal({ product, onConfirm, onClose, loading }) {
  return (
    <Modal title="Toggle Product Status" onClose={onClose}>
      <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
        Are you sure you want to toggle status for{" "}
        <strong style={{ color: "var(--text-primary)" }}>{product.name}</strong>?{" "}
        {product.status === "active" ? "It will be marked inactive." : "It will be reactivated."}
      </p>
      <div className="flex justify-end gap-2.5">
        <button type="button" onClick={onClose} className="btn-secondary"
          style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
          Cancel
        </button>
        <button type="button" onClick={onConfirm} disabled={loading}
          style={{
            padding: "8px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700,
            cursor: "pointer", border: "none", color: "#fff", opacity: loading ? 0.6 : 1,
            background: product.status === "active" ? "var(--status-cancelled)" : "#ff3da0",
          }}>
          {loading ? "Processing..." : product.status === "active" ? "Deactivate" : "Activate"}
        </button>
      </div>
    </Modal>
  );
}

/* ════════════════════════════════════════════════════
   PRODUCT THUMBNAIL
════════════════════════════════════════════════════ */
const Thumb = ({ p, size = 40 }) =>
  p.images?.[0]?.url ? (
    <img src={p.images[0].url} alt={p.name}
      className="object-cover rounded-lg flex-shrink-0"
      style={{ width: size, height: size, border: "1px solid var(--border-color)" }} />
  ) : (
    <div className="rounded-lg flex-shrink-0 flex items-center justify-center"
      style={{ width: size, height: size, background: "var(--bg-surface)", border: "1px solid var(--border-color)" }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <circle cx="8.5" cy="8.5" r="1.5"/>
        <path d="M21 15l-5-5L5 21"/>
      </svg>
    </div>
  );

/* ════════════════════════════════════════════════════
   STOCK LABEL
════════════════════════════════════════════════════ */
const StockLabel = ({ qty }) => {
  const color = qty === 0
    ? "var(--status-cancelled)"
    : qty <= 10
    ? "var(--status-pending)"
    : "#ff3da0";
  return <span style={{ color, fontWeight: 700, fontSize: 12 }}>{qty}</span>;
};

/* ════════════════════════════════════════════════════
   MAIN PRODUCTS PAGE
════════════════════════════════════════════════════ */
const Products = () => {
  const [page,         setPage]         = useState(1);
  const [search,       setSearch]       = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [modal,        setModal]        = useState(null);
  const [selected,     setSelected]     = useState(null);
  const [toast,        setToast]        = useState("");

  const { data, isLoading, isError } = useAdminGetAllProductsQuery({ page, limit: 10, status: statusFilter || undefined });
  // const { data: lowStockRes }        = useGetLowStockProductsQuery();
  const { data: categoriesRes }      = useGetCategoriesQuery();

  const [createProduct, { isLoading: creating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: updating }] = useUpdateProductMutation();
  const [deleteProduct, { isLoading: deleting }] = useDeleteProductMutation();

  const products   = data?.data?.products   || [];
  const pagination = data?.data?.pagination || {};
  // const lowStock   = lowStockRes?.data       || [];
  const categories = categoriesRes?.data || [];

  const showToast  = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };
  const closeModal = () => { setModal(null); setSelected(null); };

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.brand || "").toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = async (payload) => {
    try   { await createProduct(payload).unwrap(); closeModal(); showToast("Product created!"); }
    catch (e) { showToast(e?.data?.message || "Error creating product"); }
  };
  const handleUpdate = async (payload) => {
    try   { await updateProduct({ id: selected._id, ...payload }).unwrap(); closeModal(); showToast("Product updated!"); }
    catch (e) { showToast(e?.data?.message || "Error updating product"); }
  };
  const handleDelete = async () => {
    try   { await deleteProduct(selected._id).unwrap(); closeModal(); showToast(selected.status === "active" ? "Product deactivated" : "Product activated!"); }
    catch (e) { showToast(e?.data?.message || "Error updating product"); }
  };

  const inStock    = products.filter((p) => p.totalStock > 0).length;
  const outOfStock = products.filter((p) => p.totalStock === 0).length;

  return (
    <>
      {/* ── Toast ── */}
      {toast && (
        <div className="fixed top-5 right-5 z-[999] surface rounded-xl px-5 py-3 text-sm font-semibold"
          style={{ color: "var(--text-primary)", boxShadow: "0 4px 20px rgba(0,0,0,0.4)" }}>
          {toast}
        </div>
      )}

      <div className="p-4 md:p-6 min-h-screen flex flex-col gap-5"
        style={{ background: "var(--bg-main)" }}>

        {/* ── Stat Cards ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {[
            { label: "Total Products",   value: pagination.total || 0, color: "var(--text-primary)",    action: null },
            { label: "In Stock",         value: inStock,               color: "#ff3da0", action: null },
            { label: "Out of Stock",     value: outOfStock,            color: "var(--status-cancelled)", action: null },
            // { label: "Low Stock Alerts", value: lowStock.length,       color: "var(--status-pending)",   action: () => setModal("lowstock") },
          ].map(({ label, value, color, action }) => (
            <div key={label} className="surface rounded-xl p-4 md:p-5"
              style={{ cursor: action ? "pointer" : "default" }}
              onClick={action}>
              <p className="m-0 mb-1.5 text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: "var(--text-muted)" }}>
                {label}
              </p>
              <p className="m-0 text-2xl md:text-3xl font-bold" style={{ color }}>
                {isLoading ? "—" : value}
              </p>
            </div>
          ))}
        </div>

        {/* ── Toolbar ── */}
        <div className="surface rounded-xl px-4 md:px-5 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <h2 className="m-0 text-sm font-bold" style={{ color: "var(--text-primary)" }}>
            Products List
          </h2>
          <div className="flex flex-wrap items-center gap-2.5">
            <input
              className="input text-sm flex-1 min-w-[160px] md:w-56 md:flex-none"
              type="text"
              placeholder="Search by name or brand..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="input text-sm cursor-pointer"
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="draft">Draft</option>
            </select>
            <button type="button" onClick={() => setModal("create")}
              className="btn-primary text-sm font-bold whitespace-nowrap cursor-pointer">
              + Add Product
            </button>
          </div>
        </div>

        {/* ── Table + Cards ── */}
        <div className="surface rounded-xl overflow-hidden">
          {isLoading ? (
            <div className="flex flex-col gap-3 p-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-3.5 rounded-lg animate-pulse"
                  style={{ width: `${50 + (i * 11) % 40}%`, background: "var(--bg-surface-light)" }} />
              ))}
            </div>
          ) : isError ? (
            <div className="text-center py-14 text-sm" style={{ color: "var(--status-cancelled)" }}>
              Failed to load products.
            </div>
          ) : (
            <>
              {/* ════ DESKTOP TABLE ════ */}
              <div className="hidden md:block overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      {["Product", "Brand", "Category", "Price", "Stock", "Status", "Visibility", "Actions"].map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="text-center py-12" style={{ color: "var(--text-muted)" }}>
                          No products found
                        </td>
                      </tr>
                    ) : filtered.map((p) => (
                      <tr key={p._id}>
                        <td>
                          <div className="flex items-center gap-3">
                            <Thumb p={p} size={40} />
                            <div>
                              <p className="m-0 font-semibold text-xs leading-tight" style={{ color: "var(--text-primary)" }}>{p.name}</p>
                              <p className="m-0 text-[11px] mt-0.5" style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{p.slug}</p>
                            </div>
                          </div>
                        </td>
                        <td className="text-xs" style={{ color: "var(--text-muted)" }}>{p.brand || "—"}</td>
                        <td className="text-xs" style={{ color: "var(--text-muted)" }}>{p.category?.name || p.category || "—"}</td>
                        <td>
                          <span className="font-bold text-xs" style={{ color: "var(--text-primary)" }}>₹{p.minPrice}</span>
                          {p.mrp > p.minPrice && (
                            <span className="text-[11px] ml-1.5 line-through" style={{ color: "var(--text-muted)" }}>₹{p.mrp}</span>
                          )}
                        </td>
                        <td><StockLabel qty={p.totalStock} /></td>
                        <td><span className={`status-badge status-${p.status}`}>{p.status}</span></td>
                        <td className="text-xs capitalize" style={{ color: "var(--text-muted)" }}>{p.visibility}</td>
                        <td>
                          <div className="flex gap-2">
                            <button type="button"
                              onClick={() => { setSelected(p); setModal("edit"); }}
                              className="btn-secondary"
                              style={{ padding: "4px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                              Edit
                            </button>
                            <button type="button"
                              onClick={() => { setSelected(p); setModal("delete"); }}
                              style={{
                                padding: "4px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer",
                                background: p.status === "active" ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
                                color:      p.status === "active" ? "var(--status-cancelled)" : "#ff3da0",
                                border:     p.status === "active" ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(16,185,129,0.3)",
                              }}>
                              {p.status === "active" ? "Deactivate" : "Activate"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* ════ MOBILE CARDS ════ */}
              <div className="flex flex-col gap-3 p-3 md:hidden">
                {filtered.length === 0 ? (
                  <div className="text-center py-10 text-sm" style={{ color: "var(--text-muted)" }}>
                    No products found
                  </div>
                ) : filtered.map((p) => (
                  <div key={p._id} className="rounded-xl p-3.5 flex flex-col gap-3"
                    style={{ background: "var(--bg-surface-light)", border: "1px solid var(--border-color)" }}>

                    {/* Top row */}
                    <div className="flex items-start gap-3">
                      <Thumb p={p} size={52} />
                      <div className="flex-1 min-w-0">
                        <p className="m-0 font-semibold text-sm leading-tight truncate" style={{ color: "var(--text-primary)" }}>{p.name}</p>
                        <p className="m-0 text-[11px] mt-0.5 truncate" style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{p.slug}</p>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          <span className={`status-badge status-${p.status}`}>{p.status}</span>
                          <span className="text-[10px] capitalize self-center" style={{ color: "var(--text-muted)" }}>{p.visibility}</span>
                        </div>
                      </div>
                    </div>

                    {/* Meta grid */}
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: "Brand",    value: p.brand || "—" },
                        { label: "Category", value: p.category?.name || p.category || "—" },
                      ].map(({ label, value }) => (
                        <div key={label}>
                          <p className="m-0 mb-0.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>{label}</p>
                          <p className="m-0 text-xs" style={{ color: "var(--text-primary)" }}>{value}</p>
                        </div>
                      ))}
                      <div>
                        <p className="m-0 mb-0.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Price</p>
                        <p className="m-0 text-xs">
                          <span className="font-bold" style={{ color: "var(--text-primary)" }}>₹{p.minPrice}</span>
                          {p.mrp > p.minPrice && (
                            <span className="text-[11px] ml-1 line-through" style={{ color: "var(--text-muted)" }}>₹{p.mrp}</span>
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="m-0 mb-0.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Stock</p>
                        <StockLabel qty={p.totalStock} />
                        <span className="text-[11px] ml-1" style={{ color: "var(--text-muted)" }}>units</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2.5" style={{ borderTop: "1px solid var(--border-color)" }}>
                      <button type="button"
                        onClick={() => { setSelected(p); setModal("edit"); }}
                        className="btn-secondary flex-1 text-xs font-semibold cursor-pointer"
                        style={{ padding: "7px 0", borderRadius: 7 }}>
                        Edit
                      </button>
                      <button type="button"
                        onClick={() => { setSelected(p); setModal("delete"); }}
                        className="flex-1 text-xs font-semibold cursor-pointer"
                        style={{
                          padding: "7px 0", borderRadius: 7,
                          background: p.status === "active" ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
                          color:      p.status === "active" ? "var(--status-cancelled)" : "#ff3da0",
                          border:     p.status === "active" ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(16,185,129,0.3)",
                        }}>
                        {p.status === "active" ? "Deactivate" : "Activate"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* ════ PAGINATION ════ */}
              <Pagination
                page={page}
                totalPages={pagination.totalPages}
                total={pagination.total}
                onPageChange={(p) => setPage(p)}
              />
            </>
          )}
        </div>
      </div>

      {/* ── Modals ── */}
      {modal === "create" && (
        <Modal title="Create Product" onClose={closeModal}>
          <ProductForm categories={categories} onSubmit={handleCreate} onClose={closeModal} loading={creating} />
        </Modal>
      )}
      {modal === "edit" && selected && (
        <Modal title="Edit Product" onClose={closeModal}>
          <ProductForm
            categories={categories}
            initial={{
              ...selected,
              tags:       Array.isArray(selected.tags)   ? selected.tags.join(", ")   : selected.tags   || "",
              badges:     Array.isArray(selected.badges) ? selected.badges.join(", ") : selected.badges || "",
              isFeatured: String(selected.isFeatured),
              material:   selected.clothDetails?.material || "",
              fit:        selected.clothDetails?.fit      || "",
              sleeve:     selected.clothDetails?.sleeve   || "",
              washCare:   selected.clothDetails?.washCare || "",
            }}
            onSubmit={handleUpdate}
            onClose={closeModal}
            loading={updating}
          />
        </Modal>
      )}
      {modal === "delete"   && selected && <DeleteModal product={selected} onConfirm={handleDelete} onClose={closeModal} loading={deleting} />}
      {/* {modal === "lowstock" && <LowStockModal data={lowStock} onClose={closeModal} />} */}
    </>
  );
};

export default Products;

