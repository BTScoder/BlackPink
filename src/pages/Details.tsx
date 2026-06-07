import MobileDetails from "../components/MobileDetails";
import DesktopDetails from "../components/DesktopDetails";
import { useMediaQuery } from "react-responsive";
function Details() {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  return <>{isMobile ? <MobileDetails /> : <DesktopDetails />}</>;
}

export default Details;
