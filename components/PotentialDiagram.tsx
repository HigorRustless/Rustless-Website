export function PotentialDiagram() {
  return (
    <div className="potential-diagram" role="img" aria-label="Diagrama conceptual da distribuição de potencial Rustless numa estrutura metálica">
      <svg viewBox="0 0 760 470" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#dfe6ef" stopOpacity=".28" />
            <stop offset="1" stopColor="#8391a9" stopOpacity=".08" />
          </linearGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <g opacity=".18" stroke="#9eb0cb" strokeWidth="1">
          {Array.from({ length: 13 }).map((_, i) => <line key={`v${i}`} x1={20 + i * 60} y1="15" x2={20 + i * 60} y2="455" />)}
          {Array.from({ length: 8 }).map((_, i) => <line key={`h${i}`} x1="20" y1={15 + i * 60} x2="740" y2={15 + i * 60} />)}
        </g>
        <g transform="translate(74 82)">
          <path d="M80 290V70h420v220" fill="none" stroke="url(#steel)" strokeWidth="28" />
          <path d="M38 306h510" stroke="#b6c2d3" strokeWidth="22" opacity=".24" />
          <path d="M85 74h408" stroke="#e9eff7" strokeWidth="2" opacity=".45" />
          <g stroke="#e35001" strokeWidth="2" fill="none" opacity=".85">
            <path d="M110 270C195 215 166 138 270 104S410 146 474 91" />
            <path d="M112 258C219 300 281 221 325 174S419 175 478 109" opacity=".62" />
            <path d="M112 281C212 253 285 272 349 227S425 208 478 127" opacity=".35" />
          </g>
          {[{x:110,y:270},{x:270,y:104},{x:325,y:174},{x:474,y:91},{x:478,y:127}].map((p,i)=><g key={i} filter="url(#glow)"><circle cx={p.x} cy={p.y} r="7" fill="#e35001" /><circle cx={p.x} cy={p.y} r="13" fill="none" stroke="#e35001" opacity=".35" /></g>)}
          <g transform="translate(0 205)">
            <rect x="0" y="0" width="120" height="116" rx="2" fill="#12255c" stroke="#4d618f" />
            <text x="18" y="27" fill="#9eb0cb" fontSize="11" fontWeight="600" letterSpacing="1.5">CENTRAL</text>
            <text x="18" y="48" fill="white" fontSize="14" fontWeight="700">ANTICORROSIVA</text>
            {[0,1,2].map(i=><g key={i}><rect x="18" y={62+i*14} width="70" height="5" rx="2" fill="#243b76" /><circle cx="100" cy={64+i*14} r="3" fill="#e35001" /></g>)}
          </g>
        </g>
        <g transform="translate(555 64)">
          <text fill="#8fa1bd" fontSize="10" fontWeight="700" letterSpacing="1.4">LEITURA DE POTENCIAL</text>
          <text y="34" fill="white" fontSize="30" fontWeight="700">mA</text>
          <path d="M0 55h132" stroke="#334976" />
          <path d="M0 55c20-8 30 16 50 5s24-31 44-19 20 18 38 4" stroke="#e35001" strokeWidth="2" fill="none" />
        </g>
        <g transform="translate(555 360)">
          <circle cx="5" cy="5" r="5" fill="#e35001" />
          <text x="20" y="9" fill="#fff" fontSize="12" fontWeight="600">Ponto de ancoragem</text>
          <text x="20" y="31" fill="#8fa1bd" fontSize="11">Representação conceptual</text>
        </g>
      </svg>
    </div>
  );
}
