import { FaChevronLeft } from "react-icons/fa";

export const ButtonLeft = (onclick , ondisabled) => {
  return (
    <FaChevronLeft
      
      style={{
        width: "35px",
        height: "35px",
        cursor: ondisabled ? "not-allowed" : "pointer",
        float: "left",
        marginTop: "180px",
        backgroundColor: "white",
        color: "black", // ← هنا بيتغير اللون عادي جدًا
        borderRadius: "50%",
        padding: "8px",
        opacity: ondisabled ? 0.5 : 1,
        pointerEvents: ondisabled ? "none" : "auto",
      }}
           onClick={onclick}
          onDisabled={ondisabled}
    />
  );
};

