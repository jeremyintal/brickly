window.APP_NAME = "Brickly";
window.APP_SLUG = "brickly";

window.APP_DATA = {
  name: window.APP_NAME,
  slug: window.APP_SLUG,
  tabs: [
    { id: "home", label: "Create", icon: "spark" },
    { id: "builds", label: "My builds", icon: "cube" },
    { id: "profile", label: "You", icon: "user" },
  ],
  inventoryFilters: [
    { id: "all", label: "All", count: 148 },
    { id: "bricks", label: "Bricks", count: 56 },
    { id: "plates", label: "Plates", count: 39 },
    { id: "special", label: "Special", count: 53 },
  ],
  partInventory: [
    { id: "brick-2x4", category: "bricks", name: "Brick 2 × 4", design: "Design 3001", image: "./assets/parts/3001.png", count: 18, type: "brick", confidence: 99, colors: [{ hex: "#ef3d32", count: 8 }, { hex: "#2d6cdf", count: 6 }, { hex: "#f6c744", count: 4 }] },
    { id: "brick-2x2", category: "bricks", name: "Brick 2 × 2", design: "Design 3003", image: "./assets/parts/3003.png", count: 17, type: "brick-square", confidence: 98, colors: [{ hex: "#2d6cdf", count: 7 }, { hex: "#f2efe8", count: 6 }, { hex: "#ef3d32", count: 4 }] },
    { id: "plate-2x4", category: "plates", name: "Plate 2 × 4", design: "Design 3020", image: "./assets/parts/3020.png", count: 14, type: "plate", confidence: 97, colors: [{ hex: "#242326", count: 5 }, { hex: "#2d6cdf", count: 5 }, { hex: "#f6c744", count: 4 }] },
    { id: "plate-1x4", category: "plates", name: "Plate 1 × 4", design: "Design 3710", image: "./assets/parts/3710.png", count: 13, type: "plate-thin", confidence: 73, uncertain: true, colors: [{ hex: "#2d6cdf", count: 6 }, { hex: "#f6c744", count: 4 }, { hex: "#ef3d32", count: 3 }] },
    { id: "slope-2x2", category: "special", name: "Slope 45° 2 × 2", design: "Design 3039", image: "./assets/parts/3039.png", count: 10, type: "slope", confidence: 94, colors: [{ hex: "#f2efe8", count: 4 }, { hex: "#ef3d32", count: 3 }, { hex: "#2d6cdf", count: 3 }] },
    { id: "round-1x1", category: "special", name: "Round plate 1 × 1", design: "Design 6141 · BL 4073", image: "./assets/parts/6141.png", count: 12, type: "round", confidence: 91, colors: [{ hex: "#ef3d32", count: 4 }, { hex: "#f6c744", count: 5 }, { hex: "#2d6cdf", count: 3 }] },
    { id: "wheel-small", category: "special", name: "Off-road wheel Ø18", design: "Assembly 55981c04", image: "./assets/parts/55981c04.png", preserveColor: true, count: 6, type: "wheel", confidence: 96, colors: [{ hex: "#242326", count: 6 }] },
    { id: "hinge-2x2", category: "special", name: "Hinge plate 2 × 2", design: "Design 92582", image: "./assets/parts/92582.png", count: 4, type: "hinge", confidence: 76, uncertain: true, colors: [{ hex: "#242326", count: 2 }, { hex: "#f2efe8", count: 2 }] },
  ],
  buildIdeas: [
    {
      id: "sky-scout",
      title: "Sky Scout",
      type: "Mini rover",
      description: "A curious six-wheeled rover with a swiveling lookout tower.",
      pieces: 30,
      steps: 8,
      time: "18 min",
      difficulty: "Easy",
      palette: ["#2d6cdf", "#f6c744", "#f2efe8", "#242326"],
      accent: "#2d6cdf",
    },
    {
      id: "harbor-bird",
      title: "Harbor Bird",
      type: "Desk creature",
      description: "A bright little bird with flapping wings and a striped perch.",
      pieces: 64,
      steps: 7,
      time: "14 min",
      difficulty: "Easy",
      palette: ["#ef3d32", "#f6c744", "#2d6cdf", "#f2efe8"],
      accent: "#ef3d32",
    },
    {
      id: "tiny-tide",
      title: "Tiny Tide",
      type: "Micro sailboat",
      description: "A sturdy sailboat with a hidden treasure compartment.",
      pieces: 91,
      steps: 10,
      time: "24 min",
      difficulty: "Medium",
      palette: ["#f2efe8", "#2d6cdf", "#ef3d32", "#f6c744"],
      accent: "#3a79e8",
    },
  ],
  steps: [
    {
      title: "Make the sturdy base",
      copy: "Place the two black plates side by side. Bridge the middle with the yellow plate so the base cannot flex.",
      pieces: [
        { name: "Plate 2 × 4", design: "Design 3020", color: "Black", hex: "#242326", qty: 2, image: "./assets/parts/3020.png", type: "plate", marker: [28, 33] },
        { name: "Plate 2 × 4", design: "Design 3020", color: "Yellow", hex: "#f6c744", qty: 1, image: "./assets/parts/3020.png", type: "plate", marker: [66, 28] },
      ],
      substitution: "Swap each 2 × 4 plate for two 1 × 4 plates placed side by side.",
      kind: 0,
    },
    {
      title: "Lock the blue chassis",
      copy: "Add the blue bricks across the base seams, then place one slim blue plate along each side.",
      pieces: [
        { name: "Brick 2 × 4", design: "Design 3001", color: "Blue", hex: "#2d6cdf", qty: 2, image: "./assets/parts/3001.png", type: "brick", marker: [37, 59] },
        { name: "Plate 1 × 4", design: "Design 3710", color: "Blue", hex: "#2d6cdf", qty: 2, image: "./assets/parts/3710.png", type: "plate-thin", marker: [73, 62] },
      ],
      substitution: "Four blue 2 × 2 bricks can replace the two 2 × 4 bricks.",
      kind: 1,
    },
    {
      title: "Add the six wheels",
      copy: "Press three wheel assemblies onto each side. Spin each wheel once before moving on.",
      pieces: [
        { name: "Off-road wheel Ø18", design: "Assembly 55981c04", color: "Black", hex: "#242326", qty: 6, image: "./assets/parts/55981c04.png", type: "wheel", preserveColor: true, marker: [50, 48] },
      ],
      substitution: "If a wheel assembly is loose, use two spare 2 × 4 bricks as skids and keep the rover stationary.",
      kind: 2,
    },
    {
      title: "Shape the cabin",
      copy: "Stack the blue square bricks in the center. Face the two white slopes forward to make a windscreen.",
      pieces: [
        { name: "Brick 2 × 2", design: "Design 3003", color: "Blue", hex: "#2d6cdf", qty: 2, image: "./assets/parts/3003.png", type: "brick-square", marker: [31, 70] },
        { name: "Slope 45° 2 × 2", design: "Design 3039", color: "White", hex: "#f2efe8", qty: 2, image: "./assets/parts/3039.png", type: "slope", marker: [61, 67] },
      ],
      substitution: "Use two white 2 × 2 bricks instead of the slopes for a square cabin.",
      kind: 3,
    },
    {
      title: "Raise the lookout",
      copy: "Stack the two white bricks behind the cabin and cap them with the blue plate.",
      pieces: [
        { name: "Brick 2 × 2", design: "Design 3003", color: "White", hex: "#f2efe8", qty: 2, image: "./assets/parts/3003.png", type: "brick-square", marker: [24, 43] },
        { name: "Plate 2 × 4", design: "Design 3020", color: "Blue", hex: "#2d6cdf", qty: 1, image: "./assets/parts/3020.png", type: "plate", marker: [76, 37] },
      ],
      substitution: "Two blue 1 × 4 plates can replace the blue 2 × 4 plate.",
      kind: 4,
    },
    {
      title: "Give it sensor arms",
      copy: "Attach one black hinge on each side, then add a blue slim plate to each hinge.",
      pieces: [
        { name: "Hinge plate 2 × 2", design: "Design 92582", color: "Black", hex: "#242326", qty: 2, image: "./assets/parts/92582.png", type: "hinge", marker: [43, 31] },
        { name: "Plate 1 × 4", design: "Design 3710", color: "Blue", hex: "#2d6cdf", qty: 2, image: "./assets/parts/3710.png", type: "plate-thin", marker: [69, 52] },
      ],
      substitution: "Use two stacked blue 1 × 4 plates if a hinge is difficult to identify.",
      kind: 5,
    },
    {
      title: "Add the lights and nose",
      copy: "Press two red round plates onto each sensor arm. Finish with one red slope on each side of the cabin.",
      pieces: [
        { name: "Round plate 1 × 1", design: "Design 6141 · BL 4073", color: "Red", hex: "#ef3d32", qty: 4, image: "./assets/parts/6141.png", type: "round", marker: [55, 75] },
        { name: "Slope 45° 2 × 2", design: "Design 3039", color: "Red", hex: "#ef3d32", qty: 2, image: "./assets/parts/3039.png", type: "slope", marker: [79, 71] },
      ],
      substitution: "Any color round 1 × 1 plates work as lights—the shape matters more than the color.",
      kind: 6,
    },
    { title: "Ready to explore", copy: "Give every wheel a final spin and point the lookout toward its first mission.", pieces: [], substitution: "", kind: 7 },
  ],
};
