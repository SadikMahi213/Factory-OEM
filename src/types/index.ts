// ============================================================
// Factory OMS v2 — Core Type Definitions
// ============================================================

export type OrderStatus =
  | "order_confirmed"
  | "fabric_sourcing"
  | "cutting"
  | "printing"
  | "sewing"
  | "qc_inspection"
  | "packing"
  | "shipment_ready";

export const PRODUCTION_STAGES: OrderStatus[] = [
  "order_confirmed",
  "fabric_sourcing",
  "cutting",
  "printing",
  "sewing",
  "qc_inspection",
  "packing",
  "shipment_ready",
];

export const STAGE_LABELS: Record<OrderStatus, string> = {
  order_confirmed: "Order Confirmed",
  fabric_sourcing: "Fabric Sourcing",
  cutting: "Cutting",
  printing: "Printing / Sublimation",
  sewing: "Sewing",
  qc_inspection: "QC Inspection",
  packing: "Packing",
  shipment_ready: "Shipment Ready",
};

export type RiskLevel = "low" | "medium" | "high";

export type SampleType = "proto" | "fit" | "pp";

export const SAMPLE_TYPE_LABELS: Record<SampleType, string> = {
  proto: "Proto Sample",
  fit: "Fit Sample",
  pp: "PP Sample",
};

export type SampleStatus = "pending" | "approved" | "rejected" | "revision";

export type Incoterm = "FOB" | "CIF" | "EXW";

export type ShipmentStatus =
  | "documentation"
  | "container_loading"
  | "departed"
  | "in_transit"
  | "arrived"
  | "cleared";

// ----- Factories -----
export interface Factory {
  id: string;
  name: string;
  location: string;
  country: string;
  capacity: number; // monthly units
  efficiency: number; // percentage
}

// ----- Buyers -----
export interface Buyer {
  id: string;
  company: string;
  country: string;
  contactName: string;
  email: string;
  phone: string;
  totalOrders: number;
  activeOrders: number;
  totalRevenue: number;
  paymentTerms: string;
  status: "active" | "inactive";
  onboardedDate: string;
}

export interface CommunicationLog {
  id: string;
  type: "whatsapp" | "email" | "meeting";
  date: string;
  subject: string;
  summary: string;
  from: string;
}

// ----- Samples -----
export interface SampleOrder {
  id: string;
  orderId: string;
  sampleType: SampleType;
  status: SampleStatus;
  requestDate: string;
  approvalDate?: string;
  comments?: string;
  files?: string[];
}

// ----- Production Orders -----
export interface ProductionOrder {
  id: string;
  orderNumber: string;
  buyerId: string;
  buyerName: string;
  productType: string;
  quantity: number;
  unitPrice: number;
  totalValue: number;
  status: OrderStatus;
  stageProgress: number; // 0–100
  currentStage: OrderStatus;
  bottleneck?: string;
  dailyOutput: number;
  targetOutput: number;
  startDate: string;
  deliveryDate: string;
  riskLevel: RiskLevel;
  riskScore: number; // 0–100
  delayPredictionDays?: number;
  delayReasons?: string[];
  merchandiserId: string;
  merchandiserName: string;
  buyerIdRef: string;
  sampleRequired: boolean;
  sampleStatus?: SampleStatus;
  bulkUnlocked: boolean;
  incoterm: Incoterm;
  destinationPort: string;
  shipmentStatus?: ShipmentStatus;
  notes?: string;
}

// ----- Delay Risk -----
export interface DelayAlert {
  id: string;
  orderId: string;
  orderNumber: string;
  riskLevel: RiskLevel;
  riskScore: number;
  predictedDelayDays: number;
  stage: OrderStatus;
  reason: string;
  flaggedAt: string;
  resolved: boolean;
}

// ----- Merchandisers -----
export interface Merchandiser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  assignedOrders: number;
  overdueTasks: number;
  completedTasks: number;
  workload: number; // 0–100 percentage
  specialties: string[];
}

export interface Task {
  id: string;
  orderId: string;
  title: string;
  description: string;
  dueDate: string;
  status: "pending" | "in_progress" | "completed" | "overdue";
  assignedTo: string;
  createdAt: string;
}

// ----- Shipments -----
export interface Shipment {
  id: string;
  orderId: string;
  orderNumber: string;
  buyerName: string;
  containerRef: string;
  incoterm: Incoterm;
  status: ShipmentStatus;
  originPort: string;
  destinationPort: string;
  etd: string; // estimated time of departure
  eta: string; // estimated time of arrival
  carrier: string;
  trackingEvents: TrackingEvent[];
  documents: ShipmentDocument[];
}

export interface TrackingEvent {
  date: string;
  location: string;
  status: string;
  description: string;
}

export interface ShipmentDocument {
  id: string;
  type: "invoice" | "packing_list" | "bill_of_lading" | "certificate";
  title: string;
  status: "draft" | "generated" | "sent";
  generatedAt?: string;
}

// ----- Dashboard -----
export interface DashboardMetrics {
  activeOrders: number;
  onTrackOrders: number;
  delayRiskOrders: number;
  monthlyRevenue: number;
  totalBuyers: number;
  productionEfficiency: number;
  revenueTrend: number;
  efficiencyTrend: number;
  revenueHistory: { month: string; revenue: number }[];
  ordersByStage: { stage: string; count: number }[];
}
