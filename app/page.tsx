import { Homepage } from "./homepage";
// import { About } from "./about";

export default function Home() {
  return (
    // Changed bg-zinc-50 to bg-[var(--background)] and text-[var(--foreground)]
    <main className="flex flex-col flex-1 w-full min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans">
      <Homepage />
    </main>
  );
}