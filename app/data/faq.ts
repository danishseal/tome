/** Questions shown in the FAQ preview at the bottom of the landing page. */
export const FAQS: { question: string; answer: string }[] = [
  {
    question: "What is Tome?",
    answer:
      "Tome is the intent layer for all of finance. Describe your intent, thesis or trade in plain English and Tome builds a visual workflow, monitors real-time signals, and executes actions automatically.",
  },
  {
    question: "What markets and signals do Tome support?",
    answer:
      'Tome supports spot tokens, perpetuals, tokenized stocks, and prediction markets, with more onchain and offchain assets coming soon. Strategies can use market data, news, social activity, sentiment, and other real-time signals. You can combine signals and trading actions across different markets in a single workflow.\n\nMissing an asset or data source that you want to trade?<!-- --> <a href="https://discord.gg/usetome" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 hover:text-text-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-border-strong">Let us know!</a>',
  },
  {
    question: "How much does Tome cost?",
    answer: "Tome is free during our research preview.",
  },
  {
    question: "How do I deposit/withdraw?",
    answer:
      "You can deposit using supported fiat payment methods, including Apple Pay and credit cards, or crypto assets like USDC, SOL, ETH, and BNB. Withdrawals are currently supported in stablecoins, with fiat withdrawals coming soon.",
  },
  {
    question: "How safe is this?",
    answer:
      "We don't just connect an LLM to your brokerage account and let it trade freely. Tome does not have access to user funds, we are non-custodial. Tome uses a custom execution framework with strict controls over how agents access data, build strategies, and place trades. Every action is verifiable end-to-end. You set the budget, strategy, and execution conditions. Tome operates within those boundaries, and you can pause or modify your strategies at any time.",
  },
];
