// Trace the existing photo in its native 1024 × 1088 coordinate system.
// Keeping the backdrop separate lets both themes share a single portrait.
export default function Portrait() {
  return (
    <div className="portrait" aria-hidden="true">
      <svg viewBox="-152 -92 1272 1160" fill="none">
        <defs>
          <clipPath id="silhouette">
            <path d="M61 1088 Q60 1063 65 1032 L74 921 L83 836 L98 770
              Q113 676 160 647 Q195 618 245 606 L321 573 L331 565 L331 545
              Q291 540 282 525 L274 501 Q267 486 249 464
              Q240 451 236 430 L221 385 Q214 367 225 345 L235 319
              L234 305 L226 285 L224 263 L229 251 L224 245 L222 232
              L213 229 L217 225 L209 217 L215 216 L212 203 L218 179
              L220 151 L224 156 Q237 118 271 91 L279 80 L308 66
              L319 53 L323 56 L335 44 L342 46 L362 37 L380 37
              Q414 17 448 33 L485 49 L498 51 L495 55 Q520 55 542 94
              L559 103 L564 94 L572 108 L585 105 Q603 110 605 139
              L614 140 L612 147 Q630 160 619 207 Q636 252 622 300
              L615 366 Q608 384 600 416 Q595 470 554 496
              Q564 516 575 522 Q596 529 613 540 L646 554 L787 617
              Q837 638 874 688 L903 726 Q925 755 928 778 L942 808
              L981 965 Q989 990 984 1024 L991 1088 Z" />
          </clipPath>
        </defs>
        <circle cx="488" cy="548" r="498" fill="var(--orange)" />
        <image href="/portrait.webp" width="1024" height="1088" clipPath="url(#silhouette)"
          style={{ filter: 'grayscale(1) contrast(1.18) brightness(.97)' }} />
      </svg>
      <i className="crosshair" /><i className="crosshair" />
    </div>
  )
}
