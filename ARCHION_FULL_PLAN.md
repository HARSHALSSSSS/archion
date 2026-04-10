I now have complete knowledge of both codebases. Let me compile the comprehensive product plan.

---

# ARCHION: Complete Product Plan

## From Static Marketing Site to AI-Powered Architecture Competition Marketplace

---

## 0. CURRENT STATE AUDIT

The project consists of two codebases:

**Primary (orchids-aaru-website-clone-main):** A Next.js 15 / React 19 static marketing site at `c:/Users/Lenovo/Downloads/orchids-aaru-website-clone-main/orchids-aaru-website-clone-main/`. It has 3 pages (Home `/`, About `/about`, Products `/products`), a full shadcn/ui component library (53 components including dialog, tabs, sidebar, table, form, command palette, etc.), Tailwind CSS v4, Geist + Cormorant Garamond fonts, a lime `#EBFA13` accent color, and dark zinc `#18181b` backgrounds. The design language is editorial-cinematic with dither overlays, video backgrounds, and monospaced label UI. The metadata already references "ARCHION" branding.

**Secondary (amorcer-labs):** A companion site at `c:/Users/Lenovo/Downloads/files/amorcer-labs/` with a copper `#C49A6C` palette, Three.js 3D hero, and a comprehensive Framer Motion animation library (`lib/animations.ts`) with stagger containers, word reveals, fade variants, and viewport configs.

**What exists that we keep:** The shadcn/ui component library (all 53 primitives), the `cn()` utility, the PostCSS + Tailwind v4 setup, the Geist/Cormorant font configuration, the Framer Motion animations library from amorcer-labs, and the editorial dark-UI design language. The marketing pages (Home, About, Products) remain as the public-facing landing experience.

**What must change:** Remove `output: 'export'` from next.config to enable API routes and server-side rendering. Add a backend layer (API routes + Python microservice). Add authentication, database, real-time, file upload, and payment infrastructure.

---

## 1. COMPLETE PAGE MAP (Every Route)

### 1.1 Public Marketing (Unauthenticated)

| Route | Purpose | Key Components |
|-------|---------|---------------|
| `/` | Landing page. Hero video, featured open competitions grid (live data), blurred invited competitions below, metrics marquee, CTA to sign up | Existing Hero, new CompetitionGrid, CompetitionCard, BlurredInvitedRow |
| `/about` | Company story, values, timeline, team | Existing About page (keep as-is with minor updates) |
| `/products` | Platform capabilities: Compete, Connect, Commission | Existing Products page (keep as-is) |
| `/competitions` | Public browsable competition directory. Filterable by type (Ideas/Student/Realization/Invited), status (open/closed/upcoming), discipline, prize range, deadline. Aggregated competitions from external sources shown alongside Archion-native ones | CompetitionDirectory, FilterSidebar, CompetitionCard, CompetitionMap (optional globe view) |
| `/competitions/[slug]` | Individual competition page. Brief, timeline, prize, jury, rules, submission requirements. If invited, shows blurred content with "Request Invitation" CTA | CompetitionHero, BriefSection, TimelineBar, JuryGrid, PrizeBreakdown, SubmissionRequirements, FAQAccordion |
| `/news` | Architecture news aggregator (Bloomberg-style). Curated + scraped articles, filterable by topic | NewsFeed, ArticleCard, TopicFilter |
| `/news/[slug]` | Individual article view | ArticleContent, RelatedArticles |
| `/resources` | Design resources, planning tools, building codes reference. The "Bloomberg data" layer | ResourceLibrary, ResourceCard, CategoryFilter |
| `/pricing` | Tier comparison (Free / Pro / Enterprise / Client). Feature matrix, FAQ | PricingTable, FeatureComparison, FAQ |
| `/contact` | Contact form, sales inquiry for enterprise/client | ContactForm, SalesCalendar |
| `/legal/privacy` | Privacy policy | StaticContent |
| `/legal/terms` | Terms of service | StaticContent |
| `/legal/cookie-policy` | Cookie policy | StaticContent |

### 1.2 Authentication

| Route | Purpose | Key Components |
|-------|---------|---------------|
| `/auth/signin` | Sign in with Google OAuth, email magic link. Clean GPT/Claude-style centered card | AuthCard, GoogleButton, EmailInput |
| `/auth/signup` | Registration. Role selection (Architect / Client / Jury). Minimal multi-step form | SignupWizard, RoleSelector, ProfileBasics |
| `/auth/callback` | OAuth callback handler | (server-side only) |
| `/auth/verify` | Email verification landing | VerificationStatus |
| `/auth/onboarding` | Post-signup guided onboarding. Architects: upload portfolio. Clients: describe first competition. Jury: upload CV | OnboardingFlow, StepIndicator |

### 1.3 Architect Dashboard (role: architect)

| Route | Purpose | Key Components |
|-------|---------|---------------|
| `/dashboard` | Home overview. Active submissions, upcoming deadlines, AI recommendations, performance stats. Claude/GPT-style clean sidebar layout | DashboardShell (sidebar + main), StatCards, DeadlineTimeline, RecommendationFeed |
| `/dashboard/competitions` | Personalized competition feed. AI-recommended competitions at top, all open below. Filter/search | CompetitionFeed, MatchScore badge, FilterBar |
| `/dashboard/competitions/[id]` | Competition detail within dashboard context. Submit entry, view brief, ask AI for feedback | CompetitionDetail, SubmissionForm, AIFeedbackPanel |
| `/dashboard/competitions/[id]/submit` | Multi-step submission flow. Upload files, fill metadata, preview, submit | SubmissionWizard, FileUploader, MetadataForm, PreviewPanel |
| `/dashboard/submissions` | All past and active submissions. Status tracking (draft/submitted/under_review/scored/winner) | SubmissionTable, StatusBadge, FilterTabs |
| `/dashboard/submissions/[id]` | Individual submission detail. Scores, jury feedback, AI analysis | SubmissionDetail, ScoreCard, FeedbackThread, AIAnalysis |
| `/dashboard/portfolio` | Portfolio builder. Upload projects, AI auto-tags typology/scale/materials. Drag-to-reorder | PortfolioGrid, ProjectCard, ProjectEditor, AITagDisplay |
| `/dashboard/portfolio/[projectId]` | Individual portfolio project editor | ProjectForm, ImageGallery, TagEditor |
| `/dashboard/profile` | Public profile editor. Bio, specializations, awards, education, firm affiliation | ProfileForm, AvatarUpload, SpecializationPicker |
| `/dashboard/analytics` | Performance analytics. Win rate, competition history, score trends, comparison to peers (anonymized) | AnalyticsCharts (Recharts), StatCards, TrendLine |
| `/dashboard/messages` | Chat inbox. Conversations with clients, jury members, Archion support | ChatList, ChatWindow, MessageBubble, AttachmentPreview |
| `/dashboard/messages/[conversationId]` | Individual conversation thread | ChatThread, MessageInput, TypingIndicator |
| `/dashboard/commissions` | Active commissions post-competition. Milestone tracking, payments, documents | CommissionList, CommissionCard |
| `/dashboard/commissions/[id]` | Commission detail. Contract, milestones, payment schedule, communication | CommissionDetail, MilestoneTracker, PaymentSchedule, DocumentVault |
| `/dashboard/settings` | Account settings, notification preferences, subscription management, connected accounts | SettingsTabs, NotificationPrefs, SubscriptionCard, ConnectedAccounts |
| `/dashboard/ai-assistant` | AI chat interface for getting feedback on designs, brief interpretation, strategy advice. Claude-like UI | AIChatWindow, MessageStream, SuggestedPrompts |

### 1.4 Client Dashboard (role: client)

| Route | Purpose | Key Components |
|-------|---------|---------------|
| `/client` | Client home. Active competitions, pipeline overview, spend analytics | ClientDashboardShell, CompetitionCards, PipelineChart |
| `/client/competitions` | All competitions created by this client | CompetitionTable, StatusFilter |
| `/client/competitions/new` | Create new competition. AI Brief Builder (natural language to structured brief). Multi-step wizard | CompetitionWizard, AIBriefBuilder, CriteriaEditor, PrizeEditor, TimelineEditor, JuryInviter |
| `/client/competitions/[id]` | Manage active competition. View submissions, track timeline, manage jury | CompetitionManager, SubmissionGrid, TimelineManager |
| `/client/competitions/[id]/submissions` | Review all submissions for a competition | SubmissionReviewGrid, QuickScore, ComparisonView |
| `/client/competitions/[id]/submissions/[subId]` | Detailed submission review. AI pre-screening results, jury scores, client notes | SubmissionReview, AIScreeningReport, ScoreAggregation |
| `/client/competitions/[id]/jury` | Manage jury panel. Invite, track scoring progress, view calibration report | JuryPanel, InviteForm, ScoringProgress, CalibrationReport |
| `/client/competitions/[id]/results` | Finalize and announce results | ResultsEditor, WinnerSelection, AnnouncementPreview |
| `/client/architects` | Browse architect profiles. AI-powered search and matching | ArchitectDirectory, MatchingEngine, ProfilePreview |
| `/client/commissions` | Active commission pipeline | CommissionPipeline, StageKanban |
| `/client/commissions/[id]` | Commission detail with milestone tracking | CommissionDetail, ContractViewer, PaymentManager |
| `/client/messages` | Chat with architects, jury, support | ChatList, ChatWindow |
| `/client/billing` | Invoices, payment history, Stripe dashboard link | BillingTable, InvoiceDetail |
| `/client/settings` | Organization profile, team members, preferences | OrgSettings, TeamManagement |

