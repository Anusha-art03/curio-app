import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { createPortal } from "react-dom";

import {
  ArrowRight,
  Bookmark,
  ExternalLink,
  Search,
  X,
  Maximize2,
  Minimize2,
} from "lucide-react";

import type {
  Topic,
  Category,
} from "../types/topic";

import "../styles/ResearchCard.css";

/* =========================================
   CURIO — TOPIC KNOWLEDGE DATABASE
   ========================================= */

type ResearchContent = {
  meaning: string;
  example: string;
  takeaway: string;
  diagram: string;
  diagramLabel: string;
};

const researchDatabase: Record<
  string,
  ResearchContent
> = {
  "the spotlight effect": {
    meaning:
      "We tend to overestimate how much other people notice our appearance, behaviour and mistakes. What feels important to us may barely register with others.",

    example:
      "You make a small mistake during a presentation and think everyone noticed. Meanwhile, most classmates are focused on their own thoughts.",

    takeaway:
      "You are often under less scrutiny than you imagine.",

    diagram: "spotlight",
    diagramLabel: "PERCEIVED ATTENTION",
  },

  "inversion thinking": {
    meaning:
      "Inversion is a mental model that approaches a problem by thinking backwards. Instead of only asking how to succeed, ask what could cause failure.",

    example:
      "Instead of asking how to score well in an exam, identify what could make you lose marks: missing revision, poor time management or careless mistakes.",

    takeaway:
      "Understanding what to avoid can make the path forward clearer.",

    diagram: "inversion",
    diagramLabel: "REVERSE THE QUESTION",
  },

  "the peter principle": {
    meaning:
      "The Peter Principle describes how employees may be promoted because they perform well in their current role, even when the next role requires different skills.",

    example:
      "An excellent programmer becomes a manager. Their technical skills helped them earn the promotion, but management also requires communication and leadership.",

    takeaway:
      "Success in one position does not guarantee success in the next.",

    diagram: "hierarchy",
    diagramLabel: "PROMOTION HIERARCHY",
  },

  "the lindy effect": {
    meaning:
      "The Lindy Effect suggests that for some non-perishable things, such as ideas and technologies, surviving for a long time can indicate greater future longevity.",

    example:
      "A mathematical principle that has remained useful for centuries may have a longer expected lifespan than a recently popular trend.",

    takeaway:
      "Time can act as a filter for lasting ideas.",

    diagram: "lindy",
    diagramLabel: "SURVIVAL OVER TIME",
  },

  "willingness to pay": {
    meaning:
      "Willingness to Pay is the maximum amount a customer is prepared to spend on a product or service based on its perceived value.",

    example:
      "Two customers see the same product. One values it highly because it solves an urgent problem, while the other sees little need for it.",

    takeaway:
      "The same product can have different perceived value for different people.",

    diagram: "value",
    diagramLabel: "PERCEIVED CUSTOMER VALUE",
  },
};

/* =========================================
   TOPIC-SPECIFIC RESEARCH DIAGRAMS
   ========================================= */

type DiagramProps = {
  type: string;
  label: string;
};

