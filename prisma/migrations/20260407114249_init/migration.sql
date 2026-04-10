-- CreateTable
CREATE TABLE "Competition" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "brief" TEXT,
    "type" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'open',
    "visibility" TEXT NOT NULL DEFAULT 'public',
    "source" TEXT NOT NULL DEFAULT 'archion',
    "sourceUrl" TEXT,
    "prizeTotal" REAL,
    "prizeCurrency" TEXT NOT NULL DEFAULT 'USD',
    "prizeBreakdown" TEXT,
    "entryFee" REAL NOT NULL DEFAULT 0,
    "registrationOpens" DATETIME,
    "submissionDeadline" DATETIME NOT NULL,
    "resultsDate" DATETIME,
    "location" TEXT,
    "discipline" TEXT NOT NULL,
    "scale" TEXT,
    "eligibility" TEXT,
    "requirements" TEXT,
    "evaluationCriteria" TEXT,
    "anonymized" BOOLEAN NOT NULL DEFAULT true,
    "maxEntries" INTEGER,
    "currentEntries" INTEGER NOT NULL DEFAULT 0,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "tags" TEXT,
    "thumbnailUrl" TEXT,
    "bannerUrl" TEXT,
    "organizerName" TEXT,
    "organizerLogo" TEXT,
    "organizerUrl" TEXT,
    "juryMembers" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "publishedAt" DATETIME
);

-- CreateTable
CREATE TABLE "NewsArticle" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT,
    "summary" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "sourceUrl" TEXT,
    "author" TEXT,
    "category" TEXT NOT NULL,
    "tags" TEXT,
    "thumbnailUrl" TEXT,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ContactSubmission" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "company" TEXT,
    "role" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "Competition_slug_key" ON "Competition"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "NewsArticle_slug_key" ON "NewsArticle"("slug");
