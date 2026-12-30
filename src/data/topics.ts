import type { Topic } from "../types/topic";

// CURIO — 660 Curiosity Topics
// 11 categories × 60 topics

const originalTopics: Topic[] = [
  {
    id: "p001",
    title: "The Spotlight Effect",
    category: "psychology",
    hook: "People may notice you far less than you think.",
    query: "spotlight effect psychology examples",
  },
  {
    id: "p002",
    title: "The Zeigarnik Effect",
    category: "psychology",
    hook: "Why do unfinished tasks keep returning to your mind?",
    query: "Zeigarnik effect unfinished tasks psychology",
  },
  {
    id: "p003",
    title: "Hedonic Adaptation",
    category: "psychology",
    hook: "Why does something exciting eventually feel ordinary?",
    query: "hedonic adaptation psychology examples",
  },

  {
    id: "t001",
    title: "Second-Order Thinking",
    category: "thinking",
    hook: "The consequences of your consequences matter too.",
    query: "second order thinking mental model examples",
  },
  {
    id: "t002",
    title: "Inversion Thinking",
    category: "thinking",
    hook: "Sometimes solving a problem backwards changes everything.",
    query: "inversion mental model problem solving",
  },
  {
    id: "t003",
    title: "Chesterton's Fence",
    category: "thinking",
    hook: "Understand why something exists before removing it.",
    query: "Chesterton fence principle examples",
  },

  {
    id: "c001",
    title: "Career Capital",
    category: "career",
    hook: "Skills can become assets that create future opportunities.",
    query: "career capital Cal Newport concept",
  },
  {
    id: "c002",
    title: "The Peter Principle",
    category: "career",
    hook: "Being excellent at one job doesn't guarantee success at the next.",
    query: "Peter principle workplace management",
  },
  {
    id: "c003",
    title: "Skill Stacking",
    category: "career",
    hook: "Ordinary skills combined can create an unusual advantage.",
    query: "skill stacking career strategy",
  },

  {
    id: "b001",
    title: "The Cold Start Problem",
    category: "business",
    hook: "Why are platforms hardest to grow when nobody uses them?",
    query: "cold start problem network effects business",
  },
  {
    id: "b002",
    title: "The Lindy Effect",
    category: "business",
    hook: "Some ideas become more likely to survive as they age.",
    query: "Lindy effect business ideas examples",
  },
  {
    id: "b003",
    title: "Willingness to Pay",
    category: "business",
    hook: "Interest in a product and willingness to pay are different.",
    query: "willingness to pay customer research business",
  },

  {
    id: "m001",
    title: "Opportunity Cost",
    category: "money",
    hook: "Every choice quietly costs you the alternatives.",
    query: "opportunity cost everyday examples economics",
  },
  {
    id: "m002",
    title: "Lifestyle Inflation",
    category: "money",
    hook: "Why can higher income fail to create more financial freedom?",
    query: "lifestyle inflation personal finance",
  },
  {
    id: "m003",
    title: "The Time Value of Money",
    category: "money",
    hook: "Why isn't money today equal to the same amount tomorrow?",
    query: "time value of money explained examples",
  },

  {
    id: "s001",
    title: "The Pratfall Effect",
    category: "communication",
    hook: "Under certain conditions, small mistakes can make competent people more relatable.",
    query: "pratfall effect social psychology",
  },
  {
    id: "s002",
    title: "The Illusion of Transparency",
    category: "communication",
    hook: "Other people cannot read your thoughts as clearly as you imagine.",
    query: "illusion of transparency psychology",
  },
  {
    id: "s003",
    title: "Conversational Narcissism",
    category: "communication",
    hook: "Notice how conversations sometimes quietly shift back to one person.",
    query: "conversational narcissism shift response",
  },

  {
    id: "l001",
    title: "The Feynman Technique",
    category: "learning",
    hook: "Explaining something simply can expose gaps in your understanding.",
    query: "Feynman technique learning method",
  },
  {
    id: "l002",
    title: "Desirable Difficulties",
    category: "learning",
    hook: "Making learning harder in the right way can improve retention.",
    query: "desirable difficulties Bjork learning",
  },
  {
    id: "l003",
    title: "The Generation Effect",
    category: "learning",
    hook: "Why might producing an answer yourself help you remember it?",
    query: "generation effect memory learning",
  },

  {
    id: "a001",
    title: "Conway's Law",
    category: "technology",
    hook: "Software architecture can reflect the structure of the team that builds it.",
    query: "Conway law software architecture examples",
  },
  {
    id: "a002",
    title: "Technical Debt",
    category: "technology",
    hook: "A shortcut today can create extra work tomorrow.",
    query: "technical debt software engineering explained",
  },
  {
    id: "a003",
    title: "The AI Alignment Problem",
    category: "technology",
    hook: "How do we ensure AI systems pursue intended goals?",
    query: "AI alignment problem introduction",
  },

  {
    id: "d001",
    title: "The OODA Loop",
    category: "strategy",
    hook: "A framework for acting when situations keep changing.",
    query: "OODA loop decision making examples",
  },
  {
    id: "d002",
    title: "Regret Minimization Framework",
    category: "strategy",
    hook: "View today's difficult choices from the perspective of your future self.",
    query: "Jeff Bezos regret minimization framework",
  },
  {
    id: "d003",
    title: "The Sunk Cost Fallacy",
    category: "strategy",
    hook: "Past investment shouldn't automatically decide your next move.",
    query: "sunk cost fallacy decision making",
  },

  {
    id: "h001",
    title: "Goodhart's Law",
    category: "systems",
    hook: "When a measure becomes a target, it can stop being useful.",
    query: "Goodhart law examples metrics",
  },
  {
    id: "h002",
    title: "The Cobra Effect",
    category: "systems",
    hook: "A well-intended solution can accidentally worsen a problem.",
    query: "cobra effect perverse incentives",
  },
  {
    id: "h003",
    title: "Jeavons Paradox",
    category: "systems",
    hook: "Greater efficiency can sometimes lead to greater total consumption.",
    query: "Jevons paradox efficiency consumption",
  },

  {
    id: "v001",
    title: "The Arrival Fallacy",
    category: "development",
    hook: "Why might reaching a major goal feel different from what you expected?",
    query: "arrival fallacy Tal Ben Shahar",
  },
  {
    id: "v002",
    title: "The Progress Principle",
    category: "development",
    hook: "Small meaningful wins can influence motivation at work.",
    query: "progress principle Teresa Amabile",
  },
  {
    id: "v003",
    title: "Identity-Based Habits",
    category: "development",
    hook: "Habits can also be viewed through the kind of person you want to become.",
    query: "identity based habits concept",
  },
];

// Each line = title | curiosity hook
// Automatically converted into a Topic object.

function createTopics(
  prefix: string,
  category: Topic["category"],
  searchContext: string,
  content: string
): Topic[] {
  return content
    .trim()
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => {
      const [title, hook] = line.split("|");

      if (!title || !hook) {
        throw new Error(
          `Invalid CURIO topic in ${category}: ${line}`
        );
      }

      return {
        id: `${prefix}${String(index + 4).padStart(3, "0")}`,
        title: title.trim(),
        category,
        hook: hook.trim(),
        query: `${title.trim()} ${searchContext} explained examples`,
      };
    });
}

