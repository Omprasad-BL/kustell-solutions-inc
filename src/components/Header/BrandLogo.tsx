export function BrandLogo() {
  return (
    <span className="inline-flex items-center select-none">
      <svg
        width="112"
        height="72"
        viewBox="220 345 560 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Kustell Solutions Inc logo"
      >
        <defs>
          {/* Negative-space cutout around S so K overlaps cleanly with a transparent background */}
          <mask id="ks-s-cutout">
            <rect x="220" y="345" width="560" height="360" fill="#FFFFFF" />
            <path
              d="M705 376V434H636C634 423 625 418 612 418C602 418 598 422 598 428C598 436 609 441 633 449C686 467 717 488 717 533C717 586 679 619 608 619C565 619 528 613 500 602V535H573C574 547 583 554 597 554C609 554 615 549 615 542C615 534 605 528 581 520C528 502 497 480 497 433C497 381 536 353 604 353C648 353 682 362 705 376Z"
              fill="#000000"
              stroke="#000000"
              strokeWidth="26"
              strokeLinejoin="round"
            />
            {/* Crisp inner corner above S lower-left terminal */}
            <rect x="487" y="522" width="16" height="16" fill="#000000" />
          </mask>
        </defs>

        {/* K monogram (masked by S cutout) */}
        <path
          mask="url(#ks-s-cutout)"
          fill="#000000"
          d="M293 357H420V411H404V457L456 411H434V357H540V411L495 462L550 578V618H469L418 515L404 531V564H420V618H293V564H310V411H293V357Z"
        />

        {/* S monogram */}
        <path
          fill="#000000"
          d="M705 376V434H636C634 423 625 418 612 418C602 418 598 422 598 428C598 436 609 441 633 449C686 467 717 488 717 533C717 586 679 619 608 619C565 619 528 613 500 602V535H573C574 547 583 554 597 554C609 554 615 549 615 542C615 534 605 528 581 520C528 502 497 480 497 433C497 381 536 353 604 353C648 353 682 362 705 376Z"
        />

        {/* Wordmark */}
        <text
          x="502"
          y="693"
          textAnchor="middle"
          fill="#000000"
          fontFamily="Inter, 'Helvetica Neue', Arial, sans-serif"
          fontSize="33"
          fontWeight="700"
          letterSpacing="6.2"
        >
          KUSTELL SOLUTIONS INC
        </text>
      </svg>
    </span>
  )
}