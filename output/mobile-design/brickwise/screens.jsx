const { APP_DATA, Icons, IconButton, PrimaryButton, TopBar, PileArt, BuildModel, BuildCard, PartThumb, PartCard, Screen } = window;

function HomeScreen({ onStart, onOpen, savedBuild }) {
  return <Screen tabbed className="home-screen">
    <TopBar title="Brickly" kicker="Build something new" action={<button className="avatar">J</button>} />
    <section className="home-hero fade-up">
      <div className="hero-copy"><span className="eyebrow">YOUR BRICKS. NEW IDEAS.</span><h1>What will your pile become?</h1><p>Snap your loose bricks and get a one-of-a-kind build guide in minutes.</p></div>
      <PileArt />
      <PrimaryButton onClick={onStart} icon={<Icons.camera />}>Scan my bricks</PrimaryButton>
      <span className="privacy-note">Photos stay private and are used only for your build.</span>
    </section>
    {savedBuild ? <section className="continue-card" onClick={() => onOpen(savedBuild.id)}><BuildModel kind={4} small/><div><small>CONTINUE BUILDING</small><strong>{savedBuild.title}</strong><span>Step {savedBuild.progress + 1} of {APP_DATA.steps.length}</span></div><Icons.chevron /></section> : null}
    <section className="how-it-works"><h2>How it works</h2><div><span>1</span><p><strong>Spread & snap</strong><small>Lay bricks flat in good light</small></p></div><div><span>2</span><p><strong>Pick an idea</strong><small>We design for your exact pile</small></p></div><div><span>3</span><p><strong>Build it</strong><small>Follow a simple visual guide</small></p></div></section>
  </Screen>;
}

function CaptureScreen({ onBack, onPhoto }) {
  const inputRef = React.useRef(null);
  const handleFile = (event) => { const file = event.target.files?.[0]; if (file) onPhoto(URL.createObjectURL(file)); };
  return <Screen className="capture-screen">
    <div className="camera-view"><PileArt/><div className="camera-shade"/><TopBar title="Capture your pile" kicker="Keep every piece visible" onBack={onBack}/><div className="scan-frame"><i/><i/><i/><i/></div><div className="camera-tip"><span>☀</span><div><strong>Use even lighting</strong><small>Avoid shadows and overlapping pieces</small></div></div><div className="camera-controls"><button className="gallery-button" onClick={() => inputRef.current?.click()} aria-label="Choose from photo library"><Icons.image/><small>Library</small></button><button className="shutter" onClick={() => onPhoto(null)} aria-label="Take photo"><span/></button><button className="help-button" aria-label="Photo tips">?</button></div></div>
    <input ref={inputRef} className="hidden-input" type="file" accept="image/*" capture="environment" onChange={handleFile}/>
  </Screen>;
}

function ScanningScreen({ photo }) {
  return <Screen className="scanning-screen"><div className="scan-photo">{photo ? <img src={photo}/> : <PileArt/>}<div className="scan-beam"/><div className="scan-grid"/></div><div className="scan-copy"><div className="spinner"><i/><i/><i/></div><h2>Sorting your bricks…</h2><p>Finding colors, shapes, and possible connections.</p><div className="scan-progress"><span/></div><small>148 pieces found</small></div></Screen>;
}

