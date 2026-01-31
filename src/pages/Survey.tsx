import { IonPage } from "@ionic/react";
import { useState } from "react";
import { useHistory } from "react-router-dom";
import { SURVEY_QUESTIONS } from "../types/survey";
import { SurveyApi } from "../api/survey.api";

export default function Survey() {
  const history = useHistory();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<{ [key: number]: string }>({});
  const handleSubmit = async () => {
    await SurveyApi.submitSurvey({
      quitReason: "HEALTH",
      quitReasonEtc: "냄새가 심해서",
      quitWillPeriod: "WITHIN_1W",
      smokingType: "CIGARETTE",
      totalSmokingPeriod: "FROM_1Y_TO_3Y",
      dailySmokingAmount: "AMT_6_10",
      dailySmokingFrequency: "FREQ_10_20",
    }).then(() => {
      history.replace("/home");
    });
  };
  return (
    <IonPage className="px-4">
      <div className="h-full relative">
        <div className="mt-6">
          <div className="flex">
            <div
              className={`w-1/6 h-2 rounded-l-xl ${step < 1 ? "bg-gray500" : "bg-primary1"}`}
            />

            <div
              className={`w-1/6 h-2 ${step < 2 ? "bg-gray-500" : "bg-primary1"}`}
            />

            <div
              className={`w-1/6 h-2 ${step < 3 ? "bg-gray-500" : "bg-primary1"}`}
            />

            <div
              className={`w-1/6 h-2 ${step < 4 ? "bg-gray-500" : "bg-primary1"}`}
            />

            <div
              className={`w-1/6 h-2 ${step < 5 ? "bg-gray-500" : "bg-primary1"}`}
            />
            <div
              className={`w-1/6 h-2 rounded-r-xl ${step < 6 ? "bg-gray-500" : "bg-primary1"}`}
            />
          </div>
          <p className="subtitle-01 text-gray-500 text-right mt-2">{step}/6</p>
        </div>
        <div className="mt-16">
          <p className="title-02">{SURVEY_QUESTIONS[step - 1].title}</p>
          <div className="mt-12 flex flex-col gap-y-2">
            {SURVEY_QUESTIONS[step - 1].items.map((option, idx) => (
              <button
                key={idx}
                className={`w-full  rounded-[88px]! ${form[step] === option.key ? "bg-primary2 text-gray-800" : "border! border-gray-50!"}`}
                onClick={() => setForm({ ...form, [step]: option.key })}
              >
                <p className="py-3 body-02 text-gray-50">{option.label}</p>
              </button>
            ))}
          </div>
        </div>
        <div className="absolute bottom-9.5 w-full">
          <button
            className={`w-full rounded-lg! ${!form[step] ? "bg-gray-300" : "bg-primary1 "}`}
            disabled={!form[step]}
            onClick={() => {
              if (step === 6) {
                handleSubmit();
              } else {
                setStep(step + 1);
              }
            }}
          >
            <p className="py-3 body-01">다음</p>
          </button>
        </div>
      </div>
    </IonPage>
  );
}
