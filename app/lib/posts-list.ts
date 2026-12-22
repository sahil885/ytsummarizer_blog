export type PostListEntry = {
  slug: string
  title: string
  description: string
  date: string
}

export const allPosts: PostListEntry[] = [
  // Batch 12 (Dec 2026): the official Ask YouTube route, target of the AI-summary cluster.
  { slug: 'how-to-summarize-video-with-ask-youtube', title: "How to Summarize a YouTube Video With Ask YouTube (Free, 2026)", description: "YouTube can summarize a video for you: tap Ask below the player and choose the summarize prompt. Steps for phone, computer and TV, better prompts, and its limits.", date: '2026-12-22' },

  // Batch 11 (Dec 2026): YouTube Recap cluster — "why is my youtube recap in korean" etc., 2,500+ impressions
  // in 28 days at positions 6-8 with no dedicated page; plus "[Foreign]" in captions.
  { slug: 'why-is-my-youtube-recap-in-another-language', title: "Why Is My YouTube Recap in Korean (or Another Language)? What You Can Do", description: "YouTube Recap showing in Korean, Chinese, Japanese or Spanish? Why YouTube picks the language, why you can't change it once it's made, and what you can do instead.", date: '2026-12-14' },
  { slug: 'youtube-recap-not-showing', title: "YouTube Recap Not Showing or \"No Recap Available\"? Why (2026)", description: "No YouTube Recap this year? The message usually means not enough eligible watch history. Every reason you might not have one, what you can fix, and where to look.", date: '2026-12-14' },
  { slug: 'youtube-captions-say-foreign', title: "Why Do YouTube Captions Say \"Foreign\" or \"Heat\"? What It Means", description: "Random \"foreign\" or \"heat\" in YouTube captions? It's the automatic captions guessing at music, noise, silence or another language. Why it happens and how to fix it.", date: '2026-12-14' },

  // Batch 10 (Dec 2026): "connect youtube to chatgpt" (GSC position 72, no page targeting it).
  { slug: 'connect-youtube-to-chatgpt', title: "How to Connect YouTube to ChatGPT (2026): What Works and What Doesn't", description: "There's no official YouTube connector for ChatGPT. What third-party apps and connectors actually do, what access they ask for, and the simplest way to get a video into ChatGPT.", date: '2026-12-07' },

  // Batch 9 (Dec 2026): lifetime-deal buying intent, plus captions-cluster gaps from
  // 28-day GSC data ("youtube cc not working", "captions not working today", transcript search).
  { slug: 'youtube-summarizer-lifetime-deals-compared', title: "YouTube Summarizer Lifetime Deals (2026): 5 Compared, and What to Check", description: "YouTube summarizer lifetime deals run from $19.99 to $199. What each includes, the catches — API bills, sold-out deals, daily limits — and how to judge one.", date: '2026-12-02' },
  { slug: 'are-youtube-captions-down', title: "Are YouTube Captions Down Right Now? How to Tell in 2 Minutes", description: "Captions failing on every video? How to tell a YouTube-wide outage from a problem with your device, app or network — and what to do in each case.", date: '2026-12-02' },
  { slug: 'youtube-cc-button-not-working', title: "YouTube CC Button Not Working or Greyed Out? What It Means", description: "CC greyed out, missing, or clicking it does nothing? What each one means on YouTube, the fixes for desktop, phone and TV, and when there is no fix.", date: '2026-12-02' },
  { slug: 'search-inside-youtube-video-transcript', title: "How to Search Inside a YouTube Video for a Word or Phrase", description: "Find the exact moment someone says something in a YouTube video: search the transcript with Ctrl+F, jump to the timestamp, and what to do on a phone.", date: '2026-12-02' },
  { slug: 'youtube-auto-captions-wrong-language', title: "YouTube Auto-Generated Captions in the Wrong Language? Why and How to Fix", description: "Auto-captions showing gibberish in another language? Usually the video's language is set wrong in YouTube Studio. The fix for creators, and what viewers can do.", date: '2026-12-02' },

  // Batch 8 (Nov 2026): gaps from 28-day GSC data around the captions cluster,
  // which now carries most of the blog's 31.5k impressions.
  { slug: 'youtube-subtitles-not-showing', title: "YouTube Subtitles Not Showing? Fixes for Phone, TV and Browser", description: "Subtitles turned on but nothing appears — or they vanish on your phone or TV? The settings that hide them, device-specific fixes, and how to tell if the video simply has none.", date: '2026-11-26' },
  { slug: 'youtube-caption-track-failed-to-update', title: "\"Your Caption Track Failed to Update\" on YouTube: How to Fix It", description: "YouTube Studio saying your caption track failed to update? The usual causes — file format, encoding, overlapping timestamps, browser issues — and the fixes that get the upload through.", date: '2026-11-26' },
  { slug: 'youtube-automatic-captions-not-available', title: "YouTube Automatic Captions Not Available? Why and How to Fix", description: "No auto-generated captions on a video? The reasons YouTube doesn't create them, what creators can fix in Studio, and what viewers can do instead.", date: '2026-11-26' },
  { slug: 'add-youtube-playlist-to-notebooklm', title: "How to Add a YouTube Playlist to NotebookLM (2026)", description: "NotebookLM won't take a playlist link. How to get a whole YouTube playlist into a notebook anyway, the limits you'll hit, and a faster option for summaries.", date: '2026-11-26' },
  { slug: 'tldr-this-alternatives', title: "TLDR This Alternatives for YouTube Videos (2026)", description: "Using TLDR This but need something built for YouTube? Five alternatives compared on long-video handling, output structure, signup and price.", date: '2026-11-26' },

  // Nov 2026: pay-as-you-go roundup for the ChatGPT question 'pay-as-you-go YouTube summarizer that
  // uses credits instead of a subscription' (AI Takeaway, Condensr, Bite and YT Summarizer by cost per video).
  { slug: 'pay-as-you-go-youtube-summarizers', title: "Pay-As-You-Go YouTube Summarizers: Cost per Video (2026)", description: "AI Takeaway, Condensr and Bite sell credits, not subscriptions. Real cost per video compared, plus YT Summarizer's $29 one-time alternative. Dec 2026.", date: '2026-11-08' },

  // Nov 2026: head-to-heads with the pay-once tools ChatGPT lists next to YT Summarizer
  // for "YouTube summarizer I can pay for once" (AISumvid, TubeOnAI, Strawberry, and the
  // two extensions named YouTube Summary with ChatGPT & Claude). Built for follow-up questions.
  { slug: 'aisumvid-vs-ytsummarizer', title: "AISumvid vs YT Summarizer (2026): Two $29 Lifetime Deals Compared", description: "Both sell a $29 lifetime plan. AISumvid: 3 free videos a day, no daily cap. YT Summarizer: 20 a day, a refund policy and a known maker. Which to pick.", date: '2026-11-07' },
  { slug: 'tubeonai-vs-ytsummarizer', title: "TubeOnAI vs YT Summarizer (2026): Subscription or a $29 Lifetime Deal?", description: "TubeOnAI's $59 AppSumo lifetime deal is sold out, so it now costs $9 to $29 a month. YT Summarizer is $29 once for lifetime access. When each one wins.", date: '2026-11-07' },
  { slug: 'strawberry-vs-ytsummarizer', title: "Strawberry vs YT Summarizer (2026): A $199 or a $29 Lifetime Deal?", description: "Strawberry is a YouTube Chrome extension with hover summaries, $5 to $12 a month or $199 lifetime. YT Summarizer is a web app at $29 lifetime. Which to pick.", date: '2026-11-07' },
  { slug: 'youtube-summary-with-chatgpt-and-claude-vs-ytsummarizer', title: "YouTube Summary with ChatGPT & Claude vs YT Summarizer (2026)", description: "Two Chrome extensions share the name YouTube Summary with ChatGPT & Claude. What each does, what the $19.99 lifetime unlocks, and when YT Summarizer is simpler.", date: '2026-11-07' },

  // Batch 7 (Oct 2026): decision-stage intent. Troubleshooting wins clicks but
  // carries problem intent (198 blog clicks -> 23 app sessions), and Batch 2's
  // competitor *reviews* failed because brand searchers don't want a rival's
  // opinion. These target the narrow moment someone is deciding whether and what
  // to pay for — all uncovered by the existing 183 posts.
  { slug: 'cheapest-youtube-summarizer-2026', title: "The Cheapest YouTube Summarizer in 2026 (Real Costs)", description: "Cheapest isn't the lowest sticker price — it's cost per summary at your actual usage. The real annual cost of every major option, and which is cheapest for how much you watch.", date: '2026-10-23' },
  { slug: 'youtube-summarizer-free-trial-ended', title: "Free Trial Ended on Your YouTube Summarizer? Your Options", description: "Trial just expired and you're being asked to subscribe? Work out whether you actually need to pay, what the genuinely free options give you, and how to avoid this again.", date: '2026-10-23' },
  { slug: 'how-many-youtube-summaries-do-you-need', title: "How Many YouTube Summaries Do You Actually Need a Month?", description: "Most people badly overestimate how many video summaries they'll use, then overpay. How to work out your real number in two minutes, and what it means for which plan to buy.", date: '2026-10-23' },
  { slug: 'switching-youtube-summarizer-what-to-check', title: "Switching YouTube Summarizers? 7 Things to Check First", description: "Before you move to another summarizer: what to export, which limits are hidden in the terms, and the seven checks that stop you switching into the same problem again.", date: '2026-10-23' },
  { slug: 'youtube-summarizer-hidden-costs', title: "The Hidden Costs of YouTube Summarizers (What to Check)", description: "The sticker price is rarely the real price. Quotas on 'unlimited' plans, annual auto-renewals, long-video limits and billing surprises — what to read before you buy.", date: '2026-10-23' },
  { slug: 'is-notegpt-safe', title: "Is NoteGPT Safe and Legit? What to Check Before Signing Up", description: "Wondering whether NoteGPT is safe to use? What any YouTube summarizer can actually access, the permissions worth checking, and how to evaluate one for yourself.", date: '2026-10-23' },
  { slug: 'youtube-summarizer-for-heavy-users', title: "Best YouTube Summarizer for Heavy Use (50+ Videos a Month)", description: "Summarizing dozens of videos a month? The constraints that only show up at volume — caps, long-video truncation, cost per summary, and searchable libraries — compared.", date: '2026-10-23' },
  { slug: 'do-you-need-to-pay-for-youtube-summarizer', title: "Do You Actually Need to Pay for a YouTube Summarizer?", description: "An honest answer: most people don't. Who genuinely benefits from paying, who is being upsold, and how to tell which one you are before spending anything.", date: '2026-10-23' },

  // Oct 2026: the no-signup cluster was skipped for six batches because we could
  // not honestly serve it — the daily no-account free tier changes that. Observed
  // queries: "youtube video summarizer ai free no sign up", "youtube summarizer
  // no login", plus "summarize without ai" / "summarize tool not ai".
  { slug: 'youtube-summarizer-no-sign-up', title: "YouTube Summarizer With No Sign Up: What Actually Works", description: "Want a YouTube summary without creating an account? Which tools genuinely need no signup, which ask for one the moment you paste a link, and what each gives you free.", date: '2026-10-02' },
  { slug: 'summarize-youtube-video-without-ai', title: "How to Summarize a YouTube Video Without AI (5 Methods)", description: "Don't want an AI summary? Five ways to get the substance of a video using YouTube's own features and your own reading — plus honestly, where AI still beats them.", date: '2026-10-02' },

  // Batch 6 (Sep 2026): adjacent failure modes. Query-verified gaps were largely
  // exhausted by Batch 5 (remainder are 1-4 impressions each), and GSC only
  // surfaces queries we already impress for — it cannot reveal demand for topics
  // with no page at all. So this batch extends the proven shape into untouched
  // ground, with four topics still anchored in observed queries: "you-tldr
  // alternative", "best youtube video summary prompt", "notegpt delete account"
  // (4 impr), and the transcript/caption-mismatch cluster.
  { slug: 'youtube-transcript-only-showing-partial', title: "YouTube Transcript Only Showing Part of the Video? Why", description: "Transcript stops halfway, starts late, or skips whole sections? The four reasons a caption track comes up short, and how to tell a display problem from a genuine gap.", date: '2026-09-22' },
  { slug: 'copy-youtube-transcript-not-working', title: "Can't Copy a YouTube Transcript? Here's What Works", description: "Selection jumping, copy pasting nothing, or timestamps ruining the text? Why copying from the transcript panel misbehaves, and the sequence that gets clean text every time.", date: '2026-09-22' },
  { slug: 'youtube-auto-translate-captions-wrong', title: "YouTube Auto-Translate Captions Wrong or Nonsense? Fix", description: "Auto-translated captions reading like gibberish, or translating a video already in your language? Why it happens, how to turn it off, and when to distrust the text.", date: '2026-09-22' },
  { slug: 'youtube-summary-repetitive-duplicate', title: "AI Summary Repeating the Same Points? Why It Happens", description: "Summary that says the same thing three times, or lists near-identical bullets? The causes — chunked processing, repetitive source material, weak prompts — and fixes.", date: '2026-09-22' },
  { slug: 'youtube-summarizer-not-working-safari', title: "YouTube Summarizer Not Working in Safari? Causes and Fixes", description: "Summarizer extension missing in Safari, or blocked by tracking prevention? Why Safari behaves differently from Chrome, what you can change, and what you cannot.", date: '2026-09-22' },
  { slug: 'youtube-summarizer-not-working-ipad', title: "YouTube Summarizer Not Working on iPad? What Actually Works", description: "Expecting your desktop summarizer to work on iPad and finding nothing? Why iPadOS behaves like a phone here despite desktop-class browsing, and the setup that works.", date: '2026-09-22' },
  { slug: 'grok-youtube-summary-not-working', title: "Grok Not Summarizing YouTube Videos? Causes and Fixes", description: "Grok returning a vague summary, refusing a YouTube link, or describing a video it never processed? What Grok can actually read, and how to spot a guessed summary.", date: '2026-09-22' },
  { slug: 'chatgpt-atlas-youtube-summary-not-working', title: "ChatGPT Atlas Not Summarizing YouTube? Causes and Fixes", description: "Atlas sidebar failing on a YouTube video, or summarizing the page instead of the content? What Atlas can read, the availability limits, and how to check a summary is real.", date: '2026-09-22' },
  { slug: 'best-youtube-summary-prompt', title: "The Best Prompts for Summarizing a YouTube Video (2026)", description: "Copy-paste prompts that produce useful video summaries instead of vague paragraphs — for lectures, interviews, tutorials and podcasts, plus how to get the transcript first.", date: '2026-09-22' },
  { slug: 'you-tldr-alternative', title: "You-TLDR Alternatives: 5 YouTube Summarizers Compared", description: "Looking for a You-TLDR alternative for transcripts and summaries? Five options compared on output quality, long-video handling, signup requirements and what each costs.", date: '2026-09-22' },
  { slug: 'notegpt-delete-account', title: "How to Delete Your NoteGPT Account (and Cancel First)", description: "Deleting a NoteGPT account? Cancel the subscription first or billing can continue, export anything you want to keep, and know what deletion does and does not remove.", date: '2026-09-22' },
  { slug: 'youtube-transcript-doesnt-match-audio', title: "YouTube Transcript Doesn't Match the Audio? Why It Happens", description: "Captions saying something different from what you hear? Where automatic recognition fails most, which errors matter, and how to check a summary built on a faulty transcript.", date: '2026-09-22' },

  // Batch 5 (Sep 2026): aimed at GSC data, not guesses. 28-day read showed
  // troubleshooting = 73% of all clicks (3 pages, 69 clicks) while the Batch 2
  // competitor-brand cluster earned ~1,000 impressions and ~5 clicks — searchers
  // on "notegpt review" don't want a rival's take. So this batch stays entirely
  // in the YouTube-native-failure and transcript seams, targeting queries we
  // already collect impressions for but have no dedicated page to serve:
  // "why do some youtube videos not have ai summary" (43 impr, 0 clicks),
  // "what happened to youtube ai summary", "how long does youtube take to
  // transcribe", "youtube error loading captions", NotebookLM's exact import error.
  { slug: 'why-some-youtube-videos-have-no-ai-summary', title: "Why Do Some YouTube Videos Not Have an AI Summary? (2026)", description: "AI summary showing on one video and missing on the next? It is not random. The five things that decide whether a video gets one, and how to check yours in ten seconds.", date: '2026-09-15' },
  { slug: 'did-youtube-remove-ai-summary', title: "Did YouTube Remove the AI Summary? Where to Find It Now", description: "YouTube hasn't announced removing AI summaries. The official route is now the Ask YouTube button under the video. Where it is, who gets it, and why yours may be gone.", date: '2026-09-15' },
  { slug: 'how-long-youtube-takes-to-transcribe-video', title: "How Long Does YouTube Take to Transcribe a Video? (2026)", description: "Waiting on automatic captions that have not appeared? Typical processing times, what makes them slower, and how to tell 'still processing' from 'never coming'.", date: '2026-09-15' },
  { slug: 'did-youtube-remove-transcripts', title: "Did YouTube Remove Transcripts? No — Here's Where It Went", description: "Can't find 'Show transcript' any more? YouTube did not remove transcripts, but it has moved the button more than once and it does not appear on every video.", date: '2026-09-15' },
  { slug: 'youtube-error-loading-captions', title: "Why YouTube Says 'Error Loading Captions' (and How to Fix It)", description: "Getting an error when captions or the transcript try to load? The six causes in the order worth checking, and how to tell a temporary fault from a video with no captions.", date: '2026-09-15' },
  { slug: 'notebooklm-video-cannot-be-imported', title: "NotebookLM: 'This Video Cannot Be Imported' — Why and What to Do", description: "NotebookLM refusing a YouTube link with 'transcript not available'? What that error means, why it happens on videos you can watch, and three ways around it.", date: '2026-09-15' },
  { slug: 'youtube-captions-not-working', title: "Why Are YouTube Captions Not Working? 7 Fixes (2026)", description: "Subtitles missing, stuck, out of sync or in the wrong language? The seven real causes — and the one check that tells you instantly whether it is your setup or the video.", date: '2026-09-15' },
  { slug: 'can-copilot-summarize-youtube-video', title: "Can Copilot Summarize a YouTube Video? Yes, With Conditions", description: "Microsoft Copilot can summarize YouTube — but only on one surface, and only for some videos. What works where, and how to spot a summary that never read the video.", date: '2026-09-15' },
  { slug: 'youtube-transcript-search-not-working', title: "YouTube Transcript Search Not Working? Here's What to Do", description: "Trying to search inside a YouTube transcript and finding nothing? Why the panel has no search box, the browser shortcut that does work, and how to find a moment fast.", date: '2026-09-15' },
  { slug: 'summarize-youtube-video-without-transcript', title: "How to Summarize a YouTube Video With No Transcript (2026)", description: "Video has no captions, so every summarizer fails? Why that happens, the audio-transcription route that does work, and how to decide whether it is worth the effort.", date: '2026-09-15' },

  // Batch 4 (Aug 2026): general AI assistants failing on YouTube.
  // Same seam as Batch 3 (narrow problem queries, low competition) but aimed at
  // rising "why can't <assistant> summarize YouTube" demand. Shared root cause —
  // no mainstream assistant watches video, they all read the caption track —
  // which also lands directly on the no-extension differentiator.
  { slug: 'gemini-cant-summarize-youtube-video', title: "Gemini Can't Summarize a YouTube Video? 6 Causes and Fixes (2026)", description: "Gemini refusing to summarize a YouTube link, or summarizing the wrong thing entirely? The real causes — captions, connected apps, video length, restricted videos — and how to tell which one you have hit.", date: '2026-08-29' },
  { slug: 'perplexity-youtube-summary-not-working', title: "Perplexity Not Summarizing YouTube Videos? Causes and Fixes (2026)", description: "Perplexity returning search results instead of a video summary, or failing on a YouTube link entirely? Why it happens, how to tell a real summary from a web-assembled one, and what to do instead.", date: '2026-08-29' },
  { slug: 'claude-cant-summarize-youtube-video', title: "Claude Can't Summarize a YouTube Video? Here's Why and What Works", description: "Paste a YouTube link into Claude and you will not get a summary of the video. Why that is by design, what happens if you try, and the two workflows that actually produce a reliable summary.", date: '2026-08-29' },
  { slug: 'copilot-youtube-summary-not-working', title: "Microsoft Copilot Not Summarizing YouTube? Causes and Fixes (2026)", description: "Copilot in Edge failing to summarize the YouTube video you are watching, or returning a summary of the page instead of the content? The causes, the fixes, and how to spot a fake summary.", date: '2026-08-29' },
  { slug: 'monica-ai-youtube-summary-not-working', title: "Monica AI Not Summarizing YouTube? Causes and Fixes (2026)", description: "Monica's YouTube summary button missing, stuck loading, or saying you are out of credits? The usual causes — daily credit limits, extension conflicts, YouTube layout changes — and how to fix each.", date: '2026-08-29' },
  { slug: 'harpa-ai-not-working-youtube', title: "HARPA AI Not Working on YouTube? Causes and Fixes (2026)", description: "HARPA AI failing to summarize YouTube, sidebar not opening, or stuck on 'reading page'? The common causes — page injection, model configuration, quotas, missing captions — with fixes for each.", date: '2026-08-29' },
  { slug: 'tactiq-not-working', title: "Tactiq Not Working on YouTube? Causes and Fixes (2026)", description: "Tactiq not capturing a YouTube transcript, extension missing, or summary failing? What Tactiq is actually built for, why YouTube behaves differently from meetings, and what to use instead.", date: '2026-08-29' },
  { slug: 'merlin-ai-youtube-not-working', title: "Merlin AI Not Summarizing YouTube? Causes and Fixes (2026)", description: "Merlin's YouTube summary failing, button missing, or queries exhausted? The common causes — daily query limits, page injection, missing captions, long videos — and how to fix each one.", date: '2026-08-29' },
  { slug: 'youtube-transcript-not-loading', title: "Why Is the YouTube Transcript Not Loading? 7 Fixes (2026)", description: "Transcript panel stuck spinning, blank, or showing 'transcript unavailable' on a video that clearly has captions? The seven real causes, in the order worth checking them.", date: '2026-08-29' },
  { slug: 'youtube-summarizer-not-working-android', title: "YouTube Summarizer Not Working on Android? Causes and Fixes (2026)", description: "Summarizer extension missing on Android, or the YouTube app giving you no way to share a link to it? Why mobile behaves differently, which browsers support extensions, and what works reliably.", date: '2026-08-29' },
  { slug: 'youtube-summarizer-blocked-at-school-or-work', title: "YouTube Summarizer Blocked at Work or School? What Actually Works", description: "Extension store locked down, sidebar disabled by policy, or the tool blocked by the network? Which restriction you have hit, how to tell, and the workflows that still work on a managed device.", date: '2026-08-29' },
  { slug: 'youtube-summarizer-extension-removed-chrome', title: "Your YouTube Summarizer Extension Disappeared From Chrome? Why", description: "Extension gone, greyed out, or marked 'no longer available'? The three reasons summarizer extensions vanish — platform deprecation, store removal, abandonment — and how to get your workflow back.", date: '2026-08-29' },

  // Batch 3 (Aug 2026): extends the proven troubleshooting seam.
  // youtube-summarizer-broken-after-update hit 15.7% CTR and the "not working"
  // anchor ~21 clicks/week, so this batch goes deeper into specific failure modes,
  // adds cancel-intent pages, and covers competitor tools not yet troubleshot.
  { slug: 'youtube-transcript-button-missing', title: "YouTube Transcript Button Missing? Here Is Where It Went", description: "Can't find 'Show transcript' on YouTube? The button moved, and it does not appear on every video. Where to look now, why it is missing, and what to do when it genuinely is not there.", date: '2026-08-23' },
  { slug: 'youtube-summarizer-slow-timing-out', title: "YouTube Summarizer Slow or Timing Out? Why, and How to Speed It Up", description: "Summarizer stuck loading, spinning forever, or timing out? The real causes — video length, server load, free-tier throttling, browser issues — and what actually fixes each.", date: '2026-08-23' },
  { slug: 'youtube-summary-inaccurate-wrong', title: "YouTube Summary Wrong or Inaccurate? Why AI Gets Videos Wrong", description: "AI summary contains facts the video never said? Here is where summarizers actually fail — numbers, speaker attribution, visual content, sarcasm — and how to check one before you rely on it.", date: '2026-08-23' },
  { slug: 'summarize-youtube-live-stream', title: "Can You Summarize a YouTube Live Stream or Premiere? (2026)", description: "Trying to summarize a live stream and getting errors? Live content has no transcript until it ends. When the captions appear, what works for past streams, and workarounds while it is live.", date: '2026-08-23' },
  { slug: 'cant-summarize-youtube-playlist', title: "Can't Summarize a YouTube Playlist? How to Do It Properly", description: "Pasted a playlist URL and got an error? Summarizers work on single videos, not playlists. Why that is, and the workflow for summarizing a whole course or series efficiently.", date: '2026-08-23' },
  { slug: 'youtube-summary-too-short', title: "YouTube Summary Too Short or Missing Key Points? How to Fix It", description: "Getting three bullet points for a 90-minute video? Why summaries come out too shallow, how to tell shallow from truncated, and how to get the depth you actually need.", date: '2026-08-23' },
  { slug: 'cancel-eightify-subscription', title: "How to Cancel Eightify (and What to Use Instead)", description: "Cancelling your Eightify subscription? Where the setting is, what happens to access afterwards, refund considerations, and alternatives — including options with no recurring charge.", date: '2026-08-23' },
  { slug: 'glarity-not-working', title: "Glarity Not Working on YouTube? Causes and Fixes (2026)", description: "Glarity summary not appearing on YouTube, stuck loading, or asking for an API key? The common causes — extension conflicts, YouTube updates, key configuration — and how to fix each.", date: '2026-08-23' },
  { slug: 'notebooklm-youtube-not-working', title: "NotebookLM Not Working With YouTube? Why Your Link Won't Import", description: "NotebookLM rejecting a YouTube URL or importing nothing? What NotebookLM actually needs from a video, which links fail, and the workaround when the import will not go through.", date: '2026-08-23' },
  { slug: 'sider-not-working', title: "Sider Not Working on YouTube? Causes and Fixes (2026)", description: "Sider sidebar not summarizing YouTube, missing on the page, or out of credits? The usual causes — daily credit allowance, extension conflicts, YouTube layout changes — with fixes.", date: '2026-08-23' },
  { slug: 'youtube-ai-summary-not-working', title: "YouTube AI Summary Not Showing? 6 Checks to Get It Back (2026)", description: "No Ask button or AI summary under your YouTube videos? Six quick checks: sign-in, account type, age, country, app version and the video itself. Plus what to use meanwhile.", date: '2026-08-23' },
  { slug: 'out-of-free-summaries-what-next', title: "Out of Free Summaries? What Your Options Actually Are (2026)", description: "Hit the free limit on your YouTube summarizer? A clear comparison of what each tool charges next, which tools are genuinely free, and how to work out what your usage is really worth.", date: '2026-08-23' },

  // Batch 2 (Aug 2026): competitor-brand cluster. Keyword Planner (US):
  // notegpt 10k-100k/mo, eightify 1k-10k, glasp 1k-10k. Bare brand terms are
  // unwinnable; these target the modifier long-tail (review/pricing/free/vs/cancel).
  { slug: 'notegpt-review', title: "NoteGPT Review 2026: Honest Pros, Cons, and the Quota Problem", description: "An honest NoteGPT review for 2026 — what it does well across YouTube, PDFs and slides, and the quota complaints that dominate user feedback. Plus who should pick something else.", date: '2026-08-16' },
  { slug: 'notegpt-pricing', title: 'NoteGPT Pricing (2026): Pro, Unlimited and Max Plans, and What "Unlimited" Means', description: 'NoteGPT costs $9.99–$99 a month or $108–$829 a year. What each plan includes, what "Unlimited" really covers, the 24-hour refund rule, and lifetime-deal options.', date: '2026-08-16' },
  { slug: 'notegpt-free-limits', title: "Is NoteGPT Free? What the Free Plan Actually Includes (2026)", description: "NoteGPT's free plan explained — what you get, the monthly quota, and where it stops. Plus genuinely free alternatives for YouTube summaries if the limit is too tight.", date: '2026-08-16' },
  { slug: 'notegpt-vs-eightify', title: "NoteGPT vs Eightify (2026): Which YouTube Summarizer Is Actually Better?", description: "NoteGPT vs Eightify compared for 2026 — breadth versus focus, quotas versus weekly caps, pricing, and output quality. Which to pick, and when neither is the right answer.", date: '2026-08-16' },
  { slug: 'cancel-notegpt-subscription', title: "How to Cancel NoteGPT (and What to Use Instead)", description: "Cancelling NoteGPT? How to stop the subscription, what happens to your saved notes, refund considerations, and the alternatives worth moving to — including options with no subscription.", date: '2026-08-16' },
  { slug: 'eightify-review', title: "Eightify Review 2026: Is the Subscription Worth It?", description: "An honest Eightify review for 2026 — output quality, the weekly free limit, extension-only drawbacks, and whether the subscription earns its price for how much you actually watch.", date: '2026-08-16' },
  { slug: 'eightify-pricing', title: "Eightify Pricing 2026: Plans, Free Limits, and Cheaper Alternatives", description: "Eightify pricing explained for 2026 — what the free tier includes, what paid plans cost per year, and how the total compares with free and one-time-payment alternatives.", date: '2026-08-16' },
  { slug: 'eightify-free-limits', title: "Is Eightify Free? Free Tier Limits and Free Alternatives (2026)", description: "Eightify's free tier explained — how many summaries you get, how often it resets, and what happens when you hit the cap. Plus genuinely free alternatives for YouTube summaries.", date: '2026-08-16' },
  { slug: 'glasp-review', title: "Glasp Review 2026: Excellent Highlighter, Limited Summarizer", description: "An honest Glasp review for 2026 — what it is genuinely great at (social highlighting, building a knowledge base) and why people expecting a one-click YouTube summarizer are disappointed.", date: '2026-08-16' },
  { slug: 'glasp-vs-notegpt', title: "Glasp vs NoteGPT (2026): Highlighting or Summarizing?", description: "Glasp vs NoteGPT compared — one is a social highlighter for building a knowledge base, the other a multi-format AI summarizer with quotas. Which fits your workflow, and when neither does.", date: '2026-08-16' },
  { slug: 'summarize-tech-review', title: "Summarize.tech Review 2026: Genuinely Free, With Real Limits", description: "An honest Summarize.tech review — it is properly free with no account required, which is rare. Here is what the output is actually like, where it struggles, and when to use something else.", date: '2026-08-16' },
  { slug: 'summarize-tech-alternative', title: "Summarize.tech Alternatives: 6 Tools With Better Output", description: "Summarize.tech is free and hands you a wall of paragraphs. Six alternatives with structured key points, saved summaries and reliable long-video handling — free and paid.", date: '2026-08-16' },

  // Batch 1 (Aug 2026): troubleshooting & competitor-problem cluster — narrow,
  // low-competition queries with high intent. Modelled on the "not working" post,
  // which is the site's best performer.
  { slug: 'eightify-not-working', title: "Eightify Not Working? 7 Causes and Fixes (2026)", description: "Eightify not summarizing, stuck loading, or showing an error? The 7 real causes — missing captions, weekly limit, extension conflicts, YouTube updates — each with the fix.", date: '2026-08-16' },
  { slug: 'notegpt-not-working-quota', title: 'NoteGPT Not Working or "Insufficient Quota"? Causes and Fixes (2026)', description: "NoteGPT showing \"insufficient quota\" even on a paid plan, or failing to summarize? What the quota errors actually mean, how to fix each one, and the alternatives without quotas.", date: '2026-08-16' },
  { slug: 'glasp-summary-not-working', title: "Glasp YouTube Summary Not Working? Causes and Fixes (2026)", description: "Glasp not showing the YouTube summary or transcript panel? The common causes — daily limit, missing captions, extension conflicts, sidebar not loading — and how to fix each.", date: '2026-08-16' },
  { slug: 'youtube-no-transcript-available-fix', title: "\"No Transcript Available\" on YouTube? Here’s Why (2026)", description: "YouTube says no transcript is available on a video you can watch perfectly. The four reasons it happens, which ones you can actually fix, and how to get a summary anyway.", date: '2026-08-16' },
  { slug: 'youtube-summary-cut-off-long-videos', title: "YouTube Summary Cut Off or Incomplete? Why AI Truncates Long Videos", description: "Your AI summary only covers the first part of a long video? That is context-window truncation. Why it happens silently, how to spot it, and which tools handle 2h+ videos properly.", date: '2026-08-16' },
  { slug: 'chatgpt-wont-open-youtube-link', title: "Why ChatGPT Can’t Open YouTube Links (And What Works)", description: "Paste a YouTube URL into ChatGPT and you can get a confident summary of a video it never watched. Why that happens, how to spot it, and the workflow that actually works.", date: '2026-08-16' },
  { slug: 'youtube-summarizer-not-working-iphone', title: "YouTube Summarizer Not Working on iPhone? Here Is Why (and What Does Work)", description: "Summarizer works on your laptop but not your iPhone? Browser extensions do not run on iOS. The three methods that actually work on iPhone and iPad, including one that needs no app.", date: '2026-08-16' },
  { slug: 'youtube-summary-wrong-language', title: "YouTube Summary Coming Out in the Wrong Language? How to Fix It", description: "Your summary is in the video language instead of yours, or vice versa? Why AI summarizers pick the wrong language, how caption tracks cause it, and how to get the output you want.", date: '2026-08-16' },
  { slug: 'youtube-summarizer-broken-after-update', title: "YouTube Summarizer Stopped Working After an Update? What Changed and How to Fix It", description: "Your summarizer worked last week and now it does not. What YouTube and Chrome changed, why extension-based tools break most often, and how to tell if your tool is abandoned.", date: '2026-08-16' },
  { slug: 'private-age-restricted-video-summarize', title: "Can't Summarize a Private or Age-Restricted YouTube Video? Here's Why", description: "Summarizer failing on a private, unlisted, members-only or age-restricted video? Which types are actually blocked, which work, and what your options are for each.", date: '2026-08-16' },

  { slug: 'can-grok-summarize-youtube-videos', title: "Can Grok Summarize YouTube Videos? What Actually Works in 2026", description: "Grok returns a summary from a YouTube URL, but xAI's own model card lists text and image inputs only - no video. What that means in practice, the workflow that does work, and the honest alternatives.", date: '2026-08-11' },
  { slug: 'ai-browsers-vs-youtube-summarizers-atlas-comet', title: "Do AI Browsers Replace YouTube Summarizers? Atlas vs Comet vs Dedicated Tools (2026)", description: "ChatGPT Atlas and Perplexity Comet both summarize YouTube in-page. Here is what they cost, where they fall short, and when a dedicated summarizer still wins in 2026.", date: '2026-08-10' },
  { slug: 'youtube-summarizer-vs-recall', title: "YT Summarizer vs Recall: Fast Video Summaries or a Lifelong Knowledge Base? (2026)", description: "Recall turns YouTube videos into a connected, quiz-able knowledge base for $10 a month. YT Summarizer gets you the key points in one paste for a one-time $29. An honest 2026 comparison.", date: '2026-08-10' },
  { slug: 'how-to-remove-timestamps-from-youtube-transcript', title: "Remove Timestamps From a YouTube Transcript in 2 Clicks", description: "YouTube has a hidden toggle that strips timestamps before you copy. Most people never find it and delete hundreds of lines by hand. Here is where it is, plus 3 backups.", date: '2026-07-28' },
  { slug: 'how-to-summarize-youtube-videos', title: 'How to Summarize a YouTube Video: Every Method Tested (2026 Guide)', description: 'How to summarize a YouTube video in 2026: the one-minute URL method, the free ChatGPT workflow, Gemini, NotebookLM, and extensions — tested, timed, and honestly compared.', date: '2026-07-12' },
  { slug: 'best-free-youtube-summarizer-tool', title: 'Best Free YouTube Summarizer in 2026: 7 Real Free Options Tested', description: 'The best free YouTube summarizers in 2026, tested: what each free tier really includes, hidden quotas and caps, and which free option fits your use — before you pay anything.', date: '2026-07-12' },
  { slug: 'youtube-summarizer-vs-youtube-built-in-ai', title: "YT Summarizer vs YouTube's Built-In AI: Does YouTube Summarize Videos Now? (2026)", description: "YouTube's Ask button can now summarize select videos in most countries, free. Does that replace a dedicated summarizer? An honest look at coverage, limits and cost.", date: '2026-07-21' },
  { slug: 'youtube-summarizer-vs-copilot', title: "Can Microsoft Copilot Summarize YouTube Videos? Limits & Best Alternative (2026)", description: "Microsoft Copilot summarizes YouTube videos free inside the Edge sidebar, but only in Edge and only with captions. YT Summarizer is a pay-once web app that works in any browser. The honest 2026 head-to-head.", date: '2026-07-06' },
  { slug: 'best-notegpt-alternative-2026', title: "Best NoteGPT Alternative in 2026 (No Hidden Quotas, No Subscription)", description: "NoteGPT's 'unlimited' plans have quota limits that frustrate paying users. Here are the best NoteGPT alternatives for YouTube summaries in 2026 — including a $29 pay-once option with its limit stated up front.", date: '2026-07-03' },
  { slug: 'how-much-do-youtube-summarizers-cost-2026', title: "How Much Do YouTube Summarizers Cost in 2026? 8 Tools Compared", description: "Real prices for 8 YouTube summarizers: Eightify, NoteGPT, Mindgrasp, Notta, Glarity, Summarize.tech and more. Yearly cost, free tiers, and cost per summary.", date: '2026-07-03' },
  { slug: 'youtube-summarizer-vs-sider', title: "Sider YouTube Summary Review (2026): Extension Limits & the Pay-Once Alternative", description: "Sider is a popular all-in-one AI sidebar that summarizes YouTube via a browser extension; YT Summarizer is a pay-once web app built only for that job. The honest 2026 comparison on speed, output, and price.", date: '2026-06-29' },
  { slug: 'youtube-summarizer-vs-perplexity', title: "Can Perplexity Summarize YouTube Videos? What Works & What Fails (2026)", description: "Perplexity is a powerful AI answer engine that can summarize a YouTube video from its URL; YT Summarizer is a pay-once tool built only for that job. The honest 2026 head-to-head.", date: '2026-06-24' },
  { slug: 'how-to-use-notebooklm-for-youtube-videos', title: "How to Use NotebookLM to Summarize YouTube Videos (2026 Guide)", description: "Step-by-step: add a YouTube link as a source in NotebookLM, generate summaries and study guides, and know its limits — plus when a dedicated tool is faster.", date: '2026-06-07' },
  { slug: 'youtube-summarizer-vs-notebooklm', title: "NotebookLM for YouTube Summaries: Strengths, Limits & Faster Alternative (2026)", description: "NotebookLM is a free research powerhouse; YT Summarizer is a one-paste tool for quick video summaries. Here is the honest head-to-head on speed, output, and price.", date: '2026-06-07' },
  { slug: 'yt-summarizer-review', title: "YT Summarizer Review (2026): Honest Pros, Cons & Verdict", description: "A hands-on YT Summarizer review — what it does well, where it falls short, who it is for, and the pay-once pricing. Is it worth it? Our honest take.", date: '2026-06-07' },
  { slug: 'ytsummarizer-pricing-is-it-worth-it', title: "YT Summarizer Pricing: Is It Worth It in 2026?", description: "YT Summarizer is free once a day, then $29 one-time for lifetime access. What you get, the 20-a-day limit, the value math, and who should buy it.", date: '2026-06-07' },
  { slug: 'youtube-summarizer-vs-summarize-tech', title: "Summarize.tech Review (2026): Is the Free YouTube Summarizer Good Enough?", description: "Summarize.tech is free and bare-bones; YT Summarizer is a pay-once tool with structured output and a library. Here is which to use, and when free is enough.", date: '2026-06-07' },
  { slug: 'youtube-summarizer-vs-notta', title: "Notta for YouTube Summaries (2026): Where It Fits & the Pay-Once Alternative", description: "Notta is a meeting-transcription subscription; YT Summarizer is a pay-once YouTube summarizer. We compare them honestly for the YouTube use case.", date: '2026-06-07' },
  { slug: 'youtube-summarizer-vs-mindgrasp', title: "Mindgrasp Review for YouTube Summaries (2026): Pricing, Limits & Alternative", description: "Mindgrasp is a broad study subscription ($5.99–$10.99/mo, no free tier); YT Summarizer is YouTube-focused and pay-once. Here is the honest comparison.", date: '2026-06-07' },
  { slug: 'youtube-summarizer-vs-glarity', title: "Glarity Review (2026): Free YouTube Summary Extension — and When to Skip It", description: "Glarity is a free browser extension that summarizes on the YouTube page; YT Summarizer is a web app with structured output. Pros, cons, and which fits you.", date: '2026-06-07' },
  { slug: 'eightify-vs-summarize-tech', title: "Eightify vs Summarize.tech (2026): Which Free-ish YouTube Summarizer Wins?", description: "Eightify is a polished paid extension; Summarize.tech is free and minimal. We compare both head-to-head — and where a pay-once option beats them both.", date: '2026-06-07' },
  {
    slug: 'glasp-alternative-youtube-summarizer',
    title: "Glasp Alternatives for YouTube Summaries: 6 Options (2026)",
    description: "Glasp highlights YouTube transcripts manually — it doesn't auto-summarize. If you want AI-generated summaries without the reading work, here's what to use instead.",
    date: '2026-07-03',
  },
  {
    slug: 'youtube-summarizer-vs-claude-ai',
    title: 'Claude for YouTube Summaries (2026): Manual Workflow vs One-Click Tools',
    description: "Claude can summarize a YouTube transcript if you copy it manually. A dedicated tool automates the whole pipeline. Here's the honest comparison on speed, reliability, and daily use.",
    date: '2026-05-27',
  },
  {
    slug: 'how-to-summarize-youtube-videos-on-iphone',
    title: 'How to Summarize YouTube Videos on iPhone (Best Methods in 2026)',
    description: "Chrome extensions for YouTube summarization don't work on iPhone. Here are 3 methods that actually work on iOS — no desktop required.",
    date: '2026-05-27',
  },
  {
    slug: 'youtube-summarizer-for-online-courses',
    title: 'Best YouTube Summarizer for Online Courses and MOOCs in 2026',
    description: 'Coursera, edX, and YouTube channels post hours of lecture content. Here is how students and self-learners use AI summarizers to study smarter without watching every minute.',
    date: '2026-05-26',
  },
  {
    slug: 'youtube-summarizer-for-coaches',
    title: 'YouTube Summarizer for Coaches and Consultants: Stay Current Without Watching Everything',
    description: "Coaches and consultants follow dozens of YouTube channels for client insights and industry trends. Here's how to extract the signal without watching every video.",
    date: '2026-05-26',
  },
  {
    slug: 'youtube-summarizer-for-documentaries',
    title: 'How to Summarize YouTube Documentaries Without Watching the Full Film',
    description: "YouTube has thousands of full-length documentaries. Here's what AI summarizers can and cannot capture — and the fastest way to extract what you need.",
    date: '2026-05-26',
  },
  {
    slug: 'youtube-summarizer-accuracy-test-2026',
    title: 'YouTube Summarizer Accuracy: How Reliable Are AI Video Summaries in 2026?',
    description: "AI YouTube summaries are not perfect. Here is what they get right, where errors appear, and how to verify quality before acting on a summary.",
    date: '2026-05-25',
  },
  {
    slug: 'youtube-summarizer-for-accountants',
    title: 'YouTube Summarizer for Accountants and CPAs: Track Tax Law and Regulatory Changes',
    description: 'Tax law updates, FASB guidance, and CPE content live on YouTube. Here is how accountants use AI summarizers to stay current on regulatory changes without watching hours of content.',
    date: '2026-05-25',
  },
  {
    slug: 'youtube-summarizer-vs-gemini-which-saves-more-time',
    title: 'Can Gemini Summarize YouTube Videos? Where It Works, Fails & What to Use (2026)',
    description: "Gemini can summarize YouTube videos — when it works. It's inconsistent, regional, and requires switching context. Here's the head-to-head on reliability, speed, and output quality.",
    date: '2026-05-18',
  },
  {
    slug: 'summarize-youtube-video-without-extension',
    title: 'How to Summarize a YouTube Video Without Installing Any Extension',
    description: 'No Chrome extension, no admin rights, no browser permissions needed. The best web-based YouTube summarizers in 2026 — paste a URL, get a summary, nothing to install.',
    date: '2026-05-18',
  },
  {
    slug: 'vidpill-alternative-youtube-summarizer-one-time-payment',
    title: 'VidPill Alternative: Best YouTube Summarizer With a One-Time Payment (No Subscription)',
    description: "VidPill charges $9/month with usage limits. If you want reliable YouTube summaries without a recurring subscription, here's the honest comparison — features, pricing, and which one to use.",
    date: '2026-05-18',
  },
  {
    slug: 'youtube-summarizer-for-medical-students',
    title: 'YouTube Summarizer for Medical Students: USMLE Step 1 & 2 Prep Without the Video Marathon',
    description: 'Medical students use AI YouTube summarization to process USMLE Step 1/2 review videos, clinical case presentations, and lecture recordings — extracting key concepts in seconds instead of hours.',
    date: '2026-05-17',
  },
  {
    slug: 'youtube-summarizer-for-cybersecurity-professionals',
    title: 'YouTube Summarizer for Cybersecurity Professionals: Process DEF CON, Black Hat, and Threat Intel Faster',
    description: 'Cybersecurity professionals use AI YouTube summarization to process conference talks, threat intelligence briefings, and certification prep content — without watching hours of video.',
    date: '2026-05-17',
  },
  {
    slug: 'youtube-summarizer-for-parents-and-homeschoolers',
    title: 'YouTube Summarizer for Parents and Homeschoolers: Curate Better Educational Content Faster',
    description: 'Parents and homeschoolers use AI YouTube summarization to evaluate curriculum videos, research teaching methods, and build lesson libraries — without watching hours of content first.',
    date: '2026-05-17',
  },
  {
    slug: 'how-to-take-notes-from-youtube-videos-without-watching',
    title: 'How to Take Notes from Long YouTube Videos (Without Watching the Whole Thing)',
    description: 'The summarize-first workflow: AI extracts the key points in 60 seconds, you take targeted notes in 10 minutes, then watch only the 20% that matters. Works on lectures, talks, tutorials.',
    date: '2026-05-11',
  },
  {
    slug: 'youtube-summarizer-no-subscription-no-weekly-limits',
    title: 'Best YouTube Summarizers in 2026: No Subscription, No Weekly Limits',
    description: "Eightify caps you at 3 summaries/week. Most 'free' tools hit a paywall on day one. Here are the YouTube summarizers with no subscription and no usage caps — honest comparison.",
    date: '2026-05-11',
  },
  {
    slug: 'youtube-summarizer-for-law-students',
    title: 'YouTube Summarizer for Law Students: Bar Prep, Case Briefs, and Doctrine Videos in Less Time',
    description: 'Law students use AI YouTube summarization to accelerate bar exam prep, extract doctrine from case study videos, and process lecture recordings in a fraction of the watch time.',
    date: '2026-05-10',
  },
  {
    slug: 'youtube-summarizer-for-language-learners',
    title: 'YouTube Summarizer for Language Learners: Get More from Immersion Content Without Burning Out',
    description: 'Language learners use AI YouTube summarization to pre-screen immersion videos, extract vocabulary and grammar patterns, and build comprehensible input habits that actually stick.',
    date: '2026-05-10',
  },
  {
    slug: 'youtube-summarizer-for-financial-advisors',
    title: 'YouTube Summarizer for Financial Advisors: Stay Current on Markets Without Losing Client Hours',
    description: 'Financial advisors use AI YouTube summarization to digest market commentary, earn CE credits faster, and create client-ready talking points from hours of video content — in minutes.',
    date: '2026-05-10',
  },
  {
    slug: 'best-ai-video-summarization-tools-2026',
    title: 'Best AI Video Summarization Tools 2026: 10 Tools Ranked by Accuracy',
    description: 'We ranked 10 AI video summarization tools in 2026 by accuracy, speed, and price. 3 tools got facts wrong. 2 hit limits on long videos. Here\'s what actually holds up.',
    date: '2026-05-04',
  },
  {
    slug: 'free-youtube-video-summarizer-ai-tools-2026',
    title: "Free YouTube Video Summarizer AI Tools 2026: What's Actually Free vs. Free Trial",
    description: "7 free YouTube video summarizer AI tools in 2026 — tested to separate genuinely unlimited free from tools that cut you off after 5 videos. 2 are truly free. The rest aren't.",
    date: '2026-05-04',
  },
  {
    slug: 'copying-youtube-transcript-to-chatgpt-wastes-time',
    title: 'Why Copying YouTube Transcripts to ChatGPT Wastes More Time Than You Think',
    description: 'The "free" ChatGPT transcript method takes 4-6 minutes per video and breaks on long content. We counted the steps and measured the real time cost vs. dedicated YouTube summarizers.',
    date: '2026-05-04',
  },
  {
    slug: 'best-youtube-summarizers-for-students-2026-free-paid',
    title: 'Best YouTube Summarizers for Students in 2026 (Free and Paid)',
    description: 'Compare the best YouTube summarizers for students in 2026 — genuine free tiers, one-time lifetime deals, and subscription tools. Includes options for tight budgets and heavy exam-season use.',
    date: '2026-05-04',
  },
  {
    slug: 'fastest-way-to-summarize-youtube-video-methods-compared',
    title: "What's the Fastest Way to Summarize a YouTube Video? (10+ Methods Compared, 2026)",
    description: 'We timed every method for summarizing YouTube videos in 2026. From dedicated tools (30 sec) to ChatGPT manual workflow (5+ min) — ranked by actual speed with specific step counts.',
    date: '2026-05-04',
  },
  {
    slug: 'youtube-summarizer-for-project-managers',
    title: 'YouTube Summarizer for Project Managers: PMP Prep, Meeting Recaps, and Agile Training in Half the Time',
    description: 'Project managers use AI YouTube summarization to accelerate PMP exam prep, convert meeting recordings into action item lists, and stay current on agile and leadership frameworks without watching hours of video.',
    date: '2026-05-04',
  },
  {
    slug: 'youtube-summarizer-vs-2x-speed',
    title: 'YouTube Summarizer vs. 2x Speed: Which Actually Saves More Time?',
    description: 'Comparing AI YouTube summarization vs. watching at 2x speed. When to use each method, what the time savings actually look like, and the hybrid workflow that beats both approaches.',
    date: '2026-05-04',
  },
  {
    slug: 'youtube-summarizer-for-ai-ml-researchers',
    title: 'YouTube Summarizer for AI/ML Researchers: Keep Up with arxiv Papers Without Drowning in Video',
    description: 'AI and ML researchers use YouTube summarization to process paper explanation videos, conference talk recordings, and ML tutorial content at scale. A practical guide to the channels and workflows that work.',
    date: '2026-05-04',
  },
  {
    slug: 'youtube-book-summaries-ai-extract-key-ideas',
    title: 'YouTube Book Summaries with AI: Extract Key Ideas from 50 Book Videos Per Week',
    description: 'Use AI to extract key ideas from YouTube book review and book summary videos. Build a prioritized reading list from dozens of book videos without watching hours of content.',
    date: '2026-05-02',
  },
  {
    slug: 'youtube-summarizer-conference-talks-keynotes',
    title: 'YouTube Summarizer for Conference Talks: Never Sit Through Another Bad Keynote',
    description: 'Conference talks on YouTube are packed with insights buried in 45 minutes of preamble. Use AI to extract the 5 minutes that matter from every keynote and tech talk.',
    date: '2026-05-02',
  },
  {
    slug: 'build-youtube-knowledge-base-video-notes-system',
    title: 'How to Build a YouTube Knowledge Base That Actually Gets Used',
    description: 'Turn your YouTube watch history into a searchable knowledge base. A complete system for capturing, organizing, and retrieving insights from video content.',
    date: '2026-05-02',
  },
  {
    slug: 'youtube-summarizer-not-working-common-problems-fixes',
    title: 'YouTube Summarizer Not Working? 9 Fixes (Most Take 30 Seconds)',
    description: 'Your YouTube summarizer stopped working? The 9 real causes — missing captions, API changes, long videos, region blocks — each with the exact fix. Tested July 2026.',
    date: '2026-07-03',
  },
  {
    slug: 'best-youtube-summary-generator-tested-6-free-tools',
    title: 'Best YouTube Summary Generator: We Tested 6 Free Tools on the Same Video',
    description: 'We tested 6 free YouTube summary generators on the same 22-minute video. Quality, speed, accuracy, and formatting compared side by side.',
    date: '2026-05-01',
  },
  {
    slug: 'how-does-ai-youtube-summarization-work-technology-explained',
    title: "How AI Actually Summarizes a YouTube Video (2026)",
    description: "AI summarizers don't watch video — they read the caption track. What that means for accuracy, why long videos get cut off, and how to spot a summary that guessed.",
    date: '2026-05-01',
  },
  {
    slug: 'youtube-summarizer-pricing-free-vs-onetime-vs-subscription',
    title: "Free vs Paid YouTube Video Summarizer Tools (2026 Comparison)",
    description: 'Compare YouTube summarizer pricing: completely free tools, one-time lifetime deals like YT Summarizer at $29, and $8-15/month subscriptions. Full cost breakdown and what you get at each price.',
    date: '2026-05-01',
  },
  {
    slug: 'adhd-youtube-ai-summarizer-focus-long-videos',
    title: 'ADHD and YouTube: How AI Summarizers Help You Actually Finish Long Videos',
    description: 'If ADHD makes long YouTube videos impossible to focus on, AI summarizers can help. Here\'s how people with ADHD use video summaries to learn without the overwhelm and guilt.',
    date: '2026-04-30',
  },
  {
    slug: 'youtube-video-notes-best-apps-methods',
    title: 'YouTube Video Notes: Best Apps and Methods to Take Notes Without Pausing (2026)',
    description: 'Stop pausing YouTube videos to take notes. Compare the best apps, AI tools, and methods for capturing video notes without losing your place or your train of thought.',
    date: '2026-04-30',
  },
  {
    slug: 'how-to-download-youtube-transcript-5-free-methods',
    title: 'How to Download YouTube Transcript: 5 Free Methods That Still Work in 2026',
    description: 'Need to download a YouTube transcript? Here are 5 free methods that still work in 2026 — from YouTube\'s built-in viewer to AI tools that extract and format transcripts automatically.',
    date: '2026-04-30',
  },
  {
    slug: 'export-youtube-summaries-to-notion',
    title: 'How to Export YouTube Summaries to Notion (Step-by-Step Workflow)',
    description: 'Learn how to export AI-generated YouTube summaries directly into Notion. A complete workflow for building a searchable video knowledge base.',
    date: '2026-04-22',
  },
  {
    slug: 'best-youtube-summarizer-for-students-no-subscription',
    title: 'Best YouTube Summarizer for Students in 2026 (No Subscription Required)',
    description: 'Compare the best YouTube summarizers for students that don\'t require a monthly subscription. One-time lifetime deals, genuine free tiers, and tools that work for lectures.',
    date: '2026-04-22',
  },
  {
    slug: 'youtube-summarizer-vs-chatgpt-manual-workflow',
    title: 'YouTube Summarizer vs. Copy-Paste to ChatGPT: Why Dedicated Tools Save You 5 Extra Steps',
    description: 'Copying YouTube transcripts to ChatGPT works — but it takes 5 extra steps and breaks on long videos. We compared the manual workflow to dedicated summarizer tools.',
    date: '2026-04-22',
  },
  {
    slug: 'youtube-summarizer-for-nurses-and-healthcare-workers',
    title: 'YouTube Summarizer for Nurses and Healthcare Workers: Stay Current Without the Screen Time',
    description: 'Nurses and allied health professionals use AI YouTube summarizers to keep up with clinical education, training videos, and continuing education content without watching hours of video.',
    date: '2026-04-27',
  },
  {
    slug: 'youtube-to-podcast-show-notes-ai-workflow',
    title: 'YouTube to Podcast Show Notes: AI Workflow That Saves Hours Per Episode',
    description: 'Turn YouTube videos into structured podcast show notes with AI. A step-by-step workflow for podcasters who want professional episode summaries, timestamps, and links without manual work.',
    date: '2026-04-27',
  },
  {
    slug: 'best-youtube-summarizer-reddit-recommendations-2026',
    title: 'Best YouTube Summarizer According to Reddit (2026): What Real Users Actually Recommend',
    description: 'What YouTube summarizer does Reddit actually recommend in 2026? We analyzed threads from r/productivity, r/studytips, r/software, and more to find what real users prefer — and what they warn against.',
    date: '2026-04-27',
  },
  {
    slug: 'youtube-video-to-text-transcription-summarization-2026',
    title: 'YouTube Video to Text: Best Transcription and Summarization Tools in 2026',
    description: 'Convert any YouTube video to text with free and paid tools. Compare transcription vs. summarization, what actually works in 2026, and when to use which method.',
    date: '2026-04-20',
  },
  {
    slug: 'youtube-summarizer-for-financial-professionals',
    title: 'YouTube Summarizer for Financial Professionals: Stay on Top of Market Content Without the Watch Time',
    description: 'Financial advisors, analysts, and investors use AI YouTube summarizers to scan market commentary, earnings calls, and macro content without watching hours of video. Here\'s how.',
    date: '2026-04-20',
  },
  {
    slug: 'youtube-summarizer-for-developers',
    title: 'YouTube Summarizer for Developers: Stop Watching Tutorials You Don\'t Need',
    description: 'Developers use AI YouTube summarizers to pre-screen tech talks, tutorials, and conference videos before committing watch time. Here\'s the workflow that actually saves hours.',
    date: '2026-04-20',
  },
  {
    slug: 'best-ai-youtube-summarizers-2026-8-tools-compared',
    title: 'Best AI YouTube Video Summarizer Tools 2026: 8 Tested & Priced',
    description: 'We tested 8 AI YouTube summarizers on the same videos in 2026 — Eightify, NoteGPT, Glarity, NotebookLM and more. Accuracy, long-video handling, and what each really costs per year.',
    date: '2026-07-22',
  },
  {
    slug: 'notegpt-vs-ytsummarizer-honest-comparison-2026',
    title: 'NoteGPT vs YT Summarizer: Honest Comparison (2026)',
    description: 'NoteGPT or YT Summarizer? We compared both on pricing, accuracy, features, and long-term cost. Full head-to-head breakdown for students, researchers, and casual users in 2026.',
    date: '2026-04-18',
  },
  {
    slug: 'how-to-summarize-a-2-hour-youtube-video-in-under-5-minutes',
    title: 'How to Summarize a 2-Hour YouTube Video in Under 5 Minutes',
    description: 'Step-by-step guide to summarizing long YouTube videos (2 hours or more) using AI in under 5 minutes. Covers the workflow, common mistakes, and when AI summaries fall short.',
    date: '2026-04-18',
  },
  {
    slug: 'can-chatgpt-summarize-youtube-videos',
    title: "Can ChatGPT Summarize a YouTube Video? Yes — Here’s How",
    description: "ChatGPT cannot open YouTube links, but it summarizes transcripts well. The exact workflow, a copy-paste prompt, and why it quietly fails on videos over an hour long.",
    date: '2026-07-03',
  },
  {
    slug: 'turn-youtube-video-into-linkedin-post-with-ai',
    title: 'Turn Any YouTube Video into a LinkedIn Post Using AI',
    description: 'Learn how to repurpose YouTube videos into LinkedIn posts with AI. A step-by-step workflow for professionals who want to share insights without spending hours writing from scratch.',
    date: '2026-04-15',
  },
  {
    slug: 'how-to-summarize-youtube-playlist-or-course',
    title: 'How to Summarize an Entire YouTube Playlist or Online Course with AI',
    description: 'Learn how to summarize a full YouTube playlist or online course with AI. Get the key lessons from multi-video series without watching every video from start to finish.',
    date: '2026-04-15',
  },
  {
    slug: 'eightify-alternative-best-youtube-summarizers-without-subscription',
    title: 'Best Eightify Alternatives in 2026 (No Subscription Required)',
    description: 'Looking for an Eightify alternative? Compare the best YouTube summarizers that offer lifetime deals or generous free tiers — no weekly limits, no recurring subscription fees.',
    date: '2026-04-13',
  },
  {
    slug: 'best-youtube-summarizer-for-gaming-videos',
    title: 'Best YouTube Summarizer for Gaming Videos (No Subscription)',
    description: 'Gaming YouTube videos are getting longer. Use AI to summarize game guides, reviews, and walkthroughs in seconds — no subscription, no weekly limits.',
    date: '2026-04-07',
  },
  {
    slug: 'youtube-transcript-tools-that-still-work-in-2026',
    title: 'YouTube Transcript Tools That Still Work in 2026 (Tested After the API Changes)',
    description: 'How to get a YouTube transcript in 2026: the built-in method, free transcript tools like YT Transcript, and summarizer tools — tested after the caption API changes that broke most extensions.',
    date: '2026-07-03',
  },
  {
    slug: 'youtube-video-summarizer-for-social-media-managers-save-hours-every-week',
    title: 'YouTube Video Summarizer for Social Media Managers: Save Hours Every Week',
    description: 'Learn how to quickly summarize YouTube video summarizer for social media managers videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-04-05',
  },
  {
    slug: 'best-content-curation-tools-summarize-videos-for-your-team-instantly',
    title: 'Best Content Curation Tools: Summarize Videos for Your Team Instantly',
    description: 'Learn how to quickly summarize Content curation software videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-04-05',
  },
  {
    slug: 'batch-download-and-summarize-multiple-youtube-videos-at-once',
    title: 'Batch Download and Summarize Multiple YouTube Videos at Once',
    description: 'Learn how to quickly summarize Video batch download and summarize videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-04-05',
  },
  {
    slug: 'summarize-twitch-vods-and-live-streams-never-miss-important-moments',
    title: 'Summarize Twitch VODs and Live Streams: Never Miss Important Moments',
    description: 'Learn how to quickly summarize Twitch stream VOD summarizer videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-04-01',
  },
  {
    slug: 'summarize-instagram-reels-and-tiktok-videos-instantly-with-ai',
    title: 'Summarize Instagram Reels and TikTok Videos Instantly with AI',
    description: 'Learn how to quickly summarize Instagram Reels video summary videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-04-01',
  },
  {
    slug: 'how-to-summarize-youtube-shorts-get-the-key-points-in-seconds',
    title: 'How to Summarize YouTube Shorts: Get the Key Points in Seconds',
    description: 'Learn how to quickly summarize YouTube Shorts summarizer videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-04-01',
  },
  {
    slug: 'best-tools-for-podcast-summaries',
    title: 'Best Tools for Podcast Summaries',
    description: 'Learn how to quickly summarize podcast summaries videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-04-01',
  },
  {
    slug: 'convert-video-content-to-blog-posts',
    title: 'Convert Video Content to Blog Posts',
    description: 'Learn how to quickly summarize video to blog post videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-04-01',
  },
  {
    slug: 'how-to-summarize-tutorial-videos-quickly',
    title: 'How to Summarize Tutorial Videos Quickly',
    description: 'Learn how to quickly summarize tutorial summarization videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-04-01',
  },
  {
    slug: 'fitness-workout-video-summaries-get-results-faster',
    title: 'Fitness Workout Video Summaries: Get Results Faster',
    description: 'Learn how to quickly summarize fitness workouts videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-04-01',
  },
  {
    slug: 'language-learning-video-summaries-master-languages-faster',
    title: 'Language Learning Video Summaries: Master Languages Faster',
    description: 'Learn how to quickly summarize language learning videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-04-01',
  },
  {
    slug: 'gaming-guide-video-summaries-level-up-faster',
    title: 'Gaming Guide Video Summaries: Level Up Faster',
    description: 'Learn how to quickly summarize gaming guides videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-04-01',
  },
  {
    slug: 'photography-tutorial-summaries-learn-the-techniques',
    title: 'Photography Tutorial Summaries: Learn the Techniques',
    description: 'Learn how to quickly summarize photography tips videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-03-29',
  },
  {
    slug: 'personal-finance-videos-get-the-tl-dr',
    title: 'Personal Finance Videos: Get the TL;DR',
    description: 'Learn how to quickly summarize personal finance videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-03-29',
  },
  {
    slug: 'stock-market-video-summary-for-investors',
    title: 'Stock Market Video Summary for Investors',
    description: 'Learn how to quickly summarize stock market analysis videos using AI-powered tools. Save time and extract key insights from YouTube content.',
    date: '2026-03-29',
  },
  { slug: 'best-free-youtube-summarizers-no-subscription-2026', title: 'Best Free YouTube Summarizers With No Subscription (2026)', description: "Compare the best free YouTube summarizers that don't require a subscription. Find tools with lifetime deals, no-login access, and genuine free tiers.", date: '2026-03-24' },
  { slug: 'eightify-vs-ytsummarizer-which-youtube-summarizer-is-worth-it', title: 'Eightify vs YT Summarizer: Which YouTube Summarizer Is Worth It?', description: 'Honest comparison of Eightify vs YT Summarizer. Compare pricing, free tiers, features, and value to find the right YouTube summarizer.', date: '2026-03-24' },
  { slug: 'how-to-summarize-youtube-watch-later-backlog', title: 'How to Summarize Your Entire YouTube Watch Later Backlog', description: 'Clear your YouTube Watch Later backlog without watching everything. Use AI summarization to triage hundreds of saved videos and reclaim your time.', date: '2026-03-24' },
  { slug: 'recipe-video-summary-cook-without-watching', title: 'Recipe Video Summary: Cook Without Watching', description: 'Get AI summaries of YouTube cooking videos. Extract ingredients, steps, and techniques from recipe videos without watching them start to finish.', date: '2026-03-18' },
  { slug: 'business-video-summaries-for-executives', title: 'Business Video Summaries for Executives', description: 'Executives use AI YouTube summarization to stay informed on industry trends, competitor moves, and strategic insights without spending hours watching video content.', date: '2026-03-18' },
  { slug: 'ai-video-summary-stay-updated-on-automation', title: 'AI and Automation Video Summaries: Stay Current Without the Scroll', description: 'Use AI to summarize YouTube videos about artificial intelligence and automation. Keep up with rapidly evolving AI developments without watching every video.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-students', title: 'YouTube Summarizer for Students: Study Smarter, Not Harder', description: 'Discover how students can use AI YouTube summarizers to study more efficiently, extract key points from lectures, and save hours of study time.', date: '2026-03-16' },
  { slug: 'free-ai-tool-to-summarize-youtube-videos', title: "Free AI YouTube Summarizers: What Each One Limits (2026)", description: "Every free YouTube summarizer has a catch — a daily cap, a weekly quota, or a paywall that appears on long videos. Exactly where each one stops, and which to pick.", date: '2026-03-16' },
  { slug: 'youtube-summarizer-for-content-creators', title: 'YouTube Summarizer for Content Creators', description: 'How content creators can use AI YouTube summarization to research faster, repurpose videos, analyze competitors, and create more content in less time.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-for-lectures', title: 'YouTube Summarizer for Lectures: 2-Hour Class to 5-Minute Notes', description: 'Use AI to summarize YouTube lecture videos. Perfect for students and professionals who want to extract key knowledge from educational content quickly.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-with-timestamps', title: 'YouTube Summarizer with Timestamps: Jump to What Matters', description: 'Get AI summaries of YouTube videos with timestamps so you can jump directly to the most important parts. Save time and navigate long videos efficiently.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-for-business-webinars', title: 'YouTube Summarizer for Business Webinars', description: 'Summarize business webinars on YouTube with AI. Extract key insights, action items, and decisions from long webinar recordings in seconds.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-for-podcast-transcripts', title: 'YouTube Summarizer for Podcast Transcripts', description: 'Use AI to summarize YouTube podcast episodes. Extract key insights, guest quotes, and actionable points from long podcast recordings without listening to everything.', date: '2026-03-16' },
  { slug: 'generate-blog-posts-from-youtube-summary', title: 'Generate Blog Posts from YouTube Video Summaries', description: 'Learn how to turn YouTube video summaries into high-quality blog posts using AI. A step-by-step workflow for content repurposing and SEO content creation.', date: '2026-03-16' },
  { slug: 'convert-youtube-video-to-blog-post-summary', title: 'Convert YouTube Video to Blog Post: Step-by-Step', description: 'Step-by-step guide to converting any YouTube video into a blog post using AI summarization. Repurpose your video content for SEO and reach new audiences.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-for-newsletter-content', title: 'YouTube Summarizer for Newsletter Content Creation', description: 'Use AI YouTube summarization to create newsletter content faster. Extract insights from videos and turn them into engaging newsletter sections in minutes.', date: '2026-03-16' },
  { slug: 'chrome-extension-to-summarize-youtube-videos', title: 'Chrome Extension to Summarize YouTube Videos', description: 'Find the best Chrome extensions to summarize YouTube videos directly in your browser. Compare options and get AI summaries without leaving YouTube.', date: '2026-03-16' },
  { slug: 'ios-app-to-summarize-youtube-videos', title: 'iOS App to Summarize YouTube Videos', description: 'Find the best iOS app to summarize YouTube videos on your iPhone or iPad. Get AI-powered video summaries on mobile and save time on the go.', date: '2026-03-16' },
  { slug: 'android-app-to-summarize-youtube-videos', title: 'Android App to Summarize YouTube Videos', description: 'Best Android apps and tools to summarize YouTube videos on your phone. Get AI-powered summaries on Android without watching full videos.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-mobile-app', title: 'YouTube Summarizer Mobile App: Best Options for 2026', description: 'Compare the best YouTube summarizer mobile apps in 2026. Find the right tool to get AI video summaries on your phone for iOS and Android.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-with-bullet-points', title: 'YouTube Summarizer with Bullet Points: Scan Content Fast', description: 'Get AI YouTube summaries formatted as bullet points for fast scanning. Extract key insights from any video in a structured, easy-to-read format.', date: '2026-03-16' },
  { slug: 'online-youtube-video-summary-generator', title: 'Online YouTube Video Summary Generator', description: 'Use an online YouTube video summary generator to instantly get AI-powered summaries of any YouTube video. No download or installation required.', date: '2026-03-16' },
  { slug: 'free-youtube-video-summary-generator', title: 'Free YouTube Video Summary Generator', description: 'Get free AI-generated summaries of YouTube videos instantly. No sign-up required to try. The best free YouTube video summary generator online.', date: '2026-03-16' },
  { slug: 'free-youtube-transcript-summary-tool', title: 'Free YouTube Transcript Summary Tool', description: 'Use a free YouTube transcript summary tool to extract key points from any video. AI-powered transcript summarization with no sign-up required.', date: '2026-03-16' },
  { slug: 'youtube-transcript-summarizer-for-research', title: 'YouTube Transcript Summarizer for Research', description: 'Use AI to summarize YouTube video transcripts for academic and professional research. Extract citations, key claims, and supporting evidence efficiently.', date: '2026-03-16' },
  { slug: 'summarize-youtube-tutorials-for-study', title: 'Summarize YouTube Tutorials for Study', description: 'Learn how to summarize YouTube tutorials for effective studying. Extract key steps, concepts, and actionable lessons from tutorial videos with AI.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-with-multi-language-support', title: 'YouTube Summarizer with Multi-Language Support', description: 'Summarize YouTube videos in multiple languages with AI. Get summaries of foreign-language content in English or your preferred language.', date: '2026-03-16' },
  { slug: 'translate-and-summarize-youtube-videos', title: 'Translate and Summarize YouTube Videos with AI', description: 'Translate and summarize YouTube videos in any language using AI. Understand foreign-language content and extract key insights without being fluent.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-with-qa', title: 'YouTube Summarizer with Q&A: Ask Questions About Any Video', description: 'Use AI to summarize YouTube videos and ask questions about the content. Get instant answers from any YouTube video with AI-powered Q&A.', date: '2026-03-16' },
  { slug: 'top-5-free-ai-tools', title: "5 Free YouTube Video Summarizers, Tested (2026)", description: "We ran the same videos through five free YouTube summarizers. Which produced usable key points, which cut off on long videos, and where each one's paywall really starts.", date: '2026-03-16' },
  { slug: 'ai-tool-to-summarize-academic-youtube-videos', title: 'AI Tool to Summarize Academic YouTube Videos', description: 'Use AI to summarize academic YouTube videos from universities and research institutions. Extract key findings, methodologies, and insights from scholarly video content.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-for-script-writing', title: 'YouTube Summarizer for Script Writing', description: 'Use AI YouTube summarization to research and write better video scripts. Extract key points, structures, and hooks from successful YouTube videos.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-with-chapter-breakdown', title: 'YouTube Summarizer with Chapter Breakdown', description: 'Get AI summaries of YouTube videos with chapter-by-chapter breakdowns. Navigate long videos efficiently with structured chapter summaries.', date: '2026-03-16' },
  { slug: 'summarize-government-hearings-on-youtube', title: 'Summarize Government Hearings on YouTube', description: 'Use AI to summarize government hearings, congressional testimonies, and public meetings published on YouTube. Extract key decisions and insights efficiently.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-for-meeting-recordings', title: 'YouTube Summarizer for Meeting Recordings', description: 'Summarize recorded meetings uploaded to YouTube. Extract action items, decisions, and key discussion points from long meeting recordings with AI.', date: '2026-03-16' },
  { slug: 'summarize-youtube-interviews-for-market-research', title: 'Summarize YouTube Interviews for Market Research', description: 'Use AI to summarize YouTube interviews for market research. Extract customer insights, expert opinions, and market trends from interview recordings efficiently.', date: '2026-03-16' },
  { slug: 'youtube-video-summarizer-for-training-videos', title: 'YouTube Video Summarizer for Training Videos', description: 'Summarize YouTube training videos with AI. Extract key learning points, procedures, and best practices from professional training content efficiently.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-for-investor-videos', title: 'YouTube Summarizer for Investor Videos', description: 'Use AI to summarize investor videos, earnings calls, and financial analysis on YouTube. Extract key investment insights and market intelligence efficiently.', date: '2026-03-16' },
  { slug: 'summarize-corporate-presentations-on-youtube', title: 'Summarize Corporate Presentations on YouTube', description: 'Use AI to summarize corporate presentations, investor days, and company announcements on YouTube. Extract key business insights efficiently.', date: '2026-03-16' },
  { slug: 'students-youtube-summaries', title: 'How Students Use YouTube Summaries to Get Better Grades', description: 'Discover proven strategies students use with AI YouTube summaries to study more effectively, retain more information, and achieve better academic results.', date: '2026-03-16' },
  { slug: 'online-free-youtube-summarizer-with-translation', title: 'Online Free YouTube Summarizer with Translation', description: 'Use a free online YouTube summarizer with translation to understand videos in any language. Get AI summaries and translations of YouTube content instantly.', date: '2026-03-16' },
  { slug: 'youtube-summarizer-with-mind-map-output', title: 'YouTube Summarizer with Mind Map Output', description: 'Get YouTube video summaries visualized as mind maps. Understand complex video content through structured visual diagrams and AI-powered summarization.', date: '2026-03-16' },
  { slug: 'fitness-video-summaries-get-the-workout-plan-faster', title: 'Fitness Video Summaries: Get the Workout Plan Faster', description: 'Learn how to quickly summarize fitness training videos using AI-powered tools. Save time and extract key insights from YouTube content.', date: '2026-03-15' },
  { slug: 'productivity-hacks-summarize-youtube-videos-fast', title: 'Productivity Hacks: Summarize YouTube Videos Fast', description: 'Learn how to quickly summarize productivity tips videos using AI-powered tools. Save time and extract key insights from YouTube content.', date: '2026-03-15' },
  { slug: 'digital-marketing-video-summary-tips', title: 'Digital Marketing Video Summary Tips', description: 'Learn how to quickly summarize digital marketing videos using AI-powered tools. Save time and extract key insights from YouTube content.', date: '2026-03-15' },
  { slug: 'crypto-explained-video-summaries-made-simple', title: 'Crypto Explained: Video Summaries Made Simple', description: 'Learn how to quickly summarize cryptocurrency videos using AI-powered tools. Save time and extract key insights from YouTube content.', date: '2026-03-12' },
  { slug: 'data-science-video-summary-guide', title: 'Data Science Video Summary Guide', description: 'Learn how to quickly summarize data science videos using AI-powered tools. Save time and extract key insights from YouTube content.', date: '2026-03-12' },
  { slug: 'web-development-video-summaries-skip-to-what-matters', title: 'Web Development Video Summaries: Skip to What Matters', description: 'Learn how to quickly summarize web development videos using AI-powered tools. Save time and extract key insights from YouTube content.', date: '2026-03-12' },
  { slug: 'python-tutorial-video-summary-learn-faster', title: 'Python Tutorial Video Summary: Learn Faster', description: 'Learn how to quickly summarize python programming videos using AI-powered tools. Save time and extract key insights from YouTube content.', date: '2026-03-12' },
  { slug: 'how-to-summarize-machine-learning-videos-with-ai', title: 'How to Summarize Machine Learning Videos with AI', description: 'Learn how to quickly summarize machine learning videos using AI-powered tools. Save time and extract key insights from YouTube content.', date: '2026-03-12' },
  { slug: 'youtube-summarizer-for-doctors-and-medical-professionals', title: 'YouTube Summarizer for Doctors and Medical Professionals', description: 'Medical professionals use AI YouTube summarization to stay current on clinical research, conferences, and medical education content.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-lawyers', title: 'YouTube Summarizer for Lawyers and Legal Professionals', description: 'Lawyers use AI YouTube summarization to efficiently review legal education content, CLE recordings, and court hearing coverage.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-teachers', title: 'YouTube Summarizer for Teachers and Educators', description: 'Teachers use AI YouTube summarization to find the best educational videos, prepare lessons, and curate classroom content efficiently.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-journalists', title: 'YouTube Summarizer for Journalists and Researchers', description: 'Journalists use AI YouTube summarization for source research, interview prep, fact verification, and monitoring news coverage on deadline.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-entrepreneurs', title: 'YouTube Summarizer for Entrepreneurs and Startup Founders', description: 'Founders use AI YouTube summarization to learn faster, research competitors, and build knowledge without sacrificing execution time.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-marketers', title: 'YouTube Summarizer for Marketers', description: 'Marketers use AI YouTube summarization to research competitors, stay current on marketing trends, and extract campaign insights from industry video content.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-hr-professionals', title: 'YouTube Summarizer for HR Professionals', description: 'HR professionals use AI YouTube summarization to stay current on employment law, HR trends, and talent management research.', date: '2026-03-18' },
  { slug: 'how-to-use-youtube-summaries-for-note-taking', title: 'How to Use YouTube Video Summaries for Note-Taking', description: 'Learn how to integrate AI YouTube summaries into your note-taking system and build a searchable knowledge base from video content.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-vs-manual-notes', title: 'AI Summaries vs. Taking Notes by Hand: Which Helps You Remember More?', description: 'AI summaries are 10x faster; handwritten notes win on recall. What the research says, when each one wins, and the hybrid workflow that gets you both.', date: '2026-07-03' },
  { slug: 'how-accurate-are-youtube-video-summaries', title: 'How Accurate Are AI YouTube Video Summaries?', description: 'Understand the accuracy and limitations of AI YouTube video summaries. Learn when to trust summaries, when to verify, and how to get the best results.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-remote-workers', title: 'YouTube Summarizer for Remote Workers', description: 'Remote workers use AI YouTube summarization to efficiently consume professional development content and stay current on industry trends.', date: '2026-03-18' },
  { slug: 'how-to-summarize-ted-talks', title: 'How to Summarize TED Talks with AI', description: 'Use AI to summarize TED and TEDx talks on YouTube. Extract key ideas, frameworks, and insights from TED talks in seconds.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-product-managers', title: 'YouTube Summarizer for Product Managers', description: 'Product managers use AI YouTube summarization to research user problems, analyze competitors, and stay current on PM methodologies.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-data-analysts', title: 'YouTube Summarizer for Data Analysts', description: 'Data analysts use AI YouTube summarization to learn new tools, follow methodology discussions, and stay current on analytics developments.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-fitness-coaches', title: 'YouTube Summarizer for Fitness Coaches and Personal Trainers', description: 'Fitness coaches use AI YouTube summarization to stay current on exercise science, research new training methods, and find content to recommend to clients.', date: '2026-03-18' },
  { slug: 'what-is-a-youtube-summarizer', title: 'What Is a YouTube Summarizer? Complete Guide', description: 'Learn what a YouTube summarizer is, how AI video summarization works, what it can and cannot do, and how to choose the right tool.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-podcasters', title: 'YouTube Summarizer for Podcasters: Research Faster', description: 'Podcasters use AI YouTube summarization to research topics, prep guest interviews, analyze competitor shows, and find content angles faster.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-sales-teams', title: 'YouTube Summarizer for Sales Teams', description: 'Sales teams use AI YouTube summarization to research prospects, understand competitor positioning, and prep for calls with better intelligence.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-nonprofits', title: 'YouTube Summarizer for Nonprofits and NGOs', description: 'Nonprofits use AI YouTube summarization to research grant opportunities, stay current on policy developments, and process conference content.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-real-estate-professionals', title: 'YouTube Summarizer for Real Estate Professionals', description: 'Real estate agents and investors use AI YouTube summarization to research market trends, stay current on regulations, and consume property investment content.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-engineers', title: 'YouTube Summarizer for Software Engineers', description: 'Software engineers use AI YouTube summarization to learn new frameworks, follow tech talks, and research architecture decisions efficiently.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-designers', title: 'YouTube Summarizer for UX and Product Designers', description: 'Designers use AI YouTube summarization to learn new design tools, follow design systems thinking, and find creative inspiration efficiently.', date: '2026-03-18' },
  { slug: 'youtube-video-too-long-how-to-get-key-points', title: 'YouTube Video Too Long? How to Get Just the Key Points', description: 'When a YouTube video is too long to watch, AI summarization extracts just the key points you need in seconds.', date: '2026-03-18' },
  { slug: 'summarize-youtube-without-watching', title: 'How to Summarize a YouTube Video Without Watching It', description: 'Learn how to get the key information from any YouTube video without watching it using AI summarization tools.', date: '2026-03-18' },
  { slug: 'save-time-on-youtube-with-ai', title: 'Save Time on YouTube with AI: The Complete Guide', description: 'A complete guide to saving time on YouTube using AI tools. Learn how AI summarization can reclaim hours every week.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-youtube-shorts', title: 'Can You Summarize YouTube Shorts? What You Need to Know', description: 'Learn whether AI YouTube summarizers work on YouTube Shorts and what summarization can and cannot do for short-form vertical video content.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-api', title: 'YouTube Summarizer API: Build Video Summarization Into Your App', description: 'Explore YouTube summarizer APIs for developers. Learn how to integrate AI video summarization into your application or automation.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-privacy-and-security', title: 'YouTube Summarizer Privacy and Security: What to Know', description: 'Understand the privacy and security implications of using AI YouTube summarizers and how to choose a trustworthy service.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-high-school-students', title: 'YouTube Summarizer for High School Students', description: 'High school students use AI YouTube summarization to study efficiently, research essays, and prepare for exams.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-phd-students', title: 'YouTube Summarizer for PhD Students and Graduate Researchers', description: 'PhD students use AI YouTube summarization to efficiently process conference presentations, expert talks, and research seminar recordings.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-university-students', title: 'YouTube Summarizer for University Students', description: 'University students use AI YouTube summarization to study more efficiently, process lecture recordings, and research assignments.', date: '2026-03-18' },
  { slug: 'youtube-summarizer-for-news-consumption', title: 'YouTube Summarizer for News: Stay Informed Without the Doom Scroll', description: 'Use AI YouTube summarization to stay informed on current events without the anxiety of extended news watching.', date: '2026-03-18' },
]