function InventoryScreen({ onBack, onContinue }) {
  const [category, setCategory] = React.useState("all");
  const [reviewPart, setReviewPart] = React.useState(null);
  const [choice, setChoice] = React.useState("plate-1x4");
  const [remaining, setRemaining] = React.useState(7);
  const [confirmedIds, setConfirmedIds] = React.useState([]);
  const displayParts = APP_DATA.partInventory.map(part => confirmedIds.includes(part.id) ? { ...part, uncertain: false, confidence: 100 } : part);
  const filteredParts = category === "all" ? displayParts : displayParts.filter(part => part.category === category);
  const openReview = (part = displayParts.find(item => item.uncertain)) => { if (!part) return; setReviewPart(part); setChoice(part.id === "hinge-2x2" ? "hinge-2x2" : "plate-1x4"); };
  const confirmReview = () => { setConfirmedIds(ids => ids.includes(reviewPart.id) ? ids : [...ids, reviewPart.id]); setRemaining(count => Math.max(0, count - 1)); setReviewPart(null); };
  return <Screen className="inventory-screen detailed-inventory"><TopBar title="Your brick inventory" kicker="148 pieces · 31 types" onBack={onBack}/>
    <div className="scan-summary"><div className="summary-pile"><PileArt compact/></div><div><span><Icons.check size={15}/> Scan complete</span><strong>31 distinct part types</strong><small>Colors and dimensions included</small></div><button onClick={onBack} aria-label="Rescan pile"><Icons.refresh/></button></div>
    <button className="review-alert" onClick={() => openReview()}><span>{remaining ? "!" : "✓"}</span><div><strong>{remaining ? `${remaining} pieces need a quick check` : "Every piece is confirmed"}</strong><small>{remaining ? "Confirm the shape for a more accurate guide" : "Your inventory is ready for exact matching"}</small></div><b>{remaining ? "Review" : "Done"} <Icons.chevron size={15}/></b></button>
    <div className="inventory-title"><div><h2>Detected parts</h2><p>Tap anything marked Review to correct it.</p></div><button aria-label="Search detected parts">⌕</button></div>
    <div className="inventory-filters">{APP_DATA.inventoryFilters.map(filter => <button key={filter.id} className={category === filter.id ? "active" : ""} onClick={() => setCategory(filter.id)}>{filter.label}<span>{filter.count}</span></button>)}</div>
    <div className="part-list">{filteredParts.map(part => <PartCard key={part.id} part={part} onReview={openReview}/>)}</div>
    <div className="inventory-footnote"><Icons.spark size={17}/><p><strong>Build matching uses exact parts</strong><small>Ideas will only require the shapes, sizes, and colors confirmed here.</small></p></div><a className="asset-credit" href="https://www.ldraw.org" target="_blank" rel="noreferrer">Part renders use the LDraw Parts Library · CC BY 4.0</a>
    <div className="sticky-action"><PrimaryButton onClick={onContinue} icon={<Icons.spark/>}>Create 12 build ideas</PrimaryButton></div>
    {reviewPart ? <div className="review-overlay" role="dialog" aria-label="Review uncertain piece"><div className="review-sheet"><div className="sheet-handle"/><div className="review-top"><div><small>PIECE {8 - remaining} OF 7</small><h2>What shape is this?</h2><p>Choose the closest match. Color is already confirmed as blue.</p></div><button onClick={() => setReviewPart(null)} aria-label="Close review">×</button></div><div className="piece-crop"><span>PHOTO CROP</span><PartThumb type={reviewPart.type} color="#2d6cdf" image={reviewPart.image}/></div><div className="shape-options"><button className={choice === "plate-1x4" ? "selected" : ""} onClick={() => setChoice("plate-1x4")}><PartThumb type="plate-thin" color="#2d6cdf" image="./assets/parts/3710.png"/><span><strong>Plate 1 × 4</strong><small>Design 3710 · 73% match</small></span><i>{choice === "plate-1x4" ? "✓" : ""}</i></button><button className={choice === "tile-1x4" ? "selected" : ""} onClick={() => setChoice("tile-1x4")}><PartThumb type="tile" color="#2d6cdf" image="./assets/parts/2431.png"/><span><strong>Tile 1 × 4</strong><small>Design 2431 · 19% match</small></span><i>{choice === "tile-1x4" ? "✓" : ""}</i></button><button className={choice === "plate-1x3" ? "selected" : ""} onClick={() => setChoice("plate-1x3")}><PartThumb type="plate-short" color="#2d6cdf" image="./assets/parts/3623.png"/><span><strong>Plate 1 × 3</strong><small>Design 3623 · 8% match</small></span><i>{choice === "plate-1x3" ? "✓" : ""}</i></button></div><PrimaryButton onClick={confirmReview} icon={<Icons.check/>}>Confirm part</PrimaryButton></div></div> : null}
  </Screen>;
}

function PreferencesScreen({ initial, onBack, onContinue }) {
  const [duration, setDuration] = React.useState(initial.duration);
  const [age, setAge] = React.useState(initial.age);
  const durations = [{ id: "10 min", label: "Quick win", detail: "About 10 min" }, { id: "25 min", label: "Focus build", detail: "About 25 min" }, { id: "45+ min", label: "Big project", detail: "45 min or more" }];
  const ages = [{ id: "Ages 5–7", label: "First builder", detail: "Small steps · more pictures", icon: "5–7" }, { id: "Ages 8–12", label: "Growing builder", detail: "Clear steps · more detail", icon: "8–12" }, { id: "Ages 13–17", label: "Teen builder", detail: "Fewer hints · denser builds", icon: "13–17" }, { id: "Adult", label: "Adult builder", detail: "Full detail · efficient steps", icon: "18+" }];
  return <Screen className="preferences-screen"><TopBar title="Shape your session" kicker="Your pile is ready" onBack={onBack}/><div className="preference-intro"><span className="eyebrow">STRUCTURE, YOUR WAY</span><h1>Who’s building today?</h1><p>Age and available time set the guide’s pace and complexity automatically.</p></div>
    <section className="preference-group"><div className="preference-heading"><span>1</span><div><h2>Select the builder’s age</h2><p>We’ll adapt the size and detail of every step.</p></div></div><div className="age-options">{ages.map(option => <button key={option.id} className={age === option.id ? "selected" : ""} onClick={() => setAge(option.id)}><i>{option.icon}</i><span><strong>{option.label}</strong><small>{option.detail}</small></span><b>{age === option.id ? "✓" : ""}</b></button>)}</div></section>
    <section className="preference-group"><div className="preference-heading"><span>2</span><div><h2>How much time?</h2><p>You can always pause and come back.</p></div></div><div className="duration-options">{durations.map(option => <button key={option.id} className={duration === option.id ? "selected" : ""} onClick={() => setDuration(option.id)}><span>{option.id}</span><strong>{option.label}</strong><small>{option.detail}</small><i>{duration === option.id ? "✓" : ""}</i></button>)}</div></section>
    <div className="session-summary"><Icons.spark size={19}/><p><strong>{age} · {duration}</strong><small>Guide complexity will be set automatically</small></p></div>
    <div className="sticky-action"><PrimaryButton onClick={() => onContinue({ duration, age })} icon={<Icons.spark/>}>Find my builds</PrimaryButton></div>
  </Screen>;
}

