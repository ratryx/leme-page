const upperTeeth = [
  { x: 280, y: 198, rotate: 0, scale: 1.18 },
  { x: 238, y: 201, rotate: -5, scale: 1.08 },
  { x: 322, y: 201, rotate: 5, scale: 1.08 },
  { x: 198, y: 213, rotate: -11, scale: 0.96 },
  { x: 362, y: 213, rotate: 11, scale: 0.96 },
  { x: 162, y: 234, rotate: -17, scale: 0.87 },
  { x: 398, y: 234, rotate: 17, scale: 0.87 },
  { x: 132, y: 261, rotate: -24, scale: 0.78 },
  { x: 428, y: 261, rotate: 24, scale: 0.78 },
];

const lowerTeeth = [
  { x: 280, y: 337, rotate: 180, scale: 0.98 },
  { x: 244, y: 334, rotate: 176, scale: 0.92 },
  { x: 316, y: 334, rotate: 184, scale: 0.92 },
  { x: 210, y: 325, rotate: 171, scale: 0.85 },
  { x: 350, y: 325, rotate: 189, scale: 0.85 },
  { x: 178, y: 311, rotate: 166, scale: 0.78 },
  { x: 382, y: 311, rotate: 194, scale: 0.78 },
  { x: 150, y: 293, rotate: 160, scale: 0.7 },
  { x: 410, y: 293, rotate: 200, scale: 0.7 },
];

export function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-orbit hero-orbit-one" />
      <div className="hero-orbit hero-orbit-two" />
      <div className="dental-arch-wrap">
        <svg className="dental-arch" viewBox="0 0 560 560" role="presentation">
          <defs>
            <linearGradient id="enamel" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.48" stopColor="#eee5ff" />
              <stop offset="1" stopColor="#bfa5e8" />
            </linearGradient>
            <linearGradient id="gum" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8b3dff" />
              <stop offset="1" stopColor="#39105f" />
            </linearGradient>
            <radialGradient id="mouth" cx="50%" cy="42%" r="58%">
              <stop offset="0" stopColor="#35104d" />
              <stop offset="1" stopColor="#100916" />
            </radialGradient>
            <path id="tooth-crown" d="M-16-18C-8-23 8-23 16-18C20-8 19 9 13 22C5 27-5 27-13 22C-19 9-20-8-16-18Z" />
          </defs>

          <ellipse cx="280" cy="278" rx="208" ry="165" fill="url(#mouth)" stroke="#d8bd8a" strokeOpacity=".26" strokeWidth="1.2" />
          <path d="M102 254C125 135 218 98 280 98C342 98 435 135 458 254C410 215 346 180 280 180C214 180 150 215 102 254Z" fill="url(#gum)" opacity=".78" />
          <path d="M123 286C166 333 219 362 280 362C341 362 394 333 437 286C409 389 342 430 280 430C218 430 151 389 123 286Z" fill="url(#gum)" opacity=".62" />

          <g className="arch-teeth arch-teeth-upper">
            {upperTeeth.map((tooth, index) => (
              <use key={`upper-${index}`} href="#tooth-crown" fill="url(#enamel)" stroke="#ffffff" strokeOpacity=".48" strokeWidth="1" transform={`translate(${tooth.x} ${tooth.y}) rotate(${tooth.rotate}) scale(${tooth.scale})`} />
            ))}
          </g>
          <g className="arch-teeth arch-teeth-lower">
            {lowerTeeth.map((tooth, index) => (
              <use key={`lower-${index}`} href="#tooth-crown" fill="url(#enamel)" stroke="#ffffff" strokeOpacity=".42" strokeWidth="1" transform={`translate(${tooth.x} ${tooth.y}) rotate(${tooth.rotate}) scale(${tooth.scale})`} />
            ))}
          </g>
          <path className="arch-highlight" d="M178 178C230 129 330 126 386 174" fill="none" stroke="white" strokeLinecap="round" strokeWidth="5" opacity=".48" />
          <circle cx="414" cy="162" r="4" fill="#d8bd8a" />
          <path d="M414 148V176M400 162H428" stroke="#d8bd8a" strokeWidth="2" opacity=".9" />
        </svg>
      </div>
      <div className="hero-tag hero-tag-top">Planejamento individual</div>
      <div className="hero-tag hero-tag-bottom">Resultado natural</div>
    </div>
  );
}