export const NOINDEX_SLUGS = new Set<string>([
  'youtube-video-summarizer-for-social-media-managers-save-hours-every-week',
  'best-content-curation-tools-summarize-videos-for-your-team-instantly',
  'batch-download-and-summarize-multiple-youtube-videos-at-once',
  'summarize-twitch-vods-and-live-streams-never-miss-important-moments',
  'summarize-instagram-reels-and-tiktok-videos-instantly-with-ai',
  'how-to-summarize-youtube-shorts-get-the-key-points-in-seconds',
  'best-tools-for-podcast-summaries',
  'convert-video-content-to-blog-posts',
  'how-to-summarize-tutorial-videos-quickly',
  'fitness-workout-video-summaries-get-results-faster',
  'language-learning-video-summaries-master-languages-faster',
  'gaming-guide-video-summaries-level-up-faster',
  'fitness-video-summaries-get-the-workout-plan-faster',
  'productivity-hacks-summarize-youtube-videos-fast',
  'digital-marketing-video-summary-tips',
  'crypto-explained-video-summaries-made-simple',
  'data-science-video-summary-guide',
  'web-development-video-summaries-skip-to-what-matters',
  'python-tutorial-video-summary-learn-faster',
  'how-to-summarize-machine-learning-videos-with-ai',
])