function IdeasScreen({ preferences, onBack, onOpen }) {
  return <Screen className="ideas-screen"><TopBar title="Made for your pile" kicker={`${preferences.age} · ${preferences.duration}`} onBack={onBack}/><div className="idea-intro"><h1>Pick your next build</h1><p>Every guide uses only bricks we found in your photo.</p></div><div className="idea-list">{APP_DATA.buildIdeas.map(idea => <BuildCard key={idea.id} idea={idea} onOpen={onOpen}/>)}</div><button className="regenerate"><Icons.refresh/> Surprise me with more ideas</button></Screen>;
}

function BuildDetailScreen({ idea, preferences, onBack, onStart }) {
  return <Screen className="detail-screen"><div className="detail-hero"><TopBar title={idea.title} kicker={idea.type} onBack={onBack}/><BuildModel kind={7}/><div className="match-pill large"><Icons.check size={15}/> {idea.id === "sky-scout" ? "All pieces found" : "94% piece match"}</div></div><div className="detail-body"><h1>{idea.title}</h1><p>{idea.description}</p><div className="fit-line"><span>{preferences.age}</span><span>{preferences.duration}</span></div><div className="stats-row"><div><strong>{idea.pieces}</strong><span>pieces</span></div><div><strong>{idea.steps}</strong><span>steps</span></div><div><strong>{idea.time}</strong><span>build time</span></div></div><div className="palette-row"><div><small>YOUR COLORS</small><span>{idea.palette.map(color => <i key={color} style={{background:color}}/>)}</span></div><div><small>GUIDE FOR</small><strong>{preferences.age}</strong></div></div><div className="detail-note"><span>✦</span><p><strong>Built around your exact pile</strong><small>Every piece is in your inventory. Each step also includes an easy swap.</small></p></div></div><div className="sticky-action"><PrimaryButton onClick={onStart}>Start building <Icons.chevron/></PrimaryButton></div></Screen>;
}

