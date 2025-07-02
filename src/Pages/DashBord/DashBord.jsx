import { DashBordTopBar } from "../../Commponent/DashBord/DashBordTopBar/DashBordTopBar";
import { DashBordSideBar } from "../../Commponent/DashBord/DashBordSideBar/DashBordSideBar";
import { Outlet } from "react-router-dom";
import { useUser } from "../../Commponent/Context/Context";

export const DashBord = () => {
  const { windowSize, isOpen } = useUser();

  return (
    <div style={{ }}>
 <div style={{width: windowSize <= 768 ?   "100%" : isOpen ? "calc(100% - 220px)" : "100%"}}>
        <DashBordTopBar />
      </div>

      <div style={{ display: "flex"}}>
        <DashBordSideBar />

        <div style={{ width: windowSize <= 768 ?   "100%" : isOpen ? "calc(100% - 220px)" : "100%" }}>
          <Outlet />
        </div>
      </div>
     

    </div>
  );
};