// Pruned 2026-07: 60 posts with ZERO Search Console impressions in 90 days (persona
// pages and niche video-type pages with no real search demand). Each is 301-redirected
// to a topical hub in vercel.json so link equity and users consolidate onto pages that
// can actually rank. These are excluded from the sitemap, blog index, related posts,
// and static generation — the redirect serves their URLs.
export const PRUNED_SLUGS = new Set<string>([
  'batch-download-and-summarize-multiple-youtube-videos-at-once',
  'best-content-curation-tools-summarize-videos-for-your-team-instantly',
  'best-tools-for-podcast-summaries',
  'best-youtube-summarizer-for-gaming-videos',
  'build-youtube-knowledge-base-video-notes-system',
  'business-video-summaries-for-executives',
  'convert-video-content-to-blog-posts',
  'crypto-explained-video-summaries-made-simple',
  'data-science-video-summary-guide',
  'digital-marketing-video-summary-tips',
  'fitness-video-summaries-get-the-workout-plan-faster',
  'fitness-workout-video-summaries-get-results-faster',
  'gaming-guide-video-summaries-level-up-faster',
  'how-to-summarize-machine-learning-videos-with-ai',
  'how-to-summarize-tutorial-videos-quickly',
  'how-to-summarize-youtube-shorts-get-the-key-points-in-seconds',
  'how-to-use-youtube-summaries-for-note-taking',
  'language-learning-video-summaries-master-languages-faster',
  'personal-finance-videos-get-the-tl-dr',
  'photography-tutorial-summaries-learn-the-techniques',
  'productivity-hacks-summarize-youtube-videos-fast',
  'python-tutorial-video-summary-learn-faster',
  'recipe-video-summary-cook-without-watching',
  'summarize-corporate-presentations-on-youtube',
  'summarize-government-hearings-on-youtube',
  'summarize-instagram-reels-and-tiktok-videos-instantly-with-ai',
  'summarize-twitch-vods-and-live-streams-never-miss-important-moments',
  'summarize-youtube-interviews-for-market-research',
  'summarize-youtube-tutorials-for-study',
  'web-development-video-summaries-skip-to-what-matters',
  'youtube-book-summaries-ai-extract-key-ideas',
  'youtube-summarizer-for-business-webinars',
  'youtube-summarizer-for-content-creators',
  'youtube-summarizer-for-designers',
  'youtube-summarizer-for-developers',
  'youtube-summarizer-for-engineers',
  'youtube-summarizer-for-entrepreneurs',
  'youtube-summarizer-for-financial-advisors',
  'youtube-summarizer-for-financial-professionals',
  'youtube-summarizer-for-hr-professionals',
  'youtube-summarizer-for-investor-videos',
  'youtube-summarizer-for-journalists',
  'youtube-summarizer-for-law-students',
  'youtube-summarizer-for-lawyers',
  'youtube-summarizer-for-marketers',
  'youtube-summarizer-for-news-consumption',
  'youtube-summarizer-for-newsletter-content',
  'youtube-summarizer-for-nonprofits',
  'youtube-summarizer-for-nurses-and-healthcare-workers',
  'youtube-summarizer-for-phd-students',
  'youtube-summarizer-for-podcast-transcripts',
  'youtube-summarizer-for-podcasters',
  'youtube-summarizer-for-product-managers',
  'youtube-summarizer-for-project-managers',
  'youtube-summarizer-for-real-estate-professionals',
  'youtube-summarizer-for-remote-workers',
  'youtube-summarizer-for-script-writing',
  'youtube-summarizer-for-teachers',
  'youtube-video-summarizer-for-social-media-managers-save-hours-every-week',
  'youtube-video-summarizer-for-training-videos',
])

