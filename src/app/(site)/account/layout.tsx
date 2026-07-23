import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Container } from "@/components/ui/container";
import { AccountShell } from "@/components/account/account-shell";

export const metadata: Metadata = {
  title: "My Account",
  robots: { index: false, follow: false },
};

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageHeader eyebrow="My Account" title="Account" />
      <Container className="py-14">
        <AccountShell>{children}</AccountShell>
      </Container>
    </>
  );
}
