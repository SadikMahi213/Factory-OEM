"use client";

import { useParams } from "next/navigation";
import { BuyerDetail } from "@/components/buyers/BuyerDetail";
import { buyers, productionOrders, communicationLogs } from "@/data/mock-data";

export default function BuyerDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const buyer = buyers.find((b) => b.id === id);
  const orders = productionOrders.filter((o) => o.buyerIdRef === id);
  const comms = communicationLogs[id] || [];

  if (!buyer) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-400">Buyer not found.</p>
      </div>
    );
  }

  return <BuyerDetail buyer={buyer} orders={orders} communications={comms} />;
}
