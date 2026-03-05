import Link from "next/link";


export default function Home() {
  return (
    <div className="flex gap-2 min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <button className="bg-blue-500 px-4 py-2 rounded">
        <Link href="/aprendendousestates">aprendendo useStates </Link>
      </button>
      <button className="bg-blue-500 px-4 py-2 rounded">
        <Link href="/aprendendouseeffect">aprendendo useEffects</Link>
      </button>
      <button className="bg-blue-500 px-4 py-2 rounded">
        <Link href="/aprendendousecontext">aprendendo useContext</Link>
      </button>
      <button className="bg-blue-500 px-4 py-2 rounded">
        <Link href="/aprendendousememo">aprendendo useMemo</Link>
      </button>

    </div>
  );
}
