"use server";
import type {
  StatisticsActivityResponse,
  StatisticsEventsResponse,
  StatisticsOverviewResponse,
  SubmissionInterval,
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

export const getStatisticsEvents = async (
  cursor?: string,
): Promise<StatisticsEventsResponse> => {
  const api = getApi();
  const query = cursor ? `?${new URLSearchParams({ cursor }).toString()}` : "";

  try {
    return await api.get<StatisticsEventsResponse>(
      `${ENDPOINTS.STATISTICS_EVENTS}${query}`,
    );
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const getStatisticsActivity = async (
  dateFrom: string,
  dateTo: string,
  interval: SubmissionInterval,
): Promise<StatisticsActivityResponse> => {
  const api = getApi();
  const query = new URLSearchParams({ dateFrom, dateTo, interval }).toString();

  try {
    return await api.get<StatisticsActivityResponse>(
      `${ENDPOINTS.STATISTICS_ACTIVITY}?${query}`,
    );
  } catch (err) {
    console.error(err);
    throw err;
  }
};
