import { IonContent, IonPage } from "@ionic/react";
import { useHistory } from "react-router-dom";
import buttonImage from "../assets/button.png";

const Call: React.FC = () => {
  const history = useHistory();

  const handleConnectClick = () => {
    history.push("/connect");
  };

  return (
    <IonPage>
      <IonContent className="ion-padding relative">
        {/* 그라데이션 Glow 원 */}
        <div
          className="absolute -top-2.25 -right-56.75
                     w-129.5 h-129.5 rounded-full
                     bg-gradient-radial blur-xl pointer-events-none"
        />
        <div
          className="absolute -bottom-[-9px] -left-39.25
                     w-129.5 h-129.5 rounded-full
                     bg-gradient-radial blur-xl pointer-events-none"
        />

        {/* 콘텐츠 */}
        <div className="relative flex flex-col items-center justify-center h-full px-5">
          <p className="title-03 text-center text-white">노담이를 눌러주세요</p>
          <p className="body-01 text-center text-gray400 mt-2">
            흡연이 생각날 땐, <br />
            노담콜로 노담에 성공해보세요
          </p>
          <button onClick={handleConnectClick}>
            <img
              src={buttonImage}
              alt="Button"
              className="mt-30 w-68.5 h-68.5"
            />
          </button>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Call;
