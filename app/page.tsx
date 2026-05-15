export default function Home() {
  const name = process.env.NAME || "World";

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white">
          Hello <span className="text-orange-500">{name}</span>,
        </h1>
        <p className="text-xl text-zinc-400">
          meowpass + vercel integration works
        </p>
        <p className="text-sm text-zinc-600 font-mono">
          process.env.NAME = {name === "World" ? "(not set)" : `"${name}"`}
        </p>
      </div>
    </div>
  );
}
