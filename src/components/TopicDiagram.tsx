import { useId } from "react";

type TopicDiagramProps = {
  title: string;
};

type DiagramType =
  | "spotlight"
  | "peter"
  | "lindy"
  | "payment"
  | "default";

function getDiagramType(title: string): DiagramType {
  const text = title.toLowerCase();

  if (text.includes("spotlight")) {
    return "spotlight";
  }

  if (text.includes("peter principle")) {
    return "peter";
  }

  if (text.includes("lindy")) {
    return "lindy";
  }

  if (
    text.includes("willingness to pay") ||
    text.includes("willingness-to-pay")
  ) {
    return "payment";
  }

  return "default";
}

function TopicDiagram({
  title,
}: TopicDiagramProps) {
  const gridId = useId();
  const type = getDiagramType(title);

  const orange = "#ff5500";
  const ink = "#29251f";
  const muted = "#82796a";

  return (
    <svg
      viewBox="0 0 300 200"
      role="img"
      aria-label={`Concept diagram for ${title}`}
      className="topic-diagram"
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
            d="M150 24L90 146H210Z"
            fill={orange}
            opacity=".10"
          />

          <path
            d="M150 24L90 146M150 24L210 146"
            stroke={orange}
            strokeDasharray="4 4"
            opacity=".6"
          />

          <circle
            cx="150"
            cy="100"
            r="29"
            fill="none"
            stroke={orange}
            strokeDasharray="3 4"
          />

          {/* Other people */}

          {[75, 225].map((x) => (
            <g key={x} opacity=".35">
              <circle
                cx={x}
                cy="94"
                r="9"
                fill={muted}
              />

              <path
                d={`M${x - 15} 124Q${x} 100 ${x + 15} 124`}
                fill={muted}
              />
            </g>
          ))}

          {/* Highlighted person */}

          <circle
            cx="150"
            cy="96"
            r="11"
            fill={orange}
          />

          <path
            d="M130 132Q150 102 170 132Z"
            fill={orange}
          />

          <path
            d="M150 17V7M145 12H155"
            stroke={orange}
          />

          <text
            x="150"
            y="157"
            textAnchor="middle"
            fontSize="9"
            fill={ink}
            letterSpacing="2"
          >
            PERCEIVED ATTENTION
          </text>

          <text
            x="150"
            y="174"
            textAnchor="middle"
            fontSize="8"
            fill={muted}
          >
            Others notice less than we imagine
          </text>
        </g>
      )}

      {/* PETER PRINCIPLE */}

      {type === "peter" && (
        <g>
          <path
            d="M70 165V35"
            stroke={ink}
            strokeWidth="1"
          />

          <path
            d="M65 43L70 35L75 43"
            fill="none"
            stroke={ink}
          />

          <rect
            x="90"
            y="130"
            width="85"
            height="27"
            fill="#d6d0c1"
            stroke={ink}
          />

          <rect
            x="110"
            y="87"
            width="85"
            height="27"
            fill="#c6c0b1"
            stroke={ink}
          />

          <rect
            x="130"
            y="44"
            width="85"
            height="27"
            fill={orange}
            stroke={orange}
          />

          <text
            x="132"
            y="147"
            textAnchor="middle"
            fontSize="8"
            fill={ink}
          >
            COMPETENT
          </text>

          <text
            x="152"
            y="104"
            textAnchor="middle"
            fontSize="8"
            fill={ink}
          >
            PROMOTION
          </text>

          <text
            x="172"
            y="61"
            textAnchor="middle"
            fontSize="8"
            fill="white"
          >
            NEW LIMIT
          </text>

          <path
            d="M225 100V58"
            stroke={orange}
            strokeWidth="1.5"
          />

          <path
            d="M220 65L225 58L230 65"
            fill="none"
            stroke={orange}
            strokeWidth="1.5"
          />

          <text
            x="235"
            y="87"
            fontSize="7"
            fill={orange}
          >
            RISE
          </text>

          <text
            x="150"
            y="183"
            textAnchor="middle"
            fontSize="8"
            letterSpacing="2"
            fill={muted}
          >
            THE PROMOTION PARADOX
          </text>
        </g>
      )}

      {/* LINDY EFFECT */}

      {type === "lindy" && (
        <g>
          {/* Graph axes */}

          <path
            d="M45 30V155H260"
            fill="none"
            stroke={ink}
            strokeWidth="1"
          />

          {/* Grid guides */}

          <path
            d="M45 60H255M45 90H255M45 120H255"
            stroke={muted}
            strokeDasharray="3 5"
            opacity=".35"
          />

          {/* Survival curve */}

          <path
            d="M48 145C90 141 105 122 135 101S195 62 252 40"
            fill="none"
            stroke={orange}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {[ 
            [80, 138],
            [135, 101],
            [190, 65],
            [252, 40],
          ].map(([x, y]) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r="4"
              fill={orange}
              stroke="#f7f4eb"
              strokeWidth="1.5"
            />
          ))}

          <text
            x="150"
            y="177"
            textAnchor="middle"
            fontSize="8"
            letterSpacing="2"
            fill={muted}
          >
            TIME SURVIVED
          </text>

          <text
            x="53"
            y="20"
            fontSize="8"
            fill={muted}
          >
            EXPECTED REMAINING LIFE
          </text>

          <text
            x="150"
            y="193"
            textAnchor="middle"
            fontSize="7"
            fill={orange}
          >
            A conceptual relationship, not measured data
          </text>
        </g>
      )}

      {/* WILLINGNESS TO PAY */}

      {type === "payment" && (
        <g>
          <path
            d="M45 25V155H260"
            fill="none"
            stroke={ink}
          />

          <path
            d="M50 45Q145 55 250 145"
            fill="none"
            stroke={orange}
            strokeWidth="3"
            strokeLinecap="round"
          />

          <path
            d="M150 155V99H45"
            fill="none"
            stroke={muted}
            strokeDasharray="4 4"
          />

          <circle
            cx="150"
            cy="99"
            r="6"
            fill={orange}
            stroke="#f7f4eb"
            strokeWidth="2"
          />

          <text
            x="36"
            y="28"
            fontSize="8"
            fill={muted}
          >
            PRICE
          </text>

          <text
            x="255"
            y="170"
            textAnchor="end"
            fontSize="8"
            fill={muted}
          >
            QUANTITY
          </text>

          <text
            x="165"
            y="86"
            fontSize="8"
            fill={orange}
          >
            PRICE / DEMAND
          </text>

          <text
            x="150"
            y="188"
            textAnchor="middle"
            fontSize="7"
            fill={muted}
          >
            Illustrative demand relationship
          </text>
        </g>
      )}

      {/* UNKNOWN TOPIC — NEUTRAL FALLBACK */}

      {type === "default" && (
        <g>
          <circle
            cx="150"
            cy="94"
            r="62"
            fill="none"
            stroke={ink}
            opacity=".65"
          />

          <circle
            cx="150"
            cy="94"
            r="43"
            fill="none"
            stroke={orange}
            strokeDasharray="3 5"
          />

          <circle
            cx="150"
            cy="94"
            r="15"
            fill={orange}
          />

          <path
            d="M150 20V168M76 94H224"
            stroke={ink}
            strokeWidth=".7"
            opacity=".35"
          />

          {[
            [150, 32],
            [212, 94],
            [150, 156],
            [88, 94],
          ].map(([x, y]) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r="3.5"
              fill={ink}
            />
          ))}

          <text
            x="150"
            y="185"
            textAnchor="middle"
            fontSize="8"
            letterSpacing="2"
            fill={muted}
          >
            UNMAPPED CONCEPT
          </text>
        </g>
      )}

      {/* ARCHIVAL REGISTRATION MARKS */}

      <path
        d="M10 22V10H22M278 10H290V22M10 178V190H22M278 190H290V178"
        fill="none"
        stroke={muted}
        strokeWidth=".7"
        opacity=".6"
      />

      <text
        x="13"
        y="33"
        fontSize="6"
        letterSpacing="1"
        fill={muted}
      >
        CURIO / CONCEPT LAB
      </text>
    </svg>
  );
}

export default TopicDiagram;