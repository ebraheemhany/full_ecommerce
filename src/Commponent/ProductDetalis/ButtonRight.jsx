import { FaChevronRight } from "react-icons/fa";

export const ButtonRight = (onclick , ondisabled) => {
  return (
    <FaChevronRight
     
      style={{
        width: "35px",
        height: "35px",
        cursor: ondisabled ? "not-allowed" : "pointer",
        float: "right",
        marginTop: "180px",
        backgroundColor: "white",
        color: "black",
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
