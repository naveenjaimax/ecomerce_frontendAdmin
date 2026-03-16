

import { useState } from "react";
import { useGetMediaByEntityQuery } from "../../features/media/mediaApiSlice";

const ViewMediaModal = ({ entityId, close }) => {
  const { data, isLoading } = useGetMediaByEntityQuery(entityId, {
    skip: !entityId,
  });

  const [preview, setPreview] = useState(null);
  const [previewIdx, setPreviewIdx] = useState(null);
  const [mode, setMode] = useState("big");

  const media = data?.data?.images || [];


  const openPreview = (img, idx) => {
    setPreview(img.url);
    setPreviewIdx(idx);
  };

  const navigate = (dir) => {
    const next = (previewIdx + dir + media.length) % media.length;
    setPreview(media[next].url);
    setPreviewIdx(next);
  };

  const gridCols =
    mode === "big"
      ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-5"
      : "grid-cols-2 sm:grid-cols-3";

  const modalWidth =
    mode === "big"
      ? "w-[92vw] max-w-[1100px]"
      : "w-[460px] max-w-[92vw]";

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
        onClick={close}
      >
        {/* Modal */}
        <div
          className={`relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111113] max-h-[90vh] transition-all duration-300 ${modalWidth}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-white/[0.06] px-6 py-4">
            <div className="flex items-center gap-2">
              <h2 className="text-[13px] font-medium tracking-wide text-white/85">
                Media
              </h2>
              {!isLoading && (
                <span className="font-mono text-[11px] text-white/30">
                  {media.length} files
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* Little / Big toggle */}
              <div className="flex overflow-hidden rounded-lg border border-white/10 bg-white/5">
                {["little", "big"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`px-3 py-1 text-xs capitalize transition-colors ${mode === m
                      ? "bg-white/10 text-white/90"
                      : "text-white/40 hover:text-white/60"
                      }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              {/* Close */}
              <button
                onClick={close}
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-lg leading-none text-white/40 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white"
              >
                ×
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
            {isLoading ? (
              <p className="py-16 text-center text-sm text-white/30">Loading…</p>
            ) : media.length === 0 ? (
              <p className="py-16 text-center text-sm text-white/30">No media found</p>
            ) : (
              <div className={`grid gap-2.5 ${gridCols}`}>
                {media.map((img, idx) => (
                  <div
                    key={img._id}
                    onClick={() => openPreview(img, idx)}
                    className="group relative aspect-square cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-transform duration-200 hover:scale-[1.03] hover:border-white/20"
                  >
                    <img
                      src={img.url}
                      alt={img.altText}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* Hover overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-transparent transition-colors duration-200 group-hover:bg-black/30">
                      <div className="scale-50 rounded-full border border-white/25 bg-white/10 p-1.5 opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M1 1h4M1 1v4M11 1H7M11 1v4M1 11h4M1 11V7M11 11H7M11 11V7"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </div>

                    {img.isPrimary && (
                      <span className="absolute bottom-1.5 left-1.5 rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-widest text-white/75 backdrop-blur-sm">
                        Primary
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {preview && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={() => setPreview(null)}
        >
          {/* Full image */}
          <img
            src={preview}
            alt="preview"
            className="h-[92vh] w-[92vw] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Prev */}
          {media.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); navigate(-1); }}
              className="absolute left-4 top-1/2 flex h-14 w-10 -translate-y-1/2 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-2xl text-white/60 transition-colors hover:bg-white/20 hover:text-white"
            >
              ‹
            </button>
          )}

          {/* Next */}
          {media.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); navigate(1); }}
              className="absolute right-4 top-1/2 flex h-14 w-10 -translate-y-1/2 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-2xl text-white/60 transition-colors hover:bg-white/20 hover:text-white"
            >
              ›
            </button>
          )}

          {/* Close */}
          <button
            onClick={() => setPreview(null)}
            className="absolute right-5 top-4 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-lg leading-none text-white/60 transition-colors hover:bg-white/20 hover:text-white"
          >
            ×
          </button>

          {/* Counter */}
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[11px] tracking-widest text-white/35">
            {previewIdx + 1} / {media.length}
          </span>
        </div>
      )}
    </>
  );
};

export default ViewMediaModal;