### 1.5 Jury Dashboard (role: jury)

| Route | Purpose | Key Components |
|-------|---------|---------------|
| `/jury` | Jury home. Assigned competitions, scoring deadlines, calibration status | JuryDashboard, AssignmentCards |
| `/jury/competitions/[id]` | Competition scoring interface. Assigned submissions, scoring rubric, AI calibration feedback | ScoringInterface, RubricPanel |
| `/jury/competitions/[id]/submissions/[subId]` | Score individual submission. File viewer (PDF, 3D model), rubric form, comments | SubmissionViewer, FileViewer, RubricScorer, CommentEditor |
| `/jury/calibration` | AI calibration dashboard. Bias detection, score distribution analysis | CalibrationDashboard, BiasReport, ScoreDistribution |
| `/jury/messages` | Communication with competition organizer | ChatWindow |

### 1.6 Admin Panel (role: admin)

| Route | Purpose | Key Components |
|-------|---------|---------------|
| `/admin` | Admin overview. Platform metrics, moderation queue, alerts | AdminDashboard, MetricsGrid, AlertFeed |
| `/admin/users` | User management. Search, filter by role, suspend, verify | UserTable, UserDetail, RoleEditor |
| `/admin/users/[id]` | Individual user detail | UserProfile, ActivityLog, ModActions |
| `/admin/competitions` | Competition moderation. Approve/reject, flag, feature | CompetitionTable, ModerationActions |
| `/admin/competitions/[id]` | Competition detail with mod tools | CompetitionDetail, FlagHistory |
| `/admin/aggregation` | Competition scraper dashboard. Source status, scrape logs, manual import | ScraperDashboard, SourceTable, ImportTool |
| `/admin/finance` | Financial dashboard. Revenue, fees, escrow status, Stripe overview | FinanceDashboard, RevenueCharts, EscrowTable |
| `/admin/ai` | AI configuration. Model selection, prompt management, feature flags | AIConfigPanel, PromptEditor, ModelSelector |
| `/admin/content` | Manage news articles, resources, featured content | ContentManager, ArticleEditor |
| `/admin/analytics` | Platform-wide analytics. User growth, competition throughput, conversion funnels | AnalyticsDashboard, FunnelChart, GrowthChart |
| `/admin/settings` | Platform configuration. Feature flags, email templates, notification rules | SettingsPanel, FeatureFlags |

---

## 2. DATABASE SCHEMA

### 2.1 Technology Choice
PostgreSQL as the primary relational database. Redis for caching, sessions, rate limiting, and real-time pub/sub. Amazon S3 (or Cloudflare R2) for file storage. pgvector extension for embedding similarity search (AI matching).

### 2.2 Complete Schema

**users**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
email               VARCHAR(255) UNIQUE NOT NULL
email_verified      BOOLEAN DEFAULT false
name                VARCHAR(255)
avatar_url          TEXT
bio                 TEXT
role                ENUM('architect', 'client', 'jury', 'admin') NOT NULL
status              ENUM('active', 'suspended', 'pending_verification', 'deactivated') DEFAULT 'pending_verification'
google_id           VARCHAR(255) UNIQUE
stripe_customer_id  VARCHAR(255)
stripe_connect_id   VARCHAR(255)  -- for architects receiving payouts
subscription_tier   ENUM('free', 'pro', 'enterprise') DEFAULT 'free'
subscription_expires_at TIMESTAMP
onboarding_complete BOOLEAN DEFAULT false
last_login_at       TIMESTAMP
created_at          TIMESTAMP DEFAULT NOW()
updated_at          TIMESTAMP DEFAULT NOW()
```

**architect_profiles**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id             UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE
firm_name           VARCHAR(255)
firm_size           ENUM('solo', '2-10', '11-50', '51-200', '200+')
country             VARCHAR(3)  -- ISO 3166-1 alpha-3
city                VARCHAR(255)
years_experience    INTEGER
specializations     TEXT[]  -- array of specialization tags
education           JSONB  -- [{institution, degree, year}]
awards              JSONB  -- [{name, year, project}]
website_url         TEXT
linkedin_url        TEXT
quality_score       DECIMAL(3,2)  -- AI-computed, 0.00-10.00
profile_embedding   vector(1536)  -- pgvector, for matching
total_submissions   INTEGER DEFAULT 0
total_wins          INTEGER DEFAULT 0
win_rate            DECIMAL(5,4)
created_at          TIMESTAMP DEFAULT NOW()
updated_at          TIMESTAMP DEFAULT NOW()
```

**client_profiles**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id             UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE
organization_name   VARCHAR(255) NOT NULL
organization_type   ENUM('developer', 'institution', 'government', 'ngo', 'corporate', 'academic') NOT NULL
country             VARCHAR(3)
city                VARCHAR(255)
website_url         TEXT
description         TEXT
verified            BOOLEAN DEFAULT false
total_competitions  INTEGER DEFAULT 0
total_spend         DECIMAL(12,2) DEFAULT 0
created_at          TIMESTAMP DEFAULT NOW()
updated_at          TIMESTAMP DEFAULT NOW()
```

**jury_profiles**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id             UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE
title               VARCHAR(255)  -- e.g., "Professor of Architecture, ETH Zurich"
expertise           TEXT[]  -- tags
cv_url              TEXT
notable_jury_roles  JSONB
bias_score          DECIMAL(3,2)  -- AI-computed calibration score
total_judged        INTEGER DEFAULT 0
created_at          TIMESTAMP DEFAULT NOW()
updated_at          TIMESTAMP DEFAULT NOW()
```

**portfolio_projects**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
architect_id        UUID REFERENCES architect_profiles(id) ON DELETE CASCADE
title               VARCHAR(255) NOT NULL
description         TEXT
year_completed      INTEGER
location            VARCHAR(255)
typology            VARCHAR(100)  -- e.g., residential, cultural, educational
scale               ENUM('small', 'medium', 'large', 'urban')
area_sqm            INTEGER
materials           TEXT[]
status              ENUM('concept', 'under_construction', 'completed', 'competition_entry')
images              JSONB  -- [{url, caption, is_cover, order}]
ai_tags             JSONB  -- AI-extracted metadata
embedding           vector(1536)  -- for similarity matching
sort_order          INTEGER DEFAULT 0
created_at          TIMESTAMP DEFAULT NOW()
updated_at          TIMESTAMP DEFAULT NOW()
```

**competitions**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
client_id           UUID REFERENCES client_profiles(id)  -- NULL for aggregated external
slug                VARCHAR(255) UNIQUE NOT NULL
title               VARCHAR(500) NOT NULL
description         TEXT
brief               TEXT  -- full brief content
brief_structured    JSONB  -- AI-parsed structured brief data
type                ENUM('ideas', 'student', 'realization', 'invited') NOT NULL
status              ENUM('draft', 'open', 'submissions_closed', 'judging', 'results_announced', 'commissioned', 'cancelled', 'archived') NOT NULL DEFAULT 'draft'
visibility          ENUM('public', 'invited', 'unlisted') DEFAULT 'public'
source              ENUM('archion', 'buildner', 'malcolm_reading', 'arch_competitions', 'riba', 'aia', 'other_scraped', 'manual_import') DEFAULT 'archion'
source_url          TEXT  -- original URL for aggregated competitions
source_id           VARCHAR(255)  -- external ID for deduplication
prize_total         DECIMAL(12,2)
prize_currency      VARCHAR(3) DEFAULT 'USD'
prize_breakdown     JSONB  -- [{place, amount, description}]
entry_fee           DECIMAL(8,2) DEFAULT 0
registration_opens  TIMESTAMP
submission_deadline TIMESTAMP NOT NULL
results_date        TIMESTAMP
location            VARCHAR(500)  -- project location for realization comps
discipline          TEXT[]  -- architecture, urban_design, landscape, interior
scale               VARCHAR(100)
eligibility         JSONB  -- {open_to: [], restrictions: [], age_limit: null}
requirements        JSONB  -- {file_types: [], max_size_mb: 100, boards: {count: 2, size: 'A1'}, report: {max_pages: 20}, model_3d: false}
evaluation_criteria JSONB  -- [{name, weight, description}]
anonymized          BOOLEAN DEFAULT true
max_entries         INTEGER
current_entries     INTEGER DEFAULT 0
featured            BOOLEAN DEFAULT false
embedding           vector(1536)  -- for matching
tags                TEXT[]
thumbnail_url       TEXT
banner_url          TEXT
created_at          TIMESTAMP DEFAULT NOW()
updated_at          TIMESTAMP DEFAULT NOW()
published_at        TIMESTAMP
```

