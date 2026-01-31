import { useHistory } from "react-router-dom";
import account from "../assets/account-outline.svg";
import home from "../assets/home-outline.svg";
import video from "../assets/video-outline.svg";

export default function BottomNav() {
  const history = useHistory();

  const goToCall = () => history.push("/call");
  const goToHome = () => history.push("/home");
  const goToMyPage = () => history.push("/my-page");

  return (
    <div className="flex justify-center gap-x-14.5 nav mb-8.5">
      <div className="flex flex-col items-center" onClick={goToCall}>
        <img src={video} className="w-9 h-9" />
        <p className="text-gray-500 text-center">노담콜</p>
      </div>
      <div className="flex flex-col items-center" onClick={goToHome}>
        <img src={home} className="w-9 h-9" />
        <p className="text-gray-500 text-center">홈</p>
      </div>
      <div className="flex flex-col items-center" onClick={goToMyPage}>
        <img src={account} className="w-9 h-9" />
        <p className="text-gray-500 text-center">마이</p>
      </div>
    </div>
  );
}
