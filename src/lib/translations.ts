export type Language = "en" | "sv";

export const CLOUD_SHELL_URL = "https://shell.cloud.google.com/?show=ide%2Cterminal";
export const INSTALL_AGY_CMD = "curl -fsSL https://antigravity.google/cli/install.sh | bash";
export const PATH_HELPER_CMD = 'export PATH="$HOME/.local/bin:$PATH"';
export const LAUNCH_AGY_CMD = "agy --dangerously-skip-permissions";

export interface StepItem {
  number: string;
  badge: string;
  title: string;
  kindIntro: string;
  description: string;
  actionType: "link" | "install" | "launch" | "chat";
  tipTitle: string;
  tipBody: string;
}

export interface OpportunityCard {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  examplePrompt: string;
  gradient: string;
  accentBorder: string;
}

export interface SimulatorScenario {
  id: "game" | "website" | "music";
  tabLabel: string;
  emoji: string;
  yahyaPrompt: string;
  aiReply: string;
  filesCreated: string[];
  previewTitle: string;
  previewHint: string;
}

export interface TranslationContent {
  langCode: Language;
  langLabel: string;
  switchHint: string;
  nav: {
    steps: string;
    simulator: string;
    opportunities: string;
    prompts: string;
    openCloudShell: string;
  };
  hero: {
    personalBadge: string;
    title: string;
    subtitleHighlight: string;
    subtitleRest: string;
    lead: string;
    countlessBanner: string;
    primaryCta: string;
    secondaryCta: string;
    whatIsVibeTitle: string;
    whatIsVibeBody: string;
    pillars: {
      title: string;
      desc: string;
    }[];
  };
  stepsSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    progressLabel: string;
    markDone: string;
    completed: string;
    allDoneTitle: string;
    allDoneBody: string;
    openCloudShellBtn: string;
    cloudShellVisualIde: string;
    cloudShellVisualTerminal: string;
    pathFallbackLabel: string;
    copyBtn: string;
    copiedBtn: string;
    steps: StepItem[];
  };
  simulatorSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    replayBtn: string;
    terminalHeader: string;
    previewHeader: string;
    aiReadyBadge: string;
    tryItLabel: string;
    starGameScore: string;
    starGameInstruction: string;
    websiteThemeBtn: string;
    websitePulseBtn: string;
    websiteGreeting: string;
    websiteTagline: string;
    musicTapHint: string;
    scenarios: SimulatorScenario[];
  };
  opportunitiesSection: {
    eyebrow: string;
    heading: string;
    countlessCallout: string;
    subheading: string;
    tryPromptLabel: string;
    copyPromptBtn: string;
    cards: OpportunityCard[];
  };
  promptMixer: {
    eyebrow: string;
    heading: string;
    subheading: string;
    step1Label: string;
    step2Label: string;
    step3Label: string;
    resultLabel: string;
    copyGeneratedBtn: string;
    types: { id: string; label: string; promptPart: string }[];
    vibes: { id: string; label: string; promptPart: string }[];
    extras: { id: string; label: string; promptPart: string }[];
    composePrompt: (typePart: string, vibePart: string, extraPart: string) => string;
  };
  footer: {
    heading: string;
    message: string;
    reassurance: string;
    launchBtn: string;
    madeWithLove: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    langCode: "en",
    langLabel: "English",
    switchHint: "Byt till Svenska 🇸🇪",
    nav: {
      steps: "4 Easy Steps",
      simulator: "Live Demo",
      opportunities: "Countless Ideas",
      prompts: "Prompt Mixer",
      openCloudShell: "Open Cloud Shell",
    },
    hero: {
      personalBadge: "Crafted especially for Yahya • Welcome aboard!",
      title: "Yahya’s Journey",
      subtitleHighlight: "Learn to Vibe-Code",
      subtitleRest: "& Build Anything You Dream Up",
      lead: "Hey Yahya! Welcome to a brand-new, joyful way of programming called Vibe-Coding. You don’t need to memorize complicated code symbols first — you simply open Google Cloud Shell, invite your friendly AntiGravity AI partner, and chat with it in plain words to create websites, games, or anything your imagination sparks!",
      countlessBanner:
        "✨ There are truly COUNTLESS opportunities — if you can imagine it and describe it, you can build it!",
      primaryCta: "Start Your 4 Easy Steps",
      secondaryCta: "Open Google Cloud Shell",
      whatIsVibeTitle: "What is “Vibe-Coding”, Yahya?",
      whatIsVibeBody:
        "Think of Vibe-Coding like directing your own creative studio. You bring the ideas, the style, and the fun vision — and your AI partner writes the technical code, fixes bugs, and updates everything live as you talk to it in English or Swedish!",
      pillars: [
        {
          title: "Zero Setup Stress",
          desc: "Runs right inside Safari on your iPad or any browser using Google Cloud Shell.",
        },
        {
          title: "Chat Like a Friend",
          desc: "Talk naturally in Swedish or English. Ask questions, change colors, or add new game levels anytime.",
        },
        {
          title: "Countless Opportunities",
          desc: "Games, websites, music makers, animations, quizzes, stories — the sky isn’t even the limit!",
        },
      ],
    },
    stepsSection: {
      eyebrow: "YOUR STEP-BY-STEP QUEST",
      heading: "4 Kind & Simple Steps to Start Vibe-Coding",
      subheading:
        "Take your time, Yahya! Tap each step below, copy the commands with a single tap, and check off each milestone as you go.",
      progressLabel: "Quest Progress",
      markDone: "Mark step complete",
      completed: "Completed!",
      allDoneTitle: "Woohoo, Yahya! You’re Officially a Vibe-Coder! 🚀",
      allDoneBody:
        "Your Cloud Shell playground and AntiGravity AI are ready! Keep chatting with your AI, experiment boldly, and remember: there are countless opportunities ahead of you!",
      openCloudShellBtn: "Launch Google Cloud Shell (IDE + Terminal)",
      cloudShellVisualIde: "Top Window: Code Editor (IDE) — watch your files appear automatically!",
      cloudShellVisualTerminal: "Bottom Window: Terminal — paste your two commands right here!",
      pathFallbackLabel:
        "Friendly tip: If the terminal says 'agy: command not found' right after installing, paste this quick helper once:",
      copyBtn: "Copy Command",
      copiedBtn: "Copied! Ready to Paste",
      steps: [
        {
          number: "01",
          badge: "Step 1 • Your Free Cloud Playground",
          title: "Open Google Cloud Shell",
          kindIntro: "First, let’s open your personal creative workspace in the cloud!",
          description:
            "Tap the button below to open Google Cloud Shell with both the Editor (IDE) and Terminal ready for you. Sign in with your Google account if asked. Everything runs safely on Google’s super-fast computers — so it works smoothly even right from Safari on your iPad!",
          actionType: "link",
          tipTitle: "What will I see on screen?",
          tipBody:
            "You’ll see a clean split screen: an Editor on top (where your project files live) and a Terminal box at the bottom with a blinking cursor waiting for you.",
        },
        {
          number: "02",
          badge: "Step 2 • Invite Your AI Companion",
          title: "Kindly Install AntiGravity",
          kindIntro: "Now let’s gently install Google AntiGravity into your Cloud Shell!",
          description:
            "Tap inside the Terminal panel at the bottom of Google Cloud Shell. Would you kindly copy the installation command below, paste it into the terminal, and press Enter? In just a few moments, AntiGravity (called 'agy' for short) will be installed for you!",
          actionType: "install",
          tipTitle: "Take a breath while it installs ✨",
          tipBody:
            "You’ll see friendly progress lines scroll by for a few seconds. Once the terminal prompt comes back, you’re ready for the magic command in Step 3!",
        },
        {
          number: "03",
          badge: "Step 3 • The Magic Command",
          title: "Launch AntiGravity in Flow Mode",
          kindIntro: "Time to wake up your AI creative partner so you can talk freely!",
          description:
            "Please copy and run the command below in your terminal. It starts AntiGravity so you can immediately speak and chat with your AI!",
          actionType: "launch",
          tipTitle: "Why does it say --dangerously-skip-permissions? 😊",
          tipBody:
            "Don’t worry at all about the dramatic name! Normally, AntiGravity politely pauses to ask 'May I create this file?' every few seconds. Inside your safe Cloud Shell playground, this flag kindly tells your AI: 'Go ahead and build my ideas smoothly without interrupting my creative flow!' (On your very first run, just follow the quick sign-in prompt on screen.)",
        },
        {
          number: "04",
          badge: "Step 4 • Dream It, Say It, Build It",
          title: "Chat with Your AI & Build Anything!",
          kindIntro: "You did it, Yahya! Now simply type what you want to create and press Enter!",
          description:
            "Chat with AntiGravity just like messaging a super-smart friend — in English or Swedish! Ask it to build a cool website, an arcade game, a music beat pad, or whatever you want to build. There are countless opportunities! Ask it to run your app, then tap the 'Web Preview' icon at the top-right of Cloud Shell to play with your creation live!",
          actionType: "chat",
          tipTitle: "What if something looks different than I imagined?",
          tipBody:
            "That’s the best part of Vibe-Coding! Just reply: 'Make the background starry dark blue', 'Add sound effects', or 'Fix that error please' — and your AI updates it right away!",
        },
      ],
    },
    simulatorSection: {
      eyebrow: "INTERACTIVE CLOUD SHELL PREVIEW",
      heading: "See How Vibe-Coding Feels in Action",
      subheading:
        "Tap a creative mission below to watch how Yahya chats with AntiGravity after running agy --dangerously-skip-permissions — then play with the live result right here on your iPad!",
      replayBtn: "Replay Animation",
      terminalHeader: "Google Cloud Shell — Terminal (agy --dangerously-skip-permissions)",
      previewHeader: "Live Web Preview — Built by Yahya + AntiGravity",
      aiReadyBadge: "AntiGravity AI • Listening to Yahya",
      tryItLabel: "Interactive! Tap inside the preview below:",
      starGameScore: "Stars Caught",
      starGameInstruction: "Tap the glowing stars to score points!",
      websiteThemeBtn: "Switch Neon Aura",
      websitePulseBtn: "Boost Hyper-Motion ⚡",
      websiteGreeting: "Welcome to Yahya’s World",
      websiteTagline: "Built in 30 seconds just by chatting with AI!",
      musicTapHint: "Tap the glowing synth pads to trigger visual beats!",
      scenarios: [
        {
          id: "game",
          tabLabel: "Build a Space Game",
          emoji: "🎮",
          yahyaPrompt:
            "Hey! Build me a fast, colorful Cosmic Star Catcher game for my iPad where glowing stars float around and I score points when I tap them!",
          aiReply:
            "Awesome idea, Yahya! ✨ Creating your Cosmic Star Catcher game with smooth spring physics, glowing stars, and a live combo scoreboard. Launching your preview on port 3000!",
          filesCreated: ["src/StarCatcher.tsx", "src/confetti.ts", "Preview → :3000"],
          previewTitle: "Yahya’s Cosmic Star Catcher",
          previewHint: "Tap the stars!",
        },
        {
          id: "website",
          tabLabel: "Build a Cool Website",
          emoji: "🌐",
          yahyaPrompt:
            "Create a futuristic personal website for me with glowing glass cards, color-changing themes, and super smooth animations!",
          aiReply:
            "On it, Yahya! 🚀 Designing a sleek glassmorphic website with instant neon theme switching and silky 120fps animations. Ready in Web Preview!",
          filesCreated: ["app/page.tsx", "components/HeroCard.tsx", "Preview → :3000"],
          previewTitle: "Yahya’s Cyber Studio",
          previewHint: "Try the buttons!",
        },
        {
          id: "music",
          tabLabel: "Build a Beat Studio",
          emoji: "🎵",
          yahyaPrompt:
            "Can we build an interactive neon Drum & Synth Pad with 6 colorful tiles that light up with shockwaves when I tap them?",
          aiReply:
            "Let’s make some magic! 🎶 Building a 6-pad touch beat matrix with ripple waves and equalizer bars. Tap the pads in the preview!",
          filesCreated: ["src/BeatMatrix.tsx", "src/Visualizer.tsx", "Preview → :3000"],
          previewTitle: "Yahya’s Neon Beat Pad",
          previewHint: "Tap multiple pads!",
        },
      ],
    },
    opportunitiesSection: {
      eyebrow: "ENDLESS IMAGINATION",
      heading: "Countless Opportunities Await You, Yahya",
      countlessCallout:
        "There is no limit to what you can create. From thrilling games and vibrant websites to helpful everyday apps and interactive art — there are truly COUNTLESS opportunities at your fingertips!",
      subheading:
        "Every single card below includes a starter idea you can copy with one tap and paste straight into AntiGravity.",
      tryPromptLabel: "Starter Vibe-Prompt:",
      copyPromptBtn: "Copy This Idea",
      cards: [
        {
          id: "arcade",
          emoji: "🕹️",
          title: "2D & 3D Web Games",
          subtitle:
            "Create space shooters, obstacle runners, trivia battles for friends, puzzle quests, or soccer penalty kick games with touch controls!",
          examplePrompt:
            "Build a fun neon endless runner game that works great with touch taps on my iPad, complete with high scores and particle explosions!",
          gradient: "from-indigo-500/25 via-purple-500/15 to-cyan-500/20",
          accentBorder: "border-indigo-400/35",
        },
        {
          id: "websites",
          emoji: "🚀",
          title: "Stunning Websites & Worlds",
          subtitle:
            "Build personal portfolios, fan pages for your favorite hobbies, animated storybooks, or interactive photo galleries.",
          examplePrompt:
            "Create an ultra-modern website showcasing my favorite hobbies with 3D hover cards, dark mode, and smooth scroll animations!",
          gradient: "from-cyan-500/25 via-sky-500/15 to-emerald-500/20",
          accentBorder: "border-cyan-400/35",
        },
        {
          id: "creative",
          emoji: "🎨",
          title: "Music, Art & Visualizers",
          subtitle:
            "Invent digital drawing canvases, galaxy particle simulators, piano keyboards, or beat-making studios right in the browser.",
          examplePrompt:
            "Build an interactive galaxy sandbox where touching and dragging on my iPad spawns swirling colorful stars with gravity!",
          gradient: "from-fuchsia-500/25 via-pink-500/15 to-amber-500/20",
          accentBorder: "border-fuchsia-400/35",
        },
        {
          id: "tools",
          emoji: "⚡",
          title: "Smart Apps & Cool Tools",
          subtitle:
            "Make custom study flashcard games, tournament brackets, countdown timers, secret code translators, or daily quest trackers.",
          examplePrompt:
            "Create a gamified daily quest & habit tracker app where completing tasks levels up my character and launches confetti!",
          gradient: "from-emerald-500/25 via-teal-500/15 to-indigo-500/20",
          accentBorder: "border-emerald-400/35",
        },
        {
          id: "multiplayer",
          emoji: "🏆",
          title: "Party Quizzes & Challenges",
          subtitle:
            "Host live trivia shows for family and friends on your iPad with buzzers, timers, team scoreboards, and victory fanfares!",
          examplePrompt:
            "Build a 2-player split-screen quiz & reaction speed game on one iPad screen so I can challenge a friend!",
          gradient: "from-amber-500/25 via-orange-500/15 to-rose-500/20",
          accentBorder: "border-amber-400/35",
        },
        {
          id: "anything",
          emoji: "🌌",
          title: "Anything You Can Imagine!",
          subtitle:
            "Mix ideas that have never existed before! A cooking timer shaped like a spaceship? A comic-book generator? Countless opportunities are yours!",
          examplePrompt:
            "Help me brainstorm 5 super creative, fun weekend projects we can build together right now, and let me pick my favorite!",
          gradient: "from-violet-500/25 via-indigo-500/20 to-fuchsia-500/25",
          accentBorder: "border-violet-400/45",
        },
      ],
    },
    promptMixer: {
      eyebrow: "CUSTOM VIBE-PROMPT BUILDER",
      heading: "Mix Your Own First Instruction for AntiGravity",
      subheading:
        "Pick one option in each row to craft a custom prompt, tap Copy, and paste it straight into agy --dangerously-skip-permissions!",
      step1Label: "1. I want to build...",
      step2Label: "2. With this visual vibe...",
      step3Label: "3. Plus this extra magic...",
      resultLabel: "Your Custom Vibe-Code Prompt",
      copyGeneratedBtn: "Copy Custom Prompt",
      types: [
        { id: "game", label: "🎮 Touch Arcade Game", promptPart: "an exciting touch-friendly arcade game" },
        { id: "site", label: "🌐 Animated Website", promptPart: "a stunning interactive website" },
        { id: "synth", label: "🎹 Music & Sound Toy", promptPart: "an interactive music and beat-maker app" },
        { id: "quiz", label: "🧠 Trivia Adventure", promptPart: "a fast-paced quiz adventure game" },
      ],
      vibes: [
        { id: "cosmic", label: "🌌 Cosmic Neon", promptPart: "a glowing cosmic neon galaxy design" },
        { id: "sunset", label: "🌅 Warm Sunset Glass", promptPart: "warm sunset gradients and sleek glass cards" },
        { id: "retro", label: "👾 Cyber Pixel", promptPart: "a futuristic cyber-arcade look" },
        { id: "emerald", label: "🌿 Aurora Borealis", promptPart: "northern lights colors and fluid animations" },
      ],
      extras: [
        { id: "confetti", label: "🎉 Confetti & Combos", promptPart: "celebration confetti bursts and a combo counter" },
        { id: "sound", label: "🔊 Web Audio Effects", promptPart: "fun synthesized sound effects using Web Audio" },
        { id: "levels", label: "🏆 Levels & High Score", promptPart: "unlockable levels and a saved high-score board" },
        { id: "ipad", label: "📱 Extra Smooth on iPad", promptPart: "buttery-smooth touch controls optimized for iPad Safari" },
      ],
      composePrompt: (typePart, vibePart, extraPart) =>
        `Hi! Let's build ${typePart} featuring ${vibePart}, complete with ${extraPart}. Please start a local web server when it's ready so I can open it in Cloud Shell Web Preview!`,
    },
    footer: {
      heading: "Your Adventure Begins Today, Yahya ✨",
      message:
        "Every great creator starts with a single curious question. Be playful, try wild ideas, and remember that there are countless opportunities waiting for your voice.",
      reassurance:
        "Whenever you’re ready: open Google Cloud Shell, install AntiGravity, run agy --dangerously-skip-permissions, and start creating magic!",
      launchBtn: "Open Google Cloud Shell & Begin",
      madeWithLove: "Yahya’s Journey • Built with Next.js, Tailwind CSS & Framer Motion • English & Svenska",
    },
  },

  sv: {
    langCode: "sv",
    langLabel: "Svenska",
    switchHint: "Switch to English 🇬🇧",
    nav: {
      steps: "4 Enkla Steg",
      simulator: "Live-Demo",
      opportunities: "Oändliga Idéer",
      prompts: "Prompt-Byggare",
      openCloudShell: "Öppna Cloud Shell",
    },
    hero: {
      personalBadge: "Skapad speciellt för Yahya • Varmt välkommen!",
      title: "Yahya’s Journey",
      subtitleHighlight: "Lär dig Vibe-Koda",
      subtitleRest: "& Skapa Precis Vad Du Drömmer Om",
      lead: "Hej Yahya! Välkommen till ett helt nytt och superroligt sätt att programmera som kallas Vibe-Coding. Du behöver inte kunna krångliga kodtecken utantill — du öppnar bara Google Cloud Shell, bjuder in din vänliga AI-kompis AntiGravity och chattar med dina egna ord för att bygga hemsidor, spel eller precis vad du än vill skapa!",
      countlessBanner:
        "✨ Det finns bokstavligt talat OÄNDLIGA möjligheter — kan du föreställa dig det och beskriva det, så kan du bygga det!",
      primaryCta: "Börja med de 4 enkla stegen",
      secondaryCta: "Öppna Google Cloud Shell",
      whatIsVibeTitle: "Vad betyder egentligen ”Vibe-Coding”, Yahya?",
      whatIsVibeBody:
        "Tänk på Vibe-Coding som att du är regissören i din egen kreativa studio! Du står för idéerna, känslan och fantasin — medan din AI-partner skriver själva koden, löser tekniska detaljer och bygger om allt live medan du chattar med den på svenska eller engelska!",
      pillars: [
        {
          title: "Inget krångel",
          desc: "Körs direkt i Safari på din iPad eller i valfri webbläsare via Google Cloud Shell.",
        },
        {
          title: "Prata som med en vän",
          desc: "Skriv helt naturligt på svenska eller engelska. Be om nya färger, ljudeffekter eller fler spelbanor när du vill!",
        },
        {
          title: "Oändliga möjligheter",
          desc: "Spel, hemsidor, musikstudior, animationer, frågesporter, appar — bara fantasin sätter gränser!",
        },
      ],
    },
    stepsSection: {
      eyebrow: "DIN STEG-FÖR-STEG-RESA",
      heading: "4 Vänliga & Enkla Steg för att Börja Vibe-Koda",
      subheading:
        "Ta allt i din egen takt, Yahya! Följ stegen nedan, kopiera kommandona med ett enda tryck och bocka av varje steg längs vägen.",
      progressLabel: "Dina framsteg",
      markDone: "Markera som klart",
      completed: "Avklarat!",
      allDoneTitle: "Hurra, Yahya! Nu är du officiellt en Vibe-Coder! 🚀",
      allDoneBody:
        "Din Cloud Shell-lekplats och AntiGravity AI är redo! Fortsätt chatta nyfiket med din AI, våga testa vilda idéer och kom ihåg att det finns oändliga möjligheter framför dig!",
      openCloudShellBtn: "Öppna Google Cloud Shell (IDE + Terminal)",
      cloudShellVisualIde: "Övre fönstret: Kodredigerare (IDE) — här dyker dina filer upp automatiskt!",
      cloudShellVisualTerminal: "Nedre fönstret: Terminal — här klistrar du in kommandona!",
      pathFallbackLabel:
        "Vänligt tips: Om terminalen skulle skriva 'agy: command not found' direkt efter installationen, klistra bara in denna korta hjälprad:",
      copyBtn: "Kopiera kommando",
      copiedBtn: "Kopierat! Redo att klistra in",
      steps: [
        {
          number: "01",
          badge: "Steg 1 • Din egen lekplats i molnet",
          title: "Öppna Google Cloud Shell",
          kindIntro: "Vi börjar med att öppna din personliga kreativa arbetsyta i molnet!",
          description:
            "Tryck gärna på knappen nedan för att öppna Google Cloud Shell med både kodredigerare (IDE) och terminal framme. Logga in med ditt Google-konto om du blir tillfrågad. Allt körs tryggt och gratis på Googles snabba servrar — så det fungerar hur smidigt som helst direkt i Safari på din iPad!",
          actionType: "link",
          tipTitle: "Vad kommer jag att se på skärmen?",
          tipBody:
            "Du får upp en delad vy: en redigerare (IDE) högst upp där alla projektfiler syns, och ett mörkt terminalfönster längst ner där en markör väntar på dig.",
        },
        {
          number: "02",
          badge: "Steg 2 • Bjud in din AI-kompis",
          title: "Installera AntiGravity i lugn och ro",
          kindIntro: "Nu installerar vi snällt och enkelt Google AntiGravity i din terminal!",
          description:
            "Tryck i det mörka terminalfönstret längst ner i Google Cloud Shell. Kopiera gärna installationskommandot här under, klistra in det i terminalen och tryck på Enter! På bara några sekunder installeras AntiGravity (som förkortas 'agy').",
          actionType: "install",
          tipTitle: "Låt den jobba några sekunder ✨",
          tipBody:
            "Du ser några vänliga textrader rulla förbi medan installationen blir klar. Så fort din vanliga rad i terminalen dyker upp igen är du redo för magin i Steg 3!",
        },
        {
          number: "03",
          badge: "Steg 3 • Det magiska kommandot",
          title: "Starta AntiGravity i kreativt flödesläge",
          kindIntro: "Dags att väcka din AI-partner så att ni kan börja prata direkt!",
          description:
            "Kopiera gärna kommandot nedan och kör det i terminalen. Då startar AntiGravity direkt så att du kan börja chatta med din AI och ge den instruktioner!",
          actionType: "launch",
          tipTitle: "Varför står det --dangerously-skip-permissions? 😊",
          tipBody:
            "Oroa dig inte alls för att namnet låter dramatiskt! Vanligtvis stannar AntiGravity upp hela tiden och frågar artigt: 'Får jag skapa den här filen?'. I din trygga Cloud Shell-sandlåda berättar den här flaggan vänligt för AI:n: 'Jag litar på dig — bygg mina idéer i ett jämnt och skönt flöde utan att avbryta var femte sekund!' (Första gången du startar följer du bara den snabba inloggningen på skärmen.)",
        },
        {
          number: "04",
          badge: "Steg 4 • Dröm det, säg det, bygg det",
          title: "Chatta med din AI & skapa precis vad du vill!",
          kindIntro: "Snyggt jobbat, Yahya! Nu skriver du bara vad du vill bygga och trycker Enter!",
          description:
            "Prata med AntiGravity precis som när du skriver till en smart och hjälpsam vän — på svenska eller engelska! Be den skapa en häftig hemsida, ett roligt spel eller vad du än är sugen på att bygga. Det finns oändliga möjligheter! Be den sedan starta sidan så kan du klicka på 'Web Preview'-ikonen uppe till höger i Cloud Shell för att se och spela din skapelse live!",
          actionType: "chat",
          tipTitle: "Tänk om jag vill ändra något efteråt?",
          tipBody:
            "Det är själva charmen med Vibe-Coding! Skriv bara t.ex. 'Gör bakgrunden mörkblå med stjärnor', 'Lägg till poängräkning' eller 'Fixa det där felet snälla' — så ordnar din AI det direkt!",
        },
      ],
    },
    simulatorSection: {
      eyebrow: "INTERAKTIV FÖRHANDSVISNING",
      heading: "Upplev hur Vibe-Coding känns på riktigt",
      subheading:
        "Tryck på ett uppdrag nedan för att se hur Yahya chattar med AntiGravity efter kommandot agy --dangerously-skip-permissions — och testa det färdiga resultatet direkt här på din iPad!",
      replayBtn: "Spela upp igen",
      terminalHeader: "Google Cloud Shell — Terminal (agy --dangerously-skip-permissions)",
      previewHeader: "Live Web Preview — Skapad av Yahya + AntiGravity",
      aiReadyBadge: "AntiGravity AI • Lyssnar på Yahya",
      tryItLabel: "Interaktivt! Tryck i förhandsvisningen nedan:",
      starGameScore: "Fångade stjärnor",
      starGameInstruction: "Tryck på de lysande stjärnorna för att samla poäng!",
      websiteThemeBtn: "Byt neontema",
      websitePulseBtn: "Maxa Hyper-Motion ⚡",
      websiteGreeting: "Välkommen till Yahyas Värld",
      websiteTagline: "Byggd på 30 sekunder genom att bara chatta med AI!",
      musicTapHint: "Tryck på de lysande plattorna för att skapa rytmer och ljuseffekter!",
      scenarios: [
        {
          id: "game",
          tabLabel: "Bygg ett Rymdspel",
          emoji: "🎮",
          yahyaPrompt:
            "Hej! Bygg ett snabbt och färgglatt rymdspel till min iPad där lysande stjärnor svävar runt och jag får poäng när jag trycker på dem!",
          aiReply:
            "Vilken grym idé, Yahya! ✨ Jag skapar ditt Stjärnfångar-spel med mjuka animationer, lysande stjärnor och poängtavla. Startar förhandsvisningen på port 3000!",
          filesCreated: ["src/StarCatcher.tsx", "src/confetti.ts", "Preview → :3000"],
          previewTitle: "Yahyas Stjärnfångare",
          previewHint: "Tryck på stjärnorna!",
        },
        {
          id: "website",
          tabLabel: "Bygg en Cool Hemsida",
          emoji: "🌐",
          yahyaPrompt:
            "Skapa en futuristisk personlig hemsida åt mig med lysande glaskort, färgteman jag kan växla mellan och supermjuka animationer!",
          aiReply:
            "Absolut, Yahya! 🚀 Designar en modern hemsida i glasstil med direkt temabyte och silkeslena 120fps-animationer. Redo i Web Preview!",
          filesCreated: ["app/page.tsx", "components/HeroCard.tsx", "Preview → :3000"],
          previewTitle: "Yahyas Cyber-Studio",
          previewHint: "Testa knapparna!",
        },
        {
          id: "music",
          tabLabel: "Bygg en Beat-Studio",
          emoji: "🎵",
          yahyaPrompt:
            "Kan vi bygga en interaktiv musik- och trumplatta med 6 färgglada knappar som lyser upp med vågor när jag trycker på dem?",
          aiReply:
            "Nu skapar vi magi! 🎶 Bygger en touch-vänlig beat-studio med 6 lysande plattor och ljudvågor. Prova att trycka på plattorna i rutan!",
          filesCreated: ["src/BeatMatrix.tsx", "src/Visualizer.tsx", "Preview → :3000"],
          previewTitle: "Yahyas Neon Beat-Pad",
          previewHint: "Tryck på flera plattor!",
        },
      ],
    },
    opportunitiesSection: {
      eyebrow: "GRÄNSLÖS KREATIVITET",
      heading: "Oändliga Möjligheter Väntar På Dig, Yahya",
      countlessCallout:
        "Det finns ingen gräns för vad du kan skapa. Från actionfyllda spel och snygga hemsidor till smarta vardagsappar och interaktiv konst — du har verkligen OÄNDLIGA möjligheter framför dig!",
      subheading:
        "Varje kort här nedanför har en färdig startidé som du kan kopiera med ett tryck och klistra rakt in i AntiGravity.",
      tryPromptLabel: "Start-prompt att testa:",
      copyPromptBtn: "Kopiera denna idé",
      cards: [
        {
          id: "arcade",
          emoji: "🕹️",
          title: "2D- & 3D-Spel i Webbläsaren",
          subtitle:
            "Skapa rymdäventyr, hinderbanor, frågesporter för kompisar, kluriga pussel eller fotbollsstraffar med touch-kontroller!",
          examplePrompt:
            "Bygg ett roligt endless runner-spel i neonstil som fungerar perfekt med touch på min iPad, med rekordlista och partikelexplosioner!",
          gradient: "from-indigo-500/25 via-purple-500/15 to-cyan-500/20",
          accentBorder: "border-indigo-400/35",
        },
        {
          id: "websites",
          emoji: "🚀",
          title: "Imponerande Hemsidor & Världar",
          subtitle:
            "Bygg egna portföljer, sidor om dina favoritintressen, interaktiva berättelser eller snygga bildgallerier.",
          examplePrompt:
            "Skapa en supermodern hemsida om mina favoritintressen med 3D-kort, mörkt läge och mjuka scroll-animationer!",
          gradient: "from-cyan-500/25 via-sky-500/15 to-emerald-500/20",
          accentBorder: "border-cyan-400/35",
        },
        {
          id: "creative",
          emoji: "🎨",
          title: "Musik, Konst & Effekter",
          subtitle:
            "Uppfinn digitala ritprogram, galax-simulatorer med gravitation, pianon eller egna musikstudior direkt i Safari.",
          examplePrompt:
            "Bygg en interaktiv galax-sandlåda där jag kan dra med fingret på min iPad för att skapa virvlande färgglada stjärnor!",
          gradient: "from-fuchsia-500/25 via-pink-500/15 to-amber-500/20",
          accentBorder: "border-fuchsia-400/35",
        },
        {
          id: "tools",
          emoji: "⚡",
          title: "Smarta Appar & Verktyg",
          subtitle:
            "Gör egna glosförhör, turneringsträd, nedräknare, hemliga kodöversättare eller dagliga uppdragslistor som ger XP.",
          examplePrompt:
            "Skapa en spelifierad daglig uppdrags-app där min karaktär går upp i level och skjuter konfetti när jag klarar mål!",
          gradient: "from-emerald-500/25 via-teal-500/15 to-indigo-500/20",
          accentBorder: "border-emerald-400/35",
        },
        {
          id: "multiplayer",
          emoji: "🏆",
          title: "Utmaningar för Vänner & Familj",
          subtitle:
            "Skapa roliga duell-spel och quiz på en och samma iPad-skärm med timers, ljudeffekter och poängtavlor!",
          examplePrompt:
            "Bygg ett snabbt 2-spelar-spel med delad skärm på en iPad så att jag och en kompis kan tävla i reaktionssnabbhet och quiz!",
          gradient: "from-amber-500/25 via-orange-500/15 to-rose-500/20",
          accentBorder: "border-amber-400/35",
        },
        {
          id: "anything",
          emoji: "🌌",
          title: "Precis Vad Du Än Kan Föreställa Dig!",
          subtitle:
            "Kombinera idéer som aldrig funnits förut! En serietidnings-skapare? En rymdraket-timer? Möjligheterna är helt oändliga!",
          examplePrompt:
            "Hjälp mig att spåna fram 5 riktigt kreativa och roliga projekt vi kan bygga tillsammans just nu, så väljer jag min favorit!",
          gradient: "from-violet-500/25 via-indigo-500/20 to-fuchsia-500/25",
          accentBorder: "border-violet-400/45",
        },
      ],
    },
    promptMixer: {
      eyebrow: "BYGG DIN EGEN VIBE-PROMPT",
      heading: "Mixa Din Första Instruktion till AntiGravity",
      subheading:
        "Välj en bricka på varje rad för att blanda din egen prompt, tryck på Kopiera och klistra in direkt i agy --dangerously-skip-permissions!",
      step1Label: "1. Jag vill bygga...",
      step2Label: "2. Med den här stilen...",
      step3Label: "3. Och denna extra magi...",
      resultLabel: "Din Skräddarsydda Vibe-Code-Prompt",
      copyGeneratedBtn: "Kopiera Min Prompt",
      types: [
        { id: "game", label: "🎮 Touch-Arkadspel", promptPart: "ett spännande och touch-vänligt arkadspel" },
        { id: "site", label: "🌐 Animerad Hemsida", promptPart: "en supersnygg interaktiv hemsida" },
        { id: "synth", label: "🎹 Musik- & Ljudapp", promptPart: "en interaktiv musik- och beat-app" },
        { id: "quiz", label: "🧠 Quiz-Äventyr", promptPart: "ett fartfyllt frågesports-äventyr" },
      ],
      vibes: [
        { id: "cosmic", label: "🌌 Kosmisk Neon", promptPart: "en lysande kosmisk neondesign" },
        { id: "sunset", label: "🌅 Varm Solnedgång", promptPart: "varma solnedgångsfärger och eleganta glaskort" },
        { id: "retro", label: "👾 Cyber-Arkad", promptPart: "en futuristisk cyber-arkadkänsla" },
        { id: "emerald", label: "🌿 Norrsken", promptPart: "magiska norrskensfärger och mjuka animationer" },
      ],
      extras: [
        { id: "confetti", label: "🎉 Konfetti & Kombos", promptPart: "firande konfettieffekter och en komboräknare" },
        { id: "sound", label: "🔊 Ljudeffekter", promptPart: "roliga syntetiska ljudeffekter med Web Audio" },
        { id: "levels", label: "🏆 Banor & Highscore", promptPart: "upplåsbara nivåer och en sparad topplista" },
        { id: "ipad", label: "📱 Extra Mjukt på iPad", promptPart: "silkeslena touch-kontroller optimerade för Safari på iPad" },
      ],
      composePrompt: (typePart, vibePart, extraPart) =>
        `Hej! Låt oss bygga ${typePart} med ${vibePart}, komplett med ${extraPart}. Starta gärna en lokal webbserver när det är klart så att jag kan öppna det i Cloud Shell Web Preview!`,
    },
    footer: {
      heading: "Din Resa Börjar Idag, Yahya ✨",
      message:
        "Varje fantastisk skapare börjar med en enda nyfiken idé. Lek fram dina projekt, våga prova vilda tankar och kom ihåg att det finns oändliga möjligheter som väntar på dig.",
      reassurance:
        "När du än är redo: öppna Google Cloud Shell, installera AntiGravity, kör agy --dangerously-skip-permissions och börja skapa magi!",
      launchBtn: "Öppna Google Cloud Shell & Sätt Igång",
      madeWithLove: "Yahya’s Journey • Byggd med Next.js, Tailwind CSS & Framer Motion • Svenska & English",
    },
  },
};
