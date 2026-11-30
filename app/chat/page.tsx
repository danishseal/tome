import type { Metadata } from "next";
import { AuthDialog } from "../components/chat/auth-dialog";

export const metadata: Metadata = {
  title: "Tome | Sign in",
};

export default function AuthPage() {
  return <AuthDialog />;
}