**competition_timeline**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
competition_id      UUID REFERENCES competitions(id) ON DELETE CASCADE
phase               VARCHAR(100) NOT NULL  -- e.g., 'registration', 'qa_period', 'submission', 'judging', 'results'
title               VARCHAR(255) NOT NULL
starts_at           TIMESTAMP NOT NULL
ends_at             TIMESTAMP NOT NULL
description         TEXT
sort_order          INTEGER
created_at          TIMESTAMP DEFAULT NOW()
```

**competition_jury**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
competition_id      UUID REFERENCES competitions(id) ON DELETE CASCADE
jury_id             UUID REFERENCES jury_profiles(id)
user_id             UUID REFERENCES users(id)  -- for non-registered jury shown on page
name                VARCHAR(255)
title               VARCHAR(255)
role                ENUM('chair', 'member', 'advisor') DEFAULT 'member'
invited_at          TIMESTAMP
accepted_at         TIMESTAMP
status              ENUM('invited', 'accepted', 'declined', 'active', 'completed')
created_at          TIMESTAMP DEFAULT NOW()
UNIQUE(competition_id, jury_id)
```

**submissions**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
competition_id      UUID REFERENCES competitions(id) ON DELETE CASCADE
architect_id        UUID REFERENCES architect_profiles(id) ON DELETE CASCADE
anonymous_code      VARCHAR(20) UNIQUE  -- auto-generated for blind judging
status              ENUM('draft', 'submitted', 'withdrawn', 'under_review', 'pre_screened', 'scored', 'shortlisted', 'winner', 'rejected', 'disqualified') DEFAULT 'draft'
title               VARCHAR(500)
description         TEXT
files               JSONB  -- [{key, filename, content_type, size_bytes, url, uploaded_at}]
metadata            JSONB  -- submission-specific data
ai_compliance_check JSONB  -- {passed: bool, issues: [], checked_at}
ai_quality_score    DECIMAL(3,2)
ai_analysis         JSONB  -- {design_quality, innovation, feasibility, presentation, overall, feedback_text}
final_score         DECIMAL(5,2)
final_rank          INTEGER
prize_awarded       DECIMAL(12,2)
submitted_at        TIMESTAMP
created_at          TIMESTAMP DEFAULT NOW()
updated_at          TIMESTAMP DEFAULT NOW()
UNIQUE(competition_id, architect_id)  -- one entry per architect per competition
```

**submission_scores**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
submission_id       UUID REFERENCES submissions(id) ON DELETE CASCADE
jury_member_id      UUID REFERENCES competition_jury(id)
criteria_scores     JSONB  -- [{criteria_name, score, max_score}]
total_score         DECIMAL(5,2)
normalized_score    DECIMAL(5,2)  -- after AI calibration
comments            TEXT
private_notes       TEXT  -- jury only, not shown to architect
scored_at           TIMESTAMP DEFAULT NOW()
UNIQUE(submission_id, jury_member_id)
```

**commissions**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
competition_id      UUID REFERENCES competitions(id)
submission_id       UUID REFERENCES submissions(id)
client_id           UUID REFERENCES client_profiles(id)
architect_id        UUID REFERENCES architect_profiles(id)
status              ENUM('negotiating', 'contract_sent', 'contract_signed', 'in_progress', 'completed', 'disputed', 'cancelled') DEFAULT 'negotiating'
contract_url        TEXT
contract_signed_at  TIMESTAMP
total_value         DECIMAL(12,2)
currency            VARCHAR(3) DEFAULT 'USD'
archion_fee_percent DECIMAL(4,2) DEFAULT 3.00
escrow_balance      DECIMAL(12,2) DEFAULT 0
notes               TEXT
started_at          TIMESTAMP
completed_at        TIMESTAMP
created_at          TIMESTAMP DEFAULT NOW()
updated_at          TIMESTAMP DEFAULT NOW()
```

**commission_milestones**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
commission_id       UUID REFERENCES commissions(id) ON DELETE CASCADE
title               VARCHAR(255) NOT NULL
description         TEXT
phase               VARCHAR(100)  -- 'concept', 'schematic', 'design_development', 'construction_docs', 'construction_admin'
amount              DECIMAL(12,2)  -- payment for this milestone
status              ENUM('pending', 'in_progress', 'submitted', 'approved', 'revision_requested', 'paid') DEFAULT 'pending'
due_date            DATE
submitted_at        TIMESTAMP
approved_at         TIMESTAMP
paid_at             TIMESTAMP
sort_order          INTEGER
created_at          TIMESTAMP DEFAULT NOW()
updated_at          TIMESTAMP DEFAULT NOW()
```

**conversations**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
type                ENUM('direct', 'competition', 'commission', 'support') NOT NULL
competition_id      UUID REFERENCES competitions(id)
commission_id       UUID REFERENCES commissions(id)
title               VARCHAR(255)
created_at          TIMESTAMP DEFAULT NOW()
updated_at          TIMESTAMP DEFAULT NOW()
```

**conversation_participants**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
conversation_id     UUID REFERENCES conversations(id) ON DELETE CASCADE
user_id             UUID REFERENCES users(id) ON DELETE CASCADE
role                ENUM('member', 'admin') DEFAULT 'member'
last_read_at        TIMESTAMP
joined_at           TIMESTAMP DEFAULT NOW()
UNIQUE(conversation_id, user_id)
```

**messages**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
conversation_id     UUID REFERENCES conversations(id) ON DELETE CASCADE
sender_id           UUID REFERENCES users(id) ON DELETE SET NULL
content             TEXT NOT NULL
message_type        ENUM('text', 'file', 'system', 'ai_suggestion') DEFAULT 'text'
attachments         JSONB  -- [{key, filename, content_type, size_bytes, url}]
edited_at           TIMESTAMP
deleted_at          TIMESTAMP
created_at          TIMESTAMP DEFAULT NOW()
```

**payments**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
type                ENUM('subscription', 'entry_fee', 'competition_fee', 'milestone_payment', 'prize_payout', 'commission_fee', 'refund') NOT NULL
user_id             UUID REFERENCES users(id)
commission_id       UUID REFERENCES commissions(id)
competition_id      UUID REFERENCES competitions(id)
milestone_id        UUID REFERENCES commission_milestones(id)
amount              DECIMAL(12,2) NOT NULL
currency            VARCHAR(3) DEFAULT 'USD'
status              ENUM('pending', 'processing', 'succeeded', 'failed', 'refunded', 'held_in_escrow', 'released') NOT NULL
stripe_payment_id   VARCHAR(255)
stripe_transfer_id  VARCHAR(255)
description         TEXT
metadata            JSONB
created_at          TIMESTAMP DEFAULT NOW()
updated_at          TIMESTAMP DEFAULT NOW()
```

**aggregated_sources**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
name                VARCHAR(255) NOT NULL  -- 'Buildner', 'Malcolm Reading', etc.
base_url            TEXT NOT NULL
scraper_type        ENUM('html', 'api', 'rss', 'manual') NOT NULL
scraper_config      JSONB  -- CSS selectors, API endpoints, etc.
status              ENUM('active', 'paused', 'error', 'disabled') DEFAULT 'active'
last_scraped_at     TIMESTAMP
last_error          TEXT
total_competitions  INTEGER DEFAULT 0
scrape_interval_hrs INTEGER DEFAULT 24
created_at          TIMESTAMP DEFAULT NOW()
updated_at          TIMESTAMP DEFAULT NOW()
```

**scrape_logs**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
source_id           UUID REFERENCES aggregated_sources(id) ON DELETE CASCADE
status              ENUM('started', 'completed', 'failed') NOT NULL
competitions_found  INTEGER DEFAULT 0
competitions_new    INTEGER DEFAULT 0
competitions_updated INTEGER DEFAULT 0
error_message       TEXT
duration_ms         INTEGER
started_at          TIMESTAMP DEFAULT NOW()
completed_at        TIMESTAMP
```

**news_articles**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
slug                VARCHAR(255) UNIQUE NOT NULL
title               VARCHAR(500) NOT NULL
content             TEXT
summary             TEXT
source              VARCHAR(255)
source_url          TEXT
author              VARCHAR(255)
category            TEXT[]  -- ['competitions', 'buildings', 'technology', 'urban_design']
tags                TEXT[]
thumbnail_url       TEXT
featured            BOOLEAN DEFAULT false
published_at        TIMESTAMP
created_at          TIMESTAMP DEFAULT NOW()
updated_at          TIMESTAMP DEFAULT NOW()
```

**notifications**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id             UUID REFERENCES users(id) ON DELETE CASCADE
type                VARCHAR(100) NOT NULL  -- 'competition_deadline', 'submission_scored', 'new_message', 'commission_milestone', etc.
title               VARCHAR(255) NOT NULL
body                TEXT
link                TEXT
read                BOOLEAN DEFAULT false
metadata            JSONB
created_at          TIMESTAMP DEFAULT NOW()
```

**ai_jobs**
```
id                  UUID PRIMARY KEY DEFAULT gen_random_uuid()
type                ENUM('portfolio_parse', 'brief_generate', 'submission_screen', 'submission_analyze', 'match_compute', 'jury_calibrate', 'feedback_generate', 'embedding_compute') NOT NULL
status              ENUM('queued', 'processing', 'completed', 'failed') DEFAULT 'queued'
input_data          JSONB
output_data         JSONB
related_id          UUID  -- polymorphic reference
related_type        VARCHAR(100)  -- 'submission', 'portfolio_project', 'competition', etc.
model_used          VARCHAR(100)
tokens_used         INTEGER
cost_usd            DECIMAL(8,4)
error_message       TEXT
started_at          TIMESTAMP
completed_at        TIMESTAMP
created_at          TIMESTAMP DEFAULT NOW()
```