export const indexablePosts: PostListEntry[] = allPosts.filter(
  (p) => !NOINDEX_SLUGS.has(p.slug) && !PRUNED_SLUGS.has(p.slug),
)

export const POSTS_PER_PAGE = 25
export const totalPages = Math.ceil(indexablePosts.length / POSTS_PER_PAGE)

export const OG_IMAGE =
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/render/image/public/base44-prod/public/687de408db0bb64b04e9833b/cf316ee8d_logo.png?width=1200&height=630&resize=contain'

export function productUrl(campaign: string, path = ''): string {
  const base = `https://ytsummarizer.app${path}`
  const params = `utm_source=blog&utm_medium=referral&utm_campaign=${encodeURIComponent(campaign)}`
  return base.includes('?') ? `${base}&${params}` : `${base}?${params}`
}

export type CategoryKey = 'comparisons' | 'roundups' | 'roles' | 'howto' | 'features'

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  comparisons: 'Comparisons & Alternatives',
  roundups: 'Best-of Guides & Tool Roundups',
  roles: 'By Profession & Use Case',
  howto: 'How-To Guides & Workflows',
  features: 'Features & Capabilities',
}

export const CATEGORY_ORDER: CategoryKey[] = ['comparisons', 'roundups', 'roles', 'howto', 'features']

