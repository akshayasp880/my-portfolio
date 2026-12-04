import type { ReactElement } from "react";

function AssessmentVisual(): ReactElement {
  return (
    <svg
      viewBox="0 0 560 330"
      role="img"
      aria-label="Concept illustration of a multimodal communication analysis dashboard"
    >
      <rect className="visual-base" x="48" y="36" width="465" height="256" rx="6" />
      <path className="visual-line" d="M48 69H513M89 69V292" />
      <circle className="visual-fill-primary" cx="66" cy="52" r="3" />
      <circle className="visual-fill-muted" cx="77" cy="52" r="3" />
      <circle className="visual-fill-muted" cx="88" cy="52" r="3" />
      <text className="visual-label" x="110" y="55">
        COMMUNICATION / ASSESSMENT
      </text>
      <path
        className="visual-primary"
        d="M63 91h12v12H63zM63 124h12M63 132h12M63 152h12M63 160h12M63 180h12M63 188h12"
      />
      <text className="visual-text" x="109" y="94">
        Multimodal insights
      </text>
      <text className="visual-label" x="109" y="110">
        BODY LANGUAGE · SPEECH · CONTENT
      </text>
      <rect className="visual-base" x="110" y="127" width="145" height="139" rx="4" />
      <path
        className="visual-line"
        d="M122 139h16M122 139v16M243 139h-16M243 139v16M122 252h16M122 252v-16M243 252h-16M243 252v-16"
      />
      <ellipse className="visual-line" cx="182" cy="177" rx="21" ry="27" />
      <path className="visual-line" d="M174 204v13m16-13v13M155 228l19-11h16l20 11 10 27h-76z" />
      <path
        className="visual-cyan"
        d="M164 170l18-13 18 13-7 21-11 9-11-9zM164 170l29 21M200 170l-29 21M174 217l8 22 8-22M155 228l27 11 28-11"
      />
      <circle className="visual-fill-cyan" cx="182" cy="157" r="2.5" />
      <circle className="visual-fill-cyan" cx="164" cy="170" r="2.5" />
      <circle className="visual-fill-cyan" cx="200" cy="170" r="2.5" />
      <circle className="visual-fill-cyan" cx="182" cy="200" r="2.5" />
      <circle className="visual-fill-cyan" cx="182" cy="239" r="2.5" />
      <rect className="visual-base" x="271" y="127" width="222" height="65" rx="4" />
      <text className="visual-label" x="285" y="143">
        SPEECH DELIVERY
      </text>
      <path
        className="visual-primary"
        d="M285 168h9l5-8 5 17 6-21 6 25 6-30 6 26 6-16 6 8 6-4 6 9 6-22 6 30 6-37 6 31 6-17 6 13 6-6 6 3h22"
      />
      <rect className="visual-base" x="271" y="202" width="104" height="64" rx="4" />
      <rect className="visual-base" x="385" y="202" width="108" height="64" rx="4" />
      <text className="visual-label" x="282" y="219">
        TOPIC RELEVANCE
      </text>
      <path className="visual-fill-muted" d="M282 234h79v4h-79zM282 244h59v4h-59z" />
      <path className="visual-fill-cyan" d="M282 234h63v4h-63z" />
      <text className="visual-label" x="396" y="219">
        AI FEEDBACK
      </text>
      <path
        className="visual-fill-muted"
        d="M396 234h78v3h-78zM396 243h64v3h-64zM396 252h48v3h-48z"
      />
    </svg>
  );
}

function EmotionVisual(): ReactElement {
  return (
    <svg
      viewBox="0 0 560 280"
      role="img"
      aria-label="Concept illustration of facial landmark and emotion detection"
    >
      <path
        className="visual-line"
        d="M0 70H560M0 140H560M0 210H560M70 0V280M140 0V280M210 0V280M280 0V280M350 0V280M420 0V280M490 0V280"
        opacity="0.35"
      />
      <rect className="visual-base" x="137" y="35" width="286" height="210" rx="5" />
      <path
        className="visual-cyan"
        d="M161 57h22M161 57v22M399 57h-22M399 57v22M161 223h22M161 223v-22M399 223h-22M399 223v-22"
      />
      <ellipse className="visual-line" cx="280" cy="132" rx="47" ry="65" />
      <path
        className="visual-primary"
        d="M250 101l30-20 30 20 8 35-18 44-20 13-20-13-18-44zM250 101l60 0M250 101l30 33 30-33M242 136l38-2 38 2M260 180l20-46 20 46M260 180h40M250 101l10 79M310 101l-10 79M280 81v112"
      />
      {[
        [250, 101],
        [280, 81],
        [310, 101],
        [242, 136],
        [280, 134],
        [318, 136],
        [260, 180],
        [300, 180],
        [280, 193],
      ].map(([x, y], i) => (
        <circle className="visual-fill-cyan" key={i} cx={x} cy={y} r="2.5" />
      ))}
      <path className="visual-line" d="M265 120h-14M295 120h14M266 160q14 12 28 0" />
      <rect className="visual-soft-primary" x="368" y="104" width="122" height="50" rx="4" />
      <text className="visual-text" x="384" y="126">
        EMOTION ANALYSIS
      </text>
      <text className="visual-label" x="384" y="143">
        5 EXPRESSION CLASSES
      </text>
      <path className="visual-cyan" d="M317 135h51" strokeDasharray="3 4" />
      <text className="visual-label" x="168" y="211">
        FACE LANDMARK DETECTION
      </text>
    </svg>
  );
}

