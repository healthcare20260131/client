import { IonPage } from "@ionic/react";
import { useState } from "react";
import step1 from "../assets/step1.png";
import step2 from "../assets/step2.png";
import step3 from "../assets/step3.png";
import step4 from "../assets/step4.png";

const STEP: { content: string[]; image: string }[] = [
  { content: ["담배 생각,", "혼자서 참기 너무 어렵죠."], image: step1 },
  {
    content: [
      "의지만으로는",
      "어느 순간 꼭 한계가 와요.",
      "그럴 땐, 참지 않아도 괜찮아요.",
    ],
    image: step2,
  },
  {
    content: [
      "담배가 피고 싶을 때,",
      "캐릭터를 눌러주시면",
      "영상통화로 바로 연결돼요.",
    ],
    image: step3,
  },
];

export default function OnBoarding() {
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const currentX = e.touches[0].clientX;
    setDragOffset(currentX - touchStart);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;

    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    const threshold = 50;

    if (diff > threshold && index < STEP.length - 1) {
      if (index < 2) setIndex(index + 1);
    } else if (diff < -threshold && index > 0) {
      setIndex(index - 1);
    }

    setTouchStart(null);
    setDragOffset(0);
  };

  return (
    <IonPage className="px-4 ">
      {index < 3 ? (
        <div className="flex flex-col justify-center h-full gap-y-5.5 items-center relative">
          <div className="overflow-hidden rounded-xl w-full">
            <div
              className="flex transition-transform duration-300 ease-out"
              style={{
                transform: `translateX(calc(-${index * 100}% + ${dragOffset}px))`,
                transitionDuration: dragOffset !== 0 ? "0ms" : "300ms",
              }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {STEP.map((step, idx) => (
                <div key={idx} className="bg-gray-800 pt-7 pb-9.5 min-w-full">
                  {step.content.map((line, lineIdx) => (
                    <p key={lineIdx} className="title-02 text-center">
                      {line}
                    </p>
                  ))}
                  <img src={step.image} className="w-67.5 h-67.5 mx-auto" />
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-x-0.5">
            {Array(3)
              .fill(0)
              .map((_, idx) => (
                <div
                  key={`indicator${idx}`}
                  className={`${index === idx ? "bg-primary1 w-6 h-1.5 rounded-xs" : "w-1.5 h-1.5 rounded-full bg-gray-500"}`}
                />
              ))}
          </div>
          {index === 2 && (
            <div className="absolute bottom-9.5 w-full">
              <button
                className="bg-primary1 w-full rounded-lg!"
                onClick={() => setIndex(3)}
              >
                <p className="py-3 body-01">다음</p>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col justify-center h-full gap-y-5.5 items-center relative">
          <p className="title-02 text-center">
            혼자 버티는 대신
            <br />
            같이 이야기하고,
            <br />
            금연에 대한 생각을 지워버려요!
          </p>
          <img src={step4} className="w-67.5 h-67.5 mx-auto" />
          <div className="w-full gap-y-2 flex flex-col">
            <button
              className="bg-primary1 w-full rounded-lg!"
              onClick={() => setIndex(3)}
            >
              <p className="py-3 body-01">다음</p>
            </button>
            <button
              className="border! border-primary1! w-full rounded-lg!"
              onClick={() => setIndex(2)}
            >
              <p className="py-3 body-01 text-primary1">뒤로가기</p>
            </button>
          </div>
        </div>
      )}
    </IonPage>
  );
}