**Indexes (critical for performance):**
- `competitions`: (status, type), (source, source_id), (submission_deadline), GIN index on tags, GIN index on discipline, vector index (IVFFlat) on embedding
- `submissions`: (competition_id, status), (architect_id, status)
- `portfolio_projects`: (architect_id), vector index on embedding
- `architect_profiles`: vector index on profile_embedding
- `messages`: (conversation_id, created_at DESC)
- `notifications`: (user_id, read, created_at DESC)
- `payments`: (user_id, status), (competition_id), (commission_id)

---

## 3. API ENDPOINTS

### 3.1 Architecture

Next.js API routes at `/app/api/` for the Node.js layer. A separate Python FastAPI service for AI-specific workloads, called internally from the Node.js API routes. All endpoints return JSON. Authentication via Bearer token (JWT from Clerk/Auth0).

### 3.2 Auth Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/google` | Public | Initiate Google OAuth flow |
| GET | `/api/auth/callback/google` | Public | Google OAuth callback |
| POST | `/api/auth/magic-link` | Public | Send email magic link |
| GET | `/api/auth/verify` | Public | Verify magic link token |
| POST | `/api/auth/logout` | Authenticated | Invalidate session |
| GET | `/api/auth/me` | Authenticated | Get current user profile |

### 3.3 User Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/users/me` | Authenticated | Full profile with role-specific data |
| PUT | `/api/users/me` | Authenticated | Update profile |
| PUT | `/api/users/me/avatar` | Authenticated | Upload avatar (presigned URL) |
| GET | `/api/users/me/notifications` | Authenticated | List notifications, paginated |
| PUT | `/api/users/me/notifications/read` | Authenticated | Mark notifications as read |
| GET | `/api/users/me/subscription` | Authenticated | Subscription status |
| POST | `/api/users/me/subscription` | Authenticated | Create/upgrade subscription (Stripe) |
| DELETE | `/api/users/me/subscription` | Authenticated | Cancel subscription |

### 3.4 Architect Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/architects` | Public | Browse architect directory (paginated, filterable) |
| GET | `/api/architects/[id]` | Public | Public architect profile |
| PUT | `/api/architects/me` | Architect | Update architect profile |
| GET | `/api/architects/me/portfolio` | Architect | List portfolio projects |
| POST | `/api/architects/me/portfolio` | Architect | Add portfolio project |
| PUT | `/api/architects/me/portfolio/[id]` | Architect | Update project |
| DELETE | `/api/architects/me/portfolio/[id]` | Architect | Delete project |
| PUT | `/api/architects/me/portfolio/reorder` | Architect | Reorder projects |
| POST | `/api/architects/me/portfolio/[id]/images` | Architect | Upload project images (presigned URL) |
| GET | `/api/architects/me/analytics` | Architect | Performance analytics data |
| GET | `/api/architects/me/recommendations` | Architect | AI-recommended competitions |

### 3.5 Competition Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/competitions` | Public | List/search competitions (filterable by type, status, discipline, prize_range, deadline) |
| GET | `/api/competitions/featured` | Public | Featured competitions for landing page |
| GET | `/api/competitions/[slug]` | Public | Competition detail |
| POST | `/api/competitions` | Client | Create competition |
| PUT | `/api/competitions/[id]` | Client (owner) | Update competition |
| DELETE | `/api/competitions/[id]` | Client (owner) | Delete draft competition |
| POST | `/api/competitions/[id]/publish` | Client (owner) | Publish competition |
| GET | `/api/competitions/[id]/submissions` | Client/Jury/Admin | List submissions |
| GET | `/api/competitions/[id]/jury` | Public | List jury members |
| POST | `/api/competitions/[id]/jury` | Client (owner) | Invite jury member |
| PUT | `/api/competitions/[id]/jury/[juryId]` | Jury | Accept/decline jury invitation |
| GET | `/api/competitions/[id]/timeline` | Public | Competition timeline |
| PUT | `/api/competitions/[id]/timeline` | Client (owner) | Update timeline |
| POST | `/api/competitions/[id]/results` | Client (owner) | Announce results |

### 3.6 Submission Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/submissions` | Architect | Create submission (draft) |
| GET | `/api/submissions/[id]` | Owner/Client/Jury/Admin | Get submission detail |
| PUT | `/api/submissions/[id]` | Architect (owner) | Update submission |
| POST | `/api/submissions/[id]/submit` | Architect (owner) | Finalize and submit |
| POST | `/api/submissions/[id]/withdraw` | Architect (owner) | Withdraw submission |
| POST | `/api/submissions/[id]/files/presign` | Architect (owner) | Get presigned upload URL for files |
| DELETE | `/api/submissions/[id]/files/[fileKey]` | Architect (owner) | Remove file from submission |
| GET | `/api/submissions/[id]/ai-feedback` | Architect (Pro+) | Get AI analysis of submission |
| POST | `/api/submissions/[id]/score` | Jury (assigned) | Submit jury score |
| GET | `/api/submissions/[id]/scores` | Client/Admin | Aggregated scores |

### 3.7 Commission Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/commissions` | Client | Initiate commission from winning submission |
| GET | `/api/commissions/[id]` | Parties involved | Commission detail |
| PUT | `/api/commissions/[id]` | Client | Update commission |
| POST | `/api/commissions/[id]/contract` | Client | Upload contract |
| PUT | `/api/commissions/[id]/contract/sign` | Architect | Sign contract |
| GET | `/api/commissions/[id]/milestones` | Parties | List milestones |
| POST | `/api/commissions/[id]/milestones` | Client | Create milestone |
| PUT | `/api/commissions/[id]/milestones/[mid]` | Parties | Update milestone status |
| POST | `/api/commissions/[id]/milestones/[mid]/submit` | Architect | Submit milestone deliverable |
| POST | `/api/commissions/[id]/milestones/[mid]/approve` | Client | Approve and release payment |
| POST | `/api/commissions/[id]/milestones/[mid]/revision` | Client | Request revision |

### 3.8 Chat/Messaging Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/conversations` | Authenticated | List conversations |
| POST | `/api/conversations` | Authenticated | Create conversation |
| GET | `/api/conversations/[id]/messages` | Participant | List messages (paginated, cursor-based) |
| POST | `/api/conversations/[id]/messages` | Participant | Send message |
| PUT | `/api/conversations/[id]/read` | Participant | Mark as read |
| WS | `/api/ws` | Authenticated | WebSocket connection for real-time messages, notifications, typing indicators |

### 3.9 AI Endpoints (internal, proxied through Node.js)

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/ai/brief-generate` | Client | Generate competition brief from natural language |
| POST | `/api/ai/portfolio-parse` | Architect | Parse portfolio project images for tags |
| POST | `/api/ai/submission-screen` | System | Pre-screen submission for compliance |
| POST | `/api/ai/submission-analyze` | System/Architect | Analyze submission quality |
| POST | `/api/ai/match` | System | Compute architect-competition matches |
| POST | `/api/ai/jury-calibrate` | System | Calibrate jury scores |
| POST | `/api/ai/feedback` | Architect (Pro+) | Generate feedback on a design |
| POST | `/api/ai/chat` | Authenticated | AI assistant conversation |

### 3.10 Admin Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/admin/users` | Admin | List all users |
| PUT | `/api/admin/users/[id]` | Admin | Update user (suspend, verify, change role) |
| GET | `/api/admin/competitions` | Admin | All competitions with mod tools |
| PUT | `/api/admin/competitions/[id]` | Admin | Moderate competition (approve, flag, feature) |
| GET | `/api/admin/finance` | Admin | Financial dashboard data |
| GET | `/api/admin/analytics` | Admin | Platform analytics |
| GET | `/api/admin/scraper/sources` | Admin | List scraper sources |
| POST | `/api/admin/scraper/sources` | Admin | Add scraper source |
| PUT | `/api/admin/scraper/sources/[id]` | Admin | Update source config |
| POST | `/api/admin/scraper/sources/[id]/run` | Admin | Manually trigger scrape |
| GET | `/api/admin/scraper/logs` | Admin | Scrape logs |
| GET | `/api/admin/ai/jobs` | Admin | AI job queue |
| PUT | `/api/admin/ai/config` | Admin | Update AI configuration |
| POST | `/api/admin/news` | Admin | Create news article |
| PUT | `/api/admin/news/[id]` | Admin | Update article |
| DELETE | `/api/admin/news/[id]` | Admin | Delete article |

### 3.11 Payment Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/payments/create-checkout` | Authenticated | Create Stripe checkout session |
| POST | `/api/payments/create-connect-account` | Architect | Create Stripe Connect account |
| GET | `/api/payments/connect-onboarding` | Architect | Get Stripe Connect onboarding link |
| POST | `/api/webhooks/stripe` | Public (verified) | Stripe webhook handler |

---

## 4. USER FLOWS

### 4.1 Architect Signup and Onboarding

