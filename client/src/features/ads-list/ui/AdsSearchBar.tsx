import useToken from "antd/es/theme/useToken";
import { AdsLayoutToggle } from "./AdsLayoutToggle";
import { AdsSearch } from "./AdsSearch";
import { AdsSortSelect } from "./AdsSortSelect";

export default function AdsSearchBar() {
  const [, token] = useToken();
  return (
    <div
      id="searchbar"
      style={{
        backgroundColor: token.colorBgContainer,
        borderRadius: token.borderRadius,
      }}
    >
      <AdsSearch />
      <div id="options">
        <AdsLayoutToggle />
        <AdsSortSelect />
      </div>
    </div>
  );
}