// ==========================================
// 01 — MIND & PSYCHOLOGY
// ==========================================

const psychology = createTopics(
  "p",
  "psychology",
  "psychology",
  `
The Dunning-Kruger Effect|Why can knowing very little make someone feel extremely confident?
The Baader-Meinhof Phenomenon|Why does something you just discovered suddenly seem to appear everywhere?
The Bystander Effect|Why might people hesitate to help when others are nearby?
The Halo Effect|Can one positive impression influence every other judgment we make?
The Mere Exposure Effect|Why do familiar things sometimes become more attractive?
The IKEA Effect|Why do we value things more when we helped create them?
The Benjamin Franklin Effect|Why might doing someone a favor change how we feel about them?
The Pygmalion Effect|Can expectations influence how people actually perform?
The Contrast Effect|Why can the same thing feel different depending on what came before?
The Paradox of Choice|Can having too many options make us less satisfied?
The Peak-End Rule|Why do we remember intense moments and endings more than the whole experience?
The Planning Fallacy|Why do tasks often take longer than we expect?
The Doorway Effect|Why do we sometimes forget why we entered a room?
The Cocktail Party Effect|How can you hear your name across a noisy room?
The False Memory Effect|Can your brain remember something that never actually happened?
The Barnum Effect|Why do vague personality descriptions feel surprisingly personal?
The Illusory Truth Effect|Can hearing something repeatedly make it feel more believable?
The Backfire Effect|Why might some people defend a belief even when challenged by evidence?
The Availability Heuristic|Why do memorable examples influence our judgments so strongly?
The Anchoring Effect|Can the first number you see influence your later decisions?
The Framing Effect|Why can identical information produce different reactions depending on its wording?
The Endowment Effect|Why do we value something more simply because we own it?
The Negativity Bias|Why can one criticism overshadow several compliments?
The Positivity Effect|Why do some memories become more positive over time?
The Self-Serving Bias|Why do we explain success and failure differently?
The Fundamental Attribution Error|Why do we judge others by character but ourselves by circumstances?
The Actor-Observer Bias|Why do we interpret our own behavior differently from other people's?
The Confirmation Bias|Why does the brain prefer evidence that agrees with existing beliefs?
The Optimism Bias|Why do we often believe bad outcomes are less likely to happen to us?
The Hindsight Bias|Why does the past seem predictable after we already know the outcome?
The Survivorship Bias|What important information disappears when we only study successful examples?
The Normalcy Bias|Why might people underestimate an unusual situation?
The Ostrich Effect|Why do people sometimes avoid information they find uncomfortable?
The Just-World Hypothesis|Why do we want to believe everyone gets exactly what they deserve?
The Illusion of Control|Why can we feel in control of things we cannot influence?
The Hot-Hand Fallacy|Does a streak really make the next success more likely?
The Gambler's Fallacy|Why does randomness sometimes look like it owes us a pattern?
The Clustering Illusion|Why do random events often appear meaningful?
The Von Restorff Effect|Why does the unusual item in a group stand out in memory?
The Serial Position Effect|Why are the first and last items often easier to remember?
The Primacy Effect|Why can the first information we receive have lasting influence?
The Recency Effect|Why can the latest information dominate our judgment?
The Picture Superiority Effect|Why are images often easier to remember than words?
The Testing Effect|Why can remembering something strengthen memory more than rereading it?
The Google Effect|Does knowing where information is stored change what we remember?
The Misinformation Effect|Can information received later change our memory of an earlier event?
The Spacing Effect|Why can learning in separate sessions improve memory?
The Next-in-Line Effect|Why might you forget what others say when your turn is approaching?
The Tip-of-the-Tongue Phenomenon|Why can a familiar word feel so close yet remain unreachable?
The Reminiscence Bump|Why do certain periods of life produce unusually vivid memories?
The Rosy Retrospection Effect|Why can past experiences seem better than they felt at the time?
The Fading Affect Bias|Why do unpleasant emotions associated with memories often fade faster?
The Mood-Congruent Memory Effect|Why does your current mood influence which memories come to mind?
The Attentional Blink|Why can noticing one thing make you temporarily miss another?
The Invisible Gorilla Experiment|How can something obvious become invisible when attention is elsewhere?
The Rubber Hand Illusion|Can the brain temporarily accept a fake hand as part of the body?
The McGurk Effect|Can what you see change what you believe you hear?
`
);

// ==========================================
// 02 — THINKING & MENTAL MODELS
// ==========================================

const thinking = createTopics(
  "t",
  "thinking",
  "mental model critical thinking",
  `
First Principles Thinking|What happens when you rebuild an idea from its most basic truths?
Occam's Razor|Why should unnecessary assumptions make us question an explanation?
Hanlon's Razor|Why might carelessness explain behavior better than malicious intent?
The Map Is Not the Territory|Why is every representation of reality incomplete?
Circle of Competence|How do you recognize the boundaries of what you actually understand?
Probabilistic Thinking|What changes when you replace certainty with degrees of likelihood?
Bayesian Thinking|How should new evidence update what you already believe?
The Pareto Principle|Why can a small number of causes produce a large share of results?
The Law of Diminishing Returns|Why can additional effort eventually produce smaller benefits?
Marginal Thinking|Why should the next small change matter more than the total so far?
The Margin of Safety|How can extra room protect you from being wrong?
The Principle of Charity|Why should you understand the strongest version of an opposing argument?
Steelman Thinking|Can strengthening an opposing argument improve your own thinking?
The Straw Man Fallacy|Why is defeating a weaker version of an argument misleading?
The False Dichotomy|What possibilities disappear when a problem is presented as only two choices?
The Slippery Slope Fallacy|When does predicting a chain reaction become an unsupported assumption?
The No True Scotsman Fallacy|How can changing a definition protect a claim from criticism?
The Texas Sharpshooter Fallacy|Why can patterns look meaningful when we notice them after the fact?
The Narrative Fallacy|Why do neat stories sometimes hide messy reality?
The Base Rate Fallacy|Why do people ignore important background probabilities?
The Conjunction Fallacy|Why can a detailed story seem more likely than a simpler one?
The Prosecutor's Fallacy|Why is evidence probability different from the probability of guilt?
The Planning Horizon|How far ahead should a decision maker actually look?
The Outside View|What can similar situations teach you about your own future?
The Inside View|Why can detailed plans make us ignore comparable past outcomes?
The Reference Class|Which group should you compare a prediction against?
The Thought Experiment|How can an imaginary situation reveal a real principle?
Counterfactual Thinking|What can we learn by imagining what could have happened instead?
The Principle of Falsifiability|What would have to happen to prove your idea wrong?
The Burden of Proof|Who should provide evidence when a claim is made?
The Null Hypothesis|Why begin by assuming there may be no effect?
The Correlation-Causation Gap|Why can two things move together without causing each other?
Confounding Variables|What hidden factor might explain an apparent relationship?
Selection Bias|How can the way we choose evidence distort the conclusion?
The Law of Large Numbers|Why do averages often become more stable with more observations?
Regression to the Mean|Why are extreme outcomes often followed by more ordinary ones?
The Signal-to-Noise Ratio|How do you separate meaningful information from distraction?
The Black Swan|How can rare unexpected events reshape entire systems?
The Long Tail|Why can many small things collectively become more important than a few big ones?
The Power Law|Why are some distributions dominated by a tiny number of huge outcomes?
The Butterfly Effect|Can a tiny difference eventually produce an enormous change?
The Red Queen Effect|Why might constant effort be necessary just to stay in the same place?
The Matthew Effect|Why can early advantages grow into much larger differences?
The Law of Unintended Consequences|Why do actions often produce effects nobody planned?
The Law of the Instrument|Why does every problem start to resemble the tool you know best?
The Einstellung Effect|How can an old solution prevent you from seeing a better one?
The Occam's Broom Fallacy|Why do some arguments sweep inconvenient evidence out of sight?
The McNamara Fallacy|Why can relying only on measurable things hide what matters?
The Copenhagen Interpretation of Ethics|Why can intervening make someone appear more responsible than doing nothing?
The Principle of Sufficient Reason|Why do philosophers ask whether everything must have an explanation?
The Mereological Fallacy|Why is it misleading to assign properties of a whole to one of its parts?
The Composition Fallacy|Why might what is true for each part be false for the whole?
The Division Fallacy|Why might what is true for the whole be false for an individual part?
The Is-Ought Problem|Can a description of reality tell us what we should do?
The Ship of Theseus|Is an object still the same object when every part has been replaced?
The Sorites Paradox|When does a small change transform something into a different category?
The Trolley Problem|How do moral judgments change when the same outcome comes from different choices?
`
);