1. User lands on `/` and sees featured competitions
2. Clicks "Get Early Access" or "Sign Up" in navbar
3. Redirected to `/auth/signup`
4. Clicks "Continue with Google" (primary) or enters email for magic link
5. Google OAuth completes, account created in `users` table with `role: 'architect'`
6. Redirected to `/auth/onboarding`
7. Step 1: Basic info (name, city, country, years experience)
8. Step 2: Portfolio upload. Upload 3-5 project images. AI processes in background, extracting typology/scale/materials tags and computing embeddings
9. Step 3: Specializations picker (multi-select from predefined list)
10. Step 4: Subscription selection (Free tier pre-selected, Pro upsell shown)
11. Onboarding marked complete. Redirected to `/dashboard`
12. Dashboard shows AI-recommended competitions based on profile embedding match

### 4.2 Competition Discovery and Submission

1. Architect on `/dashboard/competitions` sees personalized feed
2. Each competition card shows: title, type badge, deadline countdown, prize, match score (e.g., "92% match")
3. Clicks competition card, enters `/dashboard/competitions/[id]`
4. Reads full brief, checks evaluation criteria, reviews timeline
5. Clicks "Start Submission"
6. Redirected to `/dashboard/competitions/[id]/submit`
7. Step 1: Upload files. Drag-and-drop zone accepting PDF (up to 100MB), images, optional 3D model (IFC/OBJ/GLB). Chunked upload with progress bar. Files go to S3 via presigned URLs
8. Step 2: Metadata. Project title, description, any required form fields from the competition
9. Step 3: Preview. Shows uploaded boards as a grid, file list, metadata summary
10. Step 4: AI Pre-Check (optional for Pro users). AI scans for compliance (board count, file format, size limits). Shows pass/fail with issues
11. Step 5: Submit. Confirmation dialog. Status changes from `draft` to `submitted`. Anonymous code auto-generated
12. Notification sent to client. Submission appears in their review queue

### 4.3 Client Creates Competition

1. Client signs in, lands on `/client`
2. Clicks "Create Competition"
3. Redirected to `/client/competitions/new`
4. Step 1: AI Brief Builder. Client types natural language description: "We need a new cultural center in downtown Lisbon, 15,000sqm, budget $30M, sustainable focus." AI generates structured brief with sections (context, requirements, site, program, sustainability targets)
5. Client reviews and edits AI-generated brief in rich text editor
6. Step 2: Competition type (Ideas/Student/Realization/Invited), visibility
7. Step 3: Prize structure. Amounts, number of winners, honorable mentions
8. Step 4: Timeline. Registration open, Q&A period, submission deadline, judging period, results announcement. Calendar picker with validation
9. Step 5: Evaluation criteria. Default set provided (design quality 30%, innovation 20%, feasibility 25%, sustainability 15%, presentation 10%). Weights adjustable
10. Step 6: Jury. Invite jury members by email. Search existing platform users
11. Step 7: Submission requirements. File types, max size, board specifications, anonymity rules
12. Step 8: Payment. Stripe checkout for competition hosting fee ($15K-$75K based on type)
13. Competition saved as draft. Client reviews everything. Clicks "Publish"
14. Status changes to `open`. Appears in competition directory. Matching architects receive notifications

### 4.4 Jury Review Flow

1. Jury member receives email invitation with competition details
2. Accepts invitation, signs in (or creates account)
3. Lands on `/jury/competitions/[id]`
4. Sees list of assigned submissions (anonymized by code, e.g., "ARC-7291")
5. Clicks submission to review at `/jury/competitions/[id]/submissions/[subId]`
6. Left panel: Full-screen file viewer. PDF pages rendered, zoom/pan. 3D model viewer if applicable
7. Right panel: Scoring rubric. Each criterion has a 1-10 slider with descriptors at each level. Comment field per criterion. Overall comments field
8. AI calibration: After scoring 3+ submissions, system shows calibration feedback: "Your average score is 12% higher than peer average" or "You are scoring 'Innovation' consistently lower than criteria description suggests"
9. Jury member can adjust scores. All scores auto-saved
10. When all jury members complete scoring, system computes normalized scores (accounting for bias) and ranking
11. Client receives notification that scoring is complete

### 4.5 Commission Pipeline

1. Client reviews results at `/client/competitions/[id]/results`
2. Announces winners. Notifications sent to all participants
3. For realization competitions, client clicks "Initiate Commission" on winning entry
4. System creates commission record. Redirected to `/client/commissions/[id]`
5. Step 1: Contract. Client uploads contract or uses Archion template (pre-filled with competition details, architect info, scope). Contract sent to architect
6. Step 2: Architect reviews contract at `/dashboard/commissions/[id]`. Downloads, signs (DocuSign integration or manual upload)
7. Step 3: Milestones. Client defines milestones with deliverables, deadlines, and payment amounts. Standard architecture phases pre-populated (Concept, Schematic, DD, CD, CA)
8. Step 4: Payment. Client deposits first milestone amount into escrow (Stripe Connect)
9. Commission is `in_progress`. Chat channel auto-created between architect and client
10. For each milestone: Architect submits deliverables, client reviews, approves or requests revision, escrow releases payment to architect's Stripe Connect account minus Archion's 2-5% fee

### 4.6 Chat Flow

1. User navigates to `/dashboard/messages` (or `/client/messages` or `/jury/messages`)
2. Left sidebar: conversation list sorted by most recent message. Unread count badges. Search bar
3. User clicks conversation or starts new one (button opens modal to search users)
4. Right panel: message thread. Messages with sender avatar, name, timestamp. Text, file attachments
5. WebSocket connection maintains real-time delivery. Typing indicators show when other party is composing
6. Push notifications for new messages when user is not on messages page
7. For commission-related conversations, milestone context is shown in thread sidebar

---

## 5. FRONTEND ARCHITECTURE

### 5.1 Component Tree

```
app/
  layout.tsx                    -- Root layout. Providers: AuthProvider, ThemeProvider, ToastProvider, WebSocketProvider
  (marketing)/                  -- Route group for public pages
    layout.tsx                  -- Marketing layout: MarketingNavbar + Footer
    page.tsx                    -- Landing page
    about/page.tsx
    products/page.tsx
    competitions/page.tsx
    competitions/[slug]/page.tsx
    news/page.tsx
    news/[slug]/page.tsx
    pricing/page.tsx
    contact/page.tsx
  (auth)/                       -- Route group for auth pages
    layout.tsx                  -- Centered card layout, no navbar
    signin/page.tsx
    signup/page.tsx
    verify/page.tsx
    onboarding/page.tsx
  (dashboard)/                  -- Route group for authenticated architect
    layout.tsx                  -- DashboardShell: Sidebar + TopBar + Main area
    dashboard/page.tsx
    dashboard/competitions/page.tsx
    dashboard/competitions/[id]/page.tsx
    dashboard/competitions/[id]/submit/page.tsx
    dashboard/submissions/page.tsx
    dashboard/submissions/[id]/page.tsx
    dashboard/portfolio/page.tsx
    dashboard/portfolio/[id]/page.tsx
    dashboard/profile/page.tsx
    dashboard/analytics/page.tsx
    dashboard/messages/page.tsx
    dashboard/messages/[id]/page.tsx
    dashboard/commissions/page.tsx
    dashboard/commissions/[id]/page.tsx
    dashboard/ai-assistant/page.tsx
    dashboard/settings/page.tsx
  (client)/                     -- Route group for client
    layout.tsx                  -- ClientShell: Sidebar + TopBar
    client/page.tsx
    client/competitions/...
    client/architects/page.tsx
    client/commissions/...
    client/messages/...
    client/billing/page.tsx
    client/settings/page.tsx
  (jury)/                       -- Route group for jury
    layout.tsx                  -- JuryShell: Sidebar + TopBar
    jury/page.tsx
    jury/competitions/...
  (admin)/                      -- Route group for admin
    layout.tsx                  -- AdminShell: Sidebar + TopBar
    admin/page.tsx
    admin/users/...
    admin/competitions/...
    admin/aggregation/page.tsx
    admin/finance/page.tsx
    admin/ai/page.tsx
    admin/content/...
    admin/analytics/page.tsx
    admin/settings/page.tsx
```

### 5.2 Key Shared Components

**Layout Components:**
- `DashboardShell` -- Collapsible sidebar (using existing `sidebar.tsx` from shadcn), top bar with search (using existing `command.tsx` for command palette), notification bell, user avatar dropdown. The sidebar items change based on role
- `TopBar` -- Search (cmd+K opens command palette), notification popover, user menu dropdown
- `PageHeader` -- Title, breadcrumbs (using existing `breadcrumb.tsx`), action buttons

**Competition Components:**
- `CompetitionCard` -- Used everywhere. Thumbnail, title, type badge, prize, deadline countdown, match score (if logged in). Hover shows brief excerpt
- `CompetitionGrid` -- Responsive grid of CompetitionCards with pagination
- `CompetitionDirectory` -- Full search/filter experience. Filter sidebar (type, discipline, prize range, deadline, source) + grid + map toggle
- `MatchScoreBadge` -- Circular percentage indicator showing AI match quality

