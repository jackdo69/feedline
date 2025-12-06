## NEWS Mode (Default)

#### Fast, real-time updates from Guardian + Reddit

```
> NewsReader v1.0 - NEWS MODE
> Type 'help' for commands

> fetch finance
Fetching latest finance news...

[NEWS] The Guardian - Fed Signals Rate Changes Ahead
  └─ Federal Reserve officials indicated potential policy shifts...
  └─ https://theguardian.com/...

[NEWS] Reddit r/finance - Discussion on Market Volatility
  └─ Users are debating the impact of recent tech earnings...
  └─ https://reddit.com/r/finance/...

[NEWS] The Guardian - Tech Stocks Rally After Earnings
  └─ Major technology companies exceeded expectations...
  └─ https://theguardian.com/...
```

## ARTICLES Mode

#### Deep-dive, long-form content from Substack

```
> NewsReader v1.0 - ARTICLES MODE
> Type 'help' for commands

> fetch finance
Fetching latest finance articles...

[ARTICLE] Stratechery - The Future of FinTech Regulation
  └─ An in-depth analysis of how regulatory frameworks are evolving...
  └─ https://stratechery.substack.com/...

[ARTICLE] Money Stuff - Understanding the SVB Collapse
  └─ Matt Levine breaks down the structural issues that led to...
  └─ https://bloomberg.substack.com/...

[ARTICLE] The Diff - Venture Capital in 2025
  └─ How the funding landscape has fundamentally shifted...
  └─ https://diff.substack.com/...
```

## Visual Distinction in Terminal UI

**NEWS mode** (fast scanning aesthetic):

- Brighter green text
- Shorter summaries (1-2 sentences)
- Quick scan layout
- Tag: `[NEWS]`

**ARTICLES mode** (reading aesthetic):

- Slightly dimmed/amber text
- Longer summaries (2-3 sentences)
- More reading-focused layout
- Tag: `[ARTICLE]`

## Usage Pattern Example

```
> fetch finance
[Shows 5 latest finance news from Guardian + Reddit]

> mode articles
Switched to ARTICLES mode

> fetch finance
[Shows 5 latest finance articles from curated Substacks]

> mode news
Switched to NEWS mode

> fetch health
[Shows 5 latest health news]
```
