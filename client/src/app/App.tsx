import { App as AntdApp, ConfigProvider, theme } from "antd";
import { Outlet } from "react-router";
import { ThemeSwitcher } from "@/features/theme-switcher/ui/ThemeSwitcher";
import useTheme from "@/shared/lib/hooks/use-theme";

function App() {
  const { theme: t } = useTheme();
  return (
    <ConfigProvider
      theme={{
        algorithm: t === "light" ? theme.defaultAlgorithm : theme.darkAlgorithm,
      }}
    >
      <AntdApp style={{display: "contents"}}>
        <ThemeSwitcher />
        <Outlet />
      </AntdApp>
    </ConfigProvider>
  );
}

export default App;