// ==========================================
// 03 — CAREER & PROFESSIONAL INTELLIGENCE
// ==========================================

const career = createTopics(
  "c",
  "career",
  "career workplace professional development",
  `
The Hidden Job Market|Why are some opportunities filled before they are publicly advertised?
The T-Shaped Professional|Why combine deep expertise in one area with broad knowledge of others?
The Generalist Advantage|When can knowing many different fields outperform specialization?
The Specialist Advantage|When does becoming unusually good at one thing create more value?
The Portfolio Career|Can several different roles combine into one professional identity?
The Protean Career|What happens when you define career success on your own terms?
The Boundaryless Career|Why are careers becoming less tied to a single organization?
The Career Lattice|Why is moving sideways sometimes more useful than moving upward?
The Career Plateau|What can you do when a role stops offering new challenges?
The Career Pivot|How can an existing skill become useful in a completely different field?
The Adjacent Possible in Careers|Which opportunities become available because of what you already know?
The Career Moat|What makes your professional abilities difficult to replace?
The Career Flywheel|How can small professional actions create opportunities that reinforce each other?
The Career Signaling Theory|What can employers learn from signals beyond formal qualifications?
The Degree-Skill Gap|Why does having a qualification not automatically mean having the skill?
The Experience Paradox|How do you get experience when opportunities ask for experience?
The Transferable Skills Effect|Why can experience from one field matter in another?
The Learning Curve at Work|Why does a new role often feel harder before it feels natural?
The Impostor Phenomenon|Why do capable people sometimes doubt whether they belong?
The Confidence-Competence Gap|Why can professional confidence and actual ability develop at different speeds?
The Exposure Effect at Work|How can the people who see your work influence your opportunities?
The Visibility Bias|Why is good work sometimes overlooked when nobody knows about it?
The Sponsorship Gap|How is someone advocating for you different from someone advising you?
The Mentor-Mentee Dynamic|Why can a good mentor help you see opportunities you missed?
The Weak Ties Advantage|Why can acquaintances sometimes introduce more new opportunities than close friends?
The Strength of Weak Ties|How can distant connections bridge otherwise separate networks?
The Structural Hole|What opportunities appear when you connect two unrelated groups?
The Network Broker|Why can connecting other people become a valuable professional role?
The Informational Interview|What can you learn by asking someone about their actual work?
The Job Crafting Effect|Can you reshape parts of your role without changing jobs?
The Role Ambiguity Problem|Why can unclear expectations make a job more stressful?
The Role Conflict Problem|What happens when different expectations pull you in opposite directions?
The Manager's Path|Why is management a different skill rather than simply the next level?
The Individual Contributor Path|Can you grow professionally without managing other people?
The Leadership Pipeline|Why do different levels of leadership require different abilities?
The First-Time Manager Trap|Why can the skills that earned a promotion stop being enough?
The Delegation Paradox|Why can doing everything yourself slow both you and your team down?
The Responsibility-Authority Gap|What happens when you own an outcome but cannot make decisions?
The Psychological Contract|What unwritten expectations exist between employees and organizations?
The Person-Environment Fit|Why can the same person thrive in one workplace and struggle in another?
The Culture Fit versus Culture Add|Should teams hire people who fit in or people who bring something missing?
The Employee Value Proposition|What makes someone choose one employer over another?
The Employer Brand Effect|How can a company's reputation change who wants to work there?
The Professional Reputation Flywheel|How can trust built through small actions create bigger opportunities?
The Credibility Gap|Why can what you say and what others believe differ?
The Expertise Trap|When can being known for one skill make change harder?
The Career Optionality Principle|Why might creating more future choices matter more than choosing immediately?
The Realistic Job Preview|Why can understanding a role's downsides lead to better decisions?
The Job Search Matching Problem|Why is hiring more complicated than finding the most qualified person?
The Interview Signaling Problem|What can an interview measure well and what can it miss?
The Work Sample Advantage|Why can showing a real example communicate more than describing your skills?
The Feedback-Seeking Effect|Why do some people improve faster by actively asking for feedback?
The Deliberate Practice at Work|Why is repeating a task not always the same as improving at it?
The Career Experiment|How can a small project test whether a career direction suits you?
The Professional Identity Transition|Why can changing roles also change how you see yourself?
The Career Path Dependence|How can an early choice influence options years later?
The Career Portfolio Effect|Why can varied experiences sometimes combine into unexpected professional value?
`
);
// ==========================================
// 04 — BUSINESS & ENTREPRENEURSHIP
// ==========================================

