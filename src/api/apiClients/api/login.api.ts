import { apiConfig } from "../../../config/api.config";
import { AxiosApiClient } from "../axios";
import { IRequestOptions } from "../types";

class LoginApi {
  constructor(private apiClient = new AxiosApiClient()) {}

  async login(credentials: { username: string; password: string }) {
    const options: IRequestOptions = {
      method: "post",
      headers: {
        "content-type": "application/json",
      },
      data: credentials,
      baseURL: apiConfig.baseUrl,
      url: apiConfig.endpoints.Login,
    };
    return await this.apiClient.send<{ IsSuccess: boolean; ErrorMessage: string; User: object }>(options);
  }
}

export default new LoginApi();
