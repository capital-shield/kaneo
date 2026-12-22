import type { AdminAuditRequest } from "../../admin/audit/admin-audit-request";
import revokeUserApiKey from "../../admin/controllers/revoke-user-api-key";
import getServiceAccount from "./get-service-account";

async function revokeServiceAccountKey(
  { userId, keyId }: { userId: string; keyId: string },
  audit: AdminAuditRequest,
) {
  const account = await getServiceAccount(userId);
  await revokeUserApiKey({ userId: account.id, apiKeyId: keyId }, audit);
  return getServiceAccount(account.id);
}

export default revokeServiceAccountKey;
