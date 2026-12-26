import React from "react";
import type { FlamingoChapter } from "../types/flamingo";

interface ArchivalPlateSvgProps {
  imageKey: NonNullable<FlamingoChapter["imageKey"]>;
  title: string;
}

/**
 * Hand-crafted fine-press sepia ink & muted watercolour SVG plates for chapters
 * beyond the initial 6 generated image plates so every NCERT Flamingo chapter
 * and poem shares a cohesive heirloom edition aesthetic.
 */
export function ArchivalPlateSvg({ imageKey, title }: ArchivalPlateSvgProps) {
  return (
    <div
      className="w-full h-full flex items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: "var(--folio-paper)" }}
      role="img"
      aria-label={`${title} archival illustration plate`}
    >
      <svg
        viewBox="0 0 800 450"
        className="w-full h-full block"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`wash-${imageKey}`} cx="50%" cy="48%" r="58%">
            <stop offset="0%" stopColor="var(--folio-card)" stopOpacity="0.95" />
            <stop offset="72%" stopColor="var(--folio-paper)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--folio-paper)" stopOpacity="1" />
          </radialGradient>
        </defs>

        <rect width="800" height="450" fill={`url(#wash-${imageKey})`} />

        {/* Subtle fine-press oval vignette wash */}
        <ellipse
          cx="400"
          cy="225"
          rx="315"
          ry="172"
          fill="none"
          stroke="var(--folio-rule)"
          strokeWidth="1"
          strokeDasharray="3 5"
          opacity="0.7"
        />

        {imageKey === "indigo" && (
          <g stroke="var(--folio-ink)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Distant Himalayan foothills */}
            <path
              d="M95 290 Q200 205 315 245 Q440 165 560 235 Q640 198 705 268"
              strokeWidth="1.2"
              opacity="0.45"
            />
            {/* Sunlit indigo fields horizon */}
            <path d="M90 296 H710" strokeWidth="1.1" opacity="0.7" />
            {/* Furrow lines across Champaran fields */}
            <path d="M160 365 L350 296 M260 375 L385 296 M400 382 L400 296 M540 375 L415 296 M640 365 L450 296" strokeWidth="0.9" stroke="var(--folio-accent)" opacity="0.55" />
            {/* Botanical indigo plant sprig center */}
            <path d="M400 320 C400 250 398 188 400 128" strokeWidth="1.8" stroke="var(--folio-accent)" />
            <path d="M400 260 C365 248 340 226 322 200 C354 205 382 222 400 260 Z" fill="var(--folio-accent)" fillOpacity="0.18" stroke="var(--folio-accent)" strokeWidth="1.2" />
            <path d="M400 260 C435 248 460 226 478 200 C446 205 418 222 400 260 Z" fill="var(--folio-accent)" fillOpacity="0.18" stroke="var(--folio-accent)" strokeWidth="1.2" />
            <path d="M400 212 C368 200 348 180 336 154 C366 160 388 178 400 212 Z" fill="var(--folio-accent)" fillOpacity="0.22" stroke="var(--folio-accent)" strokeWidth="1.2" />
            <path d="M400 212 C432 200 452 180 464 154 C434 160 412 178 400 212 Z" fill="var(--folio-accent)" fillOpacity="0.22" stroke="var(--folio-accent)" strokeWidth="1.2" />
            {/* Simple spectacles motif representing Gandhi's quiet resolve */}
            <circle cx="372" cy="108" r="14" strokeWidth="1.3" opacity="0.7" />
            <circle cx="428" cy="108" r="14" strokeWidth="1.3" opacity="0.7" />
            <path d="M386 108 Q400 101 414 108" strokeWidth="1.3" opacity="0.7" />
            {/* Quiet farmhouse roof */}
            <path d="M182 296 V266 L220 242 L258 266 V296" strokeWidth="1.3" opacity="0.7" />
            <path d="M210 296 V278 H230 V296" strokeWidth="1.1" opacity="0.7" />
            {/* Sun disc */}
            <circle cx="585" cy="148" r="34" fill="var(--folio-rule)" fillOpacity="0.28" stroke="var(--folio-muted)" strokeWidth="1" />
          </g>
        )}

        {imageKey === "thing-of-beauty" && (
          <g stroke="var(--folio-ink)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Soft shaded bower arch */}
            <path d="M160 355 C160 155 280 96 400 96 C520 96 640 155 640 355" stroke="var(--folio-accent)" strokeWidth="1.4" opacity="0.5" />
            <path d="M195 355 C195 178 296 122 400 122 C504 122 605 178 605 355" stroke="var(--folio-rule)" strokeWidth="1" />
            {/* Musk-rose & daffodil stems */}
            <path d="M312 340 C306 270 326 226 346 184" stroke="var(--folio-accent)" strokeWidth="1.6" />
            <path d="M400 340 C400 258 400 200 400 146" stroke="var(--folio-accent)" strokeWidth="1.8" />
            <path d="M488 340 C494 270 474 226 454 184" stroke="var(--folio-accent)" strokeWidth="1.6" />
            {/* Blooming petals */}
            {[
              [400, 146, 22],
              [346, 184, 17],
              [454, 184, 17],
            ].map(([cx, cy, r], i) => (
              <g key={i} transform={`translate(${cx}, ${cy})`}>
                <circle r={r} fill="var(--folio-accent)" fillOpacity="0.16" stroke="var(--folio-accent)" strokeWidth="1.1" />
                <ellipse rx={r * 0.48} ry={r * 1.1} transform="rotate(0)" stroke="var(--folio-ink)" strokeWidth="0.9" opacity="0.65" />
                <ellipse rx={r * 0.48} ry={r * 1.1} transform="rotate(60)" stroke="var(--folio-ink)" strokeWidth="0.9" opacity="0.65" />
                <ellipse rx={r * 0.48} ry={r * 1.1} transform="rotate(120)" stroke="var(--folio-ink)" strokeWidth="0.9" opacity="0.65" />
                <circle r="4.5" fill="var(--folio-accent)" />
              </g>
            ))}
            {/* Gently rippling rill stream below */}
            <path d="M180 348 Q290 336 400 348 T620 348" stroke="var(--folio-accent)" strokeWidth="1.2" opacity="0.7" />
            <path d="M230 368 Q325 356 410 368 T580 368" stroke="var(--folio-muted)" strokeWidth="1" opacity="0.55" />
            {/* Pale crescent sun-rays */}
            <path d="M400 62 V78 M315 80 L325 94 M485 80 L475 94" stroke="var(--folio-muted)" strokeWidth="1" opacity="0.6" />
          </g>
        )}

        {imageKey === "roadside-stand" && (
          <g stroke="var(--folio-ink)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Winding country road */}
            <path d="M70 350 Q310 326 420 318 Q560 308 730 324" stroke="var(--folio-muted)" strokeWidth="1.2" />
            <path d="M70 378 Q320 350 430 344 Q570 336 730 358" stroke="var(--folio-muted)" strokeWidth="1.2" opacity="0.75" />
            {/* Simple rustic timber stand */}
            <rect x="275" y="218" width="210" height="96" fill="var(--folio-card)" stroke="var(--folio-ink)" strokeWidth="1.4" />
            <path d="M254 222 L380 156 L506 222 Z" fill="var(--folio-rule)" fillOpacity="0.4" stroke="var(--folio-ink)" strokeWidth="1.4" />
            <rect x="305" y="256" width="150" height="10" fill="var(--folio-accent)" fillOpacity="0.22" stroke="var(--folio-ink)" strokeWidth="1.1" />
            {/* Small baskets of berries/produce */}
            <path d="M322 256 C322 238 352 238 352 256" fill="var(--folio-accent)" fillOpacity="0.3" strokeWidth="1" />
            <path d="M366 256 C366 236 396 236 396 256" fill="var(--folio-accent)" fillOpacity="0.22" strokeWidth="1" />
            <path d="M410 256 C410 240 438 240 438 256" fill="var(--folio-accent)" fillOpacity="0.3" strokeWidth="1" />
            {/* Quiet rural pine trees behind */}
            <path d="M168 312 V200 M168 202 L144 252 H192 Z M168 228 L138 282 H198 Z" stroke="var(--folio-accent)" strokeWidth="1.1" fill="var(--folio-accent)" fillOpacity="0.1" />
            <path d="M598 308 V192 M598 194 L574 246 H622 Z M598 224 L568 280 H628 Z" stroke="var(--folio-accent)" strokeWidth="1.1" fill="var(--folio-accent)" fillOpacity="0.1" />
            {/* Distant hills */}
            <path d="M90 282 Q240 242 380 264 Q530 228 710 278" stroke="var(--folio-rule)" strokeWidth="1.1" />
          </g>
        )}

        {imageKey === "aunt-jennifer" && (
          <g stroke="var(--folio-ink)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Tapestry embroidery frame */}
            <rect x="200" y="96" width="400" height="258" fill="var(--folio-card)" stroke="var(--folio-ink)" strokeWidth="1.6" />
            <rect x="216" y="112" width="368" height="226" fill="var(--folio-paper)" stroke="var(--folio-rule)" strokeWidth="1" strokeDasharray="4 4" />
            {/* Embroidered forest canopy */}
            <path d="M250 175 C270 142 315 142 335 175 M465 172 C485 138 530 138 552 172" stroke="var(--folio-accent)" strokeWidth="1.4" fill="var(--folio-accent)" fillOpacity="0.16" />
            {/* Stylized stitched tiger silhouette striding fearlessly */}
            <path
              d="M286 278 C295 248 318 228 352 224 L424 220 C456 218 476 232 486 250 L504 236 C512 240 510 258 492 266 L484 298 L468 298 L466 266 L422 266 L418 298 L402 298 L398 266 L342 268 L334 298 L318 298 L322 268 L286 278 Z"
              fill="var(--folio-accent)"
              fillOpacity="0.22"
              stroke="var(--folio-ink)"
              strokeWidth="1.4"
            />
            {/* Stripes */}
            <path d="M356 226 L360 256 M382 224 L384 254 M410 222 L408 252 M436 223 L432 250 M458 228 L452 248" stroke="var(--folio-ink)" strokeWidth="1.1" opacity="0.7" />
            {/* Sweeping embroidered tail */}
            <path d="M286 262 C256 254 248 224 268 214" stroke="var(--folio-ink)" strokeWidth="1.5" />
            {/* Stitched needles & ivory ring accent */}
            <path d="M242 316 H558" stroke="var(--folio-rule)" strokeWidth="1" />
            <circle cx="400" cy="316" r="10" stroke="var(--folio-accent)" strokeWidth="1.6" />
          </g>
        )}

        {imageKey === "poets-pancakes" && (
          <g stroke="var(--folio-ink)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Classic studio arch & spotlight beam */}
            <path d="M235 344 V178 C235 124 290 96 400 96 C510 96 565 124 565 178 V344" stroke="var(--folio-ink)" strokeWidth="1.5" fill="var(--folio-card)" fillOpacity="0.6" />
            {/* Theatrical warm beam */}
            <path d="M510 132 L285 330 H470 L536 144 Z" fill="var(--folio-rule)" fillOpacity="0.22" stroke="none" />
            {/* Vintage vanity mirror & desk */}
            <rect x="318" y="182" width="164" height="106" fill="var(--folio-paper)" stroke="var(--folio-ink)" strokeWidth="1.3" />
            {[336, 368, 400, 432, 464].map((x) => (
              <circle key={x} cx={x} cy="182" r="4" fill="var(--folio-card)" stroke="var(--folio-ink)" strokeWidth="1" />
            ))}
            <path d="M276 288 H524 V304 H276 Z" fill="var(--folio-rule)" fillOpacity="0.35" stroke="var(--folio-ink)" strokeWidth="1.2" />
            {/* Fountain pen & film reel */}
            <circle cx="348" cy="240" r="24" stroke="var(--folio-accent)" strokeWidth="1.4" />
            <circle cx="348" cy="240" r="5" fill="var(--folio-accent)" />
            <path d="M430 264 L468 208" stroke="var(--folio-ink)" strokeWidth="1.8" />
          </g>
        )}

        {imageKey === "interview" && (
          <g stroke="var(--folio-ink)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Two facing classic armchairs & tea table */}
            <path d="M170 330 V248 C170 218 228 218 228 248 V276 H268 V330" stroke="var(--folio-ink)" strokeWidth="1.4" fill="var(--folio-card)" />
            <path d="M630 330 V248 C630 218 572 218 572 248 V276 H532 V330" stroke="var(--folio-ink)" strokeWidth="1.4" fill="var(--folio-card)" />
            {/* Open notebook & quill on central table */}
            <path d="M322 292 H478 V304 H322 Z" fill="var(--folio-rule)" fillOpacity="0.45" stroke="var(--folio-ink)" strokeWidth="1.2" />
            <path d="M400 292 V340" stroke="var(--folio-ink)" strokeWidth="1.4" />
            <path d="M358 340 H442" stroke="var(--folio-ink)" strokeWidth="1.4" />
            <path d="M366 290 C378 274 396 274 400 290 C404 274 422 274 434 290" stroke="var(--folio-accent)" strokeWidth="1.3" />
            {/* Tall library window backdrop */}
            <rect x="336" y="102" width="128" height="150" stroke="var(--folio-rule)" strokeWidth="1.2" />
            <path d="M400 102 V252 M336 177 H464" stroke="var(--folio-rule)" strokeWidth="1" />
          </g>
        )}

        {(imageKey === "going-places" || imageKey === "custom") && (
          <g stroke="var(--folio-ink)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Open archival folio book with gentle ascending compass & stars */}
            <path d="M168 320 Q284 296 400 326 Q516 296 632 320 V184 Q516 158 400 188 Q284 158 168 184 Z" fill="var(--folio-card)" stroke="var(--folio-ink)" strokeWidth="1.4" />
            <path d="M400 188 V326" stroke="var(--folio-ink)" strokeWidth="1.2" />
            {/* Text lines on both pages */}
            {[212, 232, 252, 272, 292].map((y) => (
              <React.Fragment key={y}>
                <path d={`M204 ${y} Q286 ${y - 8} 370 ${y}`} stroke="var(--folio-muted)" strokeWidth="1" opacity="0.55" />
                <path d={`M430 ${y} Q514 ${y - 8} 596 ${y}`} stroke="var(--folio-accent)" strokeWidth="1" opacity="0.65" />
              </React.Fragment>
            ))}
            {/* Compass rose above spine */}
            <circle cx="400" cy="126" r="24" stroke="var(--folio-accent)" strokeWidth="1.1" fill="var(--folio-paper)" />
            <path d="M400 94 L406 126 L400 158 L394 126 Z M368 126 L400 120 L432 126 L400 132 Z" fill="var(--folio-accent)" fillOpacity="0.3" stroke="var(--folio-accent)" strokeWidth="1" />
          </g>
        )}
      </svg>
    </div>
  );
}