**Submission Components:**
- `FileUploader` -- Drag-and-drop zone with chunked upload, progress bars, file type validation, size validation. Uses presigned S3 URLs
- `FileViewer` -- PDF renderer (react-pdf), image viewer, 3D model viewer (Three.js/model-viewer web component)
- `SubmissionWizard` -- Multi-step form with progress indicator (using existing `progress.tsx`)

**Chat Components:**
- `ChatList` -- Conversation sidebar with search, unread badges
- `ChatWindow` -- Message thread with infinite scroll (older messages loaded on scroll up), message input with attachment, typing indicator
- `MessageBubble` -- Individual message with avatar, timestamp, read receipts

**AI Components:**
- `AIChatWindow` -- Claude/GPT-style chat interface. Message stream with typing animation. Suggested prompts. Markdown rendering in responses
- `AIFeedbackPanel` -- Displays AI analysis of a submission or portfolio project in structured cards
- `AIBriefBuilder` -- Natural language input that streams AI-generated brief in real-time

### 5.3 State Management

- **Server state:** React Query (TanStack Query) for all API calls. Provides caching, background refetching, optimistic updates, infinite queries for pagination
- **Client state:** React Context for auth state (current user, role). Zustand for UI state (sidebar open/closed, active filters, command palette state)
- **Real-time state:** WebSocket connection managed by a `WebSocketProvider` context. Dispatches events for new messages, notifications, typing indicators. React Query cache is invalidated/updated on WebSocket events
- **Form state:** react-hook-form (already in dependencies) with Zod validation (already in dependencies)

### 5.4 Real-Time Features

WebSocket server built with `ws` library in a Next.js custom server or as a separate lightweight Node.js service. Events:

- `message:new` -- New chat message
- `message:typing` -- User is typing
- `notification:new` -- New notification
- `submission:status_changed` -- Submission status update
- `competition:updated` -- Competition info changed
- `milestone:updated` -- Commission milestone update

Client connects on auth, subscribes to user-specific channel. Messages are delivered in real-time and also persisted via API.

---

## 6. BACKEND ARCHITECTURE

### 6.1 Service Architecture

```
                                 ┌─────────────────┐
                                 │   Cloudflare     │
                                 │   CDN / WAF      │
                                 └────────┬─────────┘
                                          │
                                 ┌────────▼─────────┐
                                 │   Next.js App     │
                                 │   (Vercel/Node)   │
                                 │                   │
                                 │  - Pages (SSR)    │
                                 │  - API Routes     │
                                 │  - WebSocket*     │
                                 └──┬────┬────┬──────┘
                                    │    │    │
                    ┌───────────────┘    │    └──────────────┐
                    │                    │                    │
           ┌────────▼──────┐   ┌────────▼──────┐   ┌────────▼──────┐
           │  PostgreSQL    │   │    Redis       │   │  Python AI    │
           │  (Neon/Supabase│   │  (Upstash)     │   │  Service      │
           │   /RDS)        │   │                │   │  (FastAPI)    │
           │                │   │  - Sessions    │   │               │
           │  - All data    │   │  - Cache       │   │  - OpenAI API │
           │  - pgvector    │   │  - Rate limit  │   │  - Anthropic  │
           │                │   │  - Pub/Sub     │   │  - Vision     │
           └────────────────┘   │  - WS state    │   │  - Embeddings │
                                └────────────────┘   └──────┬────────┘
                                                            │
                                                   ┌────────▼──────┐
                                                   │  S3 / R2       │
                                                   │                │
                                                   │  - Submissions │
                                                   │  - Portfolios  │
                                                   │  - Contracts   │
                                                   │  - Avatars     │
                                                   └────────────────┘
```

*WebSocket can be a separate service on Railway/Fly.io if Vercel is used (Vercel does not support persistent WebSocket connections). Alternative: use Pusher/Ably for managed real-time.

### 6.2 File Upload Handling

Architecture submissions can be 100MB+ PDFs, 3D models, and multiple high-resolution images. The upload flow:

1. Client requests presigned URL from `/api/submissions/[id]/files/presign` with filename and content type
2. API validates: user owns submission, file type is allowed, total submission size under limit, user's plan allows this many files
3. API generates S3 presigned PUT URL with 15-minute expiry, max content-length, specific key path: `submissions/{submissionId}/{uuid}-{filename}`
4. Client uploads directly to S3 from browser using the presigned URL. Uses tus or custom chunked upload for files over 10MB (split into 5MB chunks, upload in parallel, S3 multipart upload)
5. On upload complete, client calls API to register the file in the submission's `files` JSONB array
6. Background job triggers AI processing: compliance check (file format, board dimensions if PDF), thumbnail generation, 3D model conversion if needed

For portfolio images: Same presigned URL flow, but stored under `portfolios/{architectId}/{projectId}/`. Images are automatically resized to multiple sizes via a Lambda/CloudFlare Worker on S3 event.

### 6.3 Scraping/Aggregation System

A Python service (or Node.js with Playwright/Puppeteer) that runs on a cron schedule:

**Sources to scrape:**

| Source | URL | Method | Data Available |
|--------|-----|--------|---------------|
| Buildner | buildner.com | HTML scrape | Title, brief, deadline, prizes, images |
| Malcolm Reading | malcolmreading.com | HTML scrape | Title, brief, jury, timeline |
| architecturecompetitions.com | architecturecompetitions.com | HTML scrape | Aggregated listing |
| RIBA Competitions | architecture.com/competitions | HTML/RSS | Title, type, deadline |
| Competitions.org | competitions.org | HTML scrape | Aggregated listing |
| e-architect | e-architect.com/competitions | HTML scrape | Mixed competitions |
| Archdaily competitions | archdaily.com/competitions | HTML/RSS | Listing |
| WAC (World Architecture Community) | worldarchitecture.org/competitions | HTML scrape | Listing |
| bustler.net | bustler.net/competitions | HTML scrape | Listing, deadline, prize |

**Scraper pipeline:**

1. Scheduler triggers scrape job (cron: every 6-24 hours per source)
2. Scraper fetches listing pages, extracts competition URLs
3. For each competition URL not already in DB (checked by `source_url` + `source_id`):
   - Fetch detail page
   - Extract structured data: title, brief/description, deadline, prizes, type, eligibility, images
   - Use AI (Claude/GPT) to classify type, extract structured fields from unstructured HTML content
   - Compute embedding for the brief text
   - Insert into `competitions` table with `source: 'buildner'` etc.
4. For existing competitions: check for updates (deadline changes, status changes)
5. Log results to `scrape_logs`
6. If scrape fails, set source status to `error`, send admin notification

**Deduplication:** Competitions may appear on multiple aggregator sites. Deduplicate by: exact title match + fuzzy URL match + date overlap. AI-assisted dedup for edge cases.

### 6.4 AI Integration Architecture

The Python AI service (FastAPI) handles all AI workloads:

**Brief Generation:**
- Input: Client's natural language description (a few sentences)
- Model: Claude 3.5 Sonnet (or GPT-4o) with a system prompt containing competition brief templates, architecture terminology, and AIA/RIBA formatting conventions
- Output: Structured brief with sections: Context, Site, Program, Requirements, Sustainability, Evaluation Criteria, Timeline
- Streaming: Response streams back to client for real-time display

**Portfolio Parsing:**
- Input: Uploaded project images
- Model: GPT-4o Vision (or Claude Vision)
- Process: Send up to 8 images per project to vision model with prompt: "Analyze these architecture project images. Extract: typology (residential/commercial/cultural/etc.), approximate scale, primary materials visible, design language (contemporary/parametric/vernacular/etc.), climate context"
- Output: Structured tags stored in `ai_tags` JSONB
- Embedding: Generate text embedding of project description + AI tags using `text-embedding-3-large` (1536 dims). Store in `embedding` column

**Submission Pre-Screening:**
- Input: Uploaded submission files (PDF metadata, page count, dimensions)
- Process: Check against competition requirements (board count, file format, max pages, anonymity check -- scan for name/firm watermarks using OCR)
- Model: Combination of rule-based checks + vision model for anonymity verification
- Output: Pass/fail with specific issues

**Submission Quality Analysis:**
- Input: Submission boards (rendered as images from PDF)
- Model: GPT-4o Vision with architecture-specific evaluation prompt
- Process: Analyze against competition criteria. Score each criterion 1-10 with explanation
- Output: Structured analysis with scores, strengths, weaknesses, improvement suggestions

**Smart Matching:**
- Process: Compute cosine similarity between architect profile embedding and competition brief embedding
- Additional factors: Past performance in similar competitions, specialization overlap, geographic relevance, scale experience
- Formula: `match_score = 0.4 * embedding_similarity + 0.2 * specialization_overlap + 0.15 * scale_match + 0.15 * track_record + 0.1 * geographic_relevance`
- Run as batch job when new competition is published and as on-demand for architect feeds

**Jury Calibration:**
- Input: All scores from a jury member across submissions in a competition
- Process: Compare distribution to peer jury members. Detect systematic bias (consistently high/low), criterion-specific bias, score compression/expansion
- Model: Statistical analysis (z-score normalization) + AI interpretation
- Output: Calibration report with suggestions. Normalized scores that account for bias

