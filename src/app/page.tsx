import { redirect } from "next/server";

/** Root: redirect to login (middleware handles redirect to dashboard if already logged in) */
export default function HomePage() {
  redirect("/login");
}
