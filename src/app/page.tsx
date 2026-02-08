import { redirect } from "next/navigation";

/** Root: redirect to login (middleware handles redirect to dashboard if already logged in) */
export default function HomePage() {
  redirect("/login");
}
