"use client";

import { Badge } from "@/components/ui/badge";
import type { Buyer } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { ArrowUpRight, Globe, Mail, Phone } from "lucide-react";
import Link from "next/link";

interface Props {
  buyers: Buyer[];
}

export function BuyerTable({ buyers }: Props) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white">
      <div className="px-5 py-4 border-b border-gray-100">
        <h3 className="text-base font-semibold text-gray-900">All Buyers</h3>
        <p className="text-sm text-gray-400">{buyers.length} registered buyers</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Company</th>
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Country</th>
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Contact</th>
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Orders</th>
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Revenue</th>
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Status</th>
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Terms</th>
              <th className="w-10 px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {buyers.map((buyer) => (
              <tr key={buyer.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="px-5 py-4">
                  <Link href={`/buyers/${buyer.id}`} className="font-semibold text-gray-900 hover:text-indigo-600 transition-colors">
                    {buyer.company}
                  </Link>
                </td>
                <td className="px-5 py-4">
                  <span className="flex items-center gap-1.5 text-gray-600">
                    <Globe className="h-3.5 w-3.5 text-gray-400" />
                    {buyer.country}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div>
                    <p className="text-gray-900 font-medium">{buyer.contactName}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                      <span className="flex items-center gap-0.5"><Mail className="h-3 w-3" /> {buyer.email}</span>
                      <span className="flex items-center gap-0.5"><Phone className="h-3 w-3" /> {buyer.phone}</span>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span className="font-medium text-gray-900">{buyer.activeOrders}</span>
                  <span className="text-gray-400"> / {buyer.totalOrders}</span>
                </td>
                <td className="px-5 py-4 font-medium text-gray-900 tabular-nums">
                  {formatCurrency(buyer.totalRevenue)}
                </td>
                <td className="px-5 py-4">
                  <Badge variant={buyer.status === "active" ? "success" : "default"}>
                    {buyer.status}
                  </Badge>
                </td>
                <td className="px-5 py-4 text-gray-600">{buyer.paymentTerms}</td>
                <td className="px-5 py-4">
                  <Link
                    href={`/buyers/${buyer.id}`}
                    className="text-gray-400 hover:text-indigo-600 transition-colors"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
