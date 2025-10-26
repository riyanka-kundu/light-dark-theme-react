import { useTheme } from "../hooks/useTheme";

const Theme = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      style={{
        backgroundColor: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "black" : "white",
        textAlign: "center",
        padding: "60px",
      }}
    >
      <h1>Current Theme: {theme}</h1>
      <button
        onClick={toggleTheme}
        style={{
          backgroundColor: theme === "light" ? "#333" : "#fff",
          color: theme === "light" ? "#fff" : "#333",
          border: "none",
          padding: "12px 25px",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "600",
          boxShadow:
            theme === "light"
              ? "0px 4px 8px rgba(0, 0, 0, 0.2)"
              : "0px 4px 8px rgba(255, 255, 255, 0.1)",
          transition: "all 0.3s ease",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
};

export default Theme;
