const USER_AVATAR =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"%3E%3Crect width="96" height="96" rx="48" fill="%23fff"/%3E%3Ccircle cx="48" cy="36" r="17" fill="%23f97316"/%3E%3Cpath d="M20 82c4-19 17-30 28-30s24 11 28 30" fill="%2321364d"/%3E%3C/svg%3E';

export function Sidebar() {
  return (
    <aside className="bg-orange-500 p-5 text-white">
      <h1 className="mb-7 text-2xl font-black text-slate-950">Dashboard</h1>
      <img
        alt="Todo User"
        className="mx-auto h-16 w-16 rounded-full border-4 border-white bg-white object-cover shadow-md shadow-orange-700/30"
        src={USER_AVATAR}
      />
      <p className="mt-3 text-center font-black">Todo User</p>
      <p className="text-center text-xs opacity-80">todo@example.com</p>

      <nav className="mt-8 grid gap-3">
        <button className="h-12 rounded-lg bg-white px-4 text-left font-black text-orange-500">
          Dashboard
        </button>
      </nav>
    </aside>
  );
}
