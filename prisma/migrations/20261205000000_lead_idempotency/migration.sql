ALTER TABLE "Lead" ADD COLUMN "submissionKey" TEXT;
CREATE UNIQUE INDEX "Lead_submissionKey_key" ON "Lead"("submissionKey");