// ---------------------------------------------------------------------------
// Contextual CTAs.
//
// GSC/GA (Oct 2026): the blog earns 198 clicks/28d but sends only 23 sessions to
// the app — an 11.6% handoff. The content that ranks is troubleshooting ("captions
// not working"), i.e. problem intent, while the CTA was a single static line about
// summarizing videos, i.e. purchase intent. The bridge has to start from the
// reader's actual problem, so CTA copy is chosen per cluster.
export type CtaCopy = {
  topHeadline: string
  topSub: string
  topButton: string
  bottomHeadline: string
  bottomBody: string
  bottomButton: string
}

const CTA_DEFAULT: CtaCopy = {
  topHeadline: 'Summarize any YouTube video in about a minute',
  topSub: 'A free summary every day · $29 lifetime access · No subscription',
  topButton: 'Try Free →',
  bottomHeadline: 'Ready to try YT Summarizer?',
  bottomBody: 'Paste a YouTube URL and get structured key points in about a minute.',
  bottomButton: 'Start Summarizing →',
}

const CTA_VARIANTS: Array<{ test: RegExp; copy: CtaCopy }> = [
  {
    // Caption / transcript mechanics. Reader wants the text to work; the bridge is
    // that having the text still leaves them 9,000 words to read.
    test: /(caption|subtitle|transcript|youtube-cc-|timestamps|no-transcript|error-loading|not-loading|doesnt-match|only-showing-partial|copy-youtube)/,
    copy: {
      topHeadline: 'Got the transcript? That is still 9,000 words to read',
      topSub: 'Turn any video into key points in about a minute · Free every day · No subscription',
      topButton: 'Summarize it instead →',
      bottomHeadline: 'Once the transcript works, skip the reading',
      bottomBody:
        'An hour of video is roughly 9,000 words of unpunctuated speech — not something anyone reads to save time. Paste the URL instead and get an overview, key points and takeaways in about a minute.',
      bottomButton: 'Try it free →',
    },
  },
  {
    // YouTube's own AI summary missing/removed. Strongest bridge on the site:
    // direct substitution for a feature that just vanished on them.
    test: /(ai-summary|ask-youtube|youtube-remove|have-no-ai-summary|built-in-ai)/,
    copy: {
      topHeadline: "YouTube's AI summary comes and goes. This one doesn't.",
      topSub: 'Works on any public video with captions · Free every day · No subscription',
      topButton: 'Try Free →',
      bottomHeadline: 'A summary that does not depend on a rollout',
      bottomBody:
        'No waiting for a feature to reach your account, your country or your device. Paste any public YouTube URL and get an overview, key points and takeaways in about a minute — and with lifetime access, every summary is saved to a library you can search later.',
      bottomButton: 'Try it free →',
    },
  },
  {
    // A competitor tool / assistant broke on them. Bridge: nothing to install.
    test: /(not-working|cant-|broken-after|extension-removed|quota|cancel-|delete-account)/,
    copy: {
      topHeadline: 'Tired of it breaking every time YouTube updates?',
      topSub: 'Nothing to install, nothing to inject · Free every day · No subscription',
      topButton: 'Try Free →',
      bottomHeadline: 'Nothing to install, nothing to break',
      bottomBody:
        'No extension to be disabled and no page to inject into when YouTube changes its layout. Paste a URL in whatever browser you already use.',
      bottomButton: 'Try it free →',
    },
  },
  {
    // Device or network blocked them. Bridge: works where extensions cannot.
    test: /(iphone|ipad|android|safari|mobile|blocked-at|school-or-work|without-extension)/,
    copy: {
      topHeadline: "Works where extensions don't — phone, iPad, work laptop",
      topSub: 'Runs in any browser with nothing installed · Free every day · No subscription',
      topButton: 'Try Free →',
      bottomHeadline: 'Works on the device you actually have',
      bottomBody:
        'Runs in any browser with nothing to install — including iPhone, iPad, Android and managed work machines where the extension store is locked down.',
      bottomButton: 'Try it free →',
    },
  },
  {
    // Commercial / pricing intent. Lead with the terms, since that is what they came for.
    test: /(pricing|cost|price|worth-it|subscription|free-vs|alternative|vs-|review|out-of-free|no-sign-up|cheapest|trial-ended|how-many|switching|heavy-users|need-to-pay|is-notegpt-safe|pay-as-you-go|lifetime|one-time)/,
    copy: {
      topHeadline: 'Free every day, or $29 once for lifetime access',
      topSub: 'Up to 20 summaries a day, forever · No subscription · 30-day money-back guarantee',
      topButton: 'Try Free →',
      bottomHeadline: 'Pay once, or do not pay at all',
      bottomBody:
        'A free summary every day, no account needed. When you need more, lifetime access is $29 once: up to 20 summaries a day, forever. No subscription to cancel later.',
      bottomButton: 'Try it free →',
    },
  },
]

