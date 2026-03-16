// // import { useState } from "react";

// // import { useUploadMediaMutation } from "../../features/media/mediaApiSlice";
// // import { useGetCategoriesQuery } from "../../features/category/categoryApiSlice";

// // const UploadMediaModal = ({ close }) => {

// //   const [files, setFiles] = useState([]);

// //   const [form, setForm] = useState({
// //     baseName: "",
// //     entityType: "",
// //     // category: "",
// //     alt: "",
// //   });

// //   const [uploadMedia] = useUploadMediaMutation();
// //   const { data: categories } = useGetCategoriesQuery();

// //   const mainCategories =
// //   categories?.data?.categories?.filter((c) => !c.parent) || [];

// //   const handleSubmit = async () => {

// //     const formData = new FormData();

// //     formData.append("baseName", form.baseName);
// //     formData.append("entityType", form.entityType);
// //     // formData.append("category", form.category);
// //     formData.append("alt", form.alt);

// //     files.forEach((file) => {
// //       formData.append("files", file);
// //     });

// //     await uploadMedia(formData).unwrap();

// //     close();
// //   };

// //   return (
// //     <div className="fixed inset-0 flex items-center justify-center bg-black/60">

// //       <div className="surface p-6 rounded-lg w-[420px] space-y-4">

// //         <h2 className="text-lg">Upload Media</h2>

// //         {/* Base Name */}

// //         <input
// //           placeholder="Base Name"
// //           className="input w-full"
// //           value={form.baseName}
// //           onChange={(e) =>
// //             setForm({ ...form, baseName: e.target.value })
// //           }
// //         />

// //         {/* Entity Type */}

// //         <select
// //   className="input w-full"
// //   value={form.entityType}
// //   onChange={(e) =>
// //     setForm({ ...form, entityType: e.target.value })
// //   }
// // >
// //   <option value="">Select Category</option>

// //   {mainCategories.map((cat) => (
// //     <option key={cat._id} value={cat.name}>
// //       {cat.name}
// //     </option>
// //   ))}
// // </select>

// //         {/* Category */}

// //         {/* <input
// //           placeholder="Category"
// //           className="input w-full"
// //           value={form.category}
// //           onChange={(e) =>
// //             setForm({ ...form, category: e.target.value })
// //           }
// //         /> */}

// //         {/* Alt */}

// //         <input
// //           placeholder="Alt (optional)"
// //           className="input w-full"
// //           value={form.alt}
// //           onChange={(e) =>
// //             setForm({ ...form, alt: e.target.value })
// //           }
// //         />

// //         {/* File Upload */}

// //         <input
// //           type="file"
// //           multiple
// //           onChange={(e) => setFiles([...e.target.files])}
// //         />

// //         {/* Buttons */}

// //         <div className="flex justify-end gap-3">

// //           <button className="btn-secondary" onClick={close}>
// //             Cancel
// //           </button>

// //           <button className="btn-primary" onClick={handleSubmit}>
// //             Upload
// //           </button>

// //         </div>

// //       </div>

// //     </div>
// //   );
// // };

// // export default UploadMediaModal;

// import { Formik, Form, Field, ErrorMessage } from "formik";
// import { toFormikValidationSchema } from "zod-formik-adapter";
// import { z } from "zod";

// import {
//   useUploadMediaMutation,
//   useUpdateMediaMutation
// } from "../../features/media/mediaApiSlice";

// import { useGetCategoriesQuery } from "../../features/category/categoryApiSlice";
// import { useState } from "react";
// import { useSelector } from "react-redux";

// const uploadMediaSchema = z.object({
//   baseName: z.string().min(2, "Base name required"),
//   entityType: z.string().min(1, "Select a category"),
//   alt: z.string().optional(),
//   files: z.array(z.any()).optional(),
// });

// const UploadMediaModal = ({ close, media }) => {

//   const [uploadMedia] = useUploadMediaMutation();
//   const [updateMedia] = useUpdateMediaMutation();
//   const [removedImages, setRemovedImages] = useState([]);

//   const { data: categories } = useGetCategoriesQuery();

