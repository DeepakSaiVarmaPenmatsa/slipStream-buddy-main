import React from "react";

interface PayButtonProps {
  slipId: string;
  amount: number;
}

const PayButton: React.FC<PayButtonProps> = ({ slipId, amount }) => {
  const handlePayment = async () => {
    // 1. Call backend to create order
    const res = await fetch("http://localhost:4000/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount, currency: "INR", receipt: slipId }),
    });
    const order = await res.json();

    // 2. Open Razorpay checkout
    const options = {
      key: "YOUR_KEY_ID", // Replace with Razorpay Key ID
      amount: order.amount,
      currency: order.currency,
      name: "SlipManager",
      description: "Payment for slip",
      order_id: order.id,
      handler: async (response: any) => {
        // 3. Verify payment
        const verifyRes = await fetch("http://localhost:4000/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response),
        });
        const result = await verifyRes.json();
        if (result.success) alert("Payment Successful!");
        else alert("Payment Failed!");
      },
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  return (
    <button
      onClick={handlePayment}
      className="bg-green-500 text-white px-4 py-2 rounded"
    >
      Pay ₹{amount}
    </button>
  );
};

export default PayButton;

