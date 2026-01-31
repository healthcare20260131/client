import { IonPage } from "@ionic/react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import home from "../assets/home.png";

interface CallRecord {
  id: string;
  duration: string;
  mood: string;
  moodColor: string;
  date: string;
}

const mockCallHistory: CallRecord[] = [
  {
    id: "1",
    duration: "02분 52초",
    mood: "많이 진정됐어요.",
    moodColor: "text-gray400",
    date: "2026.01.31",
  },
  {
    id: "2",
    duration: "03분 00초",
    mood: "조금 나아졌어요",
    moodColor: "text-primary2",
    date: "2026.01.31",
  },
  {
    id: "3",
    duration: "03분 00초",
    mood: "비슷해요",
    moodColor: "text-primary1",
    date: "2026.01.28",
  },
  {
    id: "4",
    duration: "01분 54초",
    mood: "아직 힘들어요",
    moodColor: "text-primary1",
    date: "2026.01.24",
  },
  {
    id: "5",
    duration: "02분 56초",
    mood: "비슷해요",
    moodColor: "text-primary1",
    date: "2026.01.24",
  },
];

type TabType = "messages" | "calls";

export default function MyPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>("calls");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const quitDays = 47;
  const quitHours = 3;
  const quitMinutes = 27;

  const groupedCalls = mockCallHistory.reduce(
    (acc, call) => {
      if (!acc[call.date]) {
        acc[call.date] = [];
      }
      acc[call.date].push(call);
      return acc;
    },
    {} as Record<string, CallRecord[]>,
  );

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };
  return (
    <IonPage>
      <div className="h-full flex flex-col bg-[#171717] text-white overflow-y-auto pb-20">
        {/* Header Section */}
        <div className="relative px-5 pt-12 pb-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="title-02">{user?.username || "노담사랑꾼"}님,</p>
              <div className="flex items-end gap-x-1.25">
                <p className="title-02">
                  {quitDays}일 {String(quitHours).padStart(2, "0")}시간{" "}
                  {String(quitMinutes).padStart(2, "0")}분
                </p>
                <p className="body-01">동안</p>
              </div>
              <p className="body-01 text-gray-50">노담콜과 함께했어요!</p>
              <button className="mt-3 bg-secondary1 rounded-xl!">
                <p className="subtitle-02 text-white! py-2.5 px-8 ">
                  다시 시작하기
                </p>
              </button>
            </div>

            {/* Character Image */}
            <div className="w-32 h-32 relative">
              <div className="absolute inset-0 bg-gradient-radial opacity-80 rounded-full" />
              <img
                src={home}
                alt="character"
                className="w-full h-full object-contain relative z-10"
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-5 mt-4 flex-1">
          {activeTab === "calls" ? (
            <div className="space-y-4">
              {Object.entries(groupedCalls).map(([date, calls]) => (
                <div key={date}>
                  <p className="subtitle-01 text-gray500 mb-2">{date}</p>
                  <div className="space-y-2">
                    {calls.map((call) => (
                      <div key={call.id}>
                        <button
                          className="w-full bg-gray800 rounded-xl! flex items-center justify-between py-3.5! px-5! border! border-gray-700!"
                          onClick={() => toggleExpand(call.id)}
                        >
                          <p className="body-01 text-white ">{call.duration}</p>
                          <div className="flex items-center gap-2">
                            <p className={`body-01 ${call.moodColor}`}>
                              {call.mood}
                            </p>
                            <svg
                              className={`w-5 h-5 text-gray400 transition-transform ${expandedId === call.id ? "rotate-180" : ""}`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          </div>
                        </button>
                        {expandedId === call.id && (
                          <div className="bg-gray700 rounded-b-xl p-4 -mt-2 pt-6">
                            <p className="subtitle-02 text-gray300">
                              통화 상세 내용이 여기에 표시됩니다.
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-40">
              <p className="body-01 text-gray500">받은 메세지가 없습니다.</p>
            </div>
          )}
        </div>
      </div>
    </IonPage>
  );
}
