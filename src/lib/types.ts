export type Money = {
  amount: number;
  currency: string;
};

export type SubscriptionPlanId = "monthly" | "annual" | "triannual";

export type SubscriptionPlan = {
  plan: SubscriptionPlanId;
  label: string;
  duration_months: number;
  price_total: Money;
  price_monthly_equivalent: Money;
  included_with_device: boolean;
};

export type Product = {
  id: string;
  slug: string;
  handle: string;
  name: string;
  tagline: string;
  price: Money;
  subscription_required: boolean;
  subscription_plans: SubscriptionPlan[];
  battery_range: {
    typical_days: [number, number];
    notes: string;
  };
  network_type: string;
  countries_supported: {
    activation_countries: string[];
    roaming_countries: string[];
    notes: string;
  };
  size: {
    mm: { w: number; h: number; d: number };
    weight_g: number;
  };
  use_cases: string[];
  images: Array<{
    src: string;
    alt: string;
    width: number;
    height: number;
  }>;
  highlights: string[];
  limitations: string[];
};

export type Subscription = {
  plan: SubscriptionPlanId;
  renewal_date: string;
  status: "active" | "paused" | "canceled";
};

export type Order = {
  id: string;
  date: string;
  items: Array<{
    product_id: string;
    name: string;
    qty: number;
    unit_price: Money;
  }>;
  total: Money;
  tracking_number: string;
  invoice_pdf_url: string;
};

export type Device = {
  id: string;
  nickname: string;
  model: string;
  last_seen: string;
  battery: number;
  status: "online" | "offline" | "low_battery";
};

export type Ticket = {
  id: string;
  subject: string;
  status: "open" | "waiting_on_customer" | "in_progress" | "resolved";
  last_update: string;
};

export type SupportArticle = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  body_mdx_path: string;
};

export type UseCase = {
  slug: string;
  title: string;
  summary: string;
  recommended_products: string[];
  body_mdx_path: string;
};
