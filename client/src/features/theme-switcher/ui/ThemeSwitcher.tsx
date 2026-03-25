import { Switch } from "antd";
import { MoonFilled, SunOutlined } from "@ant-design/icons";
import useTheme from "@/shared/lib/hooks/use-theme";
import useToken from "antd/es/theme/useToken";
import "./ThemeSwitcher.css";

export function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  const [, token] = useToken();
  return (
    <div
      id="theme-switch"
      style={{
        backgroundColor: token.colorBgContainer,
        borderColor: token.colorBorder,
        borderStyle: "solid",
        borderWidth: "1px",
        borderRadius: token.borderRadius,
      }}
    >
      {/* <Text className="text">Тема</Text> */}
      <Switch
        checked={theme === "dark"}
        onChange={toggleTheme}
        checkedChildren={<MoonFilled />}
        unCheckedChildren={<SunOutlined />}
      />
    </div>
  );
}
