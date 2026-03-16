// import "../../styles/theme.css";

// /**
//  * Pagination — global reusable component
//  *
//  * Props:
//  *   page        {number}   current page (1-based)
//  *   totalPages  {number}   total number of pages
//  *   total       {number}   total record count (optional label)
//  *   onPageChange {fn}      called with the new page number
//  */
// const Pagination = ({ page, totalPages, total, onPageChange }) => {
//     if (!totalPages || totalPages <= 1) return null;

//     // build visible page numbers: always show up to 5 around current
//     const pages = [];
//     const start = Math.max(1, page - 2);
//     const end = Math.min(totalPages, start + 4);
//     for (let i = start; i <= end; i++) pages.push(i);

//     return (
//         <div
//             className="surface"
//             style={{
//                 borderTop: "1px solid var(--border-color)",
//                 borderRadius: 0,
//                 padding: "12px 20px",
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//                 gap: 10,
//             }}
//         >
//             {/* Row */}
//             <div
//                 style={{
//                     width: "100%",
//                     display: "flex",
//                     flexWrap: "wrap",
//                     alignItems: "center",
//                     justifyContent: "space-between",
//                     gap: 10,
//                 }}
//             >
//                 {/* Info label */}
//                 {total != null && (
//                     <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
//                         Page <strong style={{ color: "var(--text-primary)" }}>{page}</strong> of{" "}
//                         <strong style={{ color: "var(--text-primary)" }}>{totalPages}</strong>
//                         &nbsp;·&nbsp;{total} total
//                     </span>
//                 )}

//                 {/* Buttons */}
//                 <div style={{ display: "flex", alignItems: "center", gap: 6 }}>

//                     {/* First */}
//                     <button
//                         type="button"
//                         disabled={page === 1}
//                         onClick={() => onPageChange(1)}
//                         className="btn-secondary"
//                         style={{
//                             padding: "5px 10px", borderRadius: 7, fontSize: 12,
//                             cursor: page === 1 ? "not-allowed" : "pointer",
//                             opacity: page === 1 ? 0.38 : 1,
//                         }}
//                     >
//                         «
//                     </button>

//                     {/* Prev */}
//                     <button
//                         type="button"
//                         disabled={page === 1}
//                         onClick={() => onPageChange(page - 1)}
//                         className="btn-secondary"
//                         style={{
//                             padding: "5px 14px", borderRadius: 7, fontSize: 12,
//                             cursor: page === 1 ? "not-allowed" : "pointer",
//                             opacity: page === 1 ? 0.38 : 1,
//                         }}
//                     >
//                         ← Prev
//                     </button>

//                     {/* Ellipsis left */}
//                     {start > 1 && (
//                         <span style={{ fontSize: 13, color: "var(--text-muted)", padding: "0 4px" }}>…</span>
//                     )}

//                     {/* Page numbers */}
//                     {pages.map((p) => (
//                         <button
//                             key={p}
//                             type="button"
//                             onClick={() => onPageChange(p)}
//                             style={{
//                                 width: 32, height: 32, borderRadius: 7,
//                                 fontSize: 12, fontWeight: 700, cursor: "pointer",
//                                 border: "1px solid var(--border-color)",
//                                 background: p === page ? "var(--color-primary)" : "var(--btn-secondary)",
//                                 color: p === page ? "#fff" : "var(--text-secondary)",
//                                 transition: "background 0.15s",
//                             }}
//                         >
//                             {p}
//                         </button>
//                     ))}

//                     {/* Ellipsis right */}
//                     {end < totalPages && (
//                         <span style={{ fontSize: 13, color: "var(--text-muted)", padding: "0 4px" }}>…</span>
//                     )}

//                     {/* Next */}
//                     <button
//                         type="button"
//                         disabled={page >= totalPages}
//                         onClick={() => onPageChange(page + 1)}
//                         className="btn-secondary"
//                         style={{
//                             padding: "5px 14px", borderRadius: 7, fontSize: 12,
//                             cursor: page >= totalPages ? "not-allowed" : "pointer",
//                             opacity: page >= totalPages ? 0.38 : 1,
//                         }}
//                     >
//                         Next →
//                     </button>