//   const user = useSelector((state) => state.auth) || localStorage.getItem("admin");

//   const entityId = user?.user?.id || user?.id;

//   // console.log(entityId)

//   const mainCategories =
//     categories?.data?.categories?.filter((c) => !c.parent) || [];

//   const initialValues = {
//     baseName: media?.baseName || "",
//     entityType: media?.entityType || "",
//    alt: media?.images?.[0]?.altText || "",
//     files: [],
//   };

//   const handleRemoveExisting = (id) => {
//   setRemovedImages((prev) => [...prev, id]);
// };

//   const handleSubmit = async (values) => {

//   const formData = new FormData();

//   formData.append("baseName", values.baseName);
//   formData.append("entityType", values.entityType);
//   formData.append("entityId", entityId);

//   if (values.alt) {
//     formData.append("alt", values.alt);
//   }

//   values.files.forEach((file) => {
//     formData.append("files[]", file);
//   });

//   if (removedImages.length > 0) {
//     formData.append("removeImages", JSON.stringify(removedImages));
//   }

//   if (media) {
//     await updateMedia({
//       id: media._id,
//       formData
//     }).unwrap();
//   } else {
//     await uploadMedia(formData).unwrap();
//   }

//   close();
// };

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black/60">

//       <div className="surface p-6 rounded-lg w-[420px] space-y-4">

//         <h2 className="text-lg">
//           {media ? "Update Media" : "Upload Media"}
//         </h2>

//         <Formik
//           initialValues={initialValues}
//           enableReinitialize
//           validationSchema={toFormikValidationSchema(uploadMediaSchema)}
//           onSubmit={handleSubmit}
//         >
//           {({ setFieldValue, values }) => {

//             const handleRemoveFile = (index) => {
//               const updated = [...values.files];
//               updated.splice(index, 1);
//               setFieldValue("files", updated);
//             };

//             return (
//               <Form className="space-y-4">

//                 {/* Base Name */}
//                 <div>
//                   <Field
//                     name="baseName"
//                     placeholder="Base Name"
//                     className="input w-full"
//                   />

//                   <ErrorMessage
//                     name="baseName"
//                     component="div"
//                     className="text-red-400 text-xs mt-1"
//                   />
//                 </div>

//                 {/* Category */}
//                 <div>

//                   <Field
//                     as="select"
//                     name="entityType"
//                     className="input w-full"
//                   >
//                     <option value="">Select Category</option>

//                     {mainCategories.map((cat) => (
//                       <option key={cat._id} value={cat.name}>
//                         {cat.name}
//                       </option>
//                     ))}

//                   </Field>

//                   <ErrorMessage
//                     name="entityType"
//                     component="div"
//                     className="text-red-400 text-xs mt-1"
//                   />

//                 </div>

//                 {/* Alt */}
//                 <div>
//                   <Field
//                     name="alt"
//                     placeholder="Alt text (optional)"
//                     className="input w-full"
//                   />
//                 </div>

//                 {/* File Upload */}
//                 <div>

//                   <input
//                     type="file"
//                     multiple
//                     accept="image/*"
//                     onChange={(e) =>
//                       setFieldValue(
//                         "files",
//                         [...values.files, ...Array.from(e.target.files)]
//                       )
//                     }
//                   />

//                 </div>

//                 {/* Existing Images (Update Mode) */}
// {media?.images?.length > 0 && (

//   <div className="space-y-2">

//     <p className="text-xs text-[var(--text-muted)]">
//       Existing Images
//     </p>

//     <div className="grid grid-cols-4 gap-2">

//       {media.images
//         .filter(img => !removedImages.includes(img._id))
//         .map((img) => (

//         <div key={img._id} className="relative">

//           <img
//             src={img.url}
//             alt={img.altText}
//             className="h-16 w-full object-cover rounded"
//           />

//           <button
//             type="button"
//             onClick={() => handleRemoveExisting(img._id)}
//             className="absolute top-0 right-0 bg-black/70 text-white text-xs px-1 rounded"
//           >
//             ✕
//           </button>

//         </div>

//       ))}

//     </div>