**Feedback Generation:**
- Input: Submission images + competition brief + scores
- Model: Claude 3.5 Sonnet with architecture critic persona
- Output: Constructive feedback: what works, what could improve, references to similar successful projects

---

## 7. CHAT SYSTEM ARCHITECTURE

### 7.1 Real-Time Infrastructure

**Option A (Recommended for MVP): Managed Service**
Use **Ably** or **Pusher** for WebSocket management. This eliminates the need to maintain WebSocket servers and handles all the hard problems (reconnection, presence, history, scaling).

**Option B (Scale phase): Custom WebSocket**
Node.js service with `ws` library, Redis pub/sub for horizontal scaling, connection state in Redis.

### 7.2 Chat Data Flow

1. User sends message via UI. Optimistically added to local state
2. POST `/api/conversations/[id]/messages` -- persists message to DB
3. API publishes event to Redis pub/sub (or Ably channel) for all conversation participants
4. WebSocket delivers event to all connected participants
5. Recipient's UI updates in real-time. Unread count incremented
6. Typing indicators: Client sends typing event every 2 seconds while composing. Debounced. Sent via WebSocket only (not persisted)

### 7.3 Message Types

- `text` -- Standard text message, rendered with markdown
- `file` -- File attachment (upload flow same as submission files, but stored under `messages/` prefix)
- `system` -- Auto-generated messages: "Commission milestone submitted", "Contract signed", etc.
- `ai_suggestion` -- AI-generated suggestions (optional, for commission negotiations)

---

## 8. PAYMENT / ESCROW SYSTEM

### 8.1 Stripe Connect Architecture

Archion operates as a marketplace. Stripe Connect with Custom accounts:

- **Archion** = Platform account. Receives all initial payments
- **Architects** = Connected accounts. Receive payouts for prizes and commission milestones
- **Clients** = Customers. Pay competition fees, commission milestones

### 8.2 Payment Flows

**Subscription (Architect Pro):**
1. Architect selects Pro plan
2. Create Stripe Checkout session for recurring $29/month
3. On success, update `subscription_tier` to `pro`, set `subscription_expires_at`
4. Stripe webhook handles renewals and cancellations

**Competition Hosting Fee (Client):**
1. Client publishes competition
2. Stripe Checkout session for one-time fee ($15K-$75K based on type)
3. On payment success, competition status changes to `open`

**Prize Payout:**
1. Results announced
2. Admin triggers prize payout via admin panel
3. Stripe Transfer from platform to winner's Connected account
4. If winner hasn't set up Connected account, hold funds and prompt onboarding

**Commission Escrow:**
1. Client approves milestone
2. Client's payment method charged for milestone amount
3. Funds held as "pending transfer" on platform
4. Archion fee (2-5%) deducted
5. Remaining amount transferred to architect's Connected account
6. Automated payout schedule (2 business days after approval)

**Dispute Handling:**
1. Either party can flag dispute
2. Commission status changes to `disputed`
3. Admin reviews. Funds remain in escrow until resolution
4. Admin can release to architect, refund to client, or split

### 8.3 Webhook Events to Handle

- `checkout.session.completed` -- Subscription created or competition fee paid
- `invoice.payment_succeeded` -- Subscription renewal
- `invoice.payment_failed` -- Subscription payment failed, downgrade after grace period
- `customer.subscription.deleted` -- Subscription cancelled
- `account.updated` -- Connect account status changed
- `transfer.created` / `transfer.reversed` -- Payout tracking
- `charge.dispute.created` -- Payment dispute

---

## 9. AUTHENTICATION AND AUTHORIZATION

### 9.1 Auth Provider

**Clerk** (recommended over Auth0 for Next.js). Provides:
- Google OAuth out of the box
- Email magic links
- Session management
- User metadata for roles
- Middleware for route protection
- React hooks (`useUser`, `useAuth`)
- Multi-session support

### 9.2 Role-Based Access Control

Middleware at `/middleware.ts` that runs on every request:

```
Public routes:        /, /about, /products, /competitions, /competitions/[slug], /news/*, /pricing, /contact, /legal/*, /auth/*
Authenticated routes: /dashboard/*, /client/*, /jury/*, /admin/*
Role-specific:        /dashboard/* requires role=architect
                      /client/* requires role=client
                      /jury/* requires role=jury
                      /admin/* requires role=admin
```

API route protection via a `withAuth(handler, {roles: ['architect']})` wrapper or middleware pattern.

### 9.3 Permission Matrix

| Action | Architect | Client | Jury | Admin |
|--------|-----------|--------|------|-------|
| Browse competitions | Yes | Yes | Yes | Yes |
| Submit to competition | Yes | No | No | No |
| Create competition | No | Yes | No | Yes |
| Score submissions | No | No | Yes (if assigned) | Yes |
| Initiate commission | No | Yes | No | Yes |
| View all users | No | No | No | Yes |
| Moderate content | No | No | No | Yes |
| Access AI feedback | Pro+ | N/A | N/A | Yes |
| View financial dashboard | No | Own billing | No | Yes |

---

## 10. ADMIN PANEL DETAIL

### 10.1 Admin Dashboard (`/admin`)

Top row of stat cards:
- Total users (with growth %)
- Active competitions
- Monthly revenue
- Pending moderation items

Charts (using Recharts, already installed):
- User signups over time (line chart)
- Revenue over time (bar chart)
- Competition throughput (competitions created/completed per month)
- Submission volume (area chart)

Alert feed: Recent moderation flags, payment failures, scraper errors

### 10.2 User Management (`/admin/users`)

- Searchable table with columns: Name, Email, Role, Status, Joined, Last Active
- Filters: Role, status, subscription tier, date range
- Click user row to see detail: Full profile, activity log (submissions, competitions, payments), moderation history
- Actions: Verify, suspend, change role, reset password, impersonate (admin login as user for debugging)

### 10.3 Competition Moderation (`/admin/competitions`)

- Table with all competitions, filterable by status and source
- Moderation queue: Competitions flagged by users or auto-flagged by AI
- Actions: Approve (for user-created), Feature (show on landing page), Flag (requires review), Reject (with reason), Archive

### 10.4 Financial Dashboard (`/admin/finance`)

- Revenue breakdown: Subscriptions vs competition fees vs commission fees
- Escrow status: Total funds held, pending releases, disputed amounts
- Payout history: Transfers to architects
- Stripe Connect: Account statuses, pending verifications
- Exportable reports (CSV)

### 10.5 AI Configuration (`/admin/ai`)

- Model selection per AI feature (e.g., brief generation: Claude 3.5 Sonnet, vision analysis: GPT-4o Vision)
- System prompt editor for each AI feature
- Feature flags: Enable/disable individual AI features
- Usage monitoring: Token consumption, cost per feature, error rates
- Job queue: List of pending/processing/completed AI jobs with retry capability

### 10.6 Aggregation Dashboard (`/admin/aggregation`)

- Source table: Name, status (active/paused/error), last scraped, competitions found, next scheduled
- Scrape logs: Chronological log with success/failure, items found/new/updated, duration
- Manual import: Form to manually add an external competition by URL (AI extracts data)
- Add source: Configure new scraper with base URL, CSS selectors or API config

---

## 11. THE "BLOOMBERG TERMINAL" LAYER

What transforms Archion from "another competition platform" into "the Bloomberg Terminal for architecture":

### 11.1 Competition Intelligence Dashboard

A data-dense view available to Pro users at `/dashboard/analytics` and public at `/competitions`:
- **Global competition map:** Interactive globe/map showing open competitions by location, colored by type, sized by prize
- **Market data ticker:** Scrolling bar (like the existing Metrics marquee) showing real-time stats: "247 Open Competitions | $4.2M Total Prize Pool | 12,847 Active Architects | 43 Countries"
- **Trending competitions:** Algorithmic ranking based on views, submissions, prize value
- **Deadline calendar:** Month view showing all upcoming deadlines
- **Prize analytics:** Average prize by type, by region, year-over-year trends
- **Competition volume:** How many competitions per quarter, per type, growing/declining sectors

### 11.2 Architecture News Feed

Aggregated from:
- ArchDaily, Dezeen, Designboom (RSS feeds)
- Competition announcements
- Building completion news
- Policy/planning news (local planning portals)
- Archion's own editorial content

Displayed at `/news` with:
- Filterable by category: Competitions, Buildings, Technology, Urban Design, Policy, Materials
- "For You" AI-personalized feed based on architect's profile and interests
- Saved articles
- Weekly digest email

### 11.3 Design Resources Library

At `/resources`:
- Building codes database (searchable by jurisdiction)
- Material specifications
- Sustainability standards (LEED, BREEAM, WELL)
- Planning regulation summaries
- Competition precedent library (past winning entries with analysis)
- Fee calculators (by project type and region)

This is the long-term "indispensable data" play that makes architects check Archion daily, not just when there is a competition to enter.

---

## 12. THIRD-PARTY INTEGRATIONS

