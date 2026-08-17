/**
 * Organic SVG clip-path masks — one signature silhouette per project theme.
 * Mount <OrganicMaskDefs /> once per page, then use `clipPath: url(#mask-leaf)`.
 */

export const maskIds = {
  leaf: "mask-leaf",
  flower: "mask-flower",
  book: "mask-book",
  heart: "mask-heart",
  leafCircle: "mask-leaf-circle",
  organic: "mask-organic",
  blob: "mask-blob",
  cloud: "mask-cloud",
} as const;

export function OrganicMaskDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <clipPath id={maskIds.leaf} clipPathUnits="objectBoundingBox">
          <path d="M0.5,0.01 C0.86,0.06 1,0.32 0.99,0.55 C0.98,0.83 0.77,0.99 0.49,0.99 C0.2,0.99 0.01,0.8 0.01,0.52 C0.01,0.26 0.16,0.05 0.5,0.01 Z M0.5,0.01 C0.3,0.2 0.16,0.5 0.14,0.86 C0.32,0.6 0.44,0.34 0.5,0.01 Z" />
        </clipPath>

        <clipPath id={maskIds.flower} clipPathUnits="objectBoundingBox">
          <path d="M0.5,0 C0.66,0.09 0.78,0.05 0.88,0.13 C0.97,0.22 0.93,0.35 1,0.5 C0.93,0.65 0.97,0.78 0.88,0.87 C0.78,0.95 0.66,0.91 0.5,1 C0.34,0.91 0.22,0.95 0.12,0.87 C0.03,0.78 0.07,0.65 0,0.5 C0.07,0.35 0.03,0.22 0.12,0.13 C0.22,0.05 0.34,0.09 0.5,0 Z" />
        </clipPath>

        <clipPath id={maskIds.book} clipPathUnits="objectBoundingBox">
          <path d="M0.05,0.08 C0.24,0 0.4,0.03 0.5,0.11 C0.6,0.03 0.76,0 0.95,0.08 C0.99,0.1 1,0.14 1,0.2 L1,0.86 C1,0.93 0.95,0.97 0.88,0.95 C0.72,0.9 0.6,0.92 0.5,1 C0.4,0.92 0.28,0.9 0.12,0.95 C0.05,0.97 0,0.93 0,0.86 L0,0.2 C0,0.14 0.01,0.1 0.05,0.08 Z" />
        </clipPath>

        <clipPath id={maskIds.heart} clipPathUnits="objectBoundingBox">
          <path d="M0.5,1 C0.5,1 0,0.68 0,0.34 C0,0.12 0.16,0 0.31,0 C0.41,0 0.47,0.06 0.5,0.13 C0.53,0.06 0.59,0 0.69,0 C0.84,0 1,0.12 1,0.34 C1,0.68 0.5,1 0.5,1 Z" />
        </clipPath>

        <clipPath id={maskIds.leafCircle} clipPathUnits="objectBoundingBox">
          <path d="M0.5,0 C0.82,0 1,0.2 1,0.5 C1,0.82 0.8,1 0.5,1 C0.18,1 0,0.8 0,0.5 C0,0.24 0.14,0.06 0.5,0 Z" />
        </clipPath>

        <clipPath id={maskIds.organic} clipPathUnits="objectBoundingBox">
          <path d="M0.52,0.01 C0.79,0.02 0.99,0.19 1,0.44 C1,0.7 0.87,0.87 0.65,0.96 C0.42,1 0.16,0.97 0.06,0.78 C-0.03,0.58 0.02,0.32 0.16,0.15 C0.27,0.03 0.38,0 0.52,0.01 Z" />
        </clipPath>

        <clipPath id={maskIds.blob} clipPathUnits="objectBoundingBox">
          <path d="M0.44,0.02 C0.7,-0.03 0.94,0.14 0.99,0.38 C1,0.63 0.86,0.79 0.7,0.92 C0.52,1 0.28,1 0.14,0.87 C0.01,0.73 0,0.5 0.04,0.31 C0.11,0.13 0.24,0.05 0.44,0.02 Z" />
        </clipPath>
        <clipPath id={maskIds.cloud} clipPathUnits="objectBoundingBox">
          <path d="M0.16,0.98 C0.06,0.98 0,0.9 0,0.79 C0,0.69 0.05,0.61 0.13,0.58 C0.11,0.42 0.2,0.3 0.33,0.3 C0.37,0.13 0.5,0.02 0.63,0.02 C0.75,0.02 0.85,0.11 0.89,0.24 C0.96,0.29 1,0.4 1,0.52 L1,0.79 C1,0.9 0.94,0.98 0.84,0.98 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
