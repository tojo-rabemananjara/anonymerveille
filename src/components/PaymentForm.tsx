import React, { useState, useEffect } from "react";
import {
  PaymentElement,
  Elements,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useAuth } from "../hooks/useAuth";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

interface PaymentFormProps {
  amount: number;
  items?: Array<{ name: string; price: number; quantity: number }>;
  onSuccess?: (paymentIntent: any) => void;
  onError?: (error: string) => void;
}

function CheckoutForm({ amount, items, onSuccess, onError }: PaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string>("");
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "processing" | "succeeded" | "failed"
  >("idle");
  const [paymentDetails, setPaymentDetails] = useState<any>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);
    setMessage("");
    setPaymentStatus("processing");

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/payment/success`,
      },
      redirect: "if_required", // This prevents automatic redirect
    });

    if (error) {
      setPaymentStatus("failed");
      if (error.type === "card_error" || error.type === "validation_error") {
        setMessage(error.message || "An error occurred");
        onError?.(error.message || "Payment failed");
      } else {
        setMessage("An unexpected error occurred.");
        onError?.(error.message || "An unexpected error occurred");
      }
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      setPaymentStatus("succeeded");
      setPaymentDetails(paymentIntent);
      setMessage("Payment successful! Thank you for your purchase.");
      onSuccess?.(paymentIntent);
    }

    setIsLoading(false);
  };

  const paymentElementOptions = {
    layout: "tabs" as const,
    paymentMethodOrder: ["apple_pay", "google_pay", "card"],
  };

  // Success state
  if (paymentStatus === "succeeded") {
    return (
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
        <div className="text-center">
          <div className="text-green-500 mb-4">
            <svg
              className="mx-auto h-16 w-16"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Payment Successful! 🎉
          </h2>
          <p className="text-gray-600 mb-4">
            Thank you for your purchase. Your payment has been processed
            successfully.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="font-medium text-green-800">Amount Paid:</span>
                <span className="text-green-700">
                  ${(amount / 100).toFixed(2)}
                </span>
              </div>
              {paymentDetails && (
                <>
                  <div className="flex justify-between">
                    <span className="font-medium text-green-800">
                      Payment ID:
                    </span>
                    <span className="text-green-700 text-xs">
                      {paymentDetails.id}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-green-800">Status:</span>
                    <span className="text-green-700 capitalize">
                      {paymentDetails.status}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => (window.location.href = "/")}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => window.print()}
              className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Print Receipt
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Complete Payment
        </h2>
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>Total:</span>
          <span className="text-xl font-semibold text-gray-900">
            ${(amount / 100).toFixed(2)}
          </span>
        </div>
      </div>

      {items && items.length > 0 && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-medium text-gray-900 mb-2">Order Summary</h3>
          {items.map((item, index) => (
            <div
              key={index}
              className="flex justify-between text-sm text-gray-600"
            >
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="p-4 border border-gray-200 rounded-lg">
          <PaymentElement options={paymentElementOptions} />
        </div>

        {message && (
          <div
            className={`p-3 rounded-md ${
              paymentStatus === "failed"
                ? "bg-red-50 border border-red-200"
                : (paymentStatus as string) === "succeeded"
                  ? "bg-green-50 border border-green-200"
                  : "bg-blue-50 border border-blue-200"
            }`}
          >
            <p
              className={`text-sm ${
                paymentStatus === "failed"
                  ? "text-red-600"
                  : (paymentStatus as string) === "succeeded"
                    ? "text-green-600"
                    : "text-blue-600"
              }`}
            >
              {message}
            </p>
          </div>
        )}

        <button
          disabled={
            isLoading ||
            !stripe ||
            !elements ||
            (paymentStatus as string) === "succeeded"
          }
          className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
            isLoading ||
            !stripe ||
            !elements ||
            (paymentStatus as string) === "succeeded"
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : paymentStatus === "failed"
                ? "bg-red-600 text-white hover:bg-red-700"
                : "bg-blue-600 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          }`}
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Processing Payment...
            </div>
          ) : (paymentStatus as string) === "succeeded" ? (
            "Payment Complete ✓"
          ) : paymentStatus === "failed" ? (
            "Try Again"
          ) : (
            `Pay $${(amount / 100).toFixed(2)}`
          )}
        </button>
      </form>

      <div className="mt-4 text-xs text-gray-500 text-center">
        <p>Secured by Stripe • Your payment information is encrypted</p>
        <p className="mt-1">
          💳 Test card: 4242 4242 4242 4242 | Any future date | Any 3-digit CVC
        </p>
      </div>
    </div>
  );
}

export default function PaymentForm(props: PaymentFormProps) {
  const [clientSecret, setClientSecret] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      setError("Please sign in to continue with payment");
      setLoading(false);
      return;
    }

    // Create PaymentIntent as soon as the page loads
    fetch("/api/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: props.amount,
        items: props.items,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setClientSecret(data.clientSecret);
        }
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to initialize payment");
        setLoading(false);
      });
  }, [props.amount, props.items, isAuthenticated]);

  if (loading) {
    return (
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-32 bg-gray-200 rounded mb-4"></div>
          <div className="h-12 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <svg
              className="mx-auto h-12 w-12"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Payment Error
          </h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!clientSecret) {
    return null;
  }

  const appearance = {
    theme: "stripe" as const,
    variables: {
      colorPrimary: "#2563eb",
      colorBackground: "#ffffff",
      colorText: "#1f2937",
      colorDanger: "#ef4444",
      fontFamily: "system-ui, sans-serif",
      spacingUnit: "4px",
      borderRadius: "8px",
    },
  };

  const options = {
    clientSecret,
    appearance,
  };

  return (
    <Elements options={options} stripe={stripePromise}>
      <CheckoutForm {...props} />
    </Elements>
  );
}