function VoiceVisual(): ReactElement {
  const bars = [
    10, 17, 30, 22, 42, 65, 39, 80, 56, 99, 68, 112, 73, 100, 58, 86, 44, 66, 34, 46, 25, 32, 16,
    10,
  ];
  return (
    <svg
      viewBox="0 0 560 280"
      role="img"
      aria-label="Concept illustration of a voice assistant waveform"
    >
      <circle className="visual-line" cx="280" cy="137" r="112" />
      <circle className="visual-line" cx="280" cy="137" r="85" strokeDasharray="3 6" />
      <path className="visual-line" d="M70 137H490" />
      {bars.map((height, i) => (
        <rect
          className={i % 3 === 0 ? "visual-fill-cyan" : "visual-fill-primary"}
          key={i}
          x={134 + i * 12}
          y={137 - height / 2}
          width="4"
          height={height}
          rx="2"
        />
      ))}
      <text className="visual-text" x="252" y="217">
        J A R V I S
      </text>
      <text className="visual-label" x="209" y="234">
        VOICE · INTELLIGENCE · ACTION
      </text>
      <text className="visual-label" x="35" y="39">
        EXPLORING VOICE INTERACTION
      </text>
    </svg>
  );
}

function ClimateVisual(): ReactElement {
  return (
    <svg
      viewBox="0 0 560 280"
      role="img"
      aria-label="Concept illustration of climate data, forecasts and environmental risks"
    >
      <circle className="visual-line" cx="198" cy="136" r="84" />
      <ellipse className="visual-line" cx="198" cy="136" rx="35" ry="84" />
      <ellipse className="visual-line" cx="198" cy="136" rx="64" ry="84" />
      <ellipse className="visual-line" cx="198" cy="136" rx="84" ry="30" />
      <ellipse className="visual-line" cx="198" cy="136" rx="84" ry="60" />
      <path className="visual-line" d="M114 136H282M198 52V220" />
      <path
        className="visual-cyan"
        d="M157 71l-18 20 9 15 24 4 4 23-13 14 11 26 15 10 7-26 19-11 4-23 20-12-12-22-28-6-13-20z"
        opacity="0.8"
      />
      <circle className="visual-fill-cyan" cx="174" cy="104" r="4" />
      <circle className="visual-fill-primary" cx="217" cy="150" r="4" />
      <path className="visual-primary" d="M219 150l68-52h51" strokeDasharray="4 4" />
      <rect className="visual-base" x="322" y="64" width="176" height="151" rx="5" />
      <text className="visual-text" x="338" y="85">
        CLIMATE INTELLIGENCE
      </text>
      <text className="visual-label" x="338" y="104">
        FORECAST / RISK / ACTION
      </text>
      <path className="visual-line" d="M339 172H481M339 127H481M339 150H481" />
      <path className="visual-cyan" d="M339 171l21-11 20 3 20-25 20 8 20-27 21 6 20-14" />
      <path
        className="visual-primary"
        d="M339 175l21-5 20 8 20-9 20-5 20 7 21-15 20-10"
        strokeDasharray="4 3"
      />
      <text className="visual-label" x="338" y="199">
        PREDICT. EXPLAIN. DECIDE.
      </text>
    </svg>
  );
}

export function ProjectVisual({ id }: { readonly id: string }): ReactElement {
  let visual: ReactElement;
  switch (id) {
    case "multimodal": {
      visual = <AssessmentVisual />;
      break;
    }
    case "emotion": {
      visual = <EmotionVisual />;
      break;
    }
    case "jarvis": {
      visual = <VoiceVisual />;
      break;
    }
    default: {
      visual = <ClimateVisual />;
    }
  }
  return (
    <div className="project-visual">
      {visual}
      <span className="visual-caption">PROJECT CONCEPT VISUAL</span>
    </div>
  );
}
