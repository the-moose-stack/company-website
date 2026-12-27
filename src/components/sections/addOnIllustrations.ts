/** Schematic add-on illustrations (160 x 100): integrations, dashboard, application. */
const B = "#075ff7";
const card = 'fill="#fff" stroke="#001126" stroke-opacity="0.12"';
export const illustrations = [
  // Integrations: two system tiles with a two-way exchange
  `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <rect x="12" y="26" width="48" height="48" rx="12" ${card}/>
    <rect x="100" y="26" width="48" height="48" rx="12" ${card}/>
    <g stroke="${B}" stroke-width="2.25">
      <ellipse cx="36" cy="40" rx="10" ry="4"/><path d="M26 40v18c0 2.2 4.5 4 10 4s10-1.8 10-4V40"/><path d="M26 49c0 2.2 4.5 4 10 4s10-1.8 10-4"/>
      <rect x="112" y="38" width="10" height="10" rx="3" fill="${B}" fill-opacity="0.12"/><rect x="126" y="52" width="10" height="10" rx="3" fill="${B}" fill-opacity="0.12"/><path d="M122 43h4a4 4 0 0 1 4 4v5"/>
      <path d="M68 42h24m-5-5 5 5-5 5M92 58H68m5-5-5 5 5 5"/>
    </g>
  </g>`,
  // Business intelligence: mini dashboard with bars and a trend line
  `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <rect x="10" y="8" width="140" height="84" rx="8" ${card}/>
    <rect x="20" y="17" width="26" height="4" rx="2" fill="#001126"/>
    <path d="M20 78h120" stroke="#001126" stroke-opacity="0.15"/>
    <g fill="${B}">
      <rect x="22" y="58" width="9" height="20" rx="2" fill-opacity="0.25"/>
      <rect x="36" y="48" width="9" height="30" rx="2" fill-opacity="0.25"/>
      <rect x="50" y="52" width="9" height="26" rx="2" fill-opacity="0.25"/>
      <rect x="64" y="38" width="9" height="40" rx="2" fill-opacity="0.25"/>
      <rect x="78" y="30" width="9" height="48" rx="2"/>
    </g>
    <path d="M96 66l12-10 10 6 12-16 10-8" stroke="${B}" stroke-width="2.25"/>
    <circle cx="140" cy="38" r="3" fill="#fff" stroke="${B}" stroke-width="2"/>
  </g>`,
  // Custom application: window with form fields and a primary button
  `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <rect x="10" y="8" width="140" height="84" rx="8" ${card}/>
    <path d="M10 26h140" stroke="#001126" stroke-opacity="0.1"/>
    <circle cx="21" cy="17" r="2.5" fill="#001126" fill-opacity="0.18"/><circle cx="30" cy="17" r="2.5" fill="#001126" fill-opacity="0.18"/>
    <rect x="22" y="36" width="22" height="4" rx="2" fill="#001126" fill-opacity="0.45"/>
    <rect x="22" y="46" width="116" height="10" rx="4" fill="#001126" fill-opacity="0.06" stroke="#001126" stroke-opacity="0.1"/>
    <rect x="22" y="62" width="116" height="10" rx="4" fill="#001126" fill-opacity="0.06" stroke="#001126" stroke-opacity="0.1"/>
    <rect x="100" y="77" width="38" height="9" rx="4.5" fill="${B}"/>
  </g>`,
];
