import iconLogo from '../assets/Icon_Logo.webp';
import fullLogo from '../assets/Full_Logo.webp';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  variant?: 'icon' | 'full';
  className?: string;
}

export function Logo({
  size = 'md',
  showText = false,
  variant = 'icon',
  className = '',
}: LogoProps) {
  const sizeMap = {
    sm: { img: 'h-8 w-8', text: 'text-base font-bold tracking-widest' },
    md: { img: 'h-10 w-10', text: 'text-lg font-bold tracking-widest' },
    lg: { img: 'h-16 w-16', text: 'text-3xl font-black tracking-widest' },
    xl: { img: 'h-28 w-28', text: 'text-5xl font-black tracking-widest' },
  };

  if (variant === 'full') {
    const fullHeight = {
      sm: 'h-10',
      md: 'h-14',
      lg: 'h-20',
      xl: 'h-28',
    }[size];

    return (
      <img
        src={fullLogo}
        alt="ARVICA — Biotech Healthcare AI"
        className={`${fullHeight} w-auto object-contain select-none bg-transparent mix-blend-screen ${className}`}
        draggable={false}
      />
    );
  }

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <img
        src={iconLogo}
        alt="ARVICA"
        className={`${sizeMap[size].img} object-contain shrink-0 bg-transparent mix-blend-screen drop-shadow-[0_0_18px_rgba(0,229,255,0.35)]`}
        draggable={false}
      />

      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`text-white ${sizeMap[size].text} font-bold tracking-widest`}>
            ARVICA
          </span>
          <span className="text-xs tracking-[0.2em] text-[#A855F7] uppercase font-semibold">
            Biotech • Healthcare AI
          </span>
        </div>
      )}
    </div>
  );
}