| Service | Purpose | Priority |
|---------|---------|----------|
| **Clerk** | Authentication, user management, Google OAuth, magic links | Phase 1 |
| **Stripe / Stripe Connect** | Payments, subscriptions, marketplace escrow | Phase 1 |
| **Amazon S3** (or Cloudflare R2) | File storage for submissions, portfolios, contracts | Phase 1 |
| **OpenAI API** | GPT-4o for brief generation, GPT-4o Vision for image analysis, text-embedding-3-large for embeddings | Phase 1 |
| **Anthropic API** | Claude for feedback generation, brief writing, analysis | Phase 1 |
| **Neon** (or Supabase) | Managed PostgreSQL with pgvector | Phase 1 |
| **Upstash** | Managed Redis for caching, rate limiting, pub/sub | Phase 1 |
| **Vercel** | Hosting for Next.js app | Phase 1 |
| **Resend** (or SendGrid) | Transactional email (verification, notifications, digests) | Phase 1 |
| **Ably** (or Pusher) | Managed WebSocket for real-time chat and notifications | Phase 2 |
| **Cloudinary** | Image optimization and transformation (already used for video) | Phase 2 |
| **DocuSign** (or PandaDoc) | Contract signing for commissions | Phase 3 |
| **Sentry** | Error monitoring and tracking | Phase 1 |
| **PostHog** (or Mixpanel) | Product analytics, feature flags, session replay | Phase 2 |
| **Playwright** | Headless browser for web scraping | Phase 2 |

---

## 13. PRIORITY / PHASING

### Phase 1: Foundation (Weeks 1-8)

**Goal:** Architects can sign up, browse competitions, and submit entries. MVP.

1. **Week 1-2: Infrastructure Setup**
   - Remove `output: 'export'` from next.config.mjs
   - Set up Clerk auth (Google OAuth + magic link)
   - Set up PostgreSQL (Neon) with initial schema (users, architect_profiles, competitions, submissions)
   - Set up S3 bucket with CORS config for presigned uploads
   - Set up Redis (Upstash)
   - Middleware for route protection

2. **Week 2-3: Auth and Onboarding**
   - `/auth/signin`, `/auth/signup` pages
   - Role selection flow
   - Basic onboarding wizard
   - User profile CRUD API

3. **Week 3-5: Competition Engine Core**
   - Competition listing API with filtering
   - Competition detail page (public)
   - Seed database with 20-30 manually imported competitions from Buildner/Malcolm Reading
   - Dashboard shell (sidebar layout reusing existing `sidebar.tsx`)
   - Architect dashboard home with competition feed
   - Competition detail within dashboard

4. **Week 5-7: Submission Flow**
   - File upload with presigned URLs (chunked for large files)
   - Submission wizard (multi-step form)
   - Submission listing and detail pages
   - Basic status tracking

5. **Week 7-8: Polish and Launch Prep**
   - Landing page update: show real competitions from DB
   - Notification system (DB-backed, polled)
   - Email notifications (Resend) for key events
   - Error monitoring (Sentry)
   - Testing, bug fixes, performance optimization

### Phase 2: Intelligence Layer (Weeks 9-16)

**Goal:** AI features, chat, client dashboard, jury scoring.

1. **Week 9-11: Client Dashboard**
   - Client registration and onboarding
   - Competition creation wizard
   - AI Brief Builder (Python service + Claude/GPT integration)
   - Submission review interface

2. **Week 11-13: AI Features**
   - Portfolio parsing (vision model)
   - Smart matching (embeddings + pgvector)
   - Submission pre-screening (compliance check)
   - AI feedback for Pro users

3. **Week 13-15: Jury System**
   - Jury invitations and management
   - Scoring interface with rubric
   - Score aggregation and normalization
   - Basic calibration feedback

4. **Week 15-16: Real-Time Chat**
   - Ably/Pusher integration
   - Chat UI components
   - Conversation management
   - Typing indicators, read receipts

### Phase 3: Marketplace (Weeks 17-24)

**Goal:** Payments, commissions, competition aggregation, admin panel.

1. **Week 17-19: Payments**
   - Stripe Connect setup
   - Subscription billing (Free/Pro)
   - Competition hosting fee checkout
   - Prize payout flow

2. **Week 19-21: Commission Pipeline**
   - Commission initiation from winning entry
   - Contract management (upload, template, sign)
   - Milestone tracker
   - Escrow payment flow

3. **Week 21-23: Competition Aggregation**
   - Python scraping service for top 5 sources
   - Deduplication logic
   - AI classification of scraped data
   - Admin scraper dashboard

4. **Week 23-24: Admin Panel**
   - User management
   - Competition moderation
   - Financial dashboard
   - AI configuration

### Phase 4: Bloomberg Layer (Weeks 25-32)

**Goal:** Data density, news, resources, analytics. The "indispensable daily tool" phase.

1. News aggregation and feed
2. Design resources library
3. Advanced analytics dashboards (for architects, clients, platform)
4. Global competition map
5. Weekly digest emails
6. Mobile optimization pass
7. Performance optimization (caching strategy, ISR for competition pages)

### Phase 5: Scale (Weeks 33+)

- Enterprise tier features
- API for third-party integrations
- Mobile app (React Native)
- Multi-language support
- Advanced AI: generative design feedback, 3D model analysis
- Partnership integrations (BIM software, Autodesk, Revit)

---

## 14. EDGE CASES AND CRITICAL CONSIDERATIONS

**Competition Anonymity:** Submissions must be anonymous during judging. This means: (a) anonymous codes replace architect names, (b) AI must scan uploaded PDFs for name/firm watermarks and warn the architect before submission, (c) jury interface never shows architect identity until results are announced, (d) file metadata must be stripped (EXIF, PDF author field)

**File Size Limits:** Architecture submissions can be enormous. 100MB+ PDFs are common. The presigned URL approach with chunked multipart upload handles this, but: (a) set a hard 500MB per submission limit, (b) implement upload resumability (tus protocol or custom), (c) generate thumbnails asynchronously, (d) PDF rendering on the jury side must be lazy-loaded (render visible pages only)

**Timezone Handling:** Competitions have global participants. All deadlines stored as UTC. Displayed in user's local timezone. Deadline countdown component must be client-side to avoid hydration mismatch

**Currency Handling:** Prizes in multiple currencies. Store amounts with currency code. Display with locale-appropriate formatting. Do not auto-convert -- show original currency

**Rate Limiting:** Critical endpoints (auth, AI, file upload) need rate limiting via Redis. Architect free tier: 1 competition entry per year. Enforce at API level

**GDPR/Data Privacy:** Users can request data export and deletion. Portfolio images are user property. Clear data retention policies. Cookie consent banner

**Accessibility:** All interactive elements keyboard-navigable. Screen reader support for competition cards. Alt text for portfolio images. Color contrast compliance (especially with lime `#EBFA13` on dark backgrounds -- this specific combination needs contrast checking)

**SEO for Competition Pages:** Public competition pages should be server-rendered with full metadata. Structured data (JSON-LD) for competition listings. Open Graph images auto-generated from competition thumbnails

**Offline/Poor Connection:** Save submission drafts locally (localStorage) in addition to server. Warn before navigating away from unsaved work. Upload retry on network failure

---

## 15. DESIGN LANGUAGE DECISIONS

Retain and extend the existing design system:

- **Background:** `#18181b` (zinc-900) for app chrome, `#000000` for marketing sections
- **Accent:** `#EBFA13` (lime) for primary CTAs, badges, active states, score highlights
- **Typography:** Inter (UI), Cormorant Garamond (editorial headings), monospace (labels, codes, metadata)
- **Dashboard aesthetic:** Claude/GPT-style. Clean sidebar, generous whitespace, card-based content areas. No heavy borders or shadows. Subtle `border-white/[0.08]` dividers. The command palette (`cmd+K`) is the primary navigation shortcut
- **Data density (Bloomberg layer):** Monospaced numbers, compact tables, status dots (green/amber/red), sparkline charts inline, ticker-style scrolling metrics
- **Motion:** Preserve the Framer Motion animation library from amorcer-labs. Page transitions via layout animations. Staggered card reveals on scroll. Skeleton loading states for all data-fetching components

---

### Critical Files for Implementation

- `c:/Users/Lenovo/Downloads/orchids-aaru-website-clone-main/orchids-aaru-website-clone-main/src/app/layout.tsx` -- Root layout that must be extended with AuthProvider, QueryProvider, WebSocketProvider, and ThemeProvider wrapping
- `c:/Users/Lenovo/Downloads/orchids-aaru-website-clone-main/orchids-aaru-website-clone-main/src/app/globals.css` -- Design token system that must be extended with new color tokens for role-specific accents, data-density utilities, and dashboard-specific styles
- `c:/Users/Lenovo/Downloads/orchids-aaru-website-clone-main/orchids-aaru-website-clone-main/src/components/ui/sidebar.tsx` -- The existing shadcn sidebar component that will become the dashboard shell's primary navigation component across all four role-specific layouts
- `c:/Users/Lenovo/Downloads/orchids-aaru-website-clone-main/orchids-aaru-website-clone-main/src/components/ui/command.tsx` -- The existing cmdk-based command palette that will serve as the Bloomberg-style quick navigation (cmd+K) for searching competitions, architects, and platform-wide content
- `c:/Users/Lenovo/Downloads/files/amorcer-labs/lib/animations.ts` -- The comprehensive Framer Motion animation library (stagger containers, fade variants, viewport configs) that should be ported into the main project to provide the cinematic motion language across all new dashboard and page components