//   </div>

// )}

// {/* Newly Selected Files */}

// {values.files.length > 0 && (

//   <div className="space-y-2">

//     <p className="text-xs text-[var(--text-muted)]">
//       New Images
//     </p>

//     <div className="grid grid-cols-4 gap-2">

//       {values.files.map((file, index) => (

//         <div key={index} className="relative">

//           <img
//             src={URL.createObjectURL(file)}
//             alt="preview"
//             className="h-16 w-full object-cover rounded"
//           />

//           <button
//             type="button"
//             onClick={() => handleRemoveFile(index)}
//             className="absolute top-0 right-0 bg-black/70 text-white text-xs px-1 rounded"
//           >
//             ✕
//           </button>

//         </div>

//       ))}

//     </div>

//   </div>

// )}

//                 {/* Buttons */}
//                 <div className="flex justify-end gap-3">

//                   <button
//                     type="button"
//                     className="btn-secondary"
//                     onClick={close}
//                   >
//                     Cancel
//                   </button>

//                   <button
//                     type="submit"
//                     className="btn-primary"
//                   >
//                     {media ? "Update" : "Upload"}
//                   </button>

//                 </div>

//               </Form>
//             );
//           }}
//         </Formik>

//       </div>

//     </div>
//   );
// };

// export default UploadMediaModal;



// import { useState } from "react";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import { toFormikValidationSchema } from "zod-formik-adapter";
// import { z } from "zod";
// import { useSelector } from "react-redux";

// import {
//   useUploadMediaMutation,
//   useUpdateMediaMutation,
// } from "../../features/media/mediaApiSlice";
// import { useGetCategoriesQuery } from "../../features/category/categoryApiSlice";

// import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
// import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
// import CloseIcon from "@mui/icons-material/Close";
// import EditOutlinedIcon from "@mui/icons-material/EditOutlined";

// const schema = z.object({
//   baseName: z.string().min(2, "Base name is required"),
//   entityType: z.string().min(1, "Please select a category"),
//   alt: z.string().optional(),
//   files: z.array(z.any()).optional(),
// });

// const UploadMediaModal = ({ close, media }) => {
//   const [uploadMedia] = useUploadMediaMutation();
//   const [updateMedia] = useUpdateMediaMutation();
//   const [removedImages, setRemovedImages] = useState([]);
//   const [dragOver, setDragOver] = useState(false);

//   const { data: categories } = useGetCategoriesQuery();
//   const user = useSelector(s => s.auth);
//   const entityId = user?.user?.id || user?.id;

//   // ── Correct iteration of API response ──
//   // API: { data: { categories: [...] } }  OR  { data: [...] }
//   const allCats = categories?.data?.categories || categories?.data || [];

//   // Top-level only (parent === null) — used as entityType options
//   const topLevel = allCats
//     .filter(c => c.parent === null && c.isActive)
//     .sort((a, b) => a.sortOrder - b.sortOrder);

//   // Sub-categories grouped by parent name
//   const getSubCats = (parentName) =>
//     allCats
//       .filter(c => c.parent === parentName && c.isActive)
//       .sort((a, b) => a.sortOrder - b.sortOrder);

//   const initialValues = {
//     baseName: media?.baseName || "",
//     entityType: media?.entityType || "",
//     alt: media?.images?.[0]?.altText || "",
//     files: [],
//   };

//   const handleSubmit = async (values) => {
//     const fd = new FormData();
//     fd.append("baseName", values.baseName);
//     fd.append("entityType", values.entityType);
//     fd.append("entityId", entityId);
//     if (values.alt) fd.append("alt", values.alt);
//     values.files.forEach(f => fd.append("files[]", f));
//     if (removedImages.length > 0)
//       fd.append("removeImages", JSON.stringify(removedImages));

//     if (media) await updateMedia({ id: media._id, formData: fd }).unwrap();
//     else await uploadMedia(fd).unwrap();
//     close();
//   };

//   const isEdit = !!media;

//   return (
//     <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70">
//       <div className="bg-[var(--bg-surface)] border border-[var(--border-color)] w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl flex flex-col max-h-[92vh] sm:max-h-[88vh] shadow-2xl">

