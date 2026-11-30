// Base URL of your Django backend, e.g. https://api.technovizautomation.com/api
// Set VITE_API_BASE_URL in a .env file at the project root.
// Local testing: run the dev server with VITE_API_BASE_URL set, e.g. http://192.168.1.60:8257/api
// Without it, the live backend is used.
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://websiteBackend.pythonanywhere.com/api";

export type SafeResult<T> = [T | null, string | null];

/**
 * Generic fetch wrapper: returns [data, error] instead of throwing.
 */
async function safe<T>(
  path: string,
  options: RequestInit = {}
): Promise<SafeResult<T>> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      ...options,
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      const message =
        (data && (data.message || data.detail || JSON.stringify(data.errors))) ||
        `Request failed with status ${res.status}`;
      return [null, message];
    }

    return [data as T, null];
  } catch (err) {
    return [null, err instanceof Error ? err.message : "Network error"];
  }
}

export type RegistrationData = {
  name: string;
  email: string;
  phone: string;

  // Optional fields
  company_email?: string;
  pin_code?: string;
  company_name?: string;
};

export interface CreateOrderResponse {
  order_id: string;
  amount: number;
  key: string;
}

export interface VerifyPaymentResponse {
  success: boolean;
  message?: string;
  errors?: Record<string, string[]>;
}

/** The form details go into the Razorpay order (notes), so the backend's
 *  Razorpay webhook can save the registration even if the browser closes
 *  before verify-payment is called. */
export function createOrder(registration_data: RegistrationData) {
  return safe<CreateOrderResponse>("/create-order/", {
    method: "POST",
    body: JSON.stringify({ registration_data }),
  });
}

/** TESTING ONLY: register without Razorpay. The backend allows it only when
 *  MASTERCLASS_SKIP_PAYMENT=1 is set there; otherwise it returns 404. */
export function testRegister(registration_data: RegistrationData) {
  return safe<VerifyPaymentResponse>("/test-register/", {
    method: "POST",
    body: JSON.stringify({ registration_data }),
  });
}

export function verifyPayment(payload: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  registration_data: RegistrationData;
}) {
  return safe<VerifyPaymentResponse>("/verify-payment/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
