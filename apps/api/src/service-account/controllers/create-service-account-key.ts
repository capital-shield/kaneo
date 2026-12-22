import type { AdminAuditRequest } from "../../admin/audit/admin-audit-request";
import { recordAdminAction } from "../../admin/audit/record-admin-action";
import { auth } from "../../auth";
import getServiceAccount from "./get-service-account";

async function createServiceAccountKey(
  request: {
    userId: string;
    name: string;
    expiresIn: number | null;
  },
  audit: AdminAuditRequest,
) {
  const account = await getServiceAccount(request.userId);

  // A server call without headers may name the key's owner; it still gets the
  // plugin's hashing, rate limit and expiry defaults.
  const created = await auth.api.createApiKey({
    body: {
      userId: account.id,
      name: request.name,
      expiresIn: request.expiresIn,
    },
  });

  await recordAdminAction({
    ...audit,
    action: "api_key.created",
    targetType: "user",
    targetId: account.id,
    targetLabel: account.email,
    metadata: { keyId: created.id, keyName: created.name },
  });

  return {
    key: created.key,
    apiKey: {
      id: created.id,
      name: created.name ?? null,
      start: created.start ?? null,
      createdAt: new Date(created.createdAt),
      expiresAt: created.expiresAt ? new Date(created.expiresAt) : null,
      lastRequest: null,
    },
  };
}

export default createServiceAccountKey;
