"use client";

import {
  AccountMenu,
  type AccountMenuProps,
} from "@/components/custom/blocks/AccountMenuBlock";
import {
  ProfileCard,
  type ProfileCardProps,
} from "@/components/custom/blocks/ProfileCardBlock";

export default function ProfileCardDemo({
  component = "profile-card",
  showModal = true,
  showStorage = false,
  ...props
}: ProfileCardProps &
  Pick<AccountMenuProps, "showModal" | "showStorage"> & {
    /** Which block the sandbox shows. Docs-only switch, not a component prop. */
    component?: "profile-card" | "account-menu";
  }) {
  if (component === "account-menu") {
    return (
      <div className="w-full py-8 flex items-center justify-center">
        <AccountMenu showModal={showModal} showStorage={showStorage} />
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8 flex justify-center">
        <ProfileCard {...props} />
      </div>
    </div>
  );
}
