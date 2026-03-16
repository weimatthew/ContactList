import { getServerSession } from "next-auth";
import { authConfig } from "./config";

export function auth() {
  return getServerSession(authConfig);
}
