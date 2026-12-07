// Mirrors SubscriptionModel from GET /v1/internal-admin/subscription/get-list
// (the API spells it "occurence").
export interface SubscriptionPlan {
  subscription_id: number;
  name: string;
  amount: number;
  subscribers: number;
  occurence: string;
  is_active: boolean;
}

export interface SubscriptionListParams {
  page?: number;
  size?: number;
}

export interface SubscriptionActionPayload {
  subscription_id: number;
}

// The create form sends occurence as a number while the list returns it as
// a string, per the API docs.
export interface CreateSubscriptionPayload {
  name: string;
  amount: number;
  occurence: number;
}
