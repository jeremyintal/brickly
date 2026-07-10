const Icons = {
  spark: ({ active = false, size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M12 2l1.5 5.3L19 9l-5.5 1.7L12 16l-1.5-5.3L5 9l5.5-1.7L12 2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z" fill="currentColor" opacity={active ? 1 : .7}/></svg>,
  cube: ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="m4 7 8-4 8 4v10l-8 4-8-4V7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="m4 7 8 4 8-4M12 11v10" stroke="currentColor" strokeWidth="1.8"/></svg>,
  user: ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.8"/><path d="M5 20c1.5-4 3.8-6 7-6s5.5 2 7 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  camera: ({ size = 24 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M4 7.5h3l1.3-2h7.4l1.3 2h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="13" r="3.5" stroke="currentColor" strokeWidth="1.8"/></svg>,
  image: ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8"/><circle cx="8.5" cy="9" r="1.5" fill="currentColor"/><path d="m5 18 5-5 3 3 2-2 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>,
  chevron: ({ direction = "right", size = 18 }) => <svg width={size} height={size} viewBox="0 0 20 20" fill="none" style={{transform: direction === "left" ? "rotate(180deg)" : undefined}}><path d="m7 4 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  check: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 20 20" fill="none"><path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  refresh: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 20 20" fill="none"><path d="M16 7a6.5 6.5 0 1 0 .2 5.5M16 3v4h-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};

function IconButton({ children, onClick, label }) {
  return <button className="icon-button" onClick={onClick} aria-label={label}>{children}</button>;
}

function PrimaryButton({ children, onClick, icon, disabled = false, variant = "primary" }) {
  return <button className={`primary-button ${variant}`} onClick={onClick} disabled={disabled}>{icon}{children}</button>;
}

function TopBar({ title, kicker, onBack, action }) {
  return <header className="top-bar">
    {onBack ? <IconButton onClick={onBack} label="Go back"><Icons.chevron direction="left" /></IconButton> : <div className="brand-mark"><span></span><span></span><span></span></div>}
    <div className="top-title"><small>{kicker}</small><strong>{title}</strong></div>
    {action || <div className="top-placeholder" />}
  </header>;
}

function BottomTabBar({ tabs, activeTab, onTabChange }) {
  return <nav className="tab-bar">
    {tabs.map((tab) => {
      const Icon = Icons[tab.icon];
      return <button key={tab.id} className={activeTab === tab.id ? "active" : ""} onClick={() => onTabChange(tab.id)}><Icon active={activeTab === tab.id} /><span>{tab.label}</span></button>;
    })}
  </nav>;
}

function PileArt({ compact = false }) {
  const pieces = [
    ["#2d6cdf", 48, 62, 78, 32, -9], ["#ef3d32", 127, 48, 62, 30, 8], ["#f6c744", 207, 67, 84, 34, -4],
    ["#f2efe8", 71, 105, 64, 32, 6], ["#ef3d32", 155, 100, 96, 34, -7], ["#2d6cdf", 264, 111, 64, 30, 12],
    ["#86a96b", 34, 145, 90, 34, -5], ["#f6c744", 137, 151, 66, 31, 10], ["#242326", 221, 153, 82, 32, -8],
  ];
  return <div className={`pile-art ${compact ? "compact" : ""}`}>
    <div className="pile-shadow" />
    {pieces.map(([color, left, top, width, height, rotate], i) => <div key={i} className="lego-piece" style={{background: color, left, top, width, height, transform: `rotate(${rotate}deg)`, zIndex: i + 1}}>{[...Array(Math.max(2, Math.round(width / 26)))].map((_, stud) => <i key={stud} />)}</div>)}
  </div>;
}

function BuildModel({ kind = 7, small = false }) {
  return <div className={`build-model ${small ? "small" : ""}`} aria-label="LEGO model illustration">
    <div className="model-shadow" />
    <div className="rover-base">{kind >= 2 ? <><i/><i/><i/><i/><i/><i/></> : null}</div>
    {kind >= 1 && <div className="rover-deck" />}
    {kind >= 3 && <><div className="rover-cabin"/><div className="rover-window"/></>}
    {kind >= 4 && <><div className="rover-neck"/><div className="rover-head"/></>}
    {kind >= 5 && <><div className="rover-light one"/><div className="rover-light two"/></>}
    {kind >= 6 && <div className="rover-antenna"/>}
  </div>;
}

function BuildCard({ idea, onOpen }) {
  return <button className="build-card" onClick={() => onOpen(idea.id)}>
    <div className="build-card-art" style={{background: `linear-gradient(145deg, ${idea.accent}20, #fffaf0)`}}><BuildModel kind={idea.id === "sky-scout" ? 7 : idea.id === "harbor-bird" ? 5 : 3} small/><span className="match-pill">{idea.id === "sky-scout" ? "All pieces found" : "94% match"}</span></div>
    <div className="build-card-copy"><small>{idea.type}</small><strong>{idea.title}</strong><span>{idea.pieces} pieces · {idea.time}</span></div>
    <Icons.chevron />
  </button>;
}

function ldrawColorFilter(color) {
  const filters = {
    "#ef3d32": "hue-rotate(288deg) saturate(4) brightness(.86)",
    "#2d6cdf": "hue-rotate(171deg) saturate(2.8) brightness(.8)",
    "#f6c744": "saturate(1.8) brightness(.9)",
    "#f2efe8": "grayscale(1) brightness(1.42)",
    "#242326": "grayscale(1) brightness(.28)",
  };
  return filters[color] || "none";
}

function PartThumb({ type = "brick", color = "#2d6cdf", image, preserveColor = false }) {
  if (image) return <div className={`part-thumb ldraw ${type}`}><img src={image} alt="" style={{filter: preserveColor ? "none" : ldrawColorFilter(color)}}/></div>;
  const studs = type === "brick-square" || type === "slope" || type === "hinge" ? 2 : type === "round" || type === "wheel" ? 1 : 4;
  return <div className={`part-thumb ${type}`}><div className="part-shape" style={{background: color}}>{[...Array(studs)].map((_, i) => <i key={i} />)}</div></div>;
}

function PartCard({ part, onReview }) {
  return <button className={`part-card ${part.uncertain ? "uncertain" : ""}`} onClick={() => part.uncertain && onReview(part)}>
    <PartThumb type={part.type} color={part.colors[0].hex} image={part.image} preserveColor={part.preserveColor}/>
    <div className="part-info"><strong>{part.name}</strong><small>{part.design}</small><span className="part-colors">{part.colors.map((color, index) => <i key={index} style={{background: color.hex}}><b>{color.count}</b></i>)}</span></div>
    <div className="part-count"><strong>×{part.count}</strong><span className={part.uncertain ? "check" : "high"}>{part.uncertain ? "Review" : `${part.confidence}%`}</span></div>
  </button>;
}

function Screen({ children, className = "", tabbed = false }) {
  return <main className={`screen ${tabbed ? "tabbed" : ""} ${className}`}>{children}</main>;
}

Object.assign(window, { Icons, IconButton, PrimaryButton, TopBar, BottomTabBar, PileArt, BuildModel, BuildCard, PartThumb, PartCard, Screen });