const business = createTopics(
  "b",
  "business",
  "business startup entrepreneurship",
  `
Product-Market Fit|How do you know when people genuinely need what you built?
The Minimum Viable Product|What is the smallest product that can teach you something valuable?
The Minimum Lovable Product|Why might being useful not be enough to make people return?
The Lean Startup|How can a business learn before investing heavily in an idea?
The Build-Measure-Learn Loop|Why should building be followed by measuring and learning?
The Innovator's Dilemma|Why do successful companies sometimes miss disruptive innovations?
Disruptive Innovation|How can a simpler product eventually challenge established businesses?
Sustaining Innovation|Why do existing products keep improving for existing customers?
The Jobs to Be Done Theory|What are customers actually trying to accomplish when they buy something?
The Customer Discovery Process|How can you discover problems people genuinely experience?
The Mom Test|Why can asking people whether they like your idea mislead you?
The Problem-Solution Fit|How do you know your solution matches a real problem?
The Product-Led Growth Model|Can the product itself become the main driver of growth?
The Founder-Market Fit|Why does a founder's experience sometimes matter as much as the idea?
The Network Effect|Why can a product become more valuable as more people use it?
The Marketplace Chicken-and-Egg Problem|Which side of a marketplace should you attract first?
The Two-Sided Marketplace|How can a business serve two different groups at once?
The Three-Sided Marketplace|What changes when a platform connects three distinct groups?
The Freemium Model|How can giving something away support a sustainable business?
The Subscription Model|Why do businesses prefer recurring relationships over one-time purchases?
The Razor-and-Blades Model|How can one product create demand for another?
The Bundling Strategy|Why can combining products change what customers are willing to pay?
The Unbundling Strategy|Why do new companies sometimes succeed by separating existing services?
The Rebundling Cycle|Why do separated services sometimes come back together again?
The Loss Leader Strategy|Why might a business sell something without making a profit on it?
The Long-Tail Business Model|Can selling many niche products outperform selling only popular ones?
The Platform Business Model|How does a platform create value without producing everything itself?
The Pipeline Business Model|How is a traditional value chain different from a platform?
The Aggregator Theory|How can controlling customer attention create business power?
The Switching Cost|Why might customers stay even when alternatives exist?
The Lock-In Effect|When does leaving a service become harder than joining it?
The Data Network Effect|Can a product improve simply because more people use it?
The Economies of Scale|Why can producing more reduce the average cost per item?
The Diseconomies of Scale|Why can becoming larger eventually create new inefficiencies?
The Experience Curve|Why might repeated production make a business more efficient?
The Learning Curve in Business|How does accumulated experience change the cost of doing something?
The Blue Ocean Strategy|Can a company create a new market instead of competing in an existing one?
The Red Ocean Strategy|What happens when everyone competes for the same customers?
The Business Model Canvas|How can nine building blocks explain how a company creates value?
The Value Proposition Canvas|How can you connect a customer's problem to a product's benefits?
The Unit Economics|Can a growing company still lose money on every customer?
Customer Acquisition Cost|How much does gaining one customer really cost?
Customer Lifetime Value|How can a customer's future relationship be worth more than their first purchase?
The CAC-to-LTV Relationship|Why does the balance between acquisition cost and customer value matter?
The Churn Rate|Why can losing existing customers silently destroy growth?
The Retention Curve|What can the shape of returning users tell you about a product?
The Viral Coefficient|Can existing users bring enough new users to create growth?
The Growth Loop|How can one customer's activity create the next customer?
The AARRR Pirate Metrics|How can five stages explain the journey from visitor to customer?
The North Star Metric|Which single metric best represents the value a product delivers?
The Vanishing Customer Problem|Why can people show interest but never return?
The Feature Creep Problem|Why can adding more features make a product less useful?
The Pivot versus Persevere Decision|When should a startup change direction instead of trying harder?
The Founder-Market Learning Loop|How can customer conversations reshape the founder's understanding of the market?
The Business Moat|What protects a business from being copied by competitors?
The Copycat Advantage|Can entering a market later sometimes be an advantage?
The Innovator's Solution|How can established companies respond to disruptive competitors?
`
);

// ==========================================
// 05 — MONEY & FINANCIAL INTELLIGENCE
// ==========================================

const money = createTopics(
  "m",
  "money",
  "personal finance behavioral economics",
  `
Compound Interest|How can growth itself begin generating more growth?
The Rule of 72|How can a simple calculation estimate how long money takes to double?
The Rule of 70|How can you quickly estimate doubling time?
The Rule of 114|How can you roughly estimate when an amount might triple?
The Rule of 144|How can you estimate when an amount might quadruple?
The Power of Compounding Time|Why does the length of time matter in compounding?
The Difference Between Saving and Investing|Why do these two ways of handling money serve different purposes?
Inflation|Why can the same amount of money buy less over time?
Purchasing Power|Why is the value of money more than the number printed on it?
Real versus Nominal Returns|Why can a positive return still mean less purchasing power?
Simple versus Compound Interest|Why do two similar interest rates produce different outcomes?
The Annual Percentage Rate|What does a yearly interest rate actually represent?
The Effective Annual Rate|Why can the same stated rate produce different effective rates?
The Risk-Return Relationship|Why does uncertainty matter when comparing potential returns?
The Risk Premium|Why might people demand compensation for accepting additional uncertainty?
Diversification|Why can combining different assets reduce certain kinds of risk?
Concentration Risk|What happens when too much depends on a single outcome?
The Correlation of Assets|Why does the relationship between assets matter?
Systematic Risk|What financial risks cannot simply be removed through diversification?
Unsystematic Risk|Which risks are specific to a particular company or asset?
The Liquidity Concept|Why is an asset's value different from how quickly it can be sold?
The Liquidity Premium|Why might less accessible assets offer different expected returns?
The Emergency Fund Concept|Why can access to cash matter during unexpected events?
The Difference Between Assets and Liabilities|Why should we distinguish what is owned from what is owed?
Net Worth|What does the difference between assets and liabilities reveal?
Cash Flow|Why can someone own valuable things but still face cash problems?
Positive versus Negative Cash Flow|Why does the direction of money movement matter?
The Cash Conversion Cycle|How long does money remain tied up before returning to a business?
The Difference Between Revenue and Profit|Why is money coming in not the same as money earned?
Gross versus Net Income|Why does the amount received differ from the amount initially quoted?
Fixed versus Variable Costs|Why do some costs remain while others change with activity?
The Break-Even Point|How can you calculate the point where income covers costs?
The Contribution Margin|How much does each sale contribute toward covering fixed costs?
The Unit Cost|Why does the cost of one item matter more than total spending?
The Hidden Cost of Fees|How can small recurring charges accumulate into significant amounts?
The Psychology of Money|Why do financial decisions depend on behavior as well as numbers?
Mental Accounting|Why do people treat equal amounts of money differently depending on their source?
The Money Illusion|Why can nominal numbers hide changes in actual value?
Loss Aversion|Why can losing something feel stronger than gaining the same amount?
The Pain of Paying|Why can the method of payment change how spending feels?
The Sunk Cost Effect in Spending|Why can past spending influence a decision even when it should not?
The Scarcity Mindset|How can feeling short of resources change what people focus on?
The Abundance Mindset|How does perceiving more options change financial thinking?
The Marshmallow Experiment and Money|What does delayed gratification research actually suggest about future outcomes?
The Wealth versus Income Difference|Why is earning money not the same as accumulating wealth?
The Financial Independence Concept|What does it mean when income is less dependent on working hours?
The Time-Wealth Tradeoff|Why can a higher income come with less control over time?
The Human Capital Concept|How can knowledge and skills influence future earning opportunities?
The Financial Runway|How long can someone cover expenses without new income?
The Burn Rate|How quickly is available money being spent?
The Opportunity Cost of Time|Why can spending time on one activity cost more than its direct price?
The Price-Value Difference|Why can an expensive thing be valuable and a cheap thing costly?
The Cost of Ownership|Why can the purchase price be only the beginning of the total cost?
The Depreciation Concept|Why do many physical assets lose value over time?
The Appreciation Concept|Why can some assets increase in value?
The Budgeting Tradeoff|Why does allocating money to one purpose limit another?
The Financial Goal Horizon|Why does the time available matter when defining a financial goal?
The Difference Between Price and Worth|Why can a market price fail to capture personal usefulness?
`
);

