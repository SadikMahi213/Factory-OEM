"use client";

import { Badge } from "@/components/ui/badge";
import type { Buyer, CommunicationLog, ProductionOrder } from "@/types";
import { STAGE_LABELS } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import {
  Globe,
  Mail,
  Phone,
  MessageSquare,
  FileText,
  Video,
  ArrowLeft,
  Calendar,
  CreditCard,
} from "lucide-react";
import Link from "next/link";

interface Props {
  buyer: Buyer;
  orders: ProductionOrder[];
  communications: CommunicationLog[];
}

const commIcons = {
  whatsapp: MessageSquare,
  email: FileText,
  meeting: Video,
};

export function BuyerDetail({ buyer, orders, communications }: Props) {
  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        href="/buyers"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Buyers
      </Link>

      {/* Buyer Header */}
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex items-start gap-5">
          <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-2xl font-bold text-white shrink-0">
            {buyer.company.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-xl font-bold text-gray-900">{buyer.company}</h1>
                <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Globe className="h-3.5 w-3.5" /> {buyer.country}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> Since {formatDate(buyer.onboardedDate)}
                  </span>
                </div>
              </div>
              <Badge variant={buyer.status === "active" ? "success" : "default"}>{buyer.status}</Badge>
            </div>
            <div className="flex items-center gap-6 mt-4 text-sm">
              <span className="flex items-center gap-1.5 text-gray-600">
                <Mail className="h-4 w-4 text-gray-400" /> {buyer.email}
              </span>
              <span className="flex items-center gap-1.5 text-gray-600">
                <Phone className="h-4 w-4 text-gray-400" /> {buyer.phone}
              </span>
              <span className="flex items-center gap-1.5 text-gray-600">
                <CreditCard className="h-4 w-4 text-gray-400" /> {buyer.paymentTerms}
              </span>
            </div>
          </div>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-5 border-t border-gray-100">
          <div>
            <p className="text-sm text-gray-400">Active Orders</p>
            <p className="text-2xl font-bold text-gray-900">{buyer.activeOrders}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Total Orders</p>
            <p className="text-2xl font-bold text-gray-900">{buyer.totalOrders}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Total Revenue</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(buyer.totalRevenue)}</p>
          </div>
        </div>
      </div>

      {/* Orders & Communication */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Orders */}
        <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="text-base font-semibold text-gray-900">Order History</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {orders.map((order) => (
              <div key={order.id} className="px-5 py-3.5 flex items-center justify-between hover:bg-gray-50/50">
                <div>
                  <p className="text-sm font-medium text-gray-900">{order.orderNumber}</p>
                  <p className="text-xs text-gray-400">{order.productType} · {order.quantity.toLocaleString()} units</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{formatCurrency(order.totalValue)}</p>
                  <Badge variant="info">{STAGE_LABELS[order.status]}</Badge>
                </div>
              </div>
            ))}
            {orders.length === 0 && (
              <div className="px-5 py-8 text-center text-sm text-gray-400">No orders found for this buyer.</div>
            )}
          </div>
        </div>

        {/* Communication Log */}
        <div className="rounded-xl border border-gray-200 bg-white">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="text-base font-semibold text-gray-900">Communication Log</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {communications.map((log) => {
              const Icon = commIcons[log.type];
              return (
                <div key={log.id} className="px-5 py-3.5 hover:bg-gray-50/50">
                  <div className="flex items-start gap-3">
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                      log.type === "whatsapp" ? "bg-emerald-100" : log.type === "email" ? "bg-blue-100" : "bg-purple-100"
                    }`}>
                      <Icon className={`h-4 w-4 ${
                        log.type === "whatsapp" ? "text-emerald-600" : log.type === "email" ? "text-blue-600" : "text-purple-600"
                      }`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{log.subject}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{log.summary}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] text-gray-400">{log.from}</span>
                        <span className="text-[11px] text-gray-300">·</span>
                        <span className="text-[11px] text-gray-400">{formatDate(log.date)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {communications.length === 0 && (
              <div className="px-5 py-8 text-center text-sm text-gray-400">No communications logged.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
