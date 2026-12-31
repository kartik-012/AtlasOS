import { redirect } from "next/navigation";

export default function Home() {
  // Redirect root traffic to the developer console dashboard;
  // AuthGuard handles redirecting unauthenticated sessions to /login.
  redirect("/dashboard");
}
