import { Outlet } from "react-router-dom";
import { useTheme } from "../../contexts/ThemeContext";

import Header from "./Header";
import Footer from "./Footer";

const Layout = () => {
  const { theme } = useTheme();

  return (
    <div className={theme}>
      <div className="min-h-screen bg-zinc-100 text-zinc-900 dark:bg-[#0f172a] dark:text-white transition-all duration-300">
        <Header />

        <main className="min-h-[calc(100vh-140px)] px-4 py-6 md:px-8">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Layout;
