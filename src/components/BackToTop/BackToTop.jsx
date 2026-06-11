import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => {
      setVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", toggle);

    return () =>
      window.removeEventListener("scroll", toggle);
  }, []);

  return (
    visible && (
      <button
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
        className="
        fixed
        bottom-8
        right-8
        bg-blue-600
        text-white
        p-4
        rounded-full
        shadow-xl
        z-50
        hover:scale-110
        transition
        "
      >
        <FaArrowUp />
      </button>
    )
  );
};

export default BackToTop;