import { createId } from "@paralleldrive/cuid2";
import type { AdminAuditRequest } from "../../admin/audit/admin-audit-request";
import { recordAdminAction } from "../../admin/audit/record-admin-action";
import db from "../../database";
import { userTable } from "../../database/schema";
import { serviceAccountEmail } from "../service-account-email";
import getServiceAccount from "./get-service-account";

// Inserted directly rather than through Better Auth: the account has no
// credential to register, and the sign-up policy hooks are meant for people.
async function createServiceAccount(
  { name }: { name: string },
  audit: AdminAuditRequest,
) {
  const id = createId();
  const email = serviceAccountEmail(name, id);
  await db.transaction(async (tx) => {
    await tx.insert(userTable).values({
      id,
      name,
      email,
      emailVerified: false,
      role: "user",
      isServiceAccount: true,
    });
    await recordAdminAction(
      {
        ...audit,
        action: "user.created",
        targetType: "user",
        targetId: id,
        targetLabel: email,
        metadata: { name, role: "user", signIn: "service_account" },
      },
      tx,
    );
  });
  return getServiceAccount(id);
}

export default createServiceAccount;
