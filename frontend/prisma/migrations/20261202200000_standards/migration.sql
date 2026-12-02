-- CreateTable
CREATE TABLE "Standard" (
    "id" TEXT NOT NULL,
    "number" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "edition" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "harmonisationMdr" TEXT NOT NULL,
    "harmonisationIvdr" TEXT NOT NULL,
    "ojReference" TEXT,
    "fdaRecognition" TEXT,
    "officialUrl" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Standard_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StandardRegulation" (
    "standardId" TEXT NOT NULL,
    "regulationId" TEXT NOT NULL,

    CONSTRAINT "StandardRegulation_pkey" PRIMARY KEY ("standardId","regulationId")
);

-- CreateTable
CREATE TABLE "StandardWorkflow" (
    "standardId" TEXT NOT NULL,
    "workflowId" TEXT NOT NULL,

    CONSTRAINT "StandardWorkflow_pkey" PRIMARY KEY ("standardId","workflowId")
);

-- CreateIndex
CREATE UNIQUE INDEX "Standard_number_key" ON "Standard"("number");

-- CreateIndex
CREATE INDEX "Standard_body_idx" ON "Standard"("body");

-- AddForeignKey
ALTER TABLE "StandardRegulation" ADD CONSTRAINT "StandardRegulation_standardId_fkey" FOREIGN KEY ("standardId") REFERENCES "Standard"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StandardRegulation" ADD CONSTRAINT "StandardRegulation_regulationId_fkey" FOREIGN KEY ("regulationId") REFERENCES "Regulation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StandardWorkflow" ADD CONSTRAINT "StandardWorkflow_standardId_fkey" FOREIGN KEY ("standardId") REFERENCES "Standard"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StandardWorkflow" ADD CONSTRAINT "StandardWorkflow_workflowId_fkey" FOREIGN KEY ("workflowId") REFERENCES "Workflow"("id") ON DELETE CASCADE ON UPDATE CASCADE;

