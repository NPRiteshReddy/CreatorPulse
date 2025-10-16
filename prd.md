# CreatorPulse PRD

# CONTENTS

- [Abstract](#-abstract)
- [Business Objectives](#-business-objectives)
- [KPI](#-kpi)
- [Success Criteria](#-success-criteria)
- [User Journeys](#️-user-journeys)
- [Scenarios](#-scenarios)
- [User Flow](#️-user-flow)
- [Functional Requirements](#-functional-requirements)
- [Model Requirements](#-model-requirements)
- [Data Requirements](#-data-requirements)
- [Prompt Requirements](#-prompt-requirements)
- [Testing & Measurement](#-testing--measurement)
- [Risks & Mitigations](#️-risks--mitigations)
- [Costs](#-costs)
- [Assumptions & Dependencies](#-assumptions--dependencies)
- [Compliance/Privacy/Legal](#-complianceprivacylegal)
- [GTM/Rollout Plan](#-gtmrollout-plan)

---

## 📝 Abstract

CreatorPulse is a daily feed curator and newsletter drafting tool designed for independent content creators and curators. It eliminates the manual burden of scanning multiple sources, detecting trends, and drafting newsletters by automating research, aggregation, and AI-powered writing. Users connect their preferred Twitter handles and newsletter RSS feeds, upload samples of their past work to establish voice, and receive a ready-to-edit draft newsletter via email every morning at 8am. The product transforms a 2-3 hour daily workflow into a 20-minute review and approval process, enabling creators to publish consistently without sacrificing quality or authenticity.

**Rationale:** In today's attention economy, consistency and speed drive reach, trust, and opportunities. Manual content curation creates a hidden workload that throttles cadence and leaves creators exhausted. CreatorPulse returns stolen hours to creators so they can focus on deeper work, community building, and sustainable publishing rhythms.

---

## 🎯 Business Objectives

- **Reduce creator burnout** by cutting newsletter drafting time from 2-3 hours to under 20 minutes, enabling sustainable daily or weekly publishing cadence.
- **Increase content consistency** by removing research and aggregation bottlenecks, allowing creators to ship on schedule regardless of time constraints.
- **Improve audience engagement** by surfacing timely, relevant trends and curated insights that resonate with reader interests, driving higher open rates and click-throughs.
- **Establish product-market fit** within the independent creator economy (Substack, Beehiiv users) by solving the top pain point: time-consuming manual curation.
- **Build foundation for scale** by validating core workflow and voice-matching capabilities with US and India creators before expanding to additional markets or personas (agencies, brands).

---

## 📊 KPI

| GOAL                     | METRIC                     | QUESTION                                                                                     |
| ------------------------ | -------------------------- | -------------------------------------------------------------------------------------------- |
| Draft Efficiency         | Avg. Review Time           | Are creators able to review and approve drafts in ≤20 minutes?                               |
| Draft Quality & Fit      | Draft Acceptance Rate      | Do ≥70% of generated drafts get accepted (sent with minimal edits)?                          |
| Audience Impact          | Engagement Uplift          | Do creators see ≥2× improvement in open rates or CTR compared to baseline after using CreatorPulse? |

**Measurement Period:** 8-12 weeks post-launch

---

## 🏆 Success Criteria

**Quantitative:**
- Achieve ≥70% draft acceptance rate within 90 days of launch.
- Maintain average review time at or below 20 minutes per draft.
- Demonstrate median engagement uplift (open rates or CTR) of at least 2× baseline for active users.

**Qualitative:**
- Creators report that drafts "sound like them" in feedback surveys (target: 4+ out of 5 on voice match rating).
- Zero critical email deliverability failures (spam folder rate <5%).
- Positive word-of-mouth and organic referrals from early adopters within the Substack/Beehiiv creator community.

**Launch Success:**
- Successfully onboard 20-50 beta creators within the first 4 weeks.
- Collect actionable feedback from 👍/👎 reactions and user interviews to iterate on voice and trend quality.

---

## 🚶‍♀️ User Journeys

**Journey 1: First-Time Setup**
Emma is an independent tech newsletter curator on Substack. She spends 2-3 hours each morning scanning Twitter, RSS feeds, and YouTube to gather insights before drafting her daily newsletter. She hears about CreatorPulse from a fellow creator and signs up. After logging in, she connects 5 Twitter handles she follows closely and 3 newsletter RSS feeds. She uploads 25 of her best past newsletters to train the system on her voice and tone. She sets her delivery time to 8am EST and saves her preferences. The next morning, she receives her first draft in her inbox.

**Journey 2: Daily Review & Approval**
Emma opens the 8am email from CreatorPulse. It contains a full newsletter draft with an intro, 5-7 curated story summaries with links, and a "Trends to Watch" section highlighting 3 emerging topics from the last 24 hours. She reads through the draft in 12 minutes. The voice feels 80% accurate. She clicks inline to edit a sentence in the intro and adjusts the framing of one trend. She clicks 👍 to mark the draft as accepted, then copies the final text into Substack and schedules it for 10am. She's done by 8:20am and can focus on community replies and deeper research for her weekend essay.

**Journey 3: Feedback Loop & Improvement**
Over the next 2 weeks, Emma consistently uses CreatorPulse. She gives 👍 to 11 out of 14 drafts. On 3 occasions, she marks 👎 because the trends felt off-topic or the tone was too formal. Each time she edits, the system tracks her changes. By week 3, she notices the drafts are consistently closer to her voice, and the trend suggestions are more aligned with her niche. Her review time drops to 15 minutes on average.

---

## 📖 Scenarios

**Scenario 1: Morning Draft Delivery**
User receives email at 8am local time containing a fully drafted newsletter body, curated links with summaries, and a "Trends to Watch" digest. Email includes inline editing capability and 👍/👎 feedback buttons.

**Scenario 2: Inline Editing**
User clicks on a sentence in the email draft. An editable text box appears. User revises the sentence. Changes save within 5-10 seconds. User continues reading and makes 2 more edits before marking the draft complete.

**Scenario 3: Trend Review**
User reviews the "Trends to Watch" section, which lists 3 emerging topics detected in the last 24 hours from connected sources. Each trend includes a 2-sentence explainer and a link to a representative source. User decides one trend is not relevant, mentally notes to skip it, and proceeds to finalize the draft.

**Scenario 4: Source Management**
User logs into the web dashboard. They navigate to "My Sources" and see their 5 connected Twitter handles and 5 RSS feeds. They remove one inactive Twitter handle and add a new one. They adjust delivery time from 8am to 7am. Changes take effect the next morning.

**Scenario 5: Voice Training Update**
User uploads 10 additional past newsletters to refine voice training. System processes them within 2 minutes and confirms update. Next morning's draft reflects the refreshed voice style.

**Scenario 6: Feedback & Acceptance**
User clicks 👍 on a draft they love. System logs acceptance. User clicks 👎 on a draft that missed the mark. System logs rejection and stores the user's edit diff (if any edits were made) to improve future prompts for this user only.

---

## 🕹️ User Flow

**Onboarding Flow:**
1. User signs up (email + password).
2. User is prompted to connect sources: "Add up to 5 Twitter handles and 5 RSS feeds."
3. User uploads 20+ past newsletters (CSV, text paste, or file upload).
4. User sets delivery preferences (time zone, delivery time, email address).
5. System confirms setup complete and schedules first draft for next morning.

**Daily Workflow (Happy Path):**
1. System runs daily crawl before 8am (Twitter via scraper, RSS via parser).
2. System detects trends by comparing today's content to yesterday's using pytrends and Google News RSS.
3. System generates newsletter draft using local Llama 3/Mistral model with user's past newsletters in context.
4. System emails draft to user at 8am local time.
5. User opens email, reads draft (5-15 min).
6. User makes inline edits (0-3 edits typical).
7. User clicks 👍 (accept) or 👎 (reject).
8. User copies final draft to Substack/Beehiiv and publishes.

**Dashboard Flow (Optional):**
1. User logs into web dashboard.
2. User navigates to "My Sources" to add/remove Twitter handles or RSS feeds.
3. User navigates to "Delivery Settings" to adjust time zone or email.
4. User navigates to "Voice Training" to upload additional past newsletters.
5. User views usage summary (drafts generated, acceptance rate, avg review time).

---

## 🧰 Functional Requirements

### Authentication & Onboarding

| SECTION         | SUB-SECTION       | USER STORY & EXPECTED BEHAVIORS                                                                                                                                                          | SCREENS      |
| --------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| Signup          | Email             | As a new user, I can sign up with email and password. System validates email format, enforces password strength (8+ chars, 1 number), and sends verification email.                      | TBD          |
| Signup          | OAuth (Optional)  | As a new user, I can sign up with Google OAuth. System redirects to Google, retrieves profile, and creates account. (Future: consider if needed for v1)                                  | TBD          |
| Login           | Email             | As a returning user, I can log in with email and password. System authenticates and redirects to dashboard.                                                                              | TBD          |
| Login           | OAuth (Optional)  | As a returning user, I can log in with Google OAuth. (Future: consider if needed for v1)                                                                                                 | TBD          |
| Forgot Password |                   | As a user, I can request a password reset link via email. System sends link valid for 1 hour. User clicks link, enters new password, and regains access.                                | TBD          |

### Source Management

**User Story:** As a creator, I want to connect my trusted sources so CreatorPulse can aggregate content I care about.

**Acceptance Criteria:**
- User can add up to 5 Twitter handles (e.g., @handle).
- User can add up to 5 newsletter RSS feed URLs.
- System validates Twitter handles (checks if account exists, handles rate limits gracefully).
- System validates RSS URLs (pings feed, confirms valid XML/JSON).
- User can remove or edit sources at any time via dashboard.
- Changes take effect in next morning's crawl.

### Voice Training

**User Story:** As a creator, I want to upload my past newsletters so drafts sound like me.

**Acceptance Criteria:**
- User can upload 20+ past newsletters via CSV, text paste, or file upload (.txt, .md).
- System stores newsletters securely for 30 days.
- System includes uploaded newsletters in prompt context for draft generation.
- User can upload additional newsletters at any time to refine voice.
- System confirms successful upload and processing within 2 minutes.

### Daily Crawl & Aggregation

**User Story:** As a creator, I want CreatorPulse to automatically gather content from my sources every morning.

**Acceptance Criteria:**
- System runs daily crawl before user's scheduled delivery time (default 8am).
- Crawl uses BeautifulSoup + Playwright for RSS feeds and Tweepy/snscrape for Twitter.
- System handles rate limits gracefully (retries with exponential backoff, skips failed sources, logs errors).
- System caches results to avoid redundant fetches.
- System stores raw content for 24 hours for trend detection comparison.

### Trend Detection

**User Story:** As a creator, I want to see emerging trends so I can share timely insights with my audience.

**Acceptance Criteria:**
- System compares today's content to yesterday's content (24-hour window).
- System uses pytrends (unofficial Google Trends wrapper) and Google News RSS to detect spikes in topics.
- System identifies top 3 trending topics relevant to user's sources.
- Each trend includes: topic name, 2-sentence explainer, and 1 representative link.
- System flags low-confidence trends (ensemble detection with manual override flag in future).

### Newsletter Draft Generation

**User Story:** As a creator, I want a ready-to-send newsletter draft that sounds like me.

**Acceptance Criteria:**
- System generates draft using local Llama 3 or Mistral model.
- Draft includes: intro (2-3 sentences), 5-7 curated story summaries with links, "Trends to Watch" section (top 3), and closing line.
- System includes user's past newsletters in prompt context for voice matching.
- Generation completes within 30 minutes of crawl completion.
- Draft is emailed to user at scheduled time (default 8am local).

### Email Delivery

**User Story:** As a creator, I want to receive my draft via email so I can review it anywhere.

**Acceptance Criteria:**
- System sends draft via open-source email service (e.g., Postal, Mautic, or SendGrid open-source alternative).
- Email includes full draft text, inline editing capability, and 👍/👎 feedback buttons.
- Email deliverability rate >95% (spam folder rate <5%).
- System uses verified sender domain and follows CAN-SPAM requirements (unsubscribe link, accurate sender info).

### Inline Editing

**User Story:** As a creator, I want to edit the draft directly in the email so I can quickly refine it.

**Acceptance Criteria:**
- User clicks on any sentence or paragraph in the email.
- Editable text box appears with current text.
- User revises text and clicks "Save."
- Changes save within 5-10 seconds.
- Updated draft is displayed immediately.
- System logs edit diff for feedback loop (user-specific only).

### Feedback Loop

**User Story:** As a creator, I want to give feedback so drafts improve over time.

**Acceptance Criteria:**
- User can click 👍 (accept) or 👎 (reject) on each draft.
- System logs acceptance/rejection with timestamp.
- If user edited the draft, system stores edit diff (before/after text).
- Feedback is used to improve future prompts for this user only (no cross-user learning).
- System retains feedback data for 30 days.

### Web Dashboard (Optional)

**User Story:** As a creator, I want a dashboard to manage my sources, delivery settings, and voice training.

**Acceptance Criteria:**
- Dashboard is responsive (mobile + desktop web).
- User can view and manage sources (add, remove, edit Twitter handles and RSS feeds).
- User can adjust delivery preferences (time zone, delivery time, email address).
- User can upload additional past newsletters to refine voice.
- User can view usage summary (# drafts generated, acceptance rate, avg review time).
- Dashboard loads within 3 seconds on 4G connection.

---

## 📐 Model Requirements

| SPECIFICATION          | REQUIREMENT                                       | RATIONALE                                                                                                                                                                   |
| ---------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Open vs Proprietary    | Open-source (Llama 3 or Mistral)                  | Budget constraint: open source minimizes per-token costs. Local hosting provides full control over voice training and data privacy.                                        |
| Context Window         | 32k+ tokens                                       | Must fit 20+ past newsletters (avg 500 words each = ~10k tokens) plus current crawl data (~5k tokens) and prompt instructions (~2k tokens). 32k provides comfortable margin. |
| Modalities             | Text only                                         | Newsletter drafts are text-based. No need for vision or audio in v1.                                                                                                       |
| Fine Tuning Capability | Not required                                      | Using in-context learning only for v1. Fine tuning adds complexity and training overhead. If voice quality is insufficient, reconsider in v2.                              |
| Latency                | P50: 2 min, P95: 5 min (draft generation only)    | 30-minute window before 8am delivery allows for batch processing. P95 of 5 min ensures 99% of drafts arrive on time even with occasional slowdowns.                        |
| Parameters             | 7B-13B range preferred                            | Balance between quality and inference speed. 7B models run efficiently on single GPU. 13B provides better coherence if infrastructure allows.                              |

---

## 🧮 Data Requirements

**Purpose:** Enable voice-matched newsletter drafts using in-context learning.

**Data Collection:**
- User uploads 20+ past newsletters during onboarding.
- Accepted formats: CSV, plain text, markdown, or individual file uploads (.txt, .md).
- System parses and stores newsletters as plain text strings.

**Data Preparation:**
- Clean HTML/markdown artifacts if present.
- Tokenize and validate that newsletters fit within context window budget.
- Store newsletters in user-specific database table with 30-day TTL.

**Quantity & Coverage Targets:**
- Minimum: 20 newsletters (enough to establish baseline voice and tone).
- Recommended: 30-50 newsletters (provides richer style examples for edge cases).
- Coverage: Aim for diverse topics within user's niche to avoid overfitting to single topic.

**Ongoing Collection Plan:**
- Allow users to upload additional newsletters at any time via dashboard.
- System re-processes voice context on next draft generation.
- No automated scraping of user's published newsletters (privacy and ToS concerns).

**Iterative Improvement (No Fine Tuning):**
- Since we're using in-context learning only, no iterative fine tuning is required.
- Feedback loop (👍/👎 and edit diffs) is used to adjust prompt templates for individual users, not to retrain models.
- If voice mismatch persists beyond 30 days, consider adding fine tuning in v2.

---

## 💬 Prompt Requirements

**System Prompt Structure:**
- Role definition: "You are a newsletter ghostwriter for [User Name]. Your job is to draft a daily newsletter that matches their voice, tone, and editorial style."
- Voice context: Include 5-10 representative past newsletters from user's uploads (rotate selection to provide variety).
- Content context: Include today's crawled stories (summaries + links) and detected trends (top 3).
- Format instructions: "Generate a newsletter with the following structure: [intro, curated stories, trends to watch, closing]. Use natural, conversational language. Avoid corporate jargon."

**Policy & Refusal Handling:**
- Avoid generating harmful, misleading, or spam content.
- If a detected trend involves misinformation or controversial topics, flag it and skip in draft (log for review).
- Refuse to generate content that violates CAN-SPAM (e.g., deceptive subject lines, missing unsubscribe).

**Personalization Rules:**
- Extract tone/style from user's past newsletters (formal vs casual, first vs third person, use of humor, etc.).
- Preserve user's preferred pronouns and signature phrases if present in training data.
- Adapt content density to match user's typical newsletter length (500-1500 words typical range).

**Output Format Guarantees:**
- Draft must include: intro, 5-7 curated stories with links, "Trends to Watch" section, closing line.
- Each story summary: 2-3 sentences max.
- Each trend: topic name, 2-sentence explainer, 1 link.
- Total draft length: 500-1200 words (adjust based on user's average length in training data).

**Accuracy Target:**
- 70%+ draft acceptance rate (tied to Testing Plan KPI).
- Voice match rating ≥4 out of 5 in user surveys.
- <10% false positive trends (irrelevant or off-topic trends flagged by users).

---

## 🧪 Testing & Measurement

### Offline Evaluation Plan

**Golden Set Creation:**
- Manually curate 20-30 "ideal" newsletter examples from diverse creators.
- For each example, generate a draft using CreatorPulse and compare to original.
- Rubric: Voice match (1-5), relevance (1-5), factual accuracy (pass/fail), format compliance (pass/fail).

**Pass Threshold:**
- Voice match ≥4 on 70% of golden set examples.
- Relevance ≥4 on 80% of examples.
- 100% factual accuracy (no hallucinated links or false claims).
- 100% format compliance (all required sections present).

**Cadence:**
- Run golden set eval weekly during beta.
- Re-run after any major prompt or model changes.

### Online A/B Testing Plan

**Design:**
- Not applicable for v1 (single variant, no control group).
- In v2, consider A/B testing prompt variations (e.g., formal vs casual tone) for new users.

**Guardrails:**
- Monitor draft acceptance rate daily. If it drops below 50% for 3+ consecutive days, investigate and iterate on prompts.
- Monitor email deliverability. If spam rate exceeds 10%, pause sends and troubleshoot (sender domain, content flags).
- Monitor trend false positive rate via 👎 feedback. If >20% of trends are rejected, adjust detection thresholds.

**Rollback Plan:**
- If critical bug or severe voice mismatch is detected, pause automated sends and revert to last stable prompt version.
- Notify affected users via email with apology and ETA for fix.

### Live Performance Tracking

**Real-Time Metrics (Dashboard):**
- Draft acceptance rate (% of drafts marked 👍).
- Avg review time per draft (tracked via timestamp between email open and 👍/👎 click).
- Engagement uplift (pulled from user-reported open rates/CTR in surveys or integrations).

**Alerting:**
- Slack alert if acceptance rate drops below 60% for 24 hours.
- Slack alert if avg review time exceeds 25 minutes for 3+ consecutive days.
- Email alert if email deliverability drops below 90%.

**Weekly Review:**
- Product team reviews metrics every Monday.
- Prioritize top 3 improvement areas based on feedback themes (voice, trends, formatting).

---

## ⚠️ Risks & Mitigations

| RISK                                              | MITIGATION                                                                                                                                                                                                   |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Voice mismatch (drafts don't sound like creator) | Use in-context learning with 20+ past newsletters. Collect 👍/👎 feedback and edit diffs to iteratively refine prompts per user. If voice quality remains poor after 30 days, consider fine tuning in v2.  |
| Email deliverability issues (spam folder)         | Use verified sender domain. Follow CAN-SPAM requirements (unsubscribe link, accurate sender info, no deceptive subject lines). Monitor spam rates daily. Partner with reputable open-source email provider. |
| Trend detection false positives (irrelevant)      | Use ensemble detection (pytrends + Google News RSS). Flag low-confidence trends. Allow users to 👎 trends to improve relevance. Review trend quality weekly and adjust detection thresholds as needed.      |
| Twitter API rate limits or scraping blocks        | Use Tweepy with exponential backoff. If Twitter blocks scraping, fall back to RSS-only mode or consider alternative free Twitter data sources (e.g., nitter instances). Notify users of degraded service.   |
| RSS feed downtime or format changes               | Validate feeds daily. Retry failed fetches 3x with exponential backoff. Skip failed sources and notify user via email. Log errors for debugging.                                                            |
| Model hallucinations (fake links or false claims) | Validate all links before including in draft (HTTP HEAD request). Cross-reference summaries with source content. If hallucination detected, flag and exclude from draft. Log for review.                    |
| GPU infrastructure costs exceed budget            | Use 7B model (lower compute). Batch process drafts overnight (off-peak hours). Monitor token usage and optimize prompts to reduce context length. Consider cloud spot instances for cost savings.           |
| User data privacy breach                          | Encrypt newsletters and feedback at rest. Limit access to production database. Implement 30-day TTL for all user data. Conduct security audit before launch.                                                |

---

## 💰 Costs

### Development Costs

**Data & Preparation:**
- No external dataset purchases required (user-provided newsletters only).
- Engineering time: ~40 hours for data ingestion pipeline, validation, and storage logic.

**Model Setup:**
- Llama 3 or Mistral: Free (open-source).
- Engineering time: ~60 hours for model deployment, prompt engineering, and context window optimization.

**QA & Testing:**
- Manual QA: ~30 hours for golden set creation, rubric design, and initial eval.
- Automated testing setup: ~20 hours for monitoring dashboards and alerting.

**Total Estimated Dev Cost:** ~150 engineering hours (~$15k-30k depending on hourly rate).

### Operational Costs

**Infrastructure:**
- GPU compute: ~$200-500/month for single GPU instance (AWS p3.2xlarge or equivalent) to run 7B-13B model.
- Web hosting: ~$20-50/month for dashboard (DigitalOcean, Linode, or similar).
- Database: ~$20-50/month for PostgreSQL instance.

**APIs & Services:**
- Email delivery: Free tier (Postal, Mautic) or ~$10-50/month for low volume.
- Twitter scraping: Free (Tweepy/snscrape) but carries ToS risk. May need fallback if blocked.
- pytrends: Free (unofficial wrapper, no API fees).
- Google News RSS: Free.

**Total Estimated Monthly Opex:** ~$250-650/month for first 100 users. Scales linearly with user count (more GPU instances needed as load increases).

---

## 🔗 Assumptions & Dependencies

**Assumptions:**
- Users have 20+ past newsletters available to upload during onboarding.
- Users are comfortable copying final draft from email to their newsletter platform (Substack, Beehiiv) manually.
- GPU infrastructure is available and budgeted for local Llama 3/Mistral hosting.
- 32k+ token context window is sufficient for in-context learning (no fine tuning required).
- Twitter scraping via Tweepy/snscrape remains viable (ToS risk acknowledged).
- Users are based in US or India (no GDPR compliance required for v1).
- Email deliverability rate >95% is achievable with verified sender domain and CAN-SPAM compliance.
- Trend detection using pytrends and Google News RSS provides sufficient signal quality.

**Dependencies:**
- Open-source LLM (Llama 3 or Mistral) remains freely available.
- Twitter API or scraping proxies (nitter, snscrape) remain accessible.
- RSS feeds from user-selected sources remain stable and parseable.
- Email service provider (Postal, Mautic, or SendGrid open-source) remains operational.
- GPU cloud provider (AWS, GCP, Azure) maintains spot instance availability and pricing.

---

## 🔒 Compliance/Privacy/Legal

**Regulatory Notes:**
- **US (CAN-SPAM):** All emails must include unsubscribe link, accurate sender info, and honor opt-outs within 10 days. No deceptive subject lines.
- **India (IT Act 2000, SPDI Rules):** Obtain explicit consent for data collection. Implement reasonable security practices for sensitive personal data.
- **GDPR:** Not applicable for v1 (US + India only). If expanding to EU in v2, implement GDPR compliance (consent, right to access/delete, data processing agreements).

**Data Governance:**
- **Storage:** User newsletters, drafts, and feedback stored in encrypted PostgreSQL database.
- **Retention:** 30-day TTL for all user data (newsletters, drafts, feedback). Automated deletion after 30 days.
- **Access Controls:** Production database access restricted to core engineering team (2-3 individuals). Audit logs enabled.

**Privacy Policy:**
- Clearly state what data is collected (newsletters, source preferences, feedback), how it's used (draft generation only), and retention period (30 days).
- Provide user-facing data deletion option in dashboard ("Delete My Data" button triggers immediate purge).

**API Terms of Service:**
- **Twitter:** Scraping via unofficial methods (Tweepy/snscrape) may violate Twitter ToS. Risk: account suspension or API access revoked. Mitigation: Use at own risk, monitor for blocks, prepare fallback (RSS-only mode).
- **RSS Feeds:** Generally permissible to fetch and parse. Respect robots.txt and rate limits.
- **pytrends:** Unofficial Google Trends wrapper. No official API, so use is gray area. Risk: Google may block requests. Mitigation: Implement exponential backoff, rotate IPs if needed.

---

## 📣 GTM/Rollout Plan

### Milestones

**Milestone 1: Alpha (Internal Testing) — Weeks 1-4**
- Goal: Validate core functionality with internal team (3-5 testers).
- Deliverables: Working web dashboard, daily crawl, draft generation, email delivery.
- Success Criteria: 100% uptime, 0 critical bugs, drafts generate within 30 min, emails deliver successfully.

**Milestone 2: Private Beta — Weeks 5-10**
- Goal: Onboard 20-50 hand-picked creators (Substack, Beehiiv users).
- Deliverables: Full feature set (source management, voice training, inline editing, feedback loop).
- Success Criteria: ≥60% draft acceptance rate, <25 min avg review time, <10% spam folder rate, positive qualitative feedback.

**Milestone 3: Public Beta — Weeks 11-16**
- Goal: Open to broader creator community (100-200 users).
- Deliverables: Improved prompts based on private beta feedback, enhanced trend detection, performance optimizations.
- Success Criteria: ≥70% draft acceptance rate, ≤20 min avg review time, ≥2× engagement uplift for 60%+ users.

**Milestone 4: V1 Launch — Week 17+**
- Goal: General availability for independent creators (US + India).
- Deliverables: Stable product, comprehensive documentation, self-serve onboarding, support channels (email, Discord).
- Success Criteria: Hit all KPIs (70% acceptance, ≤20 min review, 2× engagement), 90-day retention >50%, NPS ≥40.

### Launch Strategy

**Target Audience:**
- Independent newsletter creators on Substack, Beehiiv, Ghost, and similar platforms.
- Focus on US and India markets (English-language newsletters only for v1).
- Ideal early adopters: Tech, business, and culture curators with 500-5000 subscribers.

**Positioning:**
- "Get your daily newsletter draft delivered to your inbox—no more 3-hour research sessions."
- Emphasize time savings, consistency, and voice authenticity.

**Channels:**
- **Direct outreach:** Email 100 hand-picked creators from Substack leaderboards, Twitter tech/culture lists.
- **Community engagement:** Post in r/Substack, indie creator Slack/Discord communities, Twitter threads.
- **Content marketing:** Publish case study ("How I cut my newsletter drafting time by 85%") on Medium, creator blogs.
- **Referral program:** Offer 1-month free for every successful referral (post-launch).

### Phased Rollout

**Phase 1: Alpha (Internal)**
- Audience: Internal team only (3-5 testers).
- Duration: 4 weeks.
- Focus: Debug core functionality, validate latency, ensure email deliverability.

**Phase 2: Private Beta**
- Audience: 20-50 hand-picked creators.
- Duration: 6 weeks.
- Focus: Collect voice quality feedback, iterate on prompts, improve trend detection.
- Communication: Weekly check-ins via email, private Slack channel for feedback.

**Phase 3: Public Beta**
- Audience: 100-200 creators (open application process).
- Duration: 6 weeks.
- Focus: Scale infrastructure, optimize costs, validate KPIs.
- Communication: Onboarding emails, in-app tutorials, biweekly newsletter with tips.

**Phase 4: V1 Launch**
- Audience: General availability (no invite required).
- Duration: Ongoing.
- Focus: Achieve product-market fit, hit 90-day retention and NPS targets, prepare for v2 features.

---

**END OF PRD**