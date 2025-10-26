import ThemeProvider from "../provider/ThemeProvider";
import Theme from "./Theme";

const Container = () => {
  return (
    <ThemeProvider>
      <Theme />
    </ThemeProvider>
  );
};

export default Container;