// ==========================================
// 06 — COMMUNICATION & SOCIAL INTELLIGENCE
// ==========================================

const communication = createTopics(
  "s",
  "communication",
  "communication social psychology",
  `
Active Listening|Why is hearing words different from understanding someone?
Reflective Listening|How can repeating the meaning rather than the words improve understanding?
The Listening Gap|Why do people sometimes listen only to prepare their next response?
The Pause Effect|Why can a short silence change the direction of a conversation?
The Power of Open-Ended Questions|Why do some questions unlock much richer answers?
The Power of Follow-Up Questions|Why can the second question reveal more than the first?
The Clarification Loop|How can checking your understanding prevent an unnecessary disagreement?
The Ladder of Inference|How do we move from observations to assumptions without noticing?
The Communication Noise Problem|What can distort a message even when both people hear the same words?
The Sender-Receiver Gap|Why can a clear message in your head sound unclear to someone else?
The Context Collapse|What happens when a message reaches audiences it was not designed for?
The Curse of Knowledge|Why can knowing something make it harder to explain to a beginner?
The Audience Design Principle|How should the same message change for different listeners?
The Pyramid Principle|Why might starting with the conclusion make complex ideas easier to understand?
The Rule of Three|Why do groups of three often feel easier to remember?
The Power of Storytelling|Why can a story communicate an idea more effectively than isolated facts?
The Narrative Transportation Effect|Why can being absorbed in a story change how we receive a message?
The Concrete versus Abstract Language Gap|Why do specific examples make unfamiliar ideas easier to grasp?
The Analogical Communication Method|How can comparing two things explain an unfamiliar concept?
The Metaphor Framing Effect|Can a metaphor change how people think about a problem?
The Message Framing Effect|Why can emphasizing gains or losses change a listener's reaction?
The Foot-in-the-Door Phenomenon|Why can agreeing to a small request influence a later decision?
The Door-in-the-Face Phenomenon|Why can a smaller request feel different after a larger one?
The Reciprocity Principle|Why do people often feel a need to return a favor?
The Social Proof Principle|Why can other people's behavior influence our own choices?
The Liking Principle|Why are we often more receptive to people we find likable?
The Authority Principle|Why can a source's perceived expertise change how a message is received?
The Commitment and Consistency Principle|Why do people prefer actions that fit earlier commitments?
The Scarcity Principle|Why can limited availability change perceived value?
The Contrast Principle in Communication|Why does the order of two options affect how they feel?
The False Consensus Effect|Why do we overestimate how many people agree with us?
The Pluralistic Ignorance Phenomenon|Why can everyone privately disagree while publicly appearing to agree?
The Spiral of Silence|Why might people hide an opinion they believe is unpopular?
The Audience Effect|How can simply being watched change behavior?
The Evaluation Apprehension Effect|Why can fear of judgment affect how we speak?
The Social Facilitation Effect|Why can an audience improve some performances but hinder others?
The Social Loafing Effect|Why can individual effort become less visible in a group?
The Ringelmann Effect|Why can adding more people fail to increase total effort proportionally?
The Common Knowledge Effect|Why do groups discuss shared information more than unique information?
The Abilene Paradox|How can a group agree on something nobody actually wants?
The Group Polarization Effect|Why can group discussion push opinions toward extremes?
The Groupthink Problem|Why can the desire for agreement hide important objections?
The Devil's Advocate Role|How can deliberately questioning an idea improve a group decision?
The Disagreement without Conflict|Can two people challenge ideas while respecting each other?
The Difference Between Intent and Impact|Why can a harmless intention still produce an unwanted effect?
The Nonviolent Communication Model|How can observations and needs replace accusations?
The Feedback Sandwich Debate|Can placing criticism between compliments make feedback less clear?
The SBI Feedback Model|How can situation, behavior and impact make feedback more specific?
The Feedforward Method|Why can focusing on future behavior be more useful than revisiting mistakes?
The Psychological Safety Effect|Why do some teams make it easier to speak up?
The Bystander Silence at Work|Why might someone stay quiet even when they notice a problem?
The Difficult Conversation Framework|Why can separating facts from interpretations change a disagreement?
The Negotiation Zone|How can two people find an overlap between what they want?
The BATNA Concept|Why does knowing your alternative change a negotiation?
The Anchoring Effect in Negotiation|How can the first offer influence the rest of a conversation?
The Perspective-Taking Effect|Why can understanding another person's viewpoint improve communication?
The Empathy Accuracy Gap|How well can we actually understand what another person feels?
`
);

// ==========================================
// 07 — LEARNING & COGNITIVE SCIENCE
// ==========================================

