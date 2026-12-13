import type {
  StatisticsEventsResponse,
  StatisticsOverviewResponse,
} from "@interfaces/statistics/types";
import { getApi } from "@libs/ApiService";
import { ENDPOINTS } from "@static/endpoints";

export const getStatisticsOverviewApi =
  async (): Promise<StatisticsOverviewResponse> => {
    const api = getApi();

    try {
      return await api.get<StatisticsOverviewResponse>(
        ENDPOINTS.STATISTICS_OVERVIEW,
      );
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

export const getStatisticsEvents =
  async (): Promise<StatisticsEventsResponse> => {
    const api = getApi();

    try {
      return await api.get<StatisticsEventsResponse>(
        ENDPOINTS.STATISTICS_EVENTS,
      );
    } catch (err) {
      console.error(err);
      throw err;
    }
  };