function TopicDiagram({
  type,
  label,
}: DiagramProps) {
  const gridId = useId();

  const ink = "#29251f";
  const muted = "#aaa397";
  const orange = "#ff5500";
  const yellow = "#ffd166";
  const paper = "#eee9dc";

  const categoryDiagrams = [
    "mind",
    "thinking",
    "career",
    "business",
    "science",
    "space",
    "history",
    "society",
    "philosophy",
    "nature",
    "learning",
  ];

  const knownDiagrams = [
    "spotlight",
    "inversion",
    "hierarchy",
    "lindy",
    "value",
    ...categoryDiagrams,
  ];

  return (
    <svg
      viewBox="0 0 300 200"
      role="img"
      aria-label={label}
    >
      <defs>
        <pattern
          id={gridId}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M20 0H0V20"
            fill="none"
            stroke="#bdb5a5"
            strokeWidth=".5"
          />
        </pattern>
      </defs>

      <rect
        width="300"
        height="200"
        fill={`url(#${gridId})`}
      />

      {/* SPOTLIGHT EFFECT */}

      {type === "spotlight" && (
        <g>
          <path
            d="M150 20L78 155H222Z"
            fill={orange}
            fillOpacity=".12"
            stroke={orange}
            strokeDasharray="4 4"
          />

          <circle
            cx="150"
            cy="85"
            r="15"
            fill={orange}
          />

          <path
            d="M124 132Q150 91 176 132Z"
            fill={orange}
          />

          <circle
            cx="65"
            cy="105"
            r="10"
            fill={muted}
          />

          <path
            d="M49 132Q65 109 81 132Z"
            fill={muted}
          />

          <circle
            cx="235"
            cy="105"
            r="10"
            fill={muted}
          />

          <path
            d="M219 132Q235 109 251 132Z"
            fill={muted}
          />

          <path
            d="M150 8V28M140 18H160"
            stroke={orange}
            strokeWidth="1.5"
          />

          <text
            x="150"
            y="158"
            textAnchor="middle"
            fontSize="9"
            letterSpacing="2"
            fill={ink}
          >
            YOU FEEL NOTICED
          </text>
        </g>
      )}

      {/* INVERSION THINKING */}

      {type === "inversion" && (
        <g>
          <rect
            x="20"
            y="65"
            width="76"
            height="55"
            fill="none"
            stroke={ink}
          />

          <rect
            x="112"
            y="65"
            width="76"
            height="55"
            fill={yellow}
            stroke={orange}
          />

          <rect
            x="204"
            y="65"
            width="76"
            height="55"
            fill="none"
            stroke={ink}
          />

          <path
            d="M96 92H112M188 92H204"
            stroke={orange}
            strokeWidth="2"
          />

          <path
            d="M105 86L112 92L105 98M197 86L204 92L197 98"
            fill="none"
            stroke={orange}
            strokeWidth="2"
          />

          <text
            x="58"
            y="97"
            textAnchor="middle"
            fontSize="10"
            fill={ink}
          >
            PROBLEM
          </text>

          <text
            x="150"
            y="88"
            textAnchor="middle"
            fontSize="10"
            fill={ink}
          >
            REVERSE
          </text>

          <text
            x="150"
            y="103"
            textAnchor="middle"
            fontSize="10"
            fill={ink}
          >
            QUESTION
          </text>

          <text
            x="242"
            y="97"
            textAnchor="middle"
            fontSize="10"
            fill={ink}
          >
            INSIGHT
          </text>

          <path
            d="M242 132V150H58V132"
            fill="none"
            stroke={orange}
            strokeDasharray="4 4"
          />
        </g>
      )}

      {/* PETER PRINCIPLE */}

      {type === "hierarchy" && (
        <g>
          <rect
            x="100"
            y="25"
            width="100"
            height="35"
            fill={yellow}
            stroke={orange}
          />

          <rect
            x="75"
            y="80"
            width="150"
            height="35"
            fill={paper}
            stroke={ink}
          />

          <rect
            x="50"
            y="135"
            width="200"
            height="35"
            fill={paper}
            stroke={ink}
          />

          <path
            d="M150 135V115M150 80V60"
            stroke={orange}
            strokeWidth="2"
          />

          <path
            d="M144 67L150 60L156 67M144 122L150 115L156 122"
            fill="none"
            stroke={orange}
            strokeWidth="2"
          />

          <text
            x="150"
            y="47"
            textAnchor="middle"
            fontSize="10"
            fill={ink}
          >
            NEW ROLE
          </text>

          <text
            x="150"
            y="102"
            textAnchor="middle"
            fontSize="10"
            fill={ink}
          >
            PROMOTION
          </text>

          <text
            x="150"
            y="157"
            textAnchor="middle"
            fontSize="10"
            fill={ink}
          >
            CURRENT ROLE
          </text>
        </g>
      )}

      {/* LINDY EFFECT */}

      {type === "lindy" && (
        <g>
          <path
            d="M35 155H265M35 155V25"
            stroke={ink}
          />

          <path
            d="M45 145Q85 125 125 100T255 35"
            fill="none"
            stroke={orange}
            strokeWidth="3"
          />

          <circle
            cx="65"
            cy="135"
            r="5"
            fill={ink}
          />

          <circle
            cx="145"
            cy="87"
            r="5"
            fill={ink}
          />

          <circle
            cx="245"
            cy="41"
            r="5"
            fill={orange}
          />

          <text
            x="150"
            y="177"
            textAnchor="middle"
            fontSize="10"
            letterSpacing="2"
            fill={ink}
          >
            TIME SURVIVED
          </text>

          <text
            x="160"
            y="24"
            fontSize="10"
            fill={orange}
          >
            LASTING RELEVANCE
          </text>
        </g>
      )}

      {/* WILLINGNESS TO PAY */}

      {type === "value" && (
        <g>
          <path
            d="M30 155H270"
            stroke={ink}
          />

          <rect
            x="55"
            y="105"
            width="40"
            height="50"
            fill="#d5cfc1"
          />

          <rect
            x="130"
            y="65"
            width="40"
            height="90"
            fill={yellow}
          />

          <rect
            x="205"
            y="30"
            width="40"
            height="125"
            fill={orange}
          />

          <text
            x="75"
            y="175"
            textAnchor="middle"
            fontSize="9"
            fill={ink}
          >
            LOW
          </text>

          <text
            x="150"
            y="175"
            textAnchor="middle"
            fontSize="9"
            fill={ink}
          >
            MEDIUM
          </text>

          <text
            x="225"
            y="175"
            textAnchor="middle"
            fontSize="9"
            fill={ink}
          >
            HIGH
          </text>

          <text
            x="150"
            y="15"
            textAnchor="middle"
            fontSize="9"
            letterSpacing="2"
            fill={ink}
          >
            PERCEIVED VALUE
          </text>
        </g>
      )}

      {/* 01 — MIND & PSYCHOLOGY */}

      {type === "mind" && (
        <g>
          <path
            d="M150 25 C90 10 55 65 85 105
               C60 150 110 180 150 160
               C190 180 240 150 215 105
               C245 65 210 10 150 25Z"
            fill={orange}
            fillOpacity=".08"
            stroke={ink}
          />

          {[
            [105, 65, 150, 45],
            [150, 45, 195, 65],
            [105, 65, 125, 105],
            [125, 105, 175, 105],
            [175, 105, 195, 65],
            [125, 105, 105, 140],
            [175, 105, 195, 140],
            [105, 140, 150, 155],
            [195, 140, 150, 155],
            [150, 45, 150, 80],
            [150, 80, 125, 105],
            [150, 80, 175, 105],
          ].map(([x1, y1, x2, y2], i) => (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={ink}
              strokeWidth="1"
            />
          ))}

          {[
            [105, 65],
            [150, 45],
            [195, 65],
            [150, 80],
            [125, 105],
            [175, 105],
            [105, 140],
            [195, 140],
            [150, 155],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i === 3 ? 7 : 4}
              fill={i === 3 ? orange : ink}
            />
          ))}
        </g>
      )}

      {/* 02 — THINKING & MENTAL MODELS */}

      {type === "thinking" && (
        <g>
          <path
            d="M150 40V75
               M150 75L75 115
               M150 75L225 115
               M75 115L150 155
               M225 115L150 155"
            stroke={ink}
            strokeWidth="1.5"
            fill="none"
          />

          <rect
            x="110"
            y="20"
            width="80"
            height="30"
            fill={yellow}
            stroke={orange}
          />

          <rect
            x="30"
            y="100"
            width="90"
            height="30"
            fill="none"
            stroke={ink}
          />

          <rect
            x="180"
            y="100"
            width="90"
            height="30"
            fill="none"
            stroke={ink}
          />

          <rect
            x="110"
            y="145"
            width="80"
            height="30"
            fill={orange}
          />

          {[
            [150, 39, "THINK"],
            [75, 119, "PATH A"],
            [225, 119, "PATH B"],
            [150, 164, "INSIGHT"],
          ].map(([x, y, text]) => (
            <text
              key={text}
              x={x}
              y={y}
              textAnchor="middle"
              fontSize="10"
              fill={
                text === "INSIGHT"
                  ? "#ffffff"
                  : ink
              }
            >
              {text}
            </text>
          ))}
        </g>
      )}

      {/* 03 — CAREER */}

      {type === "career" && (
        <g>
          <path
            d="M45 165H95V130H145V95H195V60H250V25"
            fill="none"
            stroke={ink}
            strokeWidth="2"
          />

          <path
            d="M45 165H95V130H145V95H195V60H250V165Z"
            fill={orange}
            fillOpacity=".08"
          />

          <path
            d="M55 145L110 110L160 75L215 40"
            stroke={orange}
            strokeWidth="2"
            strokeDasharray="5 4"
          />

          <path
            d="M205 40H215V50"
            stroke={orange}
            strokeWidth="2"
            fill="none"
          />

          {[
            [70, 155, "01"],
            [120, 120, "02"],
            [170, 85, "03"],
            [220, 50, "04"],
          ].map(([x, y, text]) => (
            <text
              key={text}
              x={x}
              y={y}
              fontSize="10"
              fill={ink}
            >
              {text}
            </text>
          ))}

          <circle
            cx="250"
            cy="25"
            r="6"
            fill={orange}
          />
        </g>
      )}

      {/* 04 — BUSINESS */}

      {type === "business" && (
        <g>
          <circle
            cx="150"
            cy="95"
            r="62"
            fill="none"
            stroke={ink}
            strokeDasharray="3 5"
          />

          {[
            [150, 95, 150, 30],
            [150, 95, 215, 95],
            [150, 95, 150, 160],
            [150, 95, 85, 95],
          ].map(([x1, y1, x2, y2], i) => (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={orange}
            />
          ))}

          <rect
            x="120"
            y="75"
            width="60"
            height="40"
            fill={yellow}
            stroke={orange}
          />

          {[
            [150, 30, "VALUE"],
            [220, 95, "USER"],
            [150, 165, "COST"],
            [80, 95, "NEED"],
          ].map(([x, y, text]) => (
            <g key={text}>
              <circle
                cx={x}
                cy={y}
                r="4"
                fill={ink}
              />

              <text
                x={x}
                y={Number(y) - 10}
                textAnchor="middle"
                fontSize="9"
                fill={ink}
              >
                {text}
              </text>
            </g>
          ))}

          <text
            x="150"
            y="99"
            textAnchor="middle"
            fontSize="11"
            fill={ink}
          >
            MODEL
          </text>
        </g>
      )}

      {/* 05 — SCIENCE & TECHNOLOGY */}

      {type === "science" && (
        <g>
          {[0, 60, 120].map((angle) => (
            <ellipse
              key={angle}
              cx="150"
              cy="95"
              rx="90"
              ry="35"
              transform={`rotate(${angle} 150 95)`}
              fill="none"
              stroke={ink}
              strokeWidth="1"
            />
          ))}

          <circle
            cx="150"
            cy="95"
            r="13"
            fill={orange}
          />

          <circle
            cx="240"
            cy="95"
            r="5"
            fill={orange}
          />

          <circle
            cx="105"
            cy="17"
            r="5"
            fill={orange}
          />

          <circle
            cx="105"
            cy="173"
            r="5"
            fill={orange}
          />

          <circle
            cx="150"
            cy="95"
            r="23"
            fill="none"
            stroke={orange}
            strokeDasharray="2 5"
          />
        </g>
      )}

      {/* 06 — SPACE & ASTRONOMY */}

      {type === "space" && (
        <g>
          {[35, 60, 90, 125].map((r) => (
            <circle
              key={r}
              cx="150"
              cy="95"
              r={r}
              fill="none"
              stroke={ink}
              strokeOpacity=".5"
            />
          ))}

          <circle
            cx="150"
            cy="95"
            r="17"
            fill={orange}
          />

          <circle
            cx="185"
            cy="95"
            r="4"
            fill={ink}
          />

          <circle
            cx="120"
            cy="43"
            r="6"
            fill={ink}
          />

          <circle
            cx="240"
            cy="95"
            r="9"
            fill={orange}
          />

          <circle
            cx="75"
            cy="195"
            r="7"
            fill={ink}
          />

          <ellipse
            cx="240"
            cy="95"
            rx="15"
            ry="4"
            transform="rotate(-20 240 95)"
            fill="none"
            stroke={ink}
          />

          <path
            d="M40 30V44M33 37H47
               M255 25V35M250 30H260"
            stroke={orange}
          />
        </g>
      )}

      {/* 07 — HISTORY & CIVILIZATION */}

      {type === "history" && (
        <g>
          <path
            d="M30 100H270"
            stroke={ink}
            strokeWidth="2"
          />

          {[55, 115, 175, 245].map(
            (x, i) => (
              <g key={x}>
                <path
                  d={`M${x} 90V110`}
                  stroke={orange}
                  strokeWidth="2"
                />

                <circle
                  cx={x}
                  cy="100"
                  r="5"
                  fill={orange}
                />

                <rect
                  x={x - 20}
                  y={i % 2 === 0 ? 40 : 125}
                  width="40"
                  height="30"
                  fill="none"
                  stroke={ink}
                />

                <path
                  d={
                    i % 2 === 0
                      ? `M${x} 70V95`
                      : `M${x} 105V125`
                  }
                  stroke={ink}
                  strokeDasharray="3 3"
                />

                <text
                  x={x}
                  y={i % 2 === 0 ? 58 : 143}
                  textAnchor="middle"
                  fontSize="9"
                  fill={ink}
                >
                  {`0${i + 1}`}
                </text>
              </g>
            )
          )}
        </g>
      )}

      {/* 08 — SOCIETY & CULTURE */}

      {type === "society" && (
        <g>
          {[
            [150, 40],
            [85, 85],
            [215, 85],
            [110, 150],
            [190, 150],
            [150, 95],
          ].map(([x, y], i, points) => (
            <g key={i}>
              <line
                x1={x}
                y1={y}
                x2="150"
                y2="95"
                stroke={ink}
                strokeOpacity=".5"
              />

              {i < points.length - 1 && (
                <line
                  x1={x}
                  y1={y}
                  x2={points[i + 1][0]}
                  y2={points[i + 1][1]}
                  stroke={ink}
                  strokeDasharray="3 4"
                />
              )}
            </g>
          ))}

          {[
            [150, 40],
            [85, 85],
            [215, 85],
            [110, 150],
            [190, 150],
            [150, 95],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r="9"
                fill={i === 5 ? orange : ink}
              />

              <path
                d={`M${x - 14} ${y + 24}
                    Q${x} ${y + 2}
                    ${x + 14} ${y + 24}Z`}
                fill={i === 5 ? orange : muted}
              />
            </g>
          ))}
        </g>
      )}

      {/* 09 — PHILOSOPHY */}

      {type === "philosophy" && (
        <g>
          <path
            d="M150 155V110
               M150 110L75 55
               M150 110L225 55
               M75 55L45 25
               M75 55L105 25
               M225 55L195 25
               M225 55L255 25"
            stroke={ink}
            strokeWidth="1.5"
            fill="none"
          />

          {[
            [45, 25],
            [105, 25],
            [195, 25],
            [255, 25],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="8"
              fill={i === 2 ? orange : yellow}
              stroke={ink}
            />
          ))}

          <circle
            cx="150"
            cy="110"
            r="10"
            fill={orange}
          />

          <text
            x="150"
            y="185"
            textAnchor="middle"
            fontFamily="Georgia"
            fontSize="32"
            fill={ink}
          >
            ?
          </text>
        </g>
      )}

      {/* 10 — NATURE & ENVIRONMENT */}

      {type === "nature" && (
        <g>
          <path
            d="M150 170Q100 100 150 25
               Q200 100 150 170Z"
            fill={orange}
            fillOpacity=".12"
            stroke={ink}
          />

          <path
            d="M150 170V35
               M150 75L115 55
               M150 100L185 70
               M150 125L110 100
               M150 145L185 115"
            fill="none"
            stroke={ink}
            strokeWidth="1.5"
          />

          {[
            [150, 35],
            [115, 55],
            [185, 70],
            [110, 100],
            [185, 115],
            [150, 170],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i === 0 ? 6 : 3}
              fill={orange}
            />
          ))}

          <circle
            cx="150"
            cy="95"
            r="90"
            fill="none"
            stroke={ink}
            strokeOpacity=".3"
            strokeDasharray="3 5"
          />
        </g>
      )}

      {/* 11 — LEARNING & PRODUCTIVITY */}

      {type === "learning" && (
        <g>
          <circle
            cx="150"
            cy="95"
            r="60"
            fill="none"
            stroke={ink}
            strokeDasharray="5 5"
          />

          <path
            d="M150 35A60 60 0 0 1 210 95
               M210 95A60 60 0 0 1 150 155
               M150 155A60 60 0 0 1 90 95
               M90 95A60 60 0 0 1 150 35"
            fill="none"
            stroke={orange}
            strokeWidth="2"
          />

          {[
            [150, 35, "LEARN"],
            [210, 95, "PRACTICE"],
            [150, 155, "REFLECT"],
            [90, 95, "REPEAT"],
          ].map(([x, y, text]) => (
            <g key={text}>
              <circle
                cx={x}
                cy={y}
                r="6"
                fill={orange}
              />

              <text
                x={x}
                y={Number(y) - 12}
                textAnchor="middle"
                fontSize="9"
                fill={ink}
              >
                {text}
              </text>
            </g>
          ))}

          <text
            x="150"
            y="103"
            textAnchor="middle"
            fontFamily="Georgia"
            fontSize="24"
            fill={ink}
          >
            +1
          </text>
        </g>
      )}

      {/* FALLBACK ARCHIVE DIAGRAM */}

      {!knownDiagrams.includes(type) && (
        <g>
          <circle
            cx="150"
            cy="95"
            r="65"
            fill="none"
            stroke={ink}
          />

          <circle
            cx="150"
            cy="95"
            r="45"
            fill="none"
            stroke={orange}
            strokeDasharray="3 5"
          />

          <circle
            cx="150"
            cy="95"
            r="20"
            fill={orange}
          />

          <path
            d="M150 15V175M70 95H230"
            stroke={ink}
            strokeWidth=".8"
            opacity=".5"
          />

          <circle
            cx="150"
            cy="30"
            r="4"
            fill={ink}
          />

          <circle
            cx="215"
            cy="95"
            r="4"
            fill={ink}
          />

          <circle
            cx="150"
            cy="160"
            r="4"
            fill={ink}
          />

          <circle
            cx="85"
            cy="95"
            r="4"
            fill={ink}
          />
        </g>
      )}

      {/* DIAGRAM LABEL */}

      <text
        x="150"
        y="193"
        fontSize="8"
        letterSpacing="2"
        textAnchor="middle"
        fill={ink}
      >
        {label}
      </text>
    </svg>
  );
}

