function ThemeSwitcher({ theme, setTheme }) {

  return (

    <div className="theme-switcher">

      <button
        className={theme === "boys" ? "active-theme" : ""}
        onClick={() => setTheme("boys")}
      >
        🚀 Boys Theme
      </button>

      <button
        className={theme === "girls" ? "active-theme" : ""}
        onClick={() => setTheme("girls")}
      >
        🌸 Girls Theme
      </button>

      <button
        className={theme === "dark" ? "active-theme" : ""}
        onClick={() => setTheme("dark")}
      >
        🌙 Dark Mode
      </button>

    </div>
  );
}

export default ThemeSwitcher;