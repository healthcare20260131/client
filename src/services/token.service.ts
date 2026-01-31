import { Preferences } from "@capacitor/preferences";

const ACCESS_TOKEN_KEY = "access_token";

export const TokenService = {
  async getAccessToken(): Promise<string | null> {
    const { value } = await Preferences.get({ key: ACCESS_TOKEN_KEY });
    return value;
  },

  async setAccessToken(token: string): Promise<void> {
    await Preferences.set({ key: ACCESS_TOKEN_KEY, value: token });
  },

  async setTokens(accessToken: string): Promise<void> {
    await Preferences.set({ key: ACCESS_TOKEN_KEY, value: accessToken });
  },

  async clearTokens(): Promise<void> {
    await Preferences.remove({ key: ACCESS_TOKEN_KEY });
  },

  async hasTokens(): Promise<boolean> {
    const accessToken = await this.getAccessToken();
    return accessToken !== null;
  },
};
