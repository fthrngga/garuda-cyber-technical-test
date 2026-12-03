import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign In | Garuda Post Hub",
};

export default function LoginPage() {
  return <LoginForm />;
}