/* =========================================
   RESEARCH CARD PROPS
   ========================================= */

type ResearchCardProps = {
  topic: Topic;
  category?: Category;
  mysteryMode?: boolean;
  isSaved: boolean;
  onSave: () => void;
  onNext: () => void;
  onClose: () => void;
};

/* =========================================
   CATEGORY DIAGRAM DETECTION
   ========================================= */

function getCategoryDiagram(
  categoryName: string
): string {
  const name = categoryName
    .toLowerCase()
    .trim();

  if (
    /psychology|mind|behavio|human brain/.test(name)
  ) {
    return "mind";
  }

  if (
    /mental model|thinking|decision|cognitive/.test(name)
  ) {
    return "thinking";
  }

  if (
    /career|professional|leadership|workplace/.test(name)
  ) {
    return "career";
  }

  if (
    /business|entrepreneur|marketing|economics|finance/.test(name)
  ) {
    return "business";
  }

  if (
    /space|astronomy|cosmos|universe|planet/.test(name)
  ) {
    return "space";
  }

  if (
    /science|technology|engineering|computing|physics/.test(name)
  ) {
    return "science";
  }

  if (
    /history|civilization|civilisation|ancient/.test(name)
  ) {
    return "history";
  }

  if (
    /society|culture|social|humanity/.test(name)
  ) {
    return "society";
  }

  if (
    /philosophy|ethics|existential/.test(name)
  ) {
    return "philosophy";
  }

  if (
    /nature|environment|ecology|wildlife|biology/.test(name)
  ) {
    return "nature";
  }

  if (
    /learning|productivity|study|education|habit/.test(name)
  ) {
    return "learning";
  }

  return "default";
}

