/**
 * Local stand-in for a model. Produces a short "thinking" plan and a reply
 * derived from the prompt so the UI can be exercised without a backend.
 */

const STEP_SETS = [
  ["Reading your request", "Checking market data", "Drafting a response"],
  ["Parsing conditions", "Looking up live odds", "Setting up the alert"],
  ["Understanding the strategy", "Backtesting on recent data", "Summarising results"],
];

function pick(list, seed) {
  return list[Math.abs(seed) % list.length];
}

function hash(text) {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0;
  return h;
}

export function planFor(prompt) {
  return pick(STEP_SETS, hash(prompt));
}

/**
 * Returns `{ paragraphs, cards }`. Cards are rendered by
 * `./cards.jsx` after the text has streamed in.
 */
export function replyFor(prompt) {
  const p = prompt.toLowerCase();
  if (/alert|notify|tell me when|ping|watch/.test(p)) {
    return {
      paragraphs: ["Here's your watch—approve to start."],
      cards: [
        { type: "watch" },
        {
          type: "post",
          props: {
            tag: "Context",
            excerpt:
              "Yamal's odds jumped after Barcelona's 4–1 win on Oct 4. This post matched your watch and will be attached to the alert.",
          },
        },
      ],
    };
  }
  if (/option|call|put|flow/.test(p)) {
    return {
      paragraphs: [
        "Here's the unusual options flow in TSLA right now.",
        "Puts at the 370 strike are drawing the largest premium, with a cluster of 400 calls on the other side—traders are hedging both directions ahead of earnings.",
      ],
      cards: [{ type: "options" }],
    };
  }
  if (/nvda|nvidia|stock|share|price action|equit/.test(p)) {
    return {
      paragraphs: [
        "Here's NVDA's price action.",
        "The stock sold off through the morning before snapping back after 11 AM, finishing just under yesterday's close. Volume is running a little above its average.",
      ],
      cards: [{ type: "stock" }],
    };
  }
  if (/trader|polymarket|prediction|leaderboard|whale/.test(p)) {
    return {
      paragraphs: [
        "These are the top Polymarket traders by realised profit.",
        "Tap a name to see their recent trades. I can set a watch on any of them so you're told when they open a new position.",
      ],
      cards: [{ type: "traders" }],
    };
  }
  if (/news|post|tweet|social|headline/.test(p)) {
    return {
      paragraphs: ["Here's the most relevant post I found."],
      cards: [{ type: "post" }],
    };
  }
  if (/buy|sell|trade|long|short|position/.test(p)) {
    return {
      paragraphs: [
        "Here's how I'd approach that trade.",
        "Before placing anything I'd confirm the venue, the size, and whether you want a limit or market order. I can also wrap it in a rule so it only executes when your conditions hold.",
        "Say the word and I'll stage the order for your review.",
      ],
      cards: [],
    };
  }
  if (/strategy|backtest|workflow|automate/.test(p)) {
    return {
      paragraphs: [
        "I can turn that into a strategy.",
        "I'll map the signals you described to triggers, connect each trigger to an action, and run a quick backtest over the last twelve months so you can see how it would have behaved.",
        "Open the graph to tweak thresholds visually, or keep refining it here.",
      ],
      cards: [],
    };
  }
  return {
    paragraphs: [
      "Here's a quick take.",
      `You asked: “${prompt.trim()}”. I'd start by pulling the most recent data, then lay out the key numbers and what they imply before suggesting a next step.`,
      "Tell me if you'd like a deeper dive on any part of this.",
    ],
    cards: [],
  };
}

export function titleFor(prompt) {
  const words = prompt.trim().split(/\s+/).slice(0, 6).join(" ");
  return words.length < prompt.trim().length ? `${words}…` : words;
}

export const SUGGESTIONS = [
  "Alert me when Lamine Yamal's Ballon d'Or odds exceed 65%.",
  "Show me NVDA's price action today.",
  "What's the unusual options flow in TSLA?",
  "Who are the top Polymarket traders right now?",
];

export const SEED_CONVERSATIONS = [
  {
    id: "c-1",
    title: "Ballon d'Or odds alert",
    group: "Today",
    messages: [
      {
        id: "m-1",
        role: "user",
        text: "Alert me when Lamine Yamal's Ballon d'Or odds exceed 65%.",
      },
      {
        id: "m-2",
        role: "assistant",
        text: ["Here's your watch—approve to start."],
        cards: [{ type: "watch" }],
        steps: ["Parsing conditions", "Looking up live odds", "Setting up the alert"],
      },
    ],
  },
  {
    id: "c-2",
    title: "El Niño oil strategy",
    group: "Today",
    messages: [],
  },
  {
    id: "c-3",
    title: "Weekly ETH DCA",
    group: "Yesterday",
    messages: [],
  },
  {
    id: "c-4",
    title: "Fed decision positioning",
    group: "Previous 7 days",
    messages: [],
  },
  {
    id: "c-5",
    title: "Compare NVDA vs AMD",
    group: "Previous 7 days",
    messages: [],
  },
];
