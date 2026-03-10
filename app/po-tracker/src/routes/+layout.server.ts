import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = async ({ request }) => {
  // In a real app, extract user info from CAP's cds.User
  // For the sample, we derive it from basic auth
  const auth = request.headers.get("authorization");
  let user = "Anonymous";
  if (auth?.startsWith("Basic ")) {
    const decoded = Buffer.from(auth.slice(6), "base64").toString();
    user = decoded.split(":")[0] || "Anonymous";
  }
  return { user };
};