export function ctaFor(slug: string): CtaCopy {
  for (const v of CTA_VARIANTS) if (v.test.test(slug)) return v.copy
  return CTA_DEFAULT
}

export function categoryOf(slug: string): CategoryKey {
  // Troubleshooting is checked first: these slugs often contain a brand name
  // (gemini-cant-…, eightify-not-working) which would otherwise match the
  // comparisons rule and badge a fix-it page as "Comparison". It also matters
  // for getRelatedPosts, which gives a same-category bonus — troubleshooting
  // pages should surface other troubleshooting pages, not comparisons.
  if (/(not-working|cant-|not-loading|broken-after|blocked-at|extension-removed)/.test(slug)) return 'features'
  if (/(\bvs\b|-vs-|alternative|eightify|notegpt|glasp|vidpill|gemini|claude|chatgpt|compared|which-)/.test(slug)) return 'comparisons'
  if (/(^best-|^top-|^free-|-tools-|tools-|generator|reddit|tested|ranked|comparison)/.test(slug)) return 'roundups'
  if (/-for-/.test(slug)) return 'roles'
  if (/(^how-to|how-to-|export|download|note|notes|workflow|convert|turn-|build-)/.test(slug)) return 'howto'
  return 'features'
}

const STOP = new Set([
  'youtube', 'summarizer', 'summarizers', 'summarize', 'summary', 'summaries', 'video', 'videos', 'ai',
  'for', 'the', 'to', 'with', 'a', 'an', 'and', 'of', 'in', 'on', 'how', 'best', 'free', 'your', '2026',
  'without', 'tool', 'tools', 'vs', 'what', 'is', 'are', 'that', 'it', 'you', 'get', 'use', 'using',
])

