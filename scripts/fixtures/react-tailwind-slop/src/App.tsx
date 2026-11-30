export function App() {
  return (
    <main>
      <div className="h-screen bg-gradient-to-r from-indigo-500 to-pink-500">
        <h1 className="bg-clip-text text-transparent tracking-[-0.05em]">
          Elevate your workflow effortlessly
        </h1>
        <button className="transition-all animate-pulse">Get started</button>
        <div className="grid grid-cols-3 backdrop-blur">
          <div>Card 1</div>
          <div>Card 2</div>
          <div>Card 3</div>
        </div>
      </div>
    </main>
  );
}
