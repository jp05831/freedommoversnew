import "server-only";

export const onlineIntakeEnabled = process.env.GITHUB_PAGES !== "true"
  && Boolean(process.env.DATABASE_URL && process.env.CRM_INTAKE_ORGANIZATION_ID);