function tokens(slug: string): string[] {
  return slug.split('-').filter((t) => t && !STOP.has(t))
}

export function getRelatedPosts(slug: string, limit = 5): PostListEntry[] {
  const selfTokens = new Set(tokens(slug))
  const selfCat = categoryOf(slug)
  return indexablePosts
    .filter((p) => p.slug !== slug)
    .map((p) => {
      const shared = tokens(p.slug).filter((t) => selfTokens.has(t)).length
      const catBonus = categoryOf(p.slug) === selfCat ? 2 : 0
      return { p, score: shared * 2 + catBonus }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || (a.p.date < b.p.date ? 1 : -1))
    .slice(0, limit)
    .map((x) => x.p)
}

/* --------------------------- presentation helpers -------------------------- */

// Pillar/hub guides surfaced in the homepage "Start Here" grid.
export const FEATURED_SLUGS: string[] = [
  'how-to-summarize-youtube-videos',
  'best-free-youtube-summarizer-tool',
  'best-ai-youtube-summarizers-2026-8-tools-compared',
  'can-chatgpt-summarize-youtube-videos',
]

const BADGE_LABELS: Record<CategoryKey, string> = {
  comparisons: 'Comparison',
  roundups: 'Best Of',
  roles: 'Use Case',
  howto: 'How-To',
  features: 'Guide',
}

export function categoryBadge(slug: string): string {
  return BADGE_LABELS[categoryOf(slug)]
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

// ~225 wpm over the visible text of an HTML string.
export function readingTime(html: string): number {
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 225))
}
