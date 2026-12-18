import { getSession } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import ScoreboardClient from "./ScoreboardClient";

export default async function ScoreboardPage() {
  const session = await getSession();

  return (
    <>
      <Navbar teamName={session?.teamName} isAdmin={session?.isAdmin} />
      <ScoreboardClient currentTeamId={session?.teamId} />
    </>
  );
}
