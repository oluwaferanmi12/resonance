import { apiClient } from "@/lib/axios";
import {
  CreateSubscriptionPayload,
  SubscriptionActionPayload,
  SubscriptionListParams,
  SubscriptionPlan,
} from "../types/subscription.type";

export const getSubscriptions = async (
  params: SubscriptionListParams,
): Promise<SubscriptionPlan[]> => {
  const result = await apiClient.get("/internal-admin/subscription/get-list", {
    params,
  });
  return result.data;
};

export const createSubscription = async (
  payload: CreateSubscriptionPayload,
) => {
  const result = await apiClient.post(
    "/internal-admin/subscription/create",
    payload,
  );
  return result.data;
};

export const suspendSubscription = async (
  payload: SubscriptionActionPayload,
) => {
  const result = await apiClient.post(
    "/internal-admin/subscription/suspend",
    payload,
  );
  return result.data;
};

export const reactivateSubscription = async (
  payload: SubscriptionActionPayload,
) => {
  const result = await apiClient.post(
    "/internal-admin/subscription/reactivate",
    payload,
  );
  return result.data;
};
