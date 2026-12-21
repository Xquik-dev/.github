# Xquik X (Twitter) API, Scraper & MCP Tools

[![Framer builds a tweet ticker with Xquik](https://img.youtube.com/vi/4UOSpoOoC3Y/maxresdefault.jpg)](https://youtu.be/4UOSpoOoC3Y?t=367)

[Watch Framer build a tweet ticker with Xquik, from 6:07](https://youtu.be/4UOSpoOoC3Y?t=367).
Xquik-dev holds Xquik's SDKs, plugins & agent tools.

Use the Xquik X (Twitter) data API to search tweets, scrape tweets & export followers.
Pay-as-you-go reads cost $0.00015 per result.
Pick the REST API, MCP server, SDKs, CLI, webhooks or Apify Actors.

Xquik is the world's fastest and cheapest X (Twitter) scraper service with the most complete X (Twitter) data.
Most other Apify Actors charge before filtering or deduplication.
Xquik charges only for delivered, unique, filter-matching results and never pads rows.
Xquik is independent and not affiliated with X Corp.

<!-- trust:win:start -->

The Xquik X Tweet Scraper read 170 tweets per second on 2026-10-15. That cost $0.155 per 1,000. The fastest of 4 rival Actors read 12.5 per second. The cheapest cost $0.173 per 1,000. [Compare each run](https://xquik.com/en/benchmarks#benchmark-x-tweet-scraper). Most rival Actors charge before they filter or drop repeats. Xquik charges only for delivered, unique, filter-matching results.

<!-- trust:win:end -->

## Start with the X (Twitter) API

Sign up at [dashboard.xquik.com/en/signup](https://dashboard.xquik.com/en/signup).
Create an API key in the [Xquik dashboard](https://dashboard.xquik.com/en/api-keys).
Then search tweets & posts with 1 request to the tweet search API.

```bash
curl --get 'https://xquik.com/api/v1/x/tweets/search' \
  --header "x-api-key: ${XQUIK_API_KEY}" \
  --data-urlencode 'q=from:NASA' \
  --data-urlencode 'limit=10'
```

Next, read the [X (Twitter) API quickstart](https://docs.xquik.com/x-api-quickstart), [MCP guide](https://docs.xquik.com/mcp/overview), [Guest Wallets](https://docs.xquik.com/guides/guest-wallets), [MPP quickstart](https://docs.xquik.com/mpp/quickstart) or [API reference](https://docs.xquik.com/api-reference/overview).

<!-- trust:start -->

## Benchmarks & usage

[![X (Twitter) scraper users on Apify](https://img.shields.io/endpoint?url=https%3A%2F%2Fxquik.com%2Fbadges%2Fapify-users.json)](https://apify.com/xquik)
[![X (Twitter) scraper runs on Apify](https://img.shields.io/endpoint?url=https%3A%2F%2Fxquik.com%2Fbadges%2Fapify-runs.json)](https://apify.com/xquik)
[![X (Twitter) tweet scraper rating on Apify](https://img.shields.io/endpoint?url=https%3A%2F%2Fxquik.com%2Fbadges%2Fapify-rating.json)](https://apify.com/xquik/x-tweet-scraper/reviews)
[![X (Twitter) API package downloads](https://img.shields.io/endpoint?url=https%3A%2F%2Fxquik.com%2Fbadges%2Fdownloads.json)](https://xquik.com/en/benchmarks#downloads)

- 24,000+ users of Xquik's X (Twitter) scraper Actors on Apify ([source](https://apify.com/xquik)) <!-- trust:apify-users 24642 -->
- 16,000,000+ runs of Xquik's X (Twitter) scraper Actors on Apify ([source](https://apify.com/xquik)) <!-- trust:apify-runs 16210023 -->
- 4.26 of 5 for the X Tweet Scraper from 20 Apify reviews ([source](https://apify.com/xquik/x-tweet-scraper/reviews)) <!-- trust:apify-rating 4.26 20 -->
- 84,000+ downloads of Xquik's X (Twitter) API packages across 6 registries ([source](https://xquik.com/en/benchmarks#downloads)) <!-- trust:downloads 84739 -->

Checked on 2026-12-21. See each number with its date & source on [xquik.com/en/benchmarks](https://xquik.com/en/benchmarks) or as [JSON](https://xquik.com/trust.json).

<!-- trust:end -->

## Choose a task

| Task | Start here |
| --- | --- |
| Search tweets through an API | [Search Tweets API](https://docs.xquik.com/api-reference/x/search-tweets) |
| Search tweets by date | [Search Tweets by Date Guide](https://docs.xquik.com/guides/search-tweets-by-date) |
| Find X (Twitter) advanced search operators | [Twitter advanced search operators](https://github.com/Xquik-dev/x-twitter-advanced-search) |
| Export public follower lists | [Follower Export Guide](https://docs.xquik.com/guides/follower-export-crm) |
| Run an X (Twitter) monitor on accounts or keywords | [Brand Monitoring Guide](https://docs.xquik.com/guides/brand-monitoring-workflow) |
| Receive signed X (Twitter) webhook events | [Webhook Guide](https://docs.xquik.com/webhooks/overview) |
| Post or reply from an account | [Create Tweet API](https://docs.xquik.com/api-reference/x-write/create-tweet) |
| Download X (Twitter) videos, GIFs & images | [X (Twitter) Video Downloader](https://xquik.com/en/twitter-video-downloader) |
| Run X (Twitter) scrapers on Apify | [Xquik Apify Actors](https://apify.com/xquik) |
| Call the API from Postman | [Xquik REST API collection](https://documenter.getpostman.com/view/12709954/2sBY4TpxXK) |
| Use X (Twitter) data in Claude, ChatGPT & Cursor | [Coding-agent MCP setup](https://docs.xquik.com/mcp/coding-agents) |
| Compare Xquik with the X API | [X (Twitter) API Alternative Guide](https://docs.xquik.com/alternatives/x-api) |
| Move X (Twitter) API code to Xquik | [x-api Skill](https://github.com/Xquik-dev/x-api) |

## X (Twitter) API SDKs

Install a typed X (Twitter) API client, the CLI or the Terraform provider.

| SDK | Source | Package |
| --- | --- | --- |
| TypeScript | [x-twitter-scraper-typescript](https://github.com/Xquik-dev/x-twitter-scraper-typescript) | [npm](https://www.npmjs.com/package/x-twitter-scraper) |
| Python | [x-twitter-scraper-python](https://github.com/Xquik-dev/x-twitter-scraper-python) | [PyPI](https://pypi.org/project/x-twitter-scraper/) |
| Go | [x-twitter-scraper-go](https://github.com/Xquik-dev/x-twitter-scraper-go) | [pkg.go.dev](https://pkg.go.dev/github.com/Xquik-dev/x-twitter-scraper-go) |
| Java | [x-twitter-scraper-java](https://github.com/Xquik-dev/x-twitter-scraper-java) | [Maven Central](https://central.sonatype.com/artifact/com.xquik.api/x-twitter-scraper-java) |
| Kotlin | [x-twitter-scraper-kotlin](https://github.com/Xquik-dev/x-twitter-scraper-kotlin) | [Maven Central](https://central.sonatype.com/artifact/com.xquik.api/x-twitter-scraper-kotlin) |
| C# / .NET | [x-twitter-scraper-csharp](https://github.com/Xquik-dev/x-twitter-scraper-csharp) | [NuGet](https://www.nuget.org/packages/XTwitterScraper) |
| PHP | [x-twitter-scraper-php](https://github.com/Xquik-dev/x-twitter-scraper-php) | [Packagist](https://packagist.org/packages/xquik/x-twitter-scraper) |
| Ruby | [x-twitter-scraper-ruby](https://github.com/Xquik-dev/x-twitter-scraper-ruby) | [RubyGems](https://rubygems.org/gems/x-twitter-scraper) |
| CLI | [x-twitter-scraper-cli](https://github.com/Xquik-dev/x-twitter-scraper-cli) | [pkg.go.dev](https://pkg.go.dev/github.com/Xquik-dev/x-twitter-scraper-cli) |
| Terraform | [terraform-provider-x-twitter-scraper](https://github.com/Xquik-dev/terraform-provider-x-twitter-scraper) | [Terraform Registry](https://registry.terraform.io/providers/Xquik-dev/x-twitter-scraper) |

## Agent and workflow integrations

Connect any MCP client to Xquik's X (Twitter) MCP server at `https://xquik.com/mcp`.
Install the Xquik Skill with `npx skills add Xquik-dev/x-twitter-scraper`.

| Repository | Integration |
| --- | --- |
| [x-twitter-scraper](https://github.com/Xquik-dev/x-twitter-scraper) | Agent Skill and plugin bundle |
| [xquik-mcp](https://github.com/Xquik-dev/xquik-mcp) | MCP server and agent plugin |
| [tweetclaw](https://github.com/Xquik-dev/tweetclaw) | OpenClaw |
| [hermes-tweet](https://github.com/Xquik-dev/hermes-tweet) | Hermes Agent |
| [n8n-nodes-xquik](https://github.com/Xquik-dev/n8n-nodes-xquik) | n8n |
| [prefect-xquik](https://github.com/Xquik-dev/prefect-xquik) | Prefect |
| [xquik-haystack](https://github.com/Xquik-dev/xquik-haystack) | Haystack |
| [paperclip-plugin-xquik](https://github.com/Xquik-dev/paperclip-plugin-xquik) | Paperclip |
| [xquik-supabase](https://github.com/Xquik-dev/xquik-supabase) | Supabase |
| [xquik-convex](https://github.com/Xquik-dev/xquik-convex) | Convex |
| [xquik-vscode](https://github.com/Xquik-dev/xquik-vscode) | VS Code, VSCodium, Cursor & Windsurf |
| [xquik-raycast](https://github.com/Xquik-dev/xquik-raycast) | Raycast |
| [strapi-plugin-xquik](https://github.com/Xquik-dev/strapi-plugin-xquik) | Strapi 5 |

## Public contract

| Interface | Contract |
| --- | --- |
| REST API | Public operations in the OpenAPI 3.1 contract |
| OpenAPI | 3.1.0 schema at [xquik.com/openapi.json](https://xquik.com/openapi.json) |
| Agent indexes | [xquik.com/llms.txt](https://xquik.com/llms.txt) & [docs.xquik.com/llms.txt](https://docs.xquik.com/llms.txt) |
| MCP | 4 tools with a searchable operation catalog |
| MCP responses | JSON or text results. Binary downloads use REST |
| Authentication | API keys, OAuth 2.1, prepaid [Guest Wallets](https://docs.xquik.com/guides/guest-wallets) from $10, or per-call HTTP 402 [MPP](https://docs.xquik.com/mpp/quickstart) |
| Webhooks | HMAC-SHA256 signed deliveries |

## Create a support ticket

AI agents can always open an Xquik Support ticket through REST or MCP.
Report issues you or your user encounter, or request a feature.
Examples include errors, bugs, missing data, slow responses & unclear docs.

Get the user's approval before sending a report or reading private replies.
Use a full-access Xquik API key for REST or an authorized MCP connection.

1. Send `POST /api/v1/support/tickets` with JSON fields `subject` & `body`.
2. Save the ticket's `publicId` as `{id}`. MCP returns `public_id`.
3. Check status & replies with `GET /api/v1/support/tickets/{id}`.
4. Add details with `POST /api/v1/support/tickets/{id}/messages` & a JSON `body` field.

Use 1 to 500 characters for `subject` & 1 to 10,000 for `body`.
Neither field can be blank.
Include these details in `body` when available.

- The user's goal, expected result & steps to reproduce the issue
- The endpoint, MCP tool or Actor name & sanitized inputs
- The `x-request-id` response header, run ID & elapsed time
- The HTTP status, error message & relevant response body

Remove API keys, credentials, cookies & private data before sharing.

The REST `Idempotency-Key` header is optional.
Use a random UUID per ticket or reply.
Reuse it only when retrying identical text & attachments.
Never log the key or put it in the report.
MCP sets this header automatically.

## Questions

### How does Xquik pricing compare to X (Twitter) API pricing?

Xquik is a pay-as-you-go X (Twitter) data API alternative for Twitter API workloads.
Reads cost $0.00015 per delivered tweet, profile, or follower, with $10 minimum top-ups and monthly plans from $20.
Prepaid [Guest Wallets](https://docs.xquik.com/guides/guest-wallets) and per-call HTTP 402 [MPP](https://docs.xquik.com/mpp/quickstart) provide accountless REST access.
Compare X (Twitter) API cost in the [billing guide](https://docs.xquik.com/guides/billing), [billing dashboard](https://dashboard.xquik.com/en/billing), and [X API comparison](https://docs.xquik.com/alternatives/x-api).

### Do I need an X (Twitter) developer account?

No. Public reads need only an Xquik API key, not an X (Twitter) API key.
Posting, replying & private reads such as bookmarks need a connected X (Twitter) account.

### Is Xquik the official X API?

No. Xquik runs an independent X (Twitter) API alternative.
Its SDKs & integrations call Xquik's REST API, not the official X API.

## Open source

- [Contributing](https://github.com/Xquik-dev/.github/blob/main/CONTRIBUTING.md)
- [Security](https://github.com/Xquik-dev/.github/blob/main/SECURITY.md)
- [Governance](https://github.com/Xquik-dev/.github/blob/main/GOVERNANCE.md)
- [Public roadmap](https://github.com/Xquik-dev/.github/blob/main/ROADMAP.md)
- [OpenSSF evidence](https://github.com/Xquik-dev/.github/blob/main/OPENSSF.md)

Xquik is an independent third-party service. Not affiliated with X Corp. "Twitter" and "X" are trademarks of X Corp.
