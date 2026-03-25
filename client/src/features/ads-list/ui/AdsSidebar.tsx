import AdsFilterResest from "./AdsFilterReset";
import AdsFilter from "./AdsFilter";

export default function AdsSidebar() {
  return (
    <aside id="sidebar">
      <AdsFilter />
      <AdsFilterResest />
    </aside>
  );
}