function GuideScreen({ photo, stepIndex, onStep, onExit, onDone }) {
  const [showLocator, setShowLocator] = React.useState(false);
  const [showSwap, setShowSwap] = React.useState(false);
  const step = APP_DATA.steps[stepIndex]; const last = stepIndex === APP_DATA.steps.length - 1;
  React.useEffect(() => { setShowLocator(false); setShowSwap(false); }, [stepIndex]);
  return <Screen className="guide-screen"><TopBar title={`Step ${stepIndex + 1} of ${APP_DATA.steps.length}`} kicker="Sky Scout" onBack={onExit} action={<button className="text-button" onClick={onExit}>Exit</button>}/><div className="step-progress">{APP_DATA.steps.map((_, i) => <i key={i} className={i <= stepIndex ? "active" : ""}/>)}</div><div className="instruction-art"><BuildModel kind={step.kind}/><span className="view-chip">↻ Drag to rotate</span></div><div className="instruction-copy"><span className="step-label">STEP {stepIndex + 1}</span><h1>{step.title}</h1><p>{step.copy}</p>{step.pieces.length ? <div className="pieces-needed"><div className="pieces-title"><small>PIECES FOR THIS STEP</small><b>{step.pieces.reduce((sum, piece) => sum + piece.qty, 0)} total</b></div>{step.pieces.map((piece, i) => <div className="guide-piece" key={i}><PartThumb type={piece.type} color={piece.hex} image={piece.image} preserveColor={piece.preserveColor}/><span>{piece.name}<small>{piece.design} · {piece.color}</small></span><strong>×{piece.qty}</strong></div>)}<button className="find-pieces" onClick={() => setShowLocator(true)}><Icons.camera size={18}/><span><strong>Find these pieces in my pile</strong><small>See where they were detected</small></span><Icons.chevron size={15}/></button><button className={`substitute-toggle ${showSwap ? "open" : ""}`} onClick={() => setShowSwap(value => !value)}><span>Need a substitute?</span><b>{showSwap ? "−" : "+"}</b></button>{showSwap ? <div className="substitute-copy"><Icons.spark size={17}/><p><strong>Use what you have</strong><small>{step.substitution}</small></p></div> : null}</div> : <div className="finish-message"><span>🎉</span><strong>You built something new!</strong><small>Give your Sky Scout a name and save it to My builds.</small></div>}</div><div className="guide-actions"><button onClick={() => onStep(stepIndex - 1)} disabled={stepIndex === 0}><Icons.chevron direction="left"/></button><PrimaryButton onClick={last ? onDone : () => onStep(stepIndex + 1)}>{last ? "Finish build" : "Next step"}{last ? <Icons.check/> : <Icons.chevron/>}</PrimaryButton></div>
    {showLocator ? <div className="locator-overlay" role="dialog" aria-label="Find pieces in pile"><div className="locator-sheet"><div className="sheet-handle"/><div className="locator-top"><div><small>STEP {stepIndex + 1} PIECES</small><h2>Look in these spots</h2><p>The circles show where each part appeared in your photo.</p></div><button onClick={() => setShowLocator(false)} aria-label="Close piece finder">×</button></div><div className="locator-photo">{photo ? <img src={photo} alt="Your scanned LEGO pile"/> : <PileArt compact/>}{step.pieces.map((piece, index) => <span key={index} className="piece-marker" style={{left:`${piece.marker[0]}%`, top:`${piece.marker[1]}%`}}>{index + 1}</span>)}</div><div className="locator-list">{step.pieces.map((piece, index) => <div key={piece.name + piece.color}><i>{index + 1}</i><PartThumb type={piece.type} color={piece.hex} image={piece.image} preserveColor={piece.preserveColor}/><span><strong>{piece.name}</strong><small>{piece.design} · {piece.color}</small></span><b>×{piece.qty}</b></div>)}</div><PrimaryButton onClick={() => setShowLocator(false)} icon={<Icons.check/>}>I found them</PrimaryButton></div></div> : null}
  </Screen>;
}

function BuildsScreen({ savedBuild, onOpen, onNew }) {
  return <Screen tabbed className="builds-screen"><TopBar title="My builds" kicker={savedBuild ? "1 creation" : "Your creations"} action={<button className="avatar">J</button>}/>{savedBuild ? <><div className="featured-build" onClick={() => onOpen(savedBuild.id)}><div><span>IN PROGRESS</span><BuildModel kind={savedBuild.progress}/></div><h2>{savedBuild.title}</h2><p>Step {savedBuild.progress + 1} of {APP_DATA.steps.length} · {Math.round((savedBuild.progress / APP_DATA.steps.length) * 100)}% complete</p><div className="mini-progress"><i style={{width:`${(savedBuild.progress / APP_DATA.steps.length) * 100}%`}}/></div></div><PrimaryButton variant="secondary" onClick={onNew} icon={<Icons.camera/>}>Scan another pile</PrimaryButton></> : <div className="empty-state"><div><Icons.cube size={42}/></div><h2>Your builds live here</h2><p>Scan a pile to create your first one-of-a-kind LEGO guide.</p><PrimaryButton onClick={onNew} icon={<Icons.camera/>}>Scan my bricks</PrimaryButton></div>}</Screen>;
}

function ProfileScreen() { return <Screen tabbed className="profile-screen"><TopBar title="You" kicker="Builder profile" action={<button className="avatar">J</button>}/><div className="profile-card"><div className="big-avatar">J</div><h2>Jamie’s workshop</h2><p>Curious builder · Level 1</p><div><span><strong>1</strong><small>Builds</small></span><span><strong>148</strong><small>Bricks scanned</small></span><span><strong>0</strong><small>Badges</small></span></div></div><div className="settings-list"><h3>Preferences</h3>{["Builder age", "Photo privacy", "Notifications", "Help & feedback"].map((item, i) => <button key={item}><span>{["◫","⌾","◌","?"][i]}</span><strong>{item}</strong><small>{["Ages 8–12", "Private", "On", ""][i]}</small><Icons.chevron size={16}/></button>)}</div></Screen>; }

Object.assign(window, { HomeScreen, CaptureScreen, ScanningScreen, InventoryScreen, PreferencesScreen, IdeasScreen, BuildDetailScreen, GuideScreen, BuildsScreen, ProfileScreen });
