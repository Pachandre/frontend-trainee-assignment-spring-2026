import { Button } from "antd";
import { useLocation, useNavigate } from "react-router";
import "./AdReturnButton.css";

export default function AdReturnButton() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { search?: string };

  const goBack = () => {
    if (state?.search) {
      navigate(`/ads${state.search}`);
    } else {
      navigate("/ads");
    }
  };
  return (
    <Button type="link" id="ad-return-button" onClick={goBack}>
      Назад к объявлениям
    </Button>
  );
}