//         {/* ── Header ── */}
//         <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-color)] flex-shrink-0">
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center text-[var(--color-primary)]">
//               {isEdit ? <EditOutlinedIcon sx={{ fontSize: 18 }} /> : <CloudUploadOutlinedIcon sx={{ fontSize: 18 }} />}
//             </div>
//             <div>
//               <h2 className="text-sm font-bold text-[var(--text-primary)] m-0">
//                 {isEdit ? "Update Media" : "Upload Media"}
//               </h2>
//               <p className="text-xs text-[var(--text-muted)] m-0">
//                 {isEdit ? "Edit images and details" : "Add images to the media library"}
//               </p>
//             </div>
//           </div>
//           <button onClick={close}
//             className="btn-secondary w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-muted)] cursor-pointer">
//             <CloseIcon sx={{ fontSize: 17 }} />
//           </button>
//         </div>

//         {/* ── Body ── */}
//         <Formik
//           initialValues={initialValues}
//           enableReinitialize
//           validationSchema={toFormikValidationSchema(schema)}
//           onSubmit={handleSubmit}
//         >
//           {({ setFieldValue, values, isSubmitting }) => {

//             const removeNewFile = (i) => {
//               const updated = [...values.files];
//               updated.splice(i, 1);
//               setFieldValue("files", updated);
//             };

//             const onDrop = (e) => {
//               e.preventDefault();
//               setDragOver(false);
//               const dropped = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith("image/"));
//               setFieldValue("files", [...values.files, ...dropped]);
//             };

//             return (
//               <Form className="flex flex-col flex-1 overflow-hidden">
//                 <div className="overflow-y-auto flex-1 px-5 py-5 flex flex-col gap-5">

//                   {/* ── Base Name + Category row ── */}
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
//                         Base Name <span className="text-red-400">*</span>
//                       </label>
//                       <Field name="baseName" placeholder="e.g. men-summer-2026"
//                         className="input text-sm" />
//                       <ErrorMessage name="baseName" component="p"
//                         className="text-red-400 text-xs m-0" />
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
//                         Category <span className="text-red-400">*</span>
//                       </label>
//                       <Field as="select" name="entityType" className="input text-sm cursor-pointer">
//                         <option value="">Select category</option>

//                         {/* ── Correctly iterated from API ── */}
//                         {topLevel.map(parent => {
//                           const subs = getSubCats(parent.name);
//                           return subs.length > 0 ? (
//                             // Parent has sub-categories → render as optgroup
//                             <optgroup key={parent._id} label={parent.name}>
//                               {/* Option for the parent itself */}
//                               <option value={parent.name}>
//                                 {parent.name} (All)
//                               </option>
//                               {/* Sub-category options */}
//                               {subs.map(sub => (
//                                 <option key={sub._id} value={sub.name}>
//                                   &nbsp;&nbsp;↳ {sub.name}
//                                 </option>
//                               ))}
//                             </optgroup>
//                           ) : (
//                             // No subs → plain option
//                             <option key={parent._id} value={parent.name}>
//                               {parent.name}
//                             </option>
//                           );
//                         })}
//                       </Field>
//                       <ErrorMessage name="entityType" component="p"
//                         className="text-red-400 text-xs m-0" />
//                     </div>
//                   </div>

//                   {/* ── Alt text ── */}
//                   <div className="flex flex-col gap-1.5">
//                     <label className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
//                       Alt Text <span className="text-[var(--text-muted)] font-normal normal-case tracking-normal">(optional)</span>
//                     </label>
//                     <Field name="alt" placeholder="Describe the image for accessibility"
//                       className="input text-sm" />
//                   </div>

