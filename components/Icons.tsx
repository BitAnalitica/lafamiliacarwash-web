type P = { className?: string };
const base = { viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export function WhatsAppIcon({ className = "h-6 w-6" }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.04 3C9.4 3 4 8.38 4 15c0 2.26.64 4.46 1.84 6.36L4 29l7.8-1.8A12.04 12.04 0 0 0 16.04 27C22.68 27 28 21.62 28 15S22.68 3 16.04 3Zm0 21.9c-1.8 0-3.56-.5-5.1-1.42l-.36-.22-4.63 1.07 1.1-4.5-.24-.38A9.84 9.84 0 0 1 6.2 15c0-5.42 4.4-9.82 9.84-9.82 5.42 0 9.82 4.4 9.82 9.82 0 5.4-4.4 9.9-9.82 9.9Zm5.4-7.36c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.08 1.76-.72 2-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function LogoMark({ className = "h-9 w-9" }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#171B21" stroke="#E5E9F0" strokeOpacity="0.14" strokeWidth="2" />
      <path d="M14 38.5c0-2 .9-3.6 2.6-4.6l4.2-6.2A5 5 0 0 1 25 25.5h13.4a5 5 0 0 1 4.1 2.1l4.6 6.4c1.6.9 2.9 2.5 2.9 4.6v2.9a1.5 1.5 0 0 1-1.5 1.5h-2.2" fill="none" stroke="#E5E9F0" strokeWidth="3" strokeLinejoin="round" />
      <path d="M21.8 43h19" stroke="#E5E9F0" strokeWidth="3" strokeLinecap="round" />
      <circle cx="21" cy="42.5" r="4" fill="#171B21" stroke="#E09F3E" strokeWidth="3" />
      <circle cx="43" cy="42.5" r="4" fill="#171B21" stroke="#E09F3E" strokeWidth="3" />
      <path d="M46 12.5c.4 2.4 1.4 3.4 3.8 3.8-2.4.4-3.4 1.4-3.8 3.8-.4-2.4-1.4-3.4-3.8-3.8 2.4-.4 3.4-1.4 3.8-3.8Z" fill="#E09F3E" />
    </svg>
  );
}

export type IconName = "detail" | "seat" | "shield" | "polish" | "headlight" | "film" | "drop";

export function ServiceIcon({ name, className = "h-7 w-7" }: P & { name: IconName }) {
  switch (name) {
    case "detail":
      return (
        <svg {...base} className={className}>
          <path d="M16 4c.8 5 3 7.2 8 8-5 .8-7.2 3-8 8-.8-5-3-7.2-8-8 5-.8 7.2-3 8-8Z" />
          <path d="M24.5 20c.4 2.3 1.3 3.2 3.5 3.6-2.2.4-3.1 1.3-3.5 3.6-.4-2.3-1.3-3.2-3.5-3.6 2.2-.4 3.1-1.3 3.5-3.6Z" />
          <path d="M8 22.5c.3 1.6.9 2.2 2.5 2.5-1.6.3-2.2.9-2.5 2.5-.3-1.6-.9-2.2-2.5-2.5 1.6-.3 2.2-.9 2.5-2.5Z" />
        </svg>
      );
    case "seat":
      return (
        <svg {...base} className={className}>
          <path d="M11 5h6a2 2 0 0 1 2 2v10h4a3 3 0 0 1 3 3v6H9a2 2 0 0 1-2-2l1.5-8" />
          <path d="M9 26v2M24 26v2M12 12h5" />
        </svg>
      );
    case "shield":
      return (
        <svg {...base} className={className}>
          <path d="M16 4 6 8v7c0 6.5 4.2 11 10 13 5.8-2 10-6.5 10-13V8L16 4Z" />
          <path d="m11.5 16 3 3 6-6.5" />
        </svg>
      );
    case "polish":
      return (
        <svg {...base} className={className}>
          <circle cx="16" cy="16" r="6" />
          <circle cx="16" cy="16" r="11" strokeDasharray="3 3.5" />
          <path d="M16 13v6M13 16h6" />
        </svg>
      );
    case "headlight":
      return (
        <svg {...base} className={className}>
          <path d="M5 12c6-3 14-3.5 22-2.5v11C19 21.5 11 21 5 18v-6Z" />
          <circle cx="12" cy="15" r="3" />
          <path d="M18 12.5v5M21.5 12.5v5" />
        </svg>
      );
    case "film":
      return (
        <svg {...base} className={className}>
          <path d="M6 20 17 6h9L15 20H6Z" />
          <path d="M6 20v5h9l3-5" />
          <path d="M20 11h4" />
        </svg>
      );
    case "drop":
      return (
        <svg {...base} className={className}>
          <path d="M16 4s8 8.6 8 14a8 8 0 0 1-16 0c0-5.4 8-14 8-14Z" />
          <path d="M12.5 18.5a3.6 3.6 0 0 0 3 3.6" />
        </svg>
      );
  }
}

export function ClockIcon({ className = "h-5 w-5" }: P) {
  return (<svg {...base} className={className}><circle cx="16" cy="16" r="12" /><path d="M16 9v7l5 3" /></svg>);
}
export function PinIcon({ className = "h-5 w-5" }: P) {
  return (<svg {...base} className={className}><path d="M16 29s9-8.2 9-15a9 9 0 0 0-18 0c0 6.8 9 15 9 15Z" /><circle cx="16" cy="14" r="3.2" /></svg>);
}
export function PhoneIcon({ className = "h-5 w-5" }: P) {
  return (<svg {...base} className={className}><path d="M8 4h5l2 6-3 2a14 14 0 0 0 8 8l2-3 6 2v5a3 3 0 0 1-3 3A21 21 0 0 1 5 7a3 3 0 0 1 3-3Z" /></svg>);
}
export function ArrowIcon({ className = "h-4 w-4" }: P) {
  return (<svg {...base} strokeWidth={2.4} className={className}><path d="M6 16h20M19 9l7 7-7 7" /></svg>);
}
export function PlusIcon({ className = "h-5 w-5" }: P) {
  return (<svg {...base} strokeWidth={2.2} className={className}><path d="M16 6v20M6 16h20" /></svg>);
}
export function CheckIcon({ className = "h-4 w-4" }: P) {
  return (<svg {...base} strokeWidth={2.4} className={className}><path d="m7 16.5 5.5 5.5L25 9.5" /></svg>);
}
export function InstagramIcon({ className = "h-5 w-5" }: P) {
  return (<svg {...base} className={className}><rect x="4.5" y="4.5" width="23" height="23" rx="6.5" /><circle cx="16" cy="16" r="5.2" /><circle cx="22.3" cy="9.7" r="1.1" fill="currentColor" /></svg>);
}
export function TikTokIcon({ className = "h-5 w-5" }: P) {
  return (<svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true"><path d="M20.3 3h3.9c.3 2.7 1.9 4.6 4.8 5v3.9c-1.8 0-3.4-.5-4.8-1.4v8.6a7.6 7.6 0 1 1-7.6-7.6h.6v4a3.7 3.7 0 1 0 2.9 3.6V3Z" /></svg>);
}
export function LinkIcon({ className = "h-5 w-5" }: P) {
  return (<svg {...base} className={className}><path d="M13.5 18.5a4.5 4.5 0 0 0 6.4 0l4-4a4.5 4.5 0 0 0-6.4-6.4l-1.3 1.3" /><path d="M18.5 13.5a4.5 4.5 0 0 0-6.4 0l-4 4a4.5 4.5 0 0 0 6.4 6.4l1.3-1.3" /></svg>);
}