const learning = createTopics(
  "l",
  "learning",
  "learning cognitive science education",
  `
Active Recall|Why does trying to remember teach you more than simply reviewing?
Spaced Repetition|Why should review happen just before information becomes difficult to recall?
Interleaving|Why can mixing different types of problems improve learning?
Blocked versus Mixed Practice|Why can practice that feels easier produce weaker long-term learning?
The Forgetting Curve|Why does memory fade at different rates over time?
The Ebbinghaus Memory Experiment|How did early memory research reveal patterns of forgetting?
The Retrieval Practice Effect|Why does bringing information back to mind strengthen later access?
The Elaboration Effect|How can connecting an idea to what you already know improve memory?
The Self-Explanation Effect|Why does explaining each step improve understanding?
The Worked Example Effect|Why can studying a solved problem help beginners?
The Worked Example Fading Effect|Why should guidance gradually disappear as knowledge grows?
The Expertise Reversal Effect|Why can a method useful for beginners become unnecessary for experts?
The Split-Attention Effect|Why does switching between related sources increase mental effort?
The Redundancy Effect|Can presenting the same information in too many forms hinder learning?
The Modality Effect|Why can combining spoken explanation with visuals sometimes help?
The Multimedia Learning Principle|How can words and pictures work together to explain an idea?
The Dual Coding Theory|Why might combining verbal and visual representations improve recall?
The Cognitive Load Theory|Why does limited working memory matter when learning complex material?
Intrinsic Cognitive Load|Why are some subjects naturally harder to process than others?
Extraneous Cognitive Load|How can unnecessary complexity make learning harder?
Germane Cognitive Load|How does mental effort help build useful knowledge structures?
The Chunking Technique|How can grouping information make it easier to hold in mind?
The Working Memory Bottleneck|Why can only a limited amount of information be handled at once?
The Long-Term Memory Advantage|Why can stored knowledge make complex thinking easier?
The Schema Formation Process|How does the brain organize related information into useful structures?
The Mental Model of a Subject|Why is knowing relationships between facts different from memorizing them?
The Illusion of Competence|Why can familiar material make you believe you understand it?
The Fluency Illusion|Why can easy-to-read notes create a false sense of mastery?
The Dunning-Kruger Effect in Learning|Why can beginners struggle to recognize what they do not know?
The Metacognition Concept|How can thinking about your own thinking improve learning?
The Calibration Gap|How close are your predictions of performance to actual results?
The Pretesting Effect|Why can trying questions before studying improve later learning?
The Errorful Learning Effect|Why can an incorrect attempt sometimes support later memory?
The Hypercorrection Effect|Why are some confident mistakes especially memorable after correction?
The Productive Failure Method|Can struggling with a problem before instruction improve understanding?
The Socratic Method|How can carefully chosen questions expose gaps in reasoning?
The Protégé Effect|Why can teaching someone else improve your own understanding?
The Generation versus Recognition Gap|Why is producing an answer harder than recognizing it?
The Transfer of Learning|Why can knowing something in one situation fail to help in another?
Near versus Far Transfer|Why is applying a skill to a similar problem easier than a different one?
The Context-Dependent Memory Effect|Can the environment influence what you remember?
The State-Dependent Memory Effect|Can internal states influence access to memories?
The Encoding Specificity Principle|Why does recall depend on how information was originally learned?
The Levels of Processing Theory|Why does meaningful processing often produce stronger memory?
The Mnemonic Method|How can an artificial association make information easier to retrieve?
The Method of Loci|Why can imagined locations help organize memories?
The Peg System|How can familiar cues act as hooks for new information?
The Keyword Method|How can sound and imagery help remember unfamiliar words?
The Leitner System|How can flashcards be organized according to recall performance?
The Pomodoro Technique|Why might dividing work into focused intervals change attention?
The Attention Residue Effect|Why can part of your mind remain attached to the previous task?
The Task Switching Cost|Why does changing tasks consume time even when it feels instant?
The Incubation Effect|Why can stepping away sometimes help solve a difficult problem?
The Einstellung Effect in Study|Why can a familiar solution prevent you from discovering a better one?
The Generation-Review Balance|Why does creating an answer reveal more than reading the correct one?
The Knowledge Gap Theory|Why does noticing a missing piece of information create curiosity?
The Testing versus Rereading Difference|Why do two equally familiar study methods produce different results?
`
);

// ==========================================
// 08 — TECHNOLOGY & ARTIFICIAL INTELLIGENCE
// ==========================================

const technology = createTopics(
  "a",
  "technology",
  "technology computer science artificial intelligence",
  `
Moore's Law|Why did computing power grow so rapidly for decades?
Dennard Scaling|Why could smaller transistors once deliver more performance without proportional power increases?
The End of Free Performance|Why can faster hardware no longer be taken for granted?
Amdahl's Law|Why can one slow part limit the speed of an entire system?
Gustafson's Law|Why can larger problems change the benefits of parallel computing?
The CAP Theorem|Why do distributed systems face tradeoffs during network failures?
The PACELC Theorem|What tradeoffs exist in distributed systems even when there is no failure?
The Fallacies of Distributed Computing|Why do networks break assumptions that seem obvious on one computer?
The Byzantine Generals Problem|How can distributed participants agree when some information may be unreliable?
The Two Generals Problem|Why is perfect agreement over an unreliable channel impossible to guarantee?
The FLP Impossibility Result|Why can some distributed systems never guarantee consensus under certain conditions?
The Consistency Model|When should different users see the same data?
Eventual Consistency|Why can temporarily different views of data still be useful?
Strong Consistency|What happens when every user must observe the same latest result?
The Database Index|Why can finding data become faster without checking every record?
The B-Tree|How does a tree structure help databases search efficiently?
The Hash Table|How can a key lead to information without searching sequentially?
Hash Collisions|What happens when two different inputs produce the same hash location?
The Bloom Filter|How can a data structure quickly say something is possibly present?
The Merkle Tree|How can one compact value help verify a large collection of data?
The Cache Invalidation Problem|Why is keeping cached information up to date surprisingly difficult?
The Cache Stampede|What happens when many requests discover an expired cache at once?
The Thundering Herd Problem|Why can many processes waking together overwhelm a system?
The Circuit Breaker Pattern|How can software stop repeatedly calling a failing service?
The Bulkhead Pattern|Why should one failing part not sink an entire application?
The Retry Storm|How can trying again make an overloaded system even worse?
The Idempotency Principle|Why should repeating some requests produce the same result?
The Exactly-Once Delivery Problem|Why is processing a message exactly once so difficult?
The At-Least-Once Delivery Model|What happens when a message may arrive more than once?
The At-Most-Once Delivery Model|Why might a system accept the possibility of losing a message?
The Event Sourcing Pattern|What if you store every change instead of only the current state?
The CQRS Pattern|Why might reading and writing use different models?
The Strangler Fig Pattern|How can a new system gradually replace an old one?
The Monolith versus Microservices Tradeoff|Why can splitting software create as many problems as it solves?
The Twelve-Factor App|What design principles help applications run in modern environments?
The API Contract|Why must software agree on more than just endpoint names?
The Backward Compatibility Problem|Why can improving an interface break old users?
The Hyrum's Law|Why will someone eventually depend on behavior you never promised?
The Robustness Principle|How should software handle unexpected input and behavior?
The Principle of Least Privilege|Why should a component receive only the access it needs?
The Zero Trust Model|Why should a system verify requests rather than trust a network location?
The End-to-End Principle|Why should some functions be implemented at the edges of a system?
The Abstraction Leak|Why do hidden implementation details sometimes become impossible to ignore?
The Law of Leaky Abstractions|Why can a simplified interface still expose underlying complexity?
The Premature Optimization Problem|Why can making code faster too early create unnecessary complexity?
The YAGNI Principle|Why should software avoid features nobody currently needs?
The KISS Principle|Why can a simpler design be easier to maintain and debug?
The DRY Principle|Why can duplicated knowledge make future changes dangerous?
The WET Code Debate|When can repeating code be clearer than abstracting it?
The SOLID Principles|How can five design principles make object-oriented code easier to change?
The Single Responsibility Principle|Why should a module have a focused reason to change?
The Dependency Inversion Principle|Why should high-level policies avoid depending directly on low-level details?
The Open-Closed Principle|How can software accept new behavior without changing existing logic?
The Liskov Substitution Principle|Why should replacing one type with another preserve expected behavior?
The Interface Segregation Principle|Why are small focused interfaces often easier to use?
The AI Hallucination Problem|Why can a language model generate confident but incorrect information?
The Retrieval-Augmented Generation Model|How can external information help a language model answer questions?
The Transformer Attention Mechanism|How can a model determine which parts of an input matter to each other?
`
);

