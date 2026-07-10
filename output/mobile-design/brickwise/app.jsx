const { useEffect, useState } = React;
const { APP_DATA, BottomTabBar, IOSDevice, HomeScreen, CaptureScreen, ScanningScreen, InventoryScreen, PreferencesScreen, IdeasScreen, BuildDetailScreen, GuideScreen, BuildsScreen, ProfileScreen } = window;
const DEVICE_WIDTH = 402, DEVICE_HEIGHT = 874;

function useViewportScale(width, height) {
  const [scale, setScale] = useState(1);
  useEffect(() => { const update = () => setScale(Math.min((innerWidth - 40) / width, (innerHeight - 48) / height, 1)); update(); addEventListener("resize", update); return () => removeEventListener("resize", update); }, [width, height]);
  return scale;
}

function MobileDesignApp() {
  const [activeTab, setActiveTab] = useState("home");
  const [route, setRoute] = useState("home");
  const [photo, setPhoto] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [savedBuild, setSavedBuild] = useState(null);
  const [buildPrefs, setBuildPrefs] = useState({ duration: "25 min", age: "Ages 8–12" });
  const scale = useViewportScale(DEVICE_WIDTH, DEVICE_HEIGHT);
  const idea = APP_DATA.buildIdeas.find(item => item.id === selectedId) || APP_DATA.buildIdeas[0];
  const tabbed = ["home", "builds", "profile"].includes(route);

  useEffect(() => { if (route === "scanning") { const timer = setTimeout(() => setRoute("inventory"), 1900); return () => clearTimeout(timer); } }, [route]);
  const goTab = (tab) => { setActiveTab(tab); setRoute(tab); };
  const beginScan = () => setRoute("capture");
  const acceptPhoto = (url) => { setPhoto(url); setRoute("scanning"); };
  const openIdea = (id) => { setSelectedId(id); setRoute("detail"); };
  const startGuide = () => { setStepIndex(savedBuild?.id === idea.id ? savedBuild.progress : 0); setRoute("guide"); };
  const resumeGuide = (id) => { const existing = savedBuild?.id === id ? savedBuild.progress : 0; setSelectedId(id); setStepIndex(existing); setRoute("guide"); };
  const exitGuide = () => { setSavedBuild({ id: idea.id, title: idea.title, progress: stepIndex }); setActiveTab("builds"); setRoute("builds"); };
  const finishGuide = () => { setSavedBuild({ id: idea.id, title: idea.title, progress: APP_DATA.steps.length - 1, complete: true }); setActiveTab("builds"); setRoute("builds"); };

  let screen;
  if (route === "capture") screen = <CaptureScreen onBack={() => setRoute("home")} onPhoto={acceptPhoto}/>;
  else if (route === "scanning") screen = <ScanningScreen photo={photo}/>;
  else if (route === "inventory") screen = <InventoryScreen onBack={() => setRoute("capture")} onContinue={() => setRoute("preferences")}/>;
  else if (route === "preferences") screen = <PreferencesScreen initial={buildPrefs} onBack={() => setRoute("inventory")} onContinue={(prefs) => { setBuildPrefs(prefs); setRoute("ideas"); }}/>;
  else if (route === "ideas") screen = <IdeasScreen preferences={buildPrefs} onBack={() => setRoute("preferences")} onOpen={openIdea}/>;
  else if (route === "detail") screen = <BuildDetailScreen idea={idea} preferences={buildPrefs} onBack={() => setRoute("ideas")} onStart={startGuide}/>;
  else if (route === "guide") screen = <GuideScreen photo={photo} stepIndex={stepIndex} onStep={(i) => setStepIndex(Math.max(0, Math.min(APP_DATA.steps.length - 1, i)))} onExit={exitGuide} onDone={finishGuide}/>;
  else if (route === "builds") screen = <BuildsScreen savedBuild={savedBuild} onOpen={resumeGuide} onNew={beginScan}/>;
  else if (route === "profile") screen = <ProfileScreen/>;
  else screen = <HomeScreen onStart={beginScan} onOpen={resumeGuide} savedBuild={savedBuild}/>;

  return <div className="viewer-root"><div className="viewer-stage"><div className="viewer-device-wrap" style={{transform:`translate(-50%, -50%) scale(${scale})`}}><IOSDevice width={DEVICE_WIDTH} height={DEVICE_HEIGHT} dark={route === "capture"}>{screen}{tabbed ? <BottomTabBar tabs={APP_DATA.tabs} activeTab={activeTab} onTabChange={goTab}/> : null}</IOSDevice></div></div></div>;
}

ReactDOM.createRoot(document.getElementById("root")).render(<MobileDesignApp/>);
