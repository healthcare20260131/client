import { useEffect, useRef, useState, useCallback } from "react";
import { useHistory } from "react-router-dom";
import { IonPage, useIonViewWillLeave } from "@ionic/react";
import { useWebRTC } from "../hooks/useWebRTC";
import connectPending from "../assets/connect-pending.png";
import report from "../assets/report.png";
import call from "../assets/call.png";

const CALL_DURATION = 3 * 60; // 3분 (초 단위)

const Connect: React.FC = () => {
  const history = useHistory();
  const {
    status,
    localStream,
    remoteStream,
    error,
    connect,
    disconnect,
    toggleAudio,
    toggleVideo,
    isAudioEnabled,
    isVideoEnabled,
  } = useWebRTC();

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const [remainingTime, setRemainingTime] = useState(CALL_DURATION);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // 타이머 시작 (remoteStream이 있을 때 = 실제 통화 연결됨)
  useEffect(() => {
    if (remoteStream) {
      timerRef.current = setInterval(() => {
        setRemainingTime((prev) => {
          if (prev <= 1) {
            // 시간 종료 시 연결 해제
            if (timerRef.current) {
              clearInterval(timerRef.current);
            }
            disconnect();
            history.goBack();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [remoteStream, disconnect, history]);

  // 시간 포맷팅 (MM:SS)
  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }, []);

  // 프로그레스 바 퍼센트 계산
  const progressPercent =
    ((CALL_DURATION - remainingTime) / CALL_DURATION) * 100;

  useEffect(() => {
    connect();
  }, [connect]);

  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  useEffect(() => {
    if (remoteVideoRef.current && remoteStream) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
  }, [remoteStream]);

  // Ionic 페이지 떠날 때 정리 (페이지 캐싱 문제 해결)
  useIonViewWillLeave(() => {
    console.log("[useIonViewWillLeave] 페이지 떠남");
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = null;
    }
    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = null;
    }
    disconnect();
  });

  const handleDisconnect = () => {
    console.log("[handleDisconnect] 호출됨");
    console.log(
      "[handleDisconnect] localVideoRef.current:",
      localVideoRef.current,
    );

    // 비디오 엘리먼트의 srcObject를 먼저 정리
    if (localVideoRef.current) {
      console.log("[handleDisconnect] localVideo srcObject 정리");
      localVideoRef.current.srcObject = null;
    }
    if (remoteVideoRef.current) {
      console.log("[handleDisconnect] remoteVideo srcObject 정리");
      remoteVideoRef.current.srcObject = null;
    }

    disconnect();
    history.goBack();
  };

  const getStatusMessage = () => {
    switch (status) {
      case "connecting":
        return "연결 중...";
      case "waiting":
        return "상대방을 기다리는 중...";
      case "connected":
        return "연결됨";
      case "disconnected":
        return "연결이 종료되었습니다";
      case "error":
        return error || "오류가 발생했습니다";
      default:
        return "";
    }
  };

  // 연결 대기 화면 (connecting 또는 waiting 상태)
  if (status === "connecting" || status === "waiting") {
    return (
      <IonPage>
        <div className="h-full bg-black flex flex-col items-center justify-between py-16">
          {/* 상단 텍스트 */}
          <div className="mt-16">
            <h1 className="text-white text-2xl font-bold">노담콜 연결중...</h1>
          </div>

          {/* 마스코트 이미지 */}
          <div className="flex-1 flex items-center justify-center">
            <img
              src={connectPending}
              alt="노담콜 마스코트"
              className="w-64 h-64 object-contain"
            />
          </div>

          {/* 취소 버튼 */}
          <button
            onClick={handleDisconnect}
            className="w-20 h-20 rounded-full! bg-primary1 flex items-center justify-center mb-8"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-8 h-8 text-white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </IonPage>
    );
  }

  // 연결 완료 후 화면
  return (
    <IonPage>
      <div className="relative h-full flex flex-col">
        {/* 타이머 UI */}
        <div className="absolute top-4 left-0 right-0 z-10 flex flex-col items-center px-4 bg-black opacity-20">
          {/* 프로그레스 바 */}
          <div className="w-full h-2 bg-gray600 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary1 rounded-full transition-all duration-1000"
              style={{ width: `${100 - progressPercent}%` }}
            />
          </div>
          {/* 남은 시간 */}
          <p className="mt-3 text-white text-2xl font-bold">
            {formatTime(remainingTime)}
          </p>
        </div>
        {/* Remote Video */}
        <div className="flex-1 bg-gray800 rounded-2xl overflow-hidden relative">
          {remoteStream ? (
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-black">
              <p className="text-gray400">{getStatusMessage()}</p>
            </div>
          )}

          {/* Local Video (PIP) */}
          {localStream && (
            <div className="absolute top-17.5 left-4 w-28 h-40 bg-gray700 rounded-xl overflow-hidden shadow-lg">
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover video-mirror"
              />
            </div>
          )}
          {/* 신고 버튼 */}
          <div className=" absolute top-17.5 right-4 w-12.5 h-12.5 rounded-full bg-white flex items-center justify-center">
            <img src={report} className="w-5 h-7" />
          </div>
        </div>

        <button className="rounded-full! bg-primary1 flex items-center justify-center mx-auto mt-8 mb-4 w-20 h-20 absolute bottom-5.5 left-1/2 -translate-x-1/2">
          <img src={call} className="w-10.5 h-10.5" />
        </button>
      </div>
    </IonPage>
  );
};

export default Connect;