// ==========================================
// 09 — DECISION MAKING & STRATEGY
// ==========================================

const strategy = createTopics(
  "d",
  "strategy",
  "decision making strategy game theory",
  `
The Decision Matrix|How can several competing factors be compared systematically?
The Eisenhower Matrix|Why is urgent work not always important work?
The Decision Tree|How can branching possibilities make an uncertain choice clearer?
The Expected Value Concept|How can probability and outcome size be considered together?
The Expected Utility Concept|Why can the same outcome have different value to different people?
The Minimax Strategy|How can a decision maker prepare for the worst possible outcome?
The Maximin Strategy|Why might someone choose the option with the best worst-case result?
The Maximax Strategy|What happens when a decision focuses on the most optimistic possibility?
The Minimax Regret Strategy|How can avoiding future regret change a decision?
The Opportunity Cost in Strategy|What do you give up when choosing one strategic direction?
The Reversible Decision|Why should some decisions be made faster than others?
The Irreversible Decision|Why do certain choices deserve more careful analysis?
The One-Way Door Concept|Which decisions are difficult to reverse once made?
The Two-Way Door Concept|Which decisions can be tested and changed later?
The Pre-Mortem Technique|What can you learn by imagining a project has already failed?
The Post-Mortem Technique|How can reviewing a finished project improve the next one?
The After-Action Review|Why should a team compare what was expected with what actually happened?
The Five Whys Method|Can repeatedly asking why reveal a deeper cause?
The Root Cause Analysis|Why can fixing symptoms leave the real problem untouched?
The Theory of Constraints|Why should you improve the bottleneck before optimizing everything else?
The Bottleneck Principle|Why can the slowest stage determine the speed of an entire system?
The Critical Path Method|Which tasks actually determine the shortest possible project duration?
The Critical Chain Method|Why should a project account for limited resources as well as task order?
The Decision Fatigue Concept|Can making many choices affect the quality of later decisions?
The Decision Hygiene Method|How can a consistent process reduce noise in judgment?
The Noise in Human Judgment|Why can the same expert make different decisions on different days?
The Wisdom of Crowds|When can averaging many independent judgments outperform individual expertise?
The Delphi Method|How can experts improve estimates without directly influencing each other?
The Reference Class Forecasting Method|Why should predictions begin with similar past cases?
The Scenario Planning Method|How can several possible futures prepare you better than one forecast?
The Real Options Approach|Why can preserving the ability to choose later have value?
The Option Value of Waiting|When is delaying a decision useful rather than wasteful?
The Value of Information|How much should you spend to reduce uncertainty?
The Value of Perfect Information|What is the maximum value of knowing an outcome in advance?
The Value of Imperfect Information|Why can partial information still improve a decision?
The Explore-Exploit Tradeoff|When should you try something new instead of using what already works?
The Multi-Armed Bandit Problem|How can you learn which option is best while still collecting rewards?
The Secretary Problem|When should you stop searching and choose an option?
The Optimal Stopping Problem|How do you decide when more searching is no longer worth it?
The Prisoner's Dilemma|Why can individually reasonable decisions produce a worse collective outcome?
The Nash Equilibrium|What happens when nobody can benefit by changing their choice alone?
The Dominant Strategy|Why can one action remain best regardless of what others do?
The Pareto Efficiency Concept|When is it impossible to improve one outcome without worsening another?
The Coordination Game|Why can choosing the same option matter more than which option is chosen?
The Chicken Game|What happens when two sides wait for the other to give way?
The Ultimatum Game|Why do people sometimes reject an unfair offer even at a personal cost?
The Dictator Game|What happens when one person decides how to divide a resource?
The Public Goods Game|Why can individual incentives conflict with shared benefits?
The Free Rider Problem|Why might someone benefit from a shared resource without contributing?
The Tragedy of the Commons|How can individual use gradually damage a shared resource?
The Tit-for-Tat Strategy|Why can cooperation and retaliation coexist in a simple strategy?
The Iterated Game|How does the possibility of future interaction change today's decision?
The Zero-Sum versus Positive-Sum Difference|Why are some conflicts about dividing value while others can create more?
The Strategy-Tactics Distinction|Why can winning small actions still fail to achieve the larger goal?
The Strategic Tradeoff|Why does choosing what not to do define a strategy?
The First-Mover Advantage|When can acting first create a lasting advantage?
The Second-Mover Advantage|When can learning from an early competitor be more useful than acting first?
The Strategic Patience Principle|Why can waiting be an active choice rather than indecision?
The Commitment Device|How can limiting future choices help you follow a present decision?
`
);

// ==========================================
// 10 — HIDDEN LAWS & SYSTEMS
// ==========================================

const systems = createTopics(
  "h",
  "systems",
  "systems thinking hidden laws complex systems",
  `
Murphy's Law|Why do people remember failures that seem to happen at the worst moment?
Sod's Law|Why does bad luck often seem to arrive at inconvenient times?
Parkinson's Law|Why can work expand to fill the time available?
Hofstadter's Law|Why can a task take longer than expected even when you account for delays?
Sturgeon's Law|Why might most examples of anything be mediocre?
Brooks's Law|Why can adding people to a late project make it later?
Gall's Law|Why do successful complex systems often grow from simpler working systems?
Conway's Law of Organizations|How can communication structures shape the systems an organization creates?
Amara's Law|Why do people overestimate short-term technology change and underestimate long-term change?
Metcalfe's Law|Why can the potential value of a network grow with its connections?
Reed's Law|Why might groups inside a network create another layer of value?
Zipf's Law|Why do word frequencies follow a surprisingly regular pattern?
Benford's Law|Why do certain leading digits appear more often in many real datasets?
Price's Law|Why can a small group produce a large share of total output?
Lotka's Law|Why do scientific contributions often concentrate among relatively few people?
Bradford's Law|Why are useful articles often concentrated in a small group of journals?
Little's Law|How can arrival rate and time explain the number of items in a queue?
Kingman's Formula|Why does variability make queues much longer near full capacity?
The Law of Conservation of Complexity|Why does simplifying one part often move complexity elsewhere?
The Law of Requisite Variety|Why must a controller handle enough variety to manage a system?
The Law of Diminishing Marginal Utility|Why can each additional unit feel less valuable than the previous one?
The Law of Supply and Demand|How do buyers and sellers influence prices?
The Law of One Price|Why might identical goods have different prices in real markets?
The Law of Comparative Advantage|Why can cooperation help even when one participant is better at everything?
The Law of Absolute Advantage|What happens when one producer uses fewer resources than another?
The Law of Large Systems|Why do local decisions create surprising global outcomes?
The Law of Accelerating Returns|Why can some technological changes reinforce future change?
The Law of Unintended Effects|Why do interventions often create unexpected side effects?
The Law of Reversed Effort|Why can trying harder sometimes make certain tasks more difficult?
The Law of the Vital Few|Why can a small number of factors dominate system performance?
The Peter Principle in Systems|Why can promotion based on one skill create a mismatch in another role?
The Principle of Least Effort|Why do people often choose the path requiring the least perceived effort?
The Principle of Least Action|Why can nature be described using paths that make an action stationary?
The Principle of Maximum Entropy|Why is the least biased probability model often the one with maximum entropy?
The Entropy Concept|Why do many possible arrangements correspond to what we call disorder?
The Feedback Loop|How can a system's output influence its future behavior?
Positive Feedback|How can a change reinforce itself and grow?
Negative Feedback|How can a system resist change and remain stable?
The Balancing Loop|How does a system move toward a desired state?
The Reinforcing Loop|Why can small differences grow larger over time?
The Delay in Feedback|Why can a correct response become harmful when it arrives too late?
The Bullwhip Effect|How can small changes in customer demand create large changes upstream?
The Beer Distribution Game|Why can reasonable local decisions produce poor supply-chain outcomes?
The System Archetype|Why do different situations repeatedly produce similar patterns?
The Limits to Growth Archetype|Why can rapid growth eventually slow down?
The Shifting the Burden Archetype|Why can a quick fix weaken the ability to solve the real problem?
The Fixes That Fail Archetype|Why can a short-term solution create long-term trouble?
The Success to the Successful Archetype|Why do early winners often receive more resources?
The Escalation Archetype|Why can two sides keep increasing effort against each other?
The Accidental Adversaries Archetype|How can cooperation slowly turn into competition?
The Growth and Underinvestment Archetype|Why can failing to invest in capacity restrict future growth?
The System Boundary Problem|How does deciding what belongs inside a system change the analysis?
The Stocks and Flows Model|Why must we distinguish what accumulates from what moves?
The Leverage Point|Why can a small change in the right place transform a system?
The Iceberg Model|What hidden structures exist beneath visible events?
Emergence|How can simple interactions create behavior nobody explicitly programmed?
Self-Organization|How can order appear without a central controller?
The Network Cascade|How can a small local event spread through an entire network?
The Small-World Network|Why can surprisingly few connections separate distant people or places?
`
);

