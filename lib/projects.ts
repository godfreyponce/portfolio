import type { MediaItem } from "@/components/ui/MediaCarousel";

export type ProjectGroup = "daily" | "work" | "hackathons" | "misc";
export type ProjectStatus = "live" | "building" | "hackathon" | "project" | "sprint";

export interface Project {
  title: string;
  description: string;
  /** Hand-written one-liner for /projects index rows; full description shows expanded (#30). */
  shortDesc: string;
  /** The homepage stack card is 440px tall and the full description overflows it (#80). */
  cardUsesShortDesc?: boolean;
  /** README-mirroring section on /projects (#36). */
  group: ProjectGroup;
  /** Hand-picked for the homepage Lab stack, 4-6 max (#30). */
  featured?: boolean;
  tags: string[];
  status: ProjectStatus;
  date?: string;
  link?: string;
  githubLink?: string;
  devpostLink?: string;
  videoUrl?: string;
  media?: MediaItem[];
  iconSrc?: string;
  iconLucide?: "radio" | "timer" | "eye" | "server" | "brain" | "dollar" | "rocket";
}

// Brand marks in public/tech (FAISS uses the Meta mark; Nebula API is the UTD Nebula app-icon, Plaid the official lattice;
// #69: tags naming a brand's product/API share that brand's mark, Nitter is the project's own PNG)
export const techIcons: Record<string, string> = {
  Gemini: "/tech/gemini.svg",
  ElevenLabs: "/tech/elevenlabs.svg",
  "Nebula API": "/tech/nebula.png",
  FAISS: "/tech/meta.svg",
  HuggingFace: "/tech/huggingface.svg",
  LangChain: "/tech/langchain.svg",
  Plaid: "/tech/plaid.svg",
  Twilio: "/tech/twilio.svg",
  Auth0: "/tech/auth0.svg",
  SwiftUI: "/tech/swift.svg",
  Figma: "/tech/figma.svg",
  "Next.js": "/tech/nextjs.svg",
  Claude: "/tech/claude.svg",
  "Claude Code CLI": "/tech/claude.svg",
  "Claude Code Hooks": "/tech/claude.svg",
  Neon: "/tech/neon.svg",
  Python: "/tech/python.svg",
  "Vercel Functions": "/tech/vercel.svg",
  Nitter: "/tech/nitter.png",
  "YouTube RSS": "/tech/youtube.svg",
  Substack: "/tech/substack.svg",
  "GitHub API": "/tech/github.svg",
  Zod: "/tech/zod.svg",
  "Jira Data Center API": "/tech/jira.svg",
  "Jira REST API": "/tech/jira.svg",
  "Microsoft Teams": "/tech/teams.svg",
  "Power Automate": "/tech/powerautomate.svg",
  Electron: "/tech/electron.svg",
  "Node.js": "/tech/nodejs.svg",
  "CSS Animation": "/tech/css.svg",
  "ESP32-C3": "/tech/espressif.svg",
  Arduino: "/tech/arduino.svg",
  "Adafruit ST7789": "/tech/adafruit.svg",
  React: "/tech/react.svg",
  OpenAI: "/tech/openai.svg",
  "terraria.wiki.gg": "/tech/wikigg.svg",
  Nemotron: "/tech/nvidia.svg",
  "Raspberry Pi": "/tech/raspberrypi.svg",
  Chert: "/tech/chert.png",
  LiveKit: "/tech/livekit.svg",
  TypeScript: "/tech/typescript.svg",
  "ONNX Runtime": "/tech/onnx.svg",
  "llama.cpp": "/tech/llamacpp.png",
  "Texas Instruments": "/tech/texasinstruments.png",
};

// Section order and visitor-facing labels for /projects (#36). Copy mirrors the profile README;
// `tab` is the shorter label the group toggle above the list uses.
export const GROUPS: { key: ProjectGroup; label: string; tab: string }[] = [
  { key: "daily", label: "Things I actually use every day", tab: "Every day" },
  { key: "work", label: "Work stuff", tab: "Work" },
  { key: "hackathons", label: "Hackathons and sprints", tab: "Hackathons and sprints" },
  { key: "misc", label: "Everything else", tab: "Everything else" },
];

