import { useMutation, useQuery } from "@tanstack/react-query";
import {
  createSubscription,
  getSubscriptions,
  reactivateSubscription,
  suspendSubscription,
} from "../services/subscription.service";
import {
  CreateSubscriptionPayload,
  SubscriptionActionPayload,
  SubscriptionListParams,
} from "../types/subscription.type";

export const SUBSCRIPTIONS_QUERY_KEY = "subscriptions";

export const useSubscriptions = (params: SubscriptionListParams) => {
  return useQuery({
    queryKey: [SUBSCRIPTIONS_QUERY_KEY, params],
    queryFn: () => getSubscriptions(params),
  });
};

export const useCreateSubscription = (
  sc: () => void,
  ec?: (err: unknown) => void,
) => {
  return useMutation({
    mutationFn: (payload: CreateSubscriptionPayload) =>
      createSubscription(payload),
    onSuccess: sc,
    onError: ec,
  });
};

export const useSuspendSubscription = (
  sc: () => void,
  ec?: (err: unknown) => void,
) => {
  return useMutation({
    mutationFn: (payload: SubscriptionActionPayload) =>
      suspendSubscription(payload),
    onSuccess: sc,
    onError: ec,
  });
};

export const useReactivateSubscription = (
  sc: () => void,
  ec?: (err: unknown) => void,
) => {
  return useMutation({
    mutationFn: (payload: SubscriptionActionPayload) =>
      reactivateSubscription(payload),
    onSuccess: sc,
    onError: ec,
  });
};