//                   {/* ── File Drop Zone ── */}
//                   <div className="flex flex-col gap-1.5">
//                     <label className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
//                       {isEdit ? "Add More Images" : "Images"}
//                     </label>
//                     <div
//                       onDragOver={e => { e.preventDefault(); setDragOver(true); }}
//                       onDragLeave={() => setDragOver(false)}
//                       onDrop={onDrop}
//                       className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-200 ${dragOver
//                           ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5"
//                           : "border-[var(--border-light)] hover:border-[var(--color-primary)]/50"
//                         }`}
//                       onClick={() => document.getElementById("media-file-input").click()}
//                     >
//                       <div className="w-10 h-10 rounded-xl bg-[var(--bg-surface-light)] flex items-center justify-center text-[var(--text-muted)]">
//                         <CloudUploadOutlinedIcon sx={{ fontSize: 22 }} />
//                       </div>
//                       <p className="text-sm font-semibold text-[var(--text-primary)] m-0">
//                         Drop images here or <span className="text-[var(--color-primary)]">browse</span>
//                       </p>
//                       <p className="text-xs text-[var(--text-muted)] m-0">PNG, JPG, WEBP supported</p>
//                       <input
//                         id="media-file-input"
//                         type="file"
//                         multiple
//                         accept="image/*"
//                         className="hidden"
//                         onChange={e => setFieldValue("files", [...values.files, ...Array.from(e.target.files)])}
//                       />
//                     </div>
//                   </div>

//                   {/* ── Existing images (edit mode) ── */}
//                   {isEdit && media?.images?.length > 0 && (
//                     <div className="flex flex-col gap-2">
//                       <div className="flex items-center justify-between">
//                         <label className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
//                           Existing Images
//                         </label>
//                         <span className="text-[11px] text-[var(--text-muted)]">
//                           {media.images.filter(img => !removedImages.includes(img._id)).length} remaining
//                         </span>
//                       </div>
//                       <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
//                         {media.images
//                           .filter(img => !removedImages.includes(img._id))
//                           .map(img => (
//                             <div key={img._id} className="relative group aspect-square">
//                               <img src={img.url} alt={img.altText}
//                                 className="w-full h-full object-cover rounded-lg border border-[var(--border-color)]" />
//                               {img.isPrimary && (
//                                 <span className="absolute bottom-0 left-0 right-0 bg-[var(--color-primary)] text-white text-[9px] font-bold text-center py-0.5 rounded-b-lg">
//                                   PRIMARY
//                                 </span>
//                               )}
//                               <button
//                                 type="button"
//                                 onClick={() => setRemovedImages(p => [...p, img._id])}
//                                 className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
//                                 <CloseIcon sx={{ fontSize: 11 }} />
//                               </button>
//                             </div>
//                           ))}
//                       </div>
//                     </div>
//                   )}

//                   {/* ── New files preview ── */}
//                   {values.files.length > 0 && (
//                     <div className="flex flex-col gap-2">
//                       <div className="flex items-center justify-between">
//                         <label className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
//                           New Images
//                         </label>
//                         <span className="text-[11px] text-[var(--text-muted)]">{values.files.length} selected</span>
//                       </div>
//                       <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
//                         {values.files.map((file, i) => (
//                           <div key={i} className="relative group aspect-square">
//                             <img src={URL.createObjectURL(file)} alt="preview"
//                               className="w-full h-full object-cover rounded-lg border border-[var(--border-color)]" />
//                             <button
//                               type="button"
//                               onClick={() => removeNewFile(i)}
//                               className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
//                               <CloseIcon sx={{ fontSize: 11 }} />
//                             </button>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                 </div>

//                 {/* ── Footer ── */}
//                 <div className="px-5 py-4 border-t border-[var(--border-color)] flex justify-end gap-3 flex-shrink-0">
//                   <button type="button" onClick={close}
//                     className="btn-secondary px-5 py-2.5 rounded-xl text-sm cursor-pointer text-[var(--text-secondary)]">
//                     Cancel
//                   </button>
//                   <button type="submit" disabled={isSubmitting}
//                     className="btn-primary flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
//                     style={{ opacity: isSubmitting ? 0.6 : 1 }}>
//                     {isSubmitting && (
//                       <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />
//                     )}
//                     {isEdit ? "Save Changes" : "Upload"}
//                   </button>
//                 </div>
//               </Form>
//             );
//           }}
//         </Formik>
//       </div>
//     </div>
//   );
// };