//                     {/* Last */}
//                     <button
//                         type="button"
//                         disabled={page === totalPages}
//                         onClick={() => onPageChange(totalPages)}
//                         className="btn-secondary"
//                         style={{
//                             padding: "5px 10px", borderRadius: 7, fontSize: 12,
//                             cursor: page === totalPages ? "not-allowed" : "pointer",
//                             opacity: page === totalPages ? 0.38 : 1,
//                         }}
//                     >
//                         »
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Pagination;

import "../../styles/theme.css";

/**
 * Pagination — global reusable component
 *
 * Props:
 *   page        {number}   current page (1-based)
 *   totalPages  {number}   total number of pages
 *   total       {number}   total record count (optional label)
 *   onPageChange {fn}      called with the new page number
 */
const Pagination = ({ page, totalPages, total, onPageChange }) => {
    if (!totalPages || totalPages <= 1) return null;

    // build visible page numbers: always show up to 5 around current
    const pages = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, start + 4);
    for (let i = start; i <= end; i++) pages.push(i);

    return (
        <div
            className="surface"
            style={{
                borderTop: "1px solid var(--border-color)",
                borderRadius: 0,
                padding: "12px 20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
            }}
        >
            {/* Row */}
            <div
                style={{
                    width: "100%",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                }}
            >
                {/* Info label */}
                {total != null && (
                    <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                        Page <strong style={{ color: "var(--text-primary)" }}>{page}</strong> of{" "}
                        <strong style={{ color: "var(--text-primary)" }}>{totalPages}</strong>
                        &nbsp;·&nbsp;{total} total
                    </span>
                )}

                {/* Buttons */}
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>

                    {/* First */}
                    <button
                        type="button"
                        disabled={page === 1}
                        onClick={() => onPageChange(1)}
                        className="btn-secondary"
                        style={{
                            padding: "5px 10px", borderRadius: 7, fontSize: 12,
                            cursor: page === 1 ? "not-allowed" : "pointer",
                            opacity: page === 1 ? 0.38 : 1,
                        }}
                    >
                        «
                    </button>

                    {/* Prev */}
                    <button
                        type="button"
                        disabled={page === 1}
                        onClick={() => onPageChange(page - 1)}
                        className="btn-secondary"
                        style={{
                            padding: "5px 14px", borderRadius: 7, fontSize: 12,
                            cursor: page === 1 ? "not-allowed" : "pointer",
                            opacity: page === 1 ? 0.38 : 1,
                        }}
                    >
                        ← Prev
                    </button>

                    {/* Ellipsis left */}
                    {start > 1 && (
                        <span style={{ fontSize: 13, color: "var(--text-muted)", padding: "0 4px" }}>…</span>
                    )}

                    {/* Page numbers */}
                    {pages.map((p) => (
                        <button
                            key={p}
                            type="button"
                            onClick={() => onPageChange(p)}
                            style={{
                                width: 32, height: 32, borderRadius: 7,
                                fontSize: 12, fontWeight: 700, cursor: "pointer",
                                border: "1px solid var(--border-color)",
                                background: p === page ? "#ff3da0" : "var(--btn-secondary)",
                                color: p === page ? "#fff" : "var(--text-secondary)",
                                transition: "background 0.15s",
                            }}
                        >
                            {p}
                        </button>
                    ))}

                    {/* Ellipsis right */}
                    {end < totalPages && (
                        <span style={{ fontSize: 13, color: "var(--text-muted)", padding: "0 4px" }}>…</span>
                    )}

                    {/* Next */}
                    <button
                        type="button"
                        disabled={page >= totalPages}
                        onClick={() => onPageChange(page + 1)}
                        className="btn-secondary"
                        style={{
                            padding: "5px 14px", borderRadius: 7, fontSize: 12,
                            cursor: page >= totalPages ? "not-allowed" : "pointer",
                            opacity: page >= totalPages ? 0.38 : 1,
                        }}
                    >
                        Next →
                    </button>

                    {/* Last */}
                    <button
                        type="button"
                        disabled={page === totalPages}
                        onClick={() => onPageChange(totalPages)}
                        className="btn-secondary"
                        style={{
                            padding: "5px 10px", borderRadius: 7, fontSize: 12,
                            cursor: page === totalPages ? "not-allowed" : "pointer",
                            opacity: page === totalPages ? 0.38 : 1,
                        }}
                    >
                        »
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Pagination;