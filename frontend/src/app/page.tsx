import { redirect } from "next/navigation";
import { HOME_PATH } from "@/app/auth/libs/access";

export default function Home() {
  redirect(HOME_PATH);
}
