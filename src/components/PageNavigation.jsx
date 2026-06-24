import { FaHome } from "react-icons/fa";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

function PageNavigation({ current }) {
  const navigate = useNavigate();

  const pages = ["/", "/login", "/signup", "/profile"];

  const goPrevious = () => {
    if (current > 1) {
      navigate(pages[current - 2]);
    }
  };

  const goNext = () => {
    if (current < 4) {
      navigate(pages[current]);
    }
  };

  return (
    <div className="navigation">
      <FaHome
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/")}
      />

      <IoChevronBack
        style={{ cursor: "pointer" }}
        onClick={goPrevious}
      />

      <span>{current} of 4</span>

      <IoChevronForward
        style={{ cursor: "pointer" }}
        onClick={goNext}
      />
    </div>
  );
}

export default PageNavigation;