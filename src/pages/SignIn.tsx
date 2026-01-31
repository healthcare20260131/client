import { useState, FormEvent, useEffect } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { IonPage, IonLoading, useIonToast } from "@ionic/react";
import { useAuth } from "../contexts/AuthContext";
import logo from "../assets/logo.png";

interface LocationState {
  from?: { pathname: string };
}

export default function SignIn() {
  const [email, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, isAuthenticated, isLoading } = useAuth();
  const history = useHistory();
  const location = useLocation<LocationState>();
  const [presentToast] = useIonToast();

  const from = location.state?.from?.pathname || "/home";

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      history.replace("/home");
    }
  }, [isAuthenticated, isLoading, history]);

  if (isLoading) {
    return (
      <IonPage>
        <IonLoading isOpen={true} message="확인 중..." />
      </IonPage>
    );
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      presentToast({
        message: "아이디와 비밀번호를 입력해주세요.",
        duration: 2000,
        color: "warning",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await login({ email: email, password });
      history.replace(from);
    } catch {
      presentToast({
        message: "로그인에 실패했습니다. 다시 시도해주세요.",
        duration: 2000,
        color: "danger",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <IonPage>
      <IonLoading isOpen={isSubmitting} message="로그인 중..." />
      <form
        onSubmit={handleSubmit}
        className="px-4 flex flex-col items-center h-full mt-18.5 ion-padding"
      >
        <img src={logo} alt="Logo" className="w-59 h-72 mx-auto mt-18.25" />
        {/* <div className="w-59 h-59 bg-red-50 rounded-full mx-auto" /> */}
        <div className="flex flex-col w-full gap-y-2 mt-4">
          <div className="w-full mt-14">
            <input
              type="text"
              value={email}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="아이디를 입력해주세요."
              className="placeholder:text-gray-400 placeholder:body-01 body-01 bg-gray-800 border-gray-500 border rounded-lg px-5 py-3 text-white w-full"
              autoComplete="username"
              disabled={isSubmitting}
            />
          </div>
          <div className="w-full">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호를 입력해주세요."
              className="placeholder:text-gray-400 placeholder:body-01 body-01 bg-gray-800 border-gray-500 border rounded-lg px-5 py-3 w-full text-white"
              autoComplete="current-password"
              disabled={isSubmitting}
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary1 py-3 text-center text-white rounded-lg! mt-11 disabled:opacity-50"
        >
          <p className="py-3 body-01">로그인</p>
        </button>
      </form>
    </IonPage>
  );
}
