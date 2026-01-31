import api from "./index";
export const SurveyApi = {
  async submitSurvey(body: Record<string, string>): Promise<void> {
    const response = await api.post("/survey", body);
    return response.data;
  },
};