/* =========================================
   RESEARCH CARD
   ========================================= */

function ResearchCard({
  topic,
  category,
  mysteryMode = false,
  isSaved,
  onSave,
  onNext,
  onClose,
}: ResearchCardProps) {
  /* =======================================
     PERSONAL NOTES STORAGE
     ======================================= */

  const notesKey =
    `curio-notes-${topic.id}`;

  const [notes, setNotes] = useState(
    () => {
      return (
        localStorage.getItem(notesKey) ?? ""
      );
    }
  );

  /* =======================================
     FULLSCREEN FIELD NOTES
     ======================================= */

  const [
    notesFullscreen,
    setNotesFullscreen,
  ] = useState(false);

  const notesTriggerRef =
    useRef<HTMLButtonElement>(null);

  const fullscreenTextareaRef =
    useRef<HTMLTextAreaElement>(null);

  const notesDialogRef =
    useRef<HTMLDivElement>(null);

  /* =======================================
     CARD PULL ANIMATION
     ======================================= */

  const [pulling, setPulling] =
    useState(false);

  const timerRef =
    useRef<number | null>(null);

  const pullingRef =
    useRef(false);

  /* =======================================
     TOPIC DATA
     ======================================= */

  const topicKey = topic.title
    .trim()
    .toLowerCase();

  const content =
    researchDatabase[topicKey];

  const researchUrl =
    `https://www.google.com/search?q=${encodeURIComponent(
      topic.query
    )}`;

  /* =======================================
     RESET CARD WHEN TOPIC CHANGES
     ======================================= */

  useEffect(() => {
    setNotes(
      localStorage.getItem(notesKey) ?? ""
    );

    setNotesFullscreen(false);

    setPulling(false);
    pullingRef.current = false;

    if (timerRef.current !== null) {
      window.clearTimeout(
        timerRef.current
      );

      timerRef.current = null;
    }
  }, [notesKey]);

  /* =======================================
     CLEANUP ANIMATION TIMER
     ======================================= */

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(
          timerRef.current
        );
      }
    };
  }, []);

  /* =======================================
     FULLSCREEN FOCUS MANAGEMENT
     ======================================= */

  useEffect(() => {
    if (!notesFullscreen) return;

    fullscreenTextareaRef.current?.focus();

    return () => {
      notesTriggerRef.current?.focus();
    };
  }, [notesFullscreen]);

  /* =======================================
     SAVE PERSONAL NOTES
     ======================================= */

  const handleNotesChange = (
    value: string
  ) => {
    setNotes(value);

    localStorage.setItem(
      notesKey,
      value
    );

    window.dispatchEvent(
      new Event("curio-notes-changed")
    );
  };

  /* =======================================
     OPEN FULLSCREEN NOTES
     ======================================= */

  const openFullscreenNotes = () => {
    setNotesFullscreen(true);
  };

  /* =======================================
     CLOSE FULLSCREEN NOTES
     ======================================= */

  const closeFullscreenNotes = () => {
    setNotesFullscreen(false);
  };

  /* =======================================
     PULL NEXT RESEARCH PAPER
     ======================================= */

  const handlePullNext = () => {
    if (pullingRef.current) return;

    pullingRef.current = true;

    const reducedMotion =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

    if (reducedMotion) {
      pullingRef.current = false;
      onNext();
      return;
    }

    setPulling(true);

    timerRef.current =
      window.setTimeout(() => {
        timerRef.current = null;

        pullingRef.current = false;

        setPulling(false);

        onNext();
      }, 320);
  };

  /* =======================================
     FULLSCREEN JOURNAL
     ======================================= */

  const fullscreenJournal =
    notesFullscreen &&
    createPortal(
      <div
        className="notes-fullscreen-overlay"
        onClick={(event) => {
          event.stopPropagation();

          if (
            event.target ===
            event.currentTarget
          ) {
            closeFullscreenNotes();
          }
        }}
        onKeyDown={(event) => {
          event.stopPropagation();

          if (event.key === "Escape") {
            event.preventDefault();

            closeFullscreenNotes();
          }

          if (event.key === "Tab") {
            const focusableElements =
              notesDialogRef.current
                ?.querySelectorAll<HTMLElement>(
                  "button:not([disabled]), textarea"
                );

            if (
              !focusableElements ||
              focusableElements.length === 0
            ) {
              return;
            }

            const first =
              focusableElements[0];

            const last =
              focusableElements[
                focusableElements.length - 1
              ];

            if (
              event.shiftKey &&
              document.activeElement === first
            ) {
              event.preventDefault();
              last.focus();
            } else if (
              !event.shiftKey &&
              document.activeElement === last
            ) {
              event.preventDefault();
              first.focus();
            }
          }
        }}
      >
        <div
          ref={notesDialogRef}
          className="notes-fullscreen-window"
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen field notes"
        >
          {/* JOURNAL HEADER */}

          <div className="notes-fullscreen-header">
            <div>
              <span>
                06 / PERSONAL RESEARCH JOURNAL
              </span>

              <h2>
                Field Notes
              </h2>

              <p>
                Write your observations,
                questions and discoveries.
              </p>
            </div>

            <button
              type="button"
              className="notes-expand-btn"
              title="Exit fullscreen"
              aria-label="Exit fullscreen notes"
              onClick={closeFullscreenNotes}
            >
              <Minimize2 size={20} />
            </button>
          </div>

          {/* LARGE WRITING AREA */}

          <textarea
            ref={fullscreenTextareaRef}
            value={notes}
            onChange={(event) =>
              handleNotesChange(
                event.target.value
              )
            }
            placeholder="Start writing your discoveries..."
            aria-label="Fullscreen personal research notes"
            spellCheck={true}
          />

          {/* JOURNAL FOOTER */}

          <div className="notes-fullscreen-footer">
            <span>
              {notes.trim()
                ? "NOTES SAVED LOCALLY"
                : "YOUR PERSONAL RESEARCH SPACE"}
            </span>

            <button
              type="button"
              className="notes-done-btn"
              onClick={closeFullscreenNotes}
            >
              Done
            </button>
          </div>
        </div>
      </div>,
      document.body
    );

  /* =======================================
     MAIN RESEARCH PAPER
     ======================================= */

  return (
    <div
      className="research-overlay"
      onClick={onClose}
    >
      <div
        className={`research-stack ${
          mysteryMode
            ? "stack-mystery"
            : ""
        }`}
        onClick={(event) =>
          event.stopPropagation()
        }
      >
        {/* BACKGROUND DIAGONAL PAPERS */}

        <div
          className="stack-layer stack-layer-3"
          aria-hidden="true"
        />

        <div
          className="stack-layer stack-layer-2"
          aria-hidden="true"
        />

        <div
          className="stack-layer stack-layer-1"
          aria-hidden="true"
        />

        {/* ACTIVE RESEARCH PAPER */}

        <section
          key={topic.id}
          className={[
            "research-paper",

            mysteryMode &&
              "research-classified",

            pulling &&
              "research-paper-pulling",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-label={topic.title}
        >
          {/* HEADER */}

          <header className="research-header">
            <span className="research-brand">
              ✳ CURIO / FIELD NOTES
            </span>

            <button
              type="button"
              className="research-close"
              aria-label="Close research paper"
              onClick={onClose}
            >
              <X size={22} />
            </button>
          </header>

          {/* FILE METADATA */}

          <div className="research-metadata">
            <span>
              FILE / {topic.id}
            </span>

            <span>
              {category?.name ?? topic.category}
            </span>
          </div>

          {mysteryMode && (
            <div className="research-classified-label">
              ACCESS LEVEL / UNKNOWN
            </div>
          )}

          {/* RESEARCH CONTENT */}

          <div className="research-content">

            {/* DISCOVERY HERO */}

            <span className="research-index">
              01 / THE DISCOVERY
            </span>

            <h2>
              {topic.title}
            </h2>

            <p className="research-intro">
              {topic.hook}
            </p>

            {/* TOPIC DIAGRAM */}

            <div className="research-visual">
              <TopicDiagram
                type={
                  content?.diagram ??
                  getCategoryDiagram(
                    category?.name ??
                    topic.category ??
                    ""
                  )
                }
                label={
                  content?.diagramLabel ??
                  `${
                    category?.name ??
                    topic.category ??
                    "CURIO"
                  } / FIELD STUDY`
                }
              />

              <span>
                CURIO LAB / FIG. 01
              </span>
            </div>

            {/* CONCEPT */}

            <article className="research-explanation">
              <span>
                02 / THE CONCEPT
              </span>

              <h3>
                What is it?
              </h3>

              <p>
                {content?.meaning ??
                  topic.hook}
              </p>
            </article>

            {/* REAL-WORLD EXAMPLE */}

            <article className="research-example">
              <span>
                03 / IN THE REAL WORLD
              </span>

              <h3>
                Imagine this.
              </h3>

              <p>
                {content?.example ??
                  "Look for situations in everyday life where this concept might appear."}
              </p>
            </article>

            {/* TAKEAWAY */}

            <article className="research-takeaway">
              <span>
                04 / THE TAKEAWAY
              </span>

              <p>
                {content?.takeaway ??
                  "Question what you already know and explore the idea further."}
              </p>
            </article>

            {/* DEEPER RESEARCH */}

            <article className="research-section">
              <span>
                05 / GO DEEPER
              </span>

              <h3>
                Look a little closer.
              </h3>

              <a
                className="research-external-link"
                href={researchUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Search size={17} />

                RESEARCH THIS TOPIC

                <ExternalLink size={15} />
              </a>
            </article>

            {/* =================================
                06 — PERSONAL FIELD NOTES
                ================================= */}

            <article className="research-notes">

              <span>
                06 / FIELD NOTES
              </span>

              {/* NOTES HEADING + EXPAND BUTTON */}

              <div className="research-notes-heading">
                <h3>
                  What did you discover?
                </h3>

                <button
                  ref={notesTriggerRef}
                  type="button"
                  className="notes-expand-btn"
                  title="Open fullscreen notes"
                  aria-label="Open fullscreen notes"
                  onClick={openFullscreenNotes}
                >
                  <Maximize2 size={17} />
                </button>
              </div>

              {/* NORMAL EXPANDABLE TEXT BOX */}

              <textarea
                value={notes}
                onChange={(event) =>
                  handleNotesChange(
                    event.target.value
                  )
                }
                placeholder="Write your observations, questions and discoveries here..."
                rows={4}
                aria-label="Personal research notes"
                spellCheck={true}
              />

              {/* NOTES SAVE STATUS */}

              <small>
                {notes.trim()
                  ? "NOTES SAVED LOCALLY"
                  : "YOUR PERSONAL RESEARCH SPACE"}
              </small>
            </article>
          </div>

          {/* BOTTOM ACTION BAR */}

          <footer className="research-footer">

            {/* SAVE TO ARCHIVE */}

            <button
              type="button"
              className="research-save"
              onClick={onSave}
              aria-pressed={isSaved}
            >
              <Bookmark
                size={18}
                fill={
                  isSaved
                    ? "currentColor"
                    : "none"
                }
              />

              {isSaved
                ? "SAVED TO ARCHIVE"
                : "SAVE TO ARCHIVE"}
            </button>

            {/* PULL NEXT CARD */}

            <button
              type="button"
              className="research-pull"
              onClick={handlePullNext}
              disabled={pulling}
            >
              {pulling
                ? "PULLING..."
                : "PULL NEXT CARD"}

              <ArrowRight size={20} />
            </button>
          </footer>

          {/* ARCHIVE SIGNATURE */}

          <div className="research-endnote">
            THE MORE YOU KNOW, THE MORE
            THERE IS TO WONDER ABOUT.
          </div>
        </section>
      </div>

      {/* FULLSCREEN FIELD NOTES PORTAL */}

      {fullscreenJournal}
    </div>
  );
}

export default ResearchCard;