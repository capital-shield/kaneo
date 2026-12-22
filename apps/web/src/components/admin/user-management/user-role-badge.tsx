import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { useInstanceRoleLabel } from "./use-instance-role-label";

type UserRoleBadgeProps = {
  role: string;
  isServiceAccount: boolean;
};

export function UserRoleBadge({ role, isServiceAccount }: UserRoleBadgeProps) {
  const { t } = useTranslation();
  const roleLabel = useInstanceRoleLabel();

  if (isServiceAccount) {
    return (
      <Badge variant="outline" className="px-1.5 text-muted-foreground">
        {t("settings:adminUsers.serviceAccount")}
      </Badge>
    );
  }

  return role === "user" ? (
    <Badge variant="secondary" className="px-1.5 text-muted-foreground">
      {roleLabel(role)}
    </Badge>
  ) : (
    <Badge variant="outline" className="max-w-full truncate px-1.5">
      {roleLabel(role)}
    </Badge>
  );
}
