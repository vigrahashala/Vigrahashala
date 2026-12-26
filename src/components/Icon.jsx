// Small 24x24 line icons with subtle tinted fill, matching the existing Icon.astro library.
const paths = {
  bust: '<circle cx="12" cy="7" r="3.5"/><path d="M6 21c0-4 2.5-7 6-7s6 3 6 7"/><path d="M4 21h16"/>',
  statue: '<circle cx="12" cy="4.5" r="2"/><path d="M12 7v7M9 9.5l3-1 3 1M10 20l2-6 2 6"/><path d="M6 22h12M8 20h8"/>',
  idol: '<path d="M12 2l1.5 3h-3z"/><circle cx="12" cy="8" r="2.5"/><path d="M7 21c0-5 2-9 5-9s5 4 5 9"/><path d="M9.5 14.5c-1 .5-3 0-3.5-1.5M14.5 14.5c1 .5 3 0 3.5-1.5"/><path d="M5 21h14"/>',
  portrait: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7 18c.8-2.5 2.6-4 5-4s4.2 1.5 5 4"/>',
  relief: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M6 16c2-3 3.5-6 6-6s4 3 6 6"/><circle cx="12" cy="8" r="1.5"/>',
  temple: '<path d="M12 2l3 4H9z"/><path d="M8 6h8l1 4H7z"/><path d="M6 10h12v10H6z"/><path d="M10 20v-5h4v5"/><path d="M4 20h16"/>',
  award: '<path d="M8 3h8v5a4 4 0 01-8 0z"/><path d="M8 5H5a3 3 0 003 4M16 5h3a3 3 0 01-3 4"/><path d="M12 12v4M9 20h6l-1-4h-4z"/>',
  copies: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
  locket: '<path d="M9 3a3 3 0 006 0"/><path d="M12 6v2"/><path d="M12 8c-4 0-6 3-6 6.5S8.5 21 12 21s6-3 6-6.5S16 8 12 8z"/><path d="M12 12l1 2h2l-1.5 1.5.5 2-2-1-2 1 .5-2L9 14h2z"/>',
  box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  armour: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 11l2 2 4-4"/>',
  scan: '<path d="M3 8V5a2 2 0 012-2h3M16 3h3a2 2 0 012 2v3M21 16v3a2 2 0 01-2 2h-3M8 21H5a2 2 0 01-2-2v-3"/><path d="M4 12h16"/>',
  photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M8 5l1.5-2h5L16 5"/>',
};

export default function Icon({ name = 'statue', size = 28 }) {
  const markup = paths[name] || paths.statue;
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="currentColor" fillOpacity="0.16" stroke="none" transform="translate(1.2 1.2)" dangerouslySetInnerHTML={{ __html: markup }} />
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: markup }} />
    </svg>
  );
}
