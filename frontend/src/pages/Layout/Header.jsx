import { NavLink, Link } from "react-router-dom";
import { useTheme } from "../../contexts/ThemeContext";

const navLinks = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "Invoice",
    path: "/invoice",
  },
  {
    title: "Data",
    path: "/data",
  },
  {
    title: "Play",
    path: "/play",
  },
];

const Header = () => {
  const { theme, font, setTheme, setFont } = useTheme();

  const toggleTheme = () => {
    const themes = ["dark", "light", "stable", "neon"];
    const currentIndex = themes.indexOf(theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(nextTheme);
  };
  const toggleFont = () => {
    const fonts = ["first", "second", "third", "last"];
    const currentIndex = fonts.indexOf(font);
    const nextFont = fonts[(currentIndex + 1) % font.length];
    setFont(nextFont);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-[#0f172a]/90">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-xl font-black text-white">
            I
          </div>

          <div>
            <h1 className="text-xl font-black">Invoice ERP</h1>

            <p className="text-xs text-zinc-500">Local Business System</p>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                }`
              }
            >
              {link.title}
            </NavLink>
          ))}

          <button
            onClick={toggleTheme}
            className="rounded-xl border border-zinc-200 bg-zinc-100 px-4 py-2 dark:border-zinc-700 dark:bg-zinc-800"
          >
            {theme === "dark"
              ? "🌙"
              : theme === "neon"
                ? "⚡"
                : theme === "stable"
                  ? "🌝"
                  : "🔆"}
          </button>
          <button
            onClick={toggleFont}
            className="rounded-xl border border-zinc-200 bg-zinc-100 px-4 py-2
             dark:border-zinc-700 dark:bg-zinc-800"
          >
            {font === "first"
              ? "📧"
              : font === "second"
                ? "😎"
                : font === "third"
                  ? "🍪"
                  : "🚃"}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
