import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { auth } from "@/integrations/firebase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    // wait for auth initialization
    await auth.authStateReady();
    if (!auth.currentUser || auth.currentUser.email !== "editor@lisan.com") {
      if (auth.currentUser) await auth.signOut();
      throw redirect({ to: "/auth" });
    }
    return { user: auth.currentUser };
  },
  component: () => <Outlet />,
});
