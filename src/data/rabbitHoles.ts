export type RabbitStep = {
  question: string;
  hook: string;
  explanation: string;
  finding: string;
  nextQuestion?: string;
  source: string;
  sourceUrl: string;
};

export type RabbitHole = {
  id: string;
  title: string;
  category: string;
  symbol: string;
  description: string;
  steps: RabbitStep[];
};

export const rabbitHoles: RabbitHole[] = [
  {
    id: "cosmic-strangeness",
    title: "The Universe Is Weirder Than You Think",
    category: "COSMOS",
    symbol: "✳",
    description:
      "From ancient starlight to a universe that refuses to stand still.",

    steps: [
      {
        question: "Are you looking into the past every night?",
        hook: "The night sky is a natural time machine.",
        explanation:
          "Light travels incredibly fast, but it still takes time to reach us. Sunlight takes about eight minutes to reach Earth. Light from distant stars can take years or even millions of years.",
        finding:
          "Looking far away in space also means looking backward in time.",
        nextQuestion:
          "If light carries information, can it escape everything?",
        source: "NASA — Universe",
        sourceUrl: "https://science.nasa.gov/universe/",
      },
      {
        question: "Can something trap even light?",
        hook: "Black holes challenge our everyday understanding of space.",
        explanation:
          "A black hole is a region where gravity is so strong that light cannot escape from inside its event horizon. Scientists can study black holes by observing their surroundings.",
        finding:
          "Invisible objects can reveal themselves through their effects.",
        nextQuestion:
          "Does extreme gravity change the experience of time?",
        source: "NASA — Black Holes",
        sourceUrl:
          "https://science.nasa.gov/universe/black-holes/",
      },
      {
        question: "Can gravity change time itself?",
        hook: "Time does not pass at exactly the same rate everywhere.",
        explanation:
          "Einstein's general relativity predicts that clocks closer to a massive object run more slowly relative to clocks farther away. This effect is called gravitational time dilation.",
        finding:
          "Space, time and gravity are deeply connected.",
        nextQuestion:
          "Could an entire universe change over time?",
        source: "Einstein Online",
        sourceUrl: "https://www.einstein-online.info/en/",
      },
      {
        question: "Is the universe expanding?",
        hook: "Space itself can change its scale.",
        explanation:
          "Observations show that distant galaxies are generally moving away from us. This is consistent with an expanding universe rather than an explosion from a central point in ordinary space.",
        finding:
          "The universe is dynamic, not a fixed cosmic background.",
        nextQuestion:
          "What happens if that expansion never stops?",
        source: "NASA — Expanding Universe",
        sourceUrl: "https://science.nasa.gov/universe/",
      },
      {
        question: "Does the universe have a final chapter?",
        hook: "Even the universe may have a long-term future very different from today.",
        explanation:
          "One possible scenario is continued expansion, leaving galaxies increasingly isolated and stars eventually running out of fuel. The exact distant future depends on physical processes we are still investigating.",
        finding:
          "Some of science's biggest questions remain open.",
        source: "NASA — Cosmology",
        sourceUrl: "https://science.nasa.gov/universe/",
      },
    ],
  },

  {
    id: "brain-reality",
    title: "Is Reality Really What You See?",
    category: "MIND & BRAIN",
    symbol: "◎",
    description:
      "Your brain doesn't simply record the world. It interprets it.",

    steps: [
      {
        question: "Do you see with your eyes or your brain?",
        hook: "Your eyes collect signals. Your brain builds an experience.",
        explanation:
          "Light reaches the retina and is converted into electrical signals. The brain processes those signals alongside context, attention and previous experience to create visual perception.",
        finding:
          "Vision is an active biological process.",
        nextQuestion:
          "Can your brain create a convincing image from incomplete information?",
        source: "National Eye Institute",
        sourceUrl: "https://www.nei.nih.gov/",
      },
      {
        question: "Why do optical illusions work?",
        hook: "Your brain makes assumptions that are usually useful.",
        explanation:
          "The visual system uses context, contrast and learned patterns to interpret information. Under certain conditions, these mechanisms can produce surprising differences between physical measurements and perception.",
        finding:
          "Perception is an interpretation, not a perfect measurement.",
        nextQuestion:
          "Does your brain also fill gaps in your memories?",
        source: "Britannica — Optical Illusion",
        sourceUrl:
          "https://www.britannica.com/science/optical-illusion",
      },
      {
        question: "Can memories change every time you recall them?",
        hook: "Remembering is not the same as replaying a video.",
        explanation:
          "Memory is reconstructive. When recalling an experience, people may combine stored information with later knowledge and context. Details can become distorted or forgotten.",
        finding:
          "Feeling certain about a memory does not guarantee accuracy.",
        nextQuestion:
          "If memories change, what about the way you imagine your future?",
        source: "APA — Memory",
        sourceUrl: "https://www.apa.org/topics/memory",
      },
      {
        question: "Does your brain use the past to imagine the future?",
        hook: "Imagination and memory share some cognitive processes.",
        explanation:
          "Research suggests that remembering past experiences and imagining future situations can involve overlapping brain networks. Both require assembling information into a meaningful scene.",
        finding:
          "The past helps your brain construct possible futures.",
        nextQuestion:
          "How much of your conscious experience remains unexplained?",
        source: "NIH — Brain Research",
        sourceUrl: "https://www.nih.gov/",
      },
      {
        question: "What exactly is consciousness?",
        hook: "You experience the world from the inside, but science still debates how.",
        explanation:
          "Researchers study how neural activity relates to awareness, attention and subjective experience. Several theories exist, but there is no universally accepted explanation of consciousness.",
        finding:
          "Knowing how the brain processes information is not the same as fully explaining subjective experience.",
        source: "Stanford Encyclopedia of Philosophy",
        sourceUrl:
          "https://plato.stanford.edu/entries/consciousness/",
      },
    ],
  },

  {
    id: "hidden-ocean",
    title: "The World Beneath Our World",
    category: "DEEP OCEAN",
    symbol: "≋",
    description:
      "An unfamiliar world exists beneath the surface of our own planet.",

    steps: [
      {
        question: "How much of the ocean have we really seen?",
        hook: "Most of Earth's ocean remains directly unexplored.",
        explanation:
          "Scientists use satellites, sonar, underwater vehicles and other technologies to investigate the ocean. Mapping the seafloor is different from directly observing and studying its ecosystems.",
        finding:
          "Having a map of somewhere is not the same as understanding it.",
        nextQuestion:
          "Can life exist where sunlight never reaches?",
        source: "NOAA Ocean Exploration",
        sourceUrl: "https://oceanexplorer.noaa.gov/",
      },
      {
        question: "Can life survive without sunlight?",
        hook: "Some ecosystems run on chemical energy instead.",
        explanation:
          "Near hydrothermal vents, certain microorganisms obtain energy from chemicals through a process called chemosynthesis. These microorganisms support communities of animals.",
        finding:
          "Sunlight is not the only energy source capable of supporting ecosystems.",
        nextQuestion:
          "Could similar environments exist beyond Earth?",
        source: "NOAA — Hydrothermal Vents",
        sourceUrl:
          "https://oceanexplorer.noaa.gov/",
      },
      {
        question: "Could another world contain an ocean?",
        hook: "Some moons may hide oceans beneath icy surfaces.",
        explanation:
          "Evidence suggests that Jupiter's moon Europa contains a global subsurface ocean. Saturn's moon Enceladus also shows evidence of liquid water beneath its ice.",
        finding:
          "Potentially habitable environments may exist far beyond Earth.",
        nextQuestion:
          "What would we need to find before calling something alive?",
        source: "NASA — Europa",
        sourceUrl: "https://science.nasa.gov/jupiter/moons/europa/",
      },
      {
        question: "How would scientists recognize alien life?",
        hook: "Finding water alone would not prove life exists.",
        explanation:
          "Scientists investigate possible biosignatures: features that might indicate biological activity. They must also rule out non-biological processes that could produce similar signals.",
        finding:
          "Extraordinary scientific conclusions require careful evidence.",
        nextQuestion:
          "What if life elsewhere looks completely unfamiliar?",
        source: "NASA Astrobiology",
        sourceUrl: "https://astrobiology.nasa.gov/",
      },
      {
        question: "Could life be stranger than our definition of it?",
        hook: "Our only confirmed example of life comes from Earth.",
        explanation:
          "Biologists use characteristics such as metabolism, reproduction and evolution to describe life, but defining life universally is difficult. Discovering unfamiliar biology could challenge existing definitions.",
        finding:
          "Exploring the unknown can change the questions science asks.",
        source: "NASA Astrobiology",
        sourceUrl: "https://astrobiology.nasa.gov/",
      },
    ],
  },
];
export const secretDrop: RabbitHole = {
  id: "secret-time",
  title: "The Mystery of Time",
  category: "SECRET DROP / TIME",
  symbol: "⌛",
  description:
    "Something controls every moment of your existence, yet you cannot hold it.",

  steps: [
    {
      question: "Why does time feel faster as you grow older?",
      hook: "Ten minutes can feel endless or disappear instantly.",
      explanation:
        "Our perception of time depends on attention, memory and the experiences we encounter. Familiar routines may feel shorter in retrospect because fewer distinct events stand out in memory.",
      finding:
        "Psychological time and clock time are different things.",
      nextQuestion:
        "But is time itself equally constant for everyone?",
      source: "American Psychological Association",
      sourceUrl: "https://www.apa.org/",
    },
    {
      question: "Does time pass differently in space?",
      hook: "Two perfectly functioning clocks can disagree.",
      explanation:
        "Relativity explains that motion and gravity can affect the rate at which clocks measure elapsed time. Satellite navigation systems must account for relativistic effects.",
      finding:
        "Time is not a universal ticking clock shared identically everywhere.",
      nextQuestion:
        "If time is relative, could we travel into the future?",
      source: "Einstein Online",
      sourceUrl: "https://www.einstein-online.info/en/",
    },
    {
      question: "Are we all time travellers?",
      hook: "In a physical sense, everyone moves toward the future.",
      explanation:
        "Relativistic time dilation means two observers can experience different amounts of elapsed time. Travelling into the future through time dilation is physically supported, but travelling into the past remains speculative.",
      finding:
        "The future is not experienced at exactly the same rate by everyone.",
      source: "NASA — Relativity",
      sourceUrl: "https://www.nasa.gov/",
    },
  ],
};