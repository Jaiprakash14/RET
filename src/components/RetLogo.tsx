interface RetLogoProps {
  /** 'light' renders for white/light surfaces; 'dark' renders for midnight-navy surfaces */
  variant?: 'light' | 'dark';
  /** Controls mark and wordmark scale */
  size?: 'sm' | 'md' | 'lg';
  /** Shows the full name ("Revenue Engine Technology") beside/below the RET mark */
  showFullName?: boolean;
  /** Keep on a single compact horizontal line (ideal for sticky top header) */
  inline?: boolean;
  className?: string;
}

/**
 * Custom architectural brand mark and typographic lockup for RET (Revenue Engine Technology).
 * Pure scalable SVG monogram: chamfered bevel shell housing an interlocking R/E/T forward
 * revenue chevron with a teal growth accent node.
 */
export function RetLogo({
  variant = 'light',
  size = 'md',
  showFullName = false,
  inline = false,
  className = '',
}: RetLogoProps) {
  const isDark = variant === 'dark';

  const iconSize = size === 'sm' ? 30 : size === 'lg' ? 44 : 36;
  const wordmarkClass =
    size === 'sm'
      ? 'text-[19px] tracking-[-0.04em]'
      : size === 'lg'
        ? 'text-[28px] tracking-[-0.05em]'
        : 'text-[22px] tracking-[-0.045em]';

  const shellFill = isDark ? '#13223a' : '#0b1628';
  const shellStroke = isDark ? '#2dd4bf' : '#0f766e';
  const accentColor = '#2dd4bf';
  const primaryText = isDark ? 'text-white' : 'text-navy-900';
  const subText = isDark ? 'text-slate-400' : 'text-slate-500';
  const dividerColor = isDark ? 'bg-navy-700' : 'bg-slate-200';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Chamfered architectural outer shell */}
        <path
          d="M9.5 2H30.5L38 9.5V30.5L30.5 38H9.5L2 30.5V9.5L9.5 2Z"
          fill={shellFill}
          stroke={shellStroke}
          strokeWidth={isDark ? '1.5' : '1.25'}
          strokeOpacity={isDark ? '0.55' : '0.45'}
        />
        {/* Vertical structural spine + top horizontal T/E bar */}
        <path
          d="M11.5 11.5H27.5V15.5H15.8V28.5H11.5V11.5Z"
          fill="#FFFFFF"
        />
        {/* Middle engine bar (subtle E cadence) */}
        <rect x="17.8" y="18.2" width="7.2" height="3.6" fill="#FFFFFF" fillOpacity="0.88" />
        {/* Forward teal ascending leg (R momentum + 2x growth vector) */}
        <path
          d="M18.6 22.8H23.2L29.2 28.5H23.9L18.6 22.8Z"
          fill={accentColor}
        />
        {/* Precision top-right teal accent spark */}
        <rect x="26.2" y="11.5" width="3.8" height="4" fill={accentColor} />
      </svg>

      {inline ? (
        <span className="inline-flex items-center gap-2.5">
          <span
            className={`font-display font-bold leading-none uppercase inline-flex items-baseline gap-[0.03em] ${wordmarkClass} ${primaryText}`}
          >
            <span>RET</span>
            <span
              className="inline-block w-[5px] h-[5px] rounded-[1px] ml-[2px]"
              style={{ backgroundColor: accentColor }}
              aria-hidden="true"
            />
          </span>
          {showFullName && (
            <>
              <span className={`w-px h-4 ${dividerColor}`} aria-hidden="true" />
              <span className={`text-[11px] font-medium tracking-[0.08em] uppercase ${subText}`}>
                Revenue Engine Tech
              </span>
            </>
          )}
        </span>
      ) : (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display font-bold leading-none uppercase inline-flex items-baseline gap-[0.03em] ${wordmarkClass} ${primaryText}`}
          >
            <span>RET</span>
            <span
              className="inline-block w-[5px] h-[5px] rounded-[1px] ml-[2px]"
              style={{ backgroundColor: accentColor }}
              aria-hidden="true"
            />
          </span>
          {showFullName && (
            <span
              className={`mt-1 text-[10px] font-medium tracking-[0.13em] uppercase ${subText}`}
            >
              Revenue Engine Technology
            </span>
          )}
        </span>
      )}
    </span>
  );
}
