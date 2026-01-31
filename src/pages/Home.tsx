import { IonPage } from "@ionic/react";
import { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import home from "../assets/home.png";
import { useAuth } from "../contexts/AuthContext";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const { isAuthenticated, isLoading } = useAuth();
  const history = useHistory();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      history.replace("/sign-in");
    }
  }, [isAuthenticated, isLoading, history]);

  if (isLoading) {
    return null;
  }

  return (
    <IonPage>
      <div className="h-full flex flex-col items-center mt-11.75 relative">
        <p className="body-01 text-center">현재 접속중인 노담러:</p>
        <p className="title-03 text-center mt-2">2,522,643명</p>
        <img src={home} className="w-67.5 h-67.5 mx-auto mt-22.5" />
      </div>
      <div>
        {isModalOpen && (
          <>
            <Modal onClose={() => setIsModalOpen(false)} />
            <div className="bg-black opacity-70 fixed top-0 left-0 h-full w-full z-10" />
          </>
        )}
      </div>
    </IonPage>
  );
}
interface ModalProps {
  onClose: () => void;
}

const Modal = ({ onClose }: ModalProps) => {
  return (
    <div className="p-6 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-40px)] rounded-xl shadow-lg flex flex-col bg-gray-800 text-left z-20">
      <p className="text-gray-400 subtitle-01 ">익명의 노담러</p>
      <p className="body-01 mt-0.5">
        형은 오늘도 성공했다 ㅋㅋㅋ 담배 필 돈 모아서 낚싯대 산다
      </p>
      <button
        className="w-full bg-secondary1 rounded-lg! mt-6"
        onClick={onClose}
      >
        <p className="py-2 body-01">닫기</p>
      </button>
    </div>
  );
};