// ==========================================
// 11 — PERSONAL DEVELOPMENT & LIFE SKILLS
// ==========================================

const development = createTopics(
  "v",
  "development",
  "personal development behavioral science",
  `
The Growth Mindset|Why does believing abilities can develop change how people approach challenges?
The Fixed Mindset|What happens when ability is treated as something unchangeable?
The Difference Between Goals and Systems|Why can daily processes matter more than a distant target?
The Process versus Outcome Focus|Why can attention to the process change performance?
The Habit Loop|How do cues, routines and rewards shape repeated behavior?
The Habit Stacking Method|How can an existing routine become a reminder for a new one?
The Implementation Intention|Why does deciding when and where matter more than a vague intention?
The Fresh Start Effect|Why can new beginnings change how people approach goals?
The Temporal Landmark|Why do birthdays, Mondays and new years feel like separate chapters?
The Goal Gradient Effect|Why can motivation change as the finish line approaches?
The Goal Disengagement Process|When is letting go of a goal more useful than persisting?
The Goal Adjustment Process|How can changing a goal protect long-term well-being?
The Difference Between Discipline and Motivation|Why can reliable behavior matter when motivation changes?
The Motivation Myth|Why is waiting to feel motivated sometimes counterproductive?
The Action-Motivation Feedback Loop|Can taking a small action create the motivation to continue?
The Activation Energy Concept|Why can making a task easier to start change whether it happens?
The Friction Design Method|How can changing the environment influence everyday behavior?
The Choice Architecture Concept|Why does the arrangement of choices affect what people do?
The Nudge Theory|How can a small change in presentation influence behavior?
The Default Effect|Why do people often stick with the preselected option?
The Commitment Device for Habits|How can a present choice support a future intention?
The Habit Discontinuity Effect|Why can a change in environment interrupt old routines?
The Habit Context Connection|Why are habits often linked to places and situations?
The Difference Between a Lapse and Relapse|Why does one missed action not necessarily mean the entire routine is lost?
The All-or-Nothing Thinking Trap|Why can demanding perfection make progress harder?
The Planning Fallacy in Daily Life|Why can an ordinary day contain less free time than expected?
The Attention Budget|Why should attention be treated as a limited resource?
The Time Audit|What can tracking actual time reveal that a schedule cannot?
The Difference Between Busyness and Progress|Why can a full day produce very little meaningful output?
The Urgency Addiction|Why can constant deadlines make long-term work difficult?
The Parkinson's Law of Time|Why can a task stretch when more time is available?
The Energy Management Concept|Why is having time different from having usable energy?
The Ultradian Rhythm|Why can energy and attention naturally change throughout the day?
The Recovery Principle|Why can rest support performance rather than oppose it?
The Cognitive Switching Cost|Why can moving between tasks leave you less focused?
The Attention Residue Concept|Why can an unfinished task remain in your thoughts?
The Digital Minimalism Philosophy|How can deliberately choosing digital tools change attention?
The Dopamine Prediction Error|Why does the brain react when an outcome differs from expectation?
The Reward Prediction System|Why can anticipating a reward influence behavior?
The Variable Reward Effect|Why can unpredictable rewards keep attention engaged?
The Curiosity Gap|Why does noticing a missing piece of knowledge make us want to learn?
The Information Gap Theory|Why can knowing a little create a stronger desire to know more?
The Novelty Effect|Why can a new tool feel useful before its long-term value is clear?
The Shiny Object Syndrome|Why can new projects become attractive when existing ones become difficult?
The Consistency Trap|Why can being consistent with an old decision prevent useful change?
The Identity Transition|How can changing routines affect how you see yourself?
The Possible Selves Theory|How can imagining future versions of yourself influence present choices?
The Self-Efficacy Concept|Why does believing you can perform a task affect how you approach it?
The Locus of Control|Why does perceived control change how people respond to events?
The Self-Determination Theory|Why do autonomy, competence and connection matter for motivation?
The Autonomy Effect|Why can having a choice change how engaged someone feels?
The Competence Need|Why does visible improvement influence motivation?
The Relatedness Need|Why can a sense of connection matter when pursuing goals?
The Progress Feedback Loop|How can visible progress encourage continued effort?
The Small Wins Strategy|Why can completing a manageable step make a larger task feel possible?
The Goal Shielding Effect|Why can focusing on one goal make other goals less noticeable?
The Goal Competition Problem|Why can several worthwhile goals interfere with each other?
The Personal Systems Review|Why should you regularly examine whether your routines still serve their purpose?
The Difference Between Efficiency and Effectiveness|Why can doing something faster be useless if it is the wrong thing?
The Difference Between Motion and Action|Why can preparation feel productive without producing an actual result?
`
);

// ==========================================
// FINAL EXPORT — ALL 660 TOPICS
// ==========================================

export const topics: Topic[] = [
  ...originalTopics,
  ...psychology,
  ...thinking,
  ...career,
  ...business,
  ...money,
  ...communication,
  ...learning,
  ...technology,
  ...strategy,
  ...systems,
  ...development,
];