// export default UploadMediaModal;



import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { toFormikValidationSchema } from "zod-formik-adapter";
import { z } from "zod";
import { useSelector } from "react-redux";
import "../../styles/theme.css";

import {
  useUploadMediaMutation,
  useUpdateMediaMutation,
} from "../../features/media/mediaApiSlice";
import { useGetCategoriesQuery } from "../../features/category/categoryApiSlice";

import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import CloseIcon from "@mui/icons-material/Close";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";

const schema = z.object({
  baseName: z.string().min(2, "Base name is required"),
  entityType: z.string().min(1, "Please select a category"),
  alt: z.string().optional(),
  files: z.array(z.any()).optional(),
});

const UploadMediaModal = ({ close, media }) => {
  const [uploadMedia] = useUploadMediaMutation();
  const [updateMedia] = useUpdateMediaMutation();
  const [removedImages, setRemovedImages] = useState([]);
  const [dragOver, setDragOver] = useState(false);

  const { data: categories } = useGetCategoriesQuery();
  const user = useSelector((s) => s.auth);
  const entityId = user?.user?.id || user?.id;

  const allCats = categories?.data?.categories || categories?.data || [];
  const topLevel = allCats
    .filter((c) => c.parent === null && c.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  const getSubCats = (parentName) =>
    allCats
      .filter((c) => c.parent === parentName && c.isActive)
      .sort((a, b) => a.sortOrder - b.sortOrder);

  const initialValues = {
    baseName: media?.baseName || "",
    entityType: media?.entityType || "",
    alt: media?.images?.[0]?.altText || "",
    files: [],
  };

  const handleSubmit = async (values) => {
    const fd = new FormData();
    fd.append("baseName", values.baseName);
    fd.append("entityType", values.entityType);
    fd.append("entityId", entityId);
    if (values.alt) fd.append("alt", values.alt);
    values.files.forEach((f) => fd.append("files[]", f));
    if (removedImages.length > 0)
      fd.append("removeImages", JSON.stringify(removedImages));
    if (media) await updateMedia({ id: media._id, formData: fd }).unwrap();
    else await uploadMedia(fd).unwrap();
    close();
  };

  const isEdit = !!media;

  return (
    // ── Backdrop ──
    // Mobile  : slides up from bottom, full width, rounded top corners
    // Tablet+ : centred modal, max-w-lg, rounded all corners
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-4"

      onClick={close}
    >
      <div
        className="surface w-full max-w-[340px] xs:max-w-[380px] sm:max-w-lg md:max-w-xl
                   rounded-2xl
                   flex flex-col shadow-2xl"
        style={{ maxHeight: "88vh" }}
        onClick={(e) => e.stopPropagation()}
      >

        {/* ══════════════════════════════
            HEADER
        ══════════════════════════════ */}
        <div
          className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-4 flex-shrink-0"
          style={{ borderBottom: "1px solid var(--border-color)" }}
        >
          {/* Left: icon + title */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex-shrink-0 flex items-center justify-center"
              style={{ background: "rgba(255,61,160,0.15)", color: "var(--color-primary)" }}
            >
              {isEdit
                ? <EditOutlinedIcon sx={{ fontSize: 17 }} />
                : <CloudUploadOutlinedIcon sx={{ fontSize: 17 }} />}
            </div>
            <div className="min-w-0">
              <h2
                className="text-sm font-bold m-0 truncate"
                style={{ color: "var(--text-primary)" }}
              >
                {isEdit ? "Update Media" : "Upload Media"}
              </h2>
              <p
                className="text-xs m-0 truncate"
                style={{ color: "var(--text-muted)" }}
              >
                {isEdit ? "Edit images and details" : "Add images to the media library"}
              </p>
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={close}
            className="btn-secondary w-8 h-8 ml-3 flex-shrink-0 rounded-lg flex items-center justify-center cursor-pointer"
            style={{ color: "var(--text-muted)" }}
          >
            <CloseIcon sx={{ fontSize: 17 }} />
          </button>
        </div>

        {/* ══════════════════════════════
            FORM
        ══════════════════════════════ */}
        <Formik
          initialValues={initialValues}
          enableReinitialize
          validationSchema={toFormikValidationSchema(schema)}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, values, isSubmitting }) => {

            const removeNewFile = (i) => {
              const updated = [...values.files];
              updated.splice(i, 1);
              setFieldValue("files", updated);
            };

            const onDrop = (e) => {
              e.preventDefault();
              setDragOver(false);
              const dropped = Array.from(e.dataTransfer.files).filter((f) =>
                f.type.startsWith("image/")
              );
              setFieldValue("files", [...values.files, ...dropped]);
            };

            return (
              <Form className="flex flex-col flex-1 overflow-hidden">

                {/* ── Scrollable body ── */}
                <div className="overflow-y-auto flex-1 px-4 sm:px-5 py-4 sm:py-5 flex flex-col gap-4 sm:gap-5">

                  {/* Base Name + Category
                      - 1 col on all mobile (<sm)
                      - 2 cols on sm+ */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

                    {/* Base Name */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        className="text-[11px] font-semibold uppercase tracking-widest"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        Base Name{" "}
                        <span style={{ color: "var(--status-cancelled)" }}>*</span>
                      </label>
                      <Field
                        name="baseName"
                        placeholder="e.g. men-summer-2026"
                        className="input text-sm w-full"
                      />
                      <ErrorMessage
                        name="baseName"
                        component="p"
                        className="text-xs m-0"
                        style={{ color: "var(--status-cancelled)" }}
                      />
                    </div>

                    {/* Category */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        className="text-[11px] font-semibold uppercase tracking-widest"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        Category{" "}
                        <span style={{ color: "var(--status-cancelled)" }}>*</span>
                      </label>
                      <Field
                        as="select"
                        name="entityType"
                        className="input text-sm cursor-pointer w-full"
                      >
                        <option value="">Select category</option>
                        {topLevel.map((parent) => {
                          const subs = getSubCats(parent.name);
                          return subs.length > 0 ? (
                            <optgroup key={parent._id} label={parent.name}>
                              <option value={parent.name}>{parent.name} (All)</option>
                              {subs.map((sub) => (
                                <option key={sub._id} value={sub.name}>
                                  &nbsp;&nbsp;↳ {sub.name}
                                </option>
                              ))}
                            </optgroup>
                          ) : (
                            <option key={parent._id} value={parent.name}>
                              {parent.name}
                            </option>
                          );
                        })}
                      </Field>
                      <ErrorMessage
                        name="entityType"
                        component="p"
                        className="text-xs m-0"
                        style={{ color: "var(--status-cancelled)" }}
                      />
                    </div>
                  </div>

                  {/* Alt Text — full width always */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[11px] font-semibold uppercase tracking-widest"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Alt Text{" "}
                      <span
                        className="font-normal normal-case tracking-normal"
                        style={{ color: "var(--text-muted)" }}
                      >
                        (optional)
                      </span>
                    </label>
                    <Field
                      name="alt"
                      placeholder="Describe the image for accessibility"
                      className="input text-sm w-full"
                    />
                  </div>

                  {/* Drop Zone
                      - Less padding on mobile (p-4), more on sm+ (p-6) */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[11px] font-semibold uppercase tracking-widest"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {isEdit ? "Add More Images" : "Images"}
                    </label>

                    <div
                      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                      onDragLeave={() => setDragOver(false)}
                      onDrop={onDrop}
                      onClick={() => document.getElementById("media-file-input").click()}
                      className="rounded-xl p-4 sm:p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-200"
                      style={{
                        border: dragOver
                          ? "2px dashed var(--color-primary)"
                          : "2px dashed var(--border-light)",
                        background: dragOver ? "rgba(255,61,160,0.05)" : "transparent",
                      }}
                    >
                      <div
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center"
                        style={{ background: "var(--bg-surface-light)", color: "var(--text-muted)" }}
                      >
                        <CloudUploadOutlinedIcon sx={{ fontSize: 20 }} />
                      </div>
                      <p
                        className="text-xs sm:text-sm font-semibold m-0 text-center"
                        style={{ color: "var(--text-primary)" }}
                      >
                        Drop images here or{" "}
                        <span style={{ color: "var(--color-primary)" }}>browse</span>
                      </p>
                      <p
                        className="text-xs m-0 text-center"
                        style={{ color: "var(--text-muted)" }}
                      >
                        PNG, JPG, WEBP supported
                      </p>
                      <input
                        id="media-file-input"
                        type="file"
                        multiple
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          setFieldValue("files", [
                            ...values.files,
                            ...Array.from(e.target.files),
                          ])
                        }
                      />
                    </div>
                  </div>

                  {/* Existing Images (edit mode)
                      - 3 cols on tiny mobile, 4 on xs, 5 on sm+ */}
                  {isEdit && media?.images?.length > 0 && (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <label
                          className="text-[11px] font-semibold uppercase tracking-widest"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          Existing Images
                        </label>
                        <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                          {media.images.filter((img) => !removedImages.includes(img._id)).length} remaining
                        </span>
                      </div>

                      <div className="grid grid-cols-3 xs:grid-cols-4 sm:grid-cols-5 gap-2">
                        {media.images
                          .filter((img) => !removedImages.includes(img._id))
                          .map((img) => (
                            <div key={img._id} className="relative aspect-square">
                              <img
                                src={img.url}
                                alt={img.altText}
                                className="w-full h-full object-cover rounded-lg"
                                style={{ border: "1px solid var(--border-color)" }}
                              />
                              {img.isPrimary && (
                                <span
                                  className="absolute bottom-0 left-0 right-0 text-white text-[9px] font-bold text-center py-0.5 rounded-b-lg"
                                  style={{ background: "var(--color-primary)" }}
                                >
                                  PRIMARY
                                </span>
                              )}
                              {/* Always visible on mobile (no hover on touch screens) */}
                              <button
                                type="button"
                                onClick={() => setRemovedImages((p) => [...p, img._id])}
                                className="absolute top-1 right-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full text-white flex items-center justify-center cursor-pointer
                                           opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                                style={{ background: "rgba(0,0,0,0.72)" }}
                              >
                                <CloseIcon sx={{ fontSize: 11 }} />
                              </button>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* New Files Preview
                      - same grid as above */}
                  {values.files.length > 0 && (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <label
                          className="text-[11px] font-semibold uppercase tracking-widest"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          New Images
                        </label>
                        <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                          {values.files.length} selected
                        </span>
                      </div>

                      <div className="grid grid-cols-3 xs:grid-cols-4 sm:grid-cols-5 gap-2">
                        {values.files.map((file, i) => (
                          <div key={i} className="relative aspect-square">
                            <img
                              src={URL.createObjectURL(file)}
                              alt="preview"
                              className="w-full h-full object-cover rounded-lg"
                              style={{ border: "1px solid var(--border-color)" }}
                            />
                            <button
                              type="button"
                              onClick={() => removeNewFile(i)}
                              className="absolute top-1 right-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full text-white flex items-center justify-center cursor-pointer
                                         opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                              style={{ background: "rgba(0,0,0,0.72)" }}
                            >
                              <CloseIcon sx={{ fontSize: 11 }} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* ══════════════════════════════
                    FOOTER
                    - Stacked full-width buttons on mobile
                    - Side-by-side on sm+
                ══════════════════════════════ */}
                <div
                  className="px-4 sm:px-5 py-3 sm:py-4 flex flex-col-reverse sm:flex-row sm:justify-end gap-2 sm:gap-3 flex-shrink-0"
                  style={{ borderTop: "1px solid var(--border-color)" }}
                >
                  <button
                    type="button"
                    onClick={close}
                    className="btn-secondary w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm cursor-pointer"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
                    style={{ opacity: isSubmitting ? 0.6 : 1 }}
                  >
                    {isSubmitting && (
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />
                    )}
                    {isEdit ? "Save Changes" : "Upload"}
                  </button>
                </div>
              </Form>
            );
          }}
        </Formik>
      </div>
    </div>
  );
};

export default UploadMediaModal;