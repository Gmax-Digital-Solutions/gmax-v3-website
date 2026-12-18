/**
 * Small drawings for the four stages in the trailing preview card (ServiceList). 340 × 240, 1.5px strokes.
 * The markup is the finished drawing; stages.css adds the ~3s loops, only on the visible card and never with reduced motion.
 */
const P = "#B0BEFF", I = "#585DE1", T = "#2ED8C3", D = "#12131D", W = "#F8F9FF";

const svg = { className: "sa", viewBox: "0 0 340 240", fill: "none", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const at = (n: number) => ({ ["--n" as string]: n });

/** Build: a browser window whose blocks draw in one by one. */
function BuildArt() {
  return (
    <svg {...svg}>
      <rect x="66" y="38" width="208" height="164" rx="12" stroke={P} fill={D} fillOpacity=".55" />
      <g className="sa-draw" style={at(0)} stroke={P}>
        <path d="M66.75 62h206.5" />
        <circle cx="80" cy="50" r="2.5" />
        <circle cx="90" cy="50" r="2.5" />
        <circle cx="100" cy="50" r="2.5" />
      </g>
      <g className="sa-draw" style={at(1)}>
        <rect x="80" y="76" width="180" height="58" rx="7" stroke={I} fill={I} fillOpacity=".28" />
        <path d="M94 92h74M94 102h50" stroke={W} />
        <rect x="94" y="113" width="36" height="11" rx="5.5" fill={T} />
      </g>
      <g className="sa-draw" style={at(2)} stroke={P}>
        <rect x="80" y="146" width="84" height="42" rx="7" />
        <path d="M92 162h44M92 172h30" />
      </g>
      <g className="sa-draw" style={at(3)} stroke={P}>
        <rect x="176" y="146" width="84" height="42" rx="7" />
        <path d="M188 162h44M188 172h30" />
      </g>
    </svg>
  );
}

/** Launch: four checks turn teal one after another. */
function LaunchArt() {
  return (
    <svg {...svg}>
      <rect x="80" y="36" width="180" height="168" rx="14" stroke={P} fill={D} fillOpacity=".55" />
      {[92, 70, 84, 60].map((w, i) => {
        const y = 63 + i * 38;
        const tickPath = `M104.5 ${y}l4 4 7-8`;
        return (
          <g key={y}>
            <circle cx="110" cy={y} r="10" stroke={P} strokeOpacity=".6" />
            <path d={tickPath} stroke={P} strokeOpacity=".6" />
            <path d={`M134 ${y}h${w}`} stroke={P} />
            <g className="sa-tick" style={at(i)}>
              <circle cx="110" cy={y} r="10" fill={D} stroke={T} />
              <path d={tickPath} stroke={T} />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/** Generate: dots fall into a funnel and leave as one larger teal dot. */
function GenerateArt() {
  const dots: [number, number, number][] = [[118, 42, 52], [146, 30, 24], [172, 46, -2], [198, 28, -28], [224, 44, -54]];
  return (
    <svg {...svg}>
      {dots.map(([x, y, dx], i) => (
        <circle key={x} className="sa-fall" style={{ ...at(i), ["--dx" as string]: `${dx}px`, ["--dy" as string]: `${128 - y}px` }} cx={x} cy={y} r="4" fill={i % 2 ? W : P} />
      ))}
      <path d="M96 74h148l-56 62v38h-36v-38z" stroke={P} fill={D} fillOpacity=".45" />
      <path d="M113 92h114" stroke={P} strokeOpacity=".5" />
      <circle className="sa-out" cx="170" cy="200" r="10" fill={T} />
    </svg>
  );
}

/** Follow up: two messages arrive on a phone, then the booking is confirmed. */
function FollowArt() {
  return (
    <svg {...svg}>
      <rect x="116" y="24" width="108" height="192" rx="18" stroke={P} fill={D} fillOpacity=".6" />
      <path d="M158 37h24" stroke={P} />
      <g className="sa-pop" style={at(0)}>
        <path d="M136 56h46a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8h-46a8 8 0 0 1-8-8V64a8 8 0 0 1 8-8z" stroke={P} />
        <path d="M139 68h38M139 76h24" stroke={P} />
      </g>
      <g className="sa-pop" style={at(1)}>
        <rect x="146" y="98" width="66" height="32" rx="8" fill={I} stroke={I} />
        <path d="M157 110h42M157 118h28" stroke={W} />
      </g>
      <g className="sa-pop" style={at(2)} stroke={T}>
        <rect x="184" y="148" width="60" height="54" rx="10" fill={D} />
        <path d="M184.75 164h58.5M200 143v10M228 143v10M204 182l7 7 13-14" />
      </g>
    </svg>
  );
}

export const STAGE_ART = [BuildArt, LaunchArt, GenerateArt, FollowArt];