export const projects: Project[] = [
  {
    title: "Speak Up",
    description:
      "A speech screener for school speech therapists that runs on a Texas Instruments board with the internet unplugged. A kid says short words with the r sound, a small model I trained (Arti) calls each r right or wrong, and the therapist checks every call and gets a tally plus a short note from a language model on the same board. It screens, it doesn't diagnose. Won 1st place in Track 3 at HackEdge 2026 (UT Dallas ECE and Texas Instruments). Built with Rafael Amador on the board and Lexi Marsh on the speech side.",
    shortDesc: "An offline speech screener for school speech therapists. 1st place in Track 3 at HackEdge 2026.",
    cardUsesShortDesc: true,
    group: "hackathons",
    featured: true,
    tags: ["Python", "ONNX Runtime", "llama.cpp", "Texas Instruments"],
    status: "hackathon",
    date: "November 2026",
    githubLink: "https://github.com/godfreyponce/speakup-hackedge-2026",
    iconSrc: "/projects/speakup/LOGO.png",
    media: [
      { type: "image", src: "/projects/speakup/speakup-device.webp", alt: "The Speak Up device: a screen in a black 3D-printed case, with a moon, stars and a tree cut into the faceplate", caption: "The device. Everything runs on the board inside, with the internet unplugged.", fit: "contain" },
      { type: "image", src: "/projects/speakup/speakup-child-view.webp", alt: "The child's screen in demo mode: a felt meadow, the word rabbit on a card with its picture, a microphone, and a bunny saying Your turn!", caption: "What the child sees while the microphone listens (demo mode, no child's data)", fit: "contain" },
      { type: "image", src: "/projects/speakup/speakup-slp-review.webp", alt: "The speech therapist's screen in demo mode for the word rabbit: Arti's call, the measured gap between two resonances, and Agree and Disagree buttons.", caption: "The therapist checks every call Arti makes. Their call decides.", fit: "contain" },
      { type: "image", src: "/projects/speakup/speakup-summary.webp", alt: "The end screen in demo mode: the result, a fixed practice note for the family in English and Spanish, and Arti's call next to the therapist's for each word.", caption: "The end screen: a tally, a note for the family, and each word's two calls", fit: "contain" },
      { type: "image", src: "/projects/speakup/speakup-inside.webp", alt: "Top view of the open case: the Texas Instruments SK-AM62B board, a Raspberry Pi with an add-on board, a small amplifier on a breadboard, and the lid beside it", caption: "Inside the case: the Texas Instruments board, and a Raspberry Pi for the therapist's screen", fit: "contain" },
      { type: "image", src: "/projects/speakup/speakup-results.webp", alt: "Photo of the projected Track 3 results slide at HackEdge 2026: Speak Up ranked first, with Godfrey Ponce, Alexis Marsh and Rafael Amador, above three other teams", caption: "The Track 3 results at HackEdge 2026: Speak Up in first place", fit: "contain" },
      { type: "image", src: "/projects/speakup/speakup-team.webp", alt: "The Speak Up team beside the UTD HackEdge 2026 poster, with the organizer, a professor, on the left and a UT Dallas graduate researcher", caption: "At the HackEdge 2026 final at UT Dallas", fit: "contain" },
    ],
  },
  {
    title: "ITHACA",
    description:
      "A fighting game you play with your body through the webcam. When you get pinned, the game makes a real FaceTime call to a friend. An AI Quartermaster on the call shows them the fight, and whatever they hold up to the camera becomes a 3D weapon in your hands. I built the call agent: the FaceTime bridge, the live video relay, and the voice. Built at HackUTA 2026 with Adam Absa on the game, Abdul rahman Jaffal on body tracking, and Hesham on the server.",
    shortDesc: "A webcam fighting game where a friend on FaceTime forges your weapons.",
    cardUsesShortDesc: true,
    group: "hackathons",
    featured: true,
    tags: ["Chert", "LiveKit", "ElevenLabs", "TypeScript"],
    status: "hackathon",
    date: "November 2026",
    githubLink: "https://github.com/godfreyponce/hackuta-26",
    devpostLink: "https://devpost.com/software/daddy",
    videoUrl: "https://www.youtube.com/watch?v=2btQ1YJmPD8",
    iconSrc: "/projects/ithaca/LOGO.png",
    media: [
      { type: "image", src: "/projects/ithaca/ithaca-cover.jpg", alt: "From a real test call. Left, the friend holds real chopsticks up to an iPhone. Right, the game turns them into a weapon mid-fight.", fit: "contain" },
      { type: "youtube", src: "", videoId: "2btQ1YJmPD8" },
      { type: "image", src: "/projects/ithaca/ithaca-pinned.jpg", alt: "Odysseus's men close in and the player is pinned. The Quartermaster's caption reads: Odysseus suited up for war, and he has Adam pinned. What weapon can you bring him?", fit: "contain" },
      { type: "image", src: "/projects/ithaca/ithaca-call.jpg", alt: "The game places a real FaceTime call. The banner reads Warrior Godfrey is on the line, and the friend's live camera shows in the corner.", fit: "contain" },
      { type: "image", src: "/projects/ithaca/ithaca-quartermaster.jpg", alt: "Left, the call as the friend's iPhone shows it: the Quartermaster sends the live game with a caption of what it says. Right, a generated face for the Quartermaster, not shown on this call.", fit: "contain" },
      { type: "image", src: "/projects/ithaca/ithaca-weapon-in-hand.jpg", alt: "The friend's chopsticks as a 3D weapon in the player's hands, mid-fight. The Quartermaster says: Adam's pinned again! Warrior Godfrey, find him another weapon!", fit: "contain" },
      { type: "image", src: "/projects/ithaca/ithaca-how-it-works.jpg", alt: "Frame from a motion graphic, not a screenshot: the Quartermaster places a FaceTime call through Chert, and the friend's iPhone rings.", fit: "contain" },
    ],
  },
  {
    title: "LAND",
    description:
      "A safety box for the home. After an earthquake alert, or when someone in the room goes still, it asks out loud if they're okay. Say help, or stay quiet three times, and it raises a demo alarm on a responder dashboard. An NVIDIA Nemotron agent runs the check-in, but a fixed rule in code decides the alarm, never the model. In the demo, the quake and the movement are simulated. Built at HackUTD 2026 with Rafael Amador on hardware.",
    shortDesc: "A home safety box that asks if you're okay after a quake, and raises an alarm when you can't answer.",
    cardUsesShortDesc: true,
    group: "hackathons",
    featured: true,
    tags: ["Nemotron", "ElevenLabs", "Raspberry Pi", "Python"],
    status: "hackathon",
    date: "November 2026",
    githubLink: "https://github.com/godfreyponce/hackutd-26",
    devpostLink: "https://devpost.com/software/rickroll-bfz6v9",
    videoUrl: "https://www.youtube.com/watch?v=tZQrHPPwC6E",
    iconSrc: "/projects/land/LOGO.png",
    media: [
      { type: "image", src: "/projects/land/land-person-and-box.jpg", alt: "Staged photo of a person lying still on a bedroom floor, with an inset of the real LAND box and its lit ring", fit: "contain" },
      { type: "youtube", src: "", videoId: "tZQrHPPwC6E" },
      { type: "image", src: "/projects/land/land-dashboard.jpg", alt: "LAND responder dashboard after a simulated 0.82 g quake. Home H000 is the one real box; the other 499 homes on the map are simulated.", fit: "contain" },
      { type: "image", src: "/projects/land/land-inside.jpg", alt: "The LAND box opened from above, showing the Raspberry Pi 5 with its Hailo AI HAT, the breadboard of sensors, the speaker and the PIR sensor", fit: "contain" },
      { type: "image", src: "/projects/land/land-architecture.png", alt: "LAND architecture: the box, the event hub, the Nemotron agent, ElevenLabs voice, the alarm rule in code, and the responder dashboard", fit: "contain" },
      { type: "image", src: "/projects/land/land-3d-checks-in.jpg", alt: "3D render, not a photo: the LAND box notices a person lying still on a bedroom floor" },
      { type: "image", src: "/projects/land/land-3d-shaking.jpg", alt: "3D render, not a photo: shingles fall from a house roof as the shaking hits" },
    ],
  },
  {
    title: "CometAdvisor",
    description:
      "Upload your transcript, talk to an AI advisor, and get a personalized semester plan like “what to take”, “who to take it with”, and why.",
    shortDesc: "An AI advisor that turns your transcript into a semester plan.",
    group: "hackathons",
    featured: true,
    tags: ["ElevenLabs", "Nebula API", "Gemini"],
    status: "hackathon",
    date: "March 2026",
    githubLink: "https://github.com/godfreyponce/hackai-26/tree/main",
    devpostLink: "https://devpost.com/software/untitled-project-h2z8qftmvkj9",
    link: "https://www.youtube.com/watch?v=T0LmM8ngKk4",
    iconSrc: "/projects/cometadvisor/LOGO.png",
    media: [
      { type: "image", src: "/projects/cometadvisor/cometLogo.png", alt: "CometAdvisor logo", fit: "contain" },
      { type: "image", src: "/projects/cometadvisor/comet.png", alt: "CometAdvisor screenshot", fit: "contain" },
      { type: "image", src: "/projects/cometadvisor/comet-team.jpg", alt: "HackAI 2026 judge Abhishek Rai with the CometAdvisor team, the app open on a laptop", position: "center 35%" },
      { type: "image", src: "/projects/cometadvisor/comet-hackai.jpg", alt: "The CometAdvisor team presenting at HackAI" },
      { type: "image", src: "/projects/cometadvisor/comet-stack.png", alt: "CometAdvisor tech stack", fit: "contain" },
    ],
  },
  {
    title: "Remix",
    description:
      "Remix analyzes your resume and job description to surface skill gaps, then builds a personalized interview around them, basically so you can practice what actually matters. Built at my GDSC (Google Developer Student Club) machine learning sprints event.",
    shortDesc: "Mock interviews built from your resume's actual skill gaps.",
    group: "hackathons",
    featured: true,
    tags: ["FAISS", "HuggingFace", "Gemini", "LangChain"],
    status: "sprint",
    date: "February 2026",
    githubLink: "https://github.com/MMehta45/sprint-ml1",
    iconSrc: "/projects/remix/LOGO.png",
    media: [
      { type: "image", src: "/projects/remix/remixLogo.png", alt: "Remix project overview", fit: "contain" },
      { type: "image", src: "/projects/remix/Godfrey.JPG", alt: "Presenting Remix" },
      { type: "image", src: "/projects/remix/gdsc-team.jpg", alt: "GDSC Machine Learning 1 team feature from the sprint Instagram post", fit: "contain" },
      { type: "image", src: "/projects/remix/remix_stack.png", alt: "Remix tech stack", fit: "contain" },
    ],
  },
  {
    title: "Nudge",
    description:
      "Four broke college students got tired of being broke… so we built an AI budgeting assistant to fix it.",
    shortDesc: "An AI budgeting assistant built by four broke college students.",
    group: "hackathons",
    featured: true,
    tags: ["Gemini", "Plaid", "Twilio", "Auth0"],
    status: "hackathon",
    date: "January 2026",
    githubLink: "https://github.com/godfreyponce/tamuhack-26",
    devpostLink: "https://devpost.com/software/tamuhack-pq8rof",
    videoUrl: "https://www.youtube.com/watch?v=wPNfufwHK0U",
    iconSrc: "/projects/nudge/LOGO.png",
    media: [
      { type: "image", src: "/projects/nudge/nudgelogo.jpeg", alt: "Nudge logo", fit: "contain" },
      { type: "image", src: "/projects/nudge/nudge.png", alt: "Nudge screenshot", fit: "contain" },
      { type: "image", src: "/projects/nudge/nudge-stack.png", alt: "Nudge tech stack", fit: "contain" },
      { type: "youtube", src: "", videoId: "wPNfufwHK0U" },
    ],
  },
  {
    title: "TechAssist",
    description:
      "A native iOS assistant for data center technicians with 'scan-to-solution' QR navigation.",
    shortDesc: "A native iOS assistant with scan-to-solution QR navigation for data center techs.",
    group: "hackathons",
    featured: false,
    tags: ["SwiftUI", "Auth0", "Figma"],
    status: "hackathon",
    date: "October 2025",
    devpostLink: "https://devpost.com/software/techassist",
    githubLink: "https://github.com/godfreyponce/TechAssistCLONE",
    videoUrl: "https://www.youtube.com/watch?v=RTfW7j82g7E",
    iconSrc: "/tech_assist.png",
    media: [
      { type: "image", src: "/projects/techassist/techassist-scan.jpeg", alt: "TechAssist QR scanner screen", fit: "contain" },
      { type: "image", src: "/projects/techassist/techassist-home.jpg", alt: "TechAssist home screen with the work order list", fit: "contain" },
      { type: "image", src: "/projects/techassist/techassist-search.jpg", alt: "TechAssist troubleshooting article search", fit: "contain" },
      { type: "youtube", src: "", videoId: "RTfW7j82g7E" },
    ],
  },
  {
    title: "kal",
    description: "My personal fitness chat app. A Claude assistant that knows my meal plan and writes my daily log.",
    shortDesc: "Started tracking my calories, so I built a tracker.",
    group: "daily",
    tags: ["Next.js", "Claude", "Neon", "iron-session"],
    status: "project",
    date: "June 2026",
    iconSrc: "/projects/kal/LOGO.png",
    githubLink: "https://github.com/godfreyponce/kal",
    media: [
      { type: "image", src: "/projects/kal/kalLogo.png", alt: "kal wordmark", fit: "contain" },
      { type: "image", src: "/projects/kal/kal.png", alt: "kal chat logging an off-plan meal", fit: "contain" },
      { type: "image", src: "/projects/kal/kal-today.png", alt: "kal Today dashboard", fit: "contain" },
    ],
  },
  {
    title: "Debrief",
    description: "My morning paper. One page of what the people I track posted in the last 24 hours.",
    shortDesc: "My morning paper. Makes it easier for me to keep up with AI and tech.",
    group: "daily",
    tags: ["Python", "Vercel Functions", "Nitter", "YouTube RSS", "Substack"],
    status: "project",
    date: "May 2026",
    githubLink: "https://github.com/godfreyponce/Debrief",
  },
  {
    title: "glass",
    description: "Dashboard for my projects. Renders from markdown and edits in place through the GitHub API.",
    shortDesc: "A simplified way to check on everything I'm building.",
    group: "daily",
    tags: ["Next.js", "GitHub API", "Claude Code CLI", "iron-session", "Zod"],
    status: "project",
    date: "May 2026",
    githubLink: "https://github.com/godfreyponce/glass",
  },
  {
    title: "Jira-Alerts",
    description: "DMs me on Teams when a Jira ticket gets a new comment or @mention.",
    shortDesc: "Jira emails are horrible, so my tickets DM me on Teams instead.",
    group: "work",
    tags: ["Python", "Jira Data Center API", "Microsoft Teams", "Power Automate", "launchd"],
    status: "project",
    date: "June 2026",
    githubLink: "https://github.com/godfreyponce/Jira-Alerts",
    media: [
      { type: "image", src: "/projects/jira-alerts/jira-alertsLogo.png", alt: "Jira-Alerts banner", fit: "contain" },
      { type: "image", src: "/projects/jira-alerts/jira-alerts-flow.png", alt: "Jira-Alerts Power Automate flow", fit: "contain" },
    ],
  },
  {
    title: "jiraPlane",
    description: "A paper airplane that flies across my screen when Jira needs me.",
    shortDesc: "Basically Jira-Alerts with an upgraded visual. A paper airplane flies across my screen when Jira needs me.",
    group: "work",
    tags: ["Electron", "Node.js", "Jira REST API", "Power Automate", "CSS Animation"],
    status: "project",
    date: "July 2026",
    githubLink: "https://github.com/godfreyponce/jiraPlane",
    media: [
      { type: "image", src: "/projects/jiraplane/jiraplaneLogo.png", alt: "jiraPlane paper plane towing a Jira tag", fit: "contain" },
      { type: "video", src: "/projects/jiraplane/flight.mp4", poster: "/projects/jiraplane/jiraplane.png", alt: "jiraPlane flying across a laptop screen" },
    ],
  },
  {
    title: "clawd",
    description: "Clyde the crab on an ESP32 desk screen, reacting to my Claude Code session.",
    shortDesc: "I 3D printed a crab on my desk so I know how my agents are doing.",
    group: "misc",
    tags: ["ESP32-C3", "Arduino", "Adafruit ST7789", "Claude Code Hooks", "Next.js"],
    status: "project",
    date: "June 2026",
    githubLink: "https://github.com/godfreyponce/clawd",
  },
  {
    title: "terrariaCompanion",
    description: "Terraria companion for my mage run. Answers from a wiki scrape with an image and 3 bullets.",
    shortDesc: "Played Terraria for the first time this year, idk where to start, so I built this.",
    group: "misc",
    tags: ["Next.js", "React", "OpenAI", "terraria.wiki.gg"],
    status: "project",
    date: "May 2026",
    githubLink: "https://github.com/godfreyponce/terrariaCompanion",
  },
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "March 2026" -> 202603 for sorting; undated projects sort last. */
function dateKey(date?: string): number {
  if (!date) return 0;
  const [month, year] = date.split(" ");
  return Number(year) * 100 + MONTHS.indexOf(month) + 1;
}

export function projectsNewestFirst(): Project[] {
  return [...projects].sort((a, b) => dateKey(b.date) - dateKey(a.date));
}

/** D1 date treatment (#30): "March 2026" -> "Mar 2026". */
export function shortDate(date: string): string {
  const [month, year] = date.split(" ");
  return `${month.slice(0, 3)} ${year}`;
}
