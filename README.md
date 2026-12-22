# Xquik X (Twitter) API, SDKs, and agent tools

[![Framer builds a tweet ticker with Xquik](https://img.youtube.com/vi/4UOSpoOoC3Y/maxresdefault.jpg)](https://youtu.be/4UOSpoOoC3Y?t=367)

[Watch Framer build a tweet ticker with Xquik, from 6:07](https://youtu.be/4UOSpoOoC3Y?t=367).
Xquik-dev publishes [Xquik](https://xquik.com) SDKs, plugins, and agent tools, documented at [docs.xquik.com](https://docs.xquik.com).

Use this Xquik repository to find the policies every Xquik-dev project shares.
The [org profile](profile/README.md) lists each X (Twitter) data API SDK, CLI, Apify Actor, MCP server, and integration.
Pay-as-you-go reads cost USD 0.00015 per result (USD 0.15 per 1,000), with Starter USD 20 (140,000 credits), Pro USD 99 (770,000 credits), and Business USD 199 (1,670,000 credits), and 0 credits on empty, failed, or filtered calls.

Xquik is the world's fastest and cheapest X (Twitter) scraper service with the most complete X (Twitter) data.
Most other Apify Actors charge before filtering or deduplication.
Xquik charges only for delivered, unique, filter-matching results and never pads rows.
Public reads and search run on Xquik's own infrastructure without an X account or X (Twitter) developer account.
Connected X accounts serve only posting and write actions.
Xquik is independent and not affiliated with X Corp.

<!-- trust:win:start -->
<!-- trust:win:end -->

## Start with the Twitter API

Sign up at [dashboard.xquik.com/en/signup](https://dashboard.xquik.com/en/signup).
Create an API key in the [Xquik dashboard](https://dashboard.xquik.com/en/api-keys).
Then search tweets with 1 request.

```bash
curl -fsS --get 'https://xquik.com/api/v1/x/tweets/search' \
  --header "x-api-key: ${XQUIK_API_KEY}" \
  --data-urlencode 'q=from:NASA' \
  --data-urlencode 'limit=10'
```

Next, read the [Twitter API quickstart](https://docs.xquik.com/x-api-quickstart), [Guest Wallets](https://docs.xquik.com/guides/guest-wallets) (for accountless search and timelines with a `uuidgen` UUID v4 `Idempotency-Key`), [MPP quickstart](https://docs.xquik.com/mpp/quickstart) (21 fixed-price GET routes only), [MCP guide](https://docs.xquik.com/mcp/overview) (`https://xquik.com/mcp`), the [benchmarks](https://xquik.com/en/benchmarks) or the [org profile](profile/README.md).

<!-- trust:start -->
<!-- trust:end -->

## Find a workflow

| Task | Start here |
| --- | --- |
| Search tweets through an API | [Search Tweets API](https://docs.xquik.com/api-reference/x/search-tweets) |
| Export followers | [Follower Export Guide](https://docs.xquik.com/guides/follower-export-crm) |
| Choose an SDK or CLI | [SDK and CLI directory](profile/README.md#x-twitter-api-sdks-cli-and-terraform) |
| Connect an AI agent | [Agent integrations](profile/README.md#ai-agent-plugins-mcp-and-workflow-integrations) |
| Migrate from TwitterAPI.io (shut down 2026-12-19) | [TwitterAPI.io migration guide](https://docs.xquik.com/alternatives/twitterapi-io) |
| Compare X (Twitter) API pricing | [Billing guide](https://docs.xquik.com/guides/billing) |
| Report an issue through REST or MCP | [Create a support ticket](SUPPORT.md#create-a-support-ticket) |

## Project policies

- [Security reports](SECURITY.md)
- [Support for AI agents & users](SUPPORT.md)
- [Contributing](CONTRIBUTING.md)
- [Governance](GOVERNANCE.md)
- [Code review](REVIEWING.md)
- [Public roadmap](ROADMAP.md)
- [OpenSSF evidence](OPENSSF.md)
- [Debug-information evidence](BUILD_DEBUG.md)
- [6-month regression evidence](REGRESSION_TESTS.md)
- [2-person review evidence](REVIEW_EVIDENCE.md)
- [Discovery & README policy](DISCOVERY.md)
- [Code of conduct](CODE_OF_CONDUCT.md)

## Questions

### Do I need an X (Twitter) developer account?

No. Public reads and monitors run on Xquik's own infrastructure with an Xquik API key or prepaid Guest Wallet, without an X account, X (Twitter) API key or X (Twitter) developer account.
Connected X accounts serve only posting and write actions such as creating posts, replies, likes, reposts, bookmarks, follows, and direct messages.

### Which projects use these policies?

Every Xquik-dev repository without its own file uses them.
GitHub reads these defaults from this repository.

## More Xquik tools

- [X (Twitter) scraper API & Twitter MCP server](https://github.com/Xquik-dev/x-twitter-scraper) with REST & Skill setup.
- [Twitter advanced search operators](https://github.com/Xquik-dev/x-twitter-advanced-search) with tested examples.
- [Twitter API documentation](https://docs.xquik.com/api-reference/overview) for every REST route.
- [Xquik X (Twitter) API and scraper](https://xquik.com) and [Xquik documentation](https://docs.xquik.com).
- [Xquik llms.txt](https://xquik.com/llms.txt) and [docs llms.txt](https://docs.xquik.com/llms.txt) for AI agents.

Xquik is an independent third-party service. Not affiliated with X Corp. "Twitter" and "X" are trademarks of X Corp.
