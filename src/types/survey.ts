/**
 * Q1. 금연 이유
 */
export enum QuitReason {
  HEALTH = "HEALTH",
  FAMILY = "FAMILY",
  FITNESS = "FITNESS",
  MONEY = "MONEY",
  ETC = "ETC",
}

/**
 * Q2. 금연 시점
 */
export enum QuitWillPeriod {
  WITHIN_1W = "WITHIN_1W",
  FROM_1W_TO_1M = "FROM_1W_TO_1M",
  FROM_1M_TO_3M = "FROM_1M_TO_3M",
  FROM_3M_TO_6M = "FROM_3M_TO_6M",
  OVER_6M = "OVER_6M",
}

/**
 * Q3. 흡연 형태
 */
export enum SmokingType {
  CIGARETTE = "CIGARETTE",
  LIQUID = "LIQUID",
  STEAM = "STEAM",
  CIGAR = "CIGAR",
  DEPENDS = "DEPENDS",
}

/**
 * Q4. 총 흡연 기간
 */
export enum TotalSmokingPeriod {
  UNDER_3M = "UNDER_3M",
  FROM_3M_TO_6M = "FROM_3M_TO_6M",
  FROM_6M_TO_1Y = "FROM_6M_TO_1Y",
  FROM_1Y_TO_3Y = "FROM_1Y_TO_3Y",
  OVER_3Y = "OVER_3Y",
}

/**
 * Q5. 하루 평균 흡연량
 */
export enum DailySmokingAmount {
  AMT_1_5 = "AMT_1_5",
  AMT_6_10 = "AMT_6_10",
  AMT_11_15 = "AMT_11_15",
  OVER_16 = "OVER_16",
  UNKNOWN = "UNKNOWN",
}

/**
 * Q6. 하루 흡연 횟수
 */
export enum DailySmokingFrequency {
  FREQ_1_5 = "FREQ_1_5",
  FREQ_6_10 = "FREQ_6_10",
  FREQ_10_20 = "FREQ_10_20",
  OVER_20 = "OVER_20",
  UNKNOWN = "UNKNOWN",
}

// Option arrays with label
export const QUIT_REASON_OPTIONS = {
  title: "금연을 하려는 이유가 무엇인가요?",
  items: [
    { key: QuitReason.HEALTH, label: "내 건강" },
    { key: QuitReason.FAMILY, label: "내 가족" },
    { key: QuitReason.FITNESS, label: "더 나은 체력" },
    { key: QuitReason.MONEY, label: "돈 절약" },
    { key: QuitReason.ETC, label: "직접 입력" },
  ],
};

export const QUIT_WILL_PERIOD_OPTIONS = {
  title: "언제 금연을 시작하셨나요?",
  items: [
    { key: QuitWillPeriod.WITHIN_1W, label: "1주일 내" },
    {
      key: QuitWillPeriod.FROM_1W_TO_1M,
      label: "1주일 이상 1개월 미만",
    },
    {
      key: QuitWillPeriod.FROM_1M_TO_3M,
      label: "1개월 이상 3개월 미만",
    },
    {
      key: QuitWillPeriod.FROM_3M_TO_6M,
      label: "3개월 이상 6개월 미만",
    },
    { key: QuitWillPeriod.OVER_6M, label: "6개월 이상" },
  ],
};

export const SMOKING_TYPE_OPTIONS = {
  title: "주로 어떤 형태의 담배를 피우시나요?",
  items: [
    { key: SmokingType.CIGARETTE, label: "연초" },
    { key: SmokingType.LIQUID, label: "액상" },
    { key: SmokingType.STEAM, label: "스팀" },
    { key: SmokingType.CIGAR, label: "시가" },
    { key: SmokingType.DEPENDS, label: "상황에 따라 다름" },
  ],
};

export const TOTAL_SMOKING_PERIOD_OPTIONS = {
  title: "총 흡연 기간은 얼마나 되시나요?",
  items: [
    { key: TotalSmokingPeriod.UNDER_3M, label: "3개월 미만" },
    {
      key: TotalSmokingPeriod.FROM_3M_TO_6M,
      label: "3개월 이상 6개월 미만",
    },
    {
      key: TotalSmokingPeriod.FROM_6M_TO_1Y,
      label: "6개월 이상 1년 미만",
    },
    {
      key: TotalSmokingPeriod.FROM_1Y_TO_3Y,
      label: "1년 이상 3년 미만",
    },
    { key: TotalSmokingPeriod.OVER_3Y, label: "3년 이상" },
  ],
};

export const DAILY_SMOKING_AMOUNT_OPTIONS = {
  title: "하루 평균 흡연량은 어느 정도인가요?",
  items: [
    { key: DailySmokingAmount.AMT_1_5, label: "1-5개비" },
    { key: DailySmokingAmount.AMT_6_10, label: "6-10개비" },
    { key: DailySmokingAmount.AMT_11_15, label: "11-15개비" },
    { key: DailySmokingAmount.OVER_16, label: "16개비 이상" },
    { key: DailySmokingAmount.UNKNOWN, label: "잘 모르겠다" },
  ],
};

export const DAILY_SMOKING_FREQUENCY_OPTIONS = {
  title: "하루에 몇번 흡연하시나요?",
  items: [
    { key: DailySmokingFrequency.FREQ_1_5, label: "1-5회" },
    { key: DailySmokingFrequency.FREQ_6_10, label: "6-10회" },
    { key: DailySmokingFrequency.FREQ_10_20, label: "10-20회" },
    { key: DailySmokingFrequency.OVER_20, label: "20회 이상" },
    { key: DailySmokingFrequency.UNKNOWN, label: "잘 모르겠다" },
  ],
};

export const SURVEY_QUESTIONS: {
  title: string;
  items: { key: string; label: string }[];
}[] = [
  QUIT_REASON_OPTIONS,
  QUIT_WILL_PERIOD_OPTIONS,
  SMOKING_TYPE_OPTIONS,
  TOTAL_SMOKING_PERIOD_OPTIONS,
  DAILY_SMOKING_AMOUNT_OPTIONS,
  DAILY_SMOKING_FREQUENCY_OPTIONS,
];
