-- AlterTable
ALTER TABLE "public"."Project" ADD COLUMN     "auth" TEXT NOT NULL DEFAULT 'jwt',
ADD COLUMN     "database" TEXT NOT NULL DEFAULT 'postgresql',
ADD COLUMN     "template" TEXT NOT NULL DEFAULT 'rest-api';
