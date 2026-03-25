import { Pagination } from "antd";
import useAdsSearch from "../model/use-ads-search";

export default function AdsPagination({ total }: { total: number }) {
  const [{ page, limit }, setSearch] = useAdsSearch();

  return (
    <footer id="footer">
      <Pagination
        total={total}
        current={page}
        pageSize={limit}
        pageSizeOptions={[10, 20, 50, 100]}
        onChange={(page, size) => {
          setSearch({
            page,
            limit: size,
          });
        }}
        showSizeChanger
        responsive
      />
    </footer>
  );
}
