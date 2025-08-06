import { Request } from "express";

export interface AuthenticatedRequest extends Request {
  user?: any; // Replace 'any' with your user type if available
}

export interface Agent {
  id: string;
  name: string;
  contactInfo: string;
  hospitalId: string;
}

export interface Hospital {
  id: string;
  name: string;
  location: string;
  contactInfo: string;
}

export interface Sample {
  id: string;
  sampleType: string;
  status: "pending" | "collected" | "delayed";
  collectionDate: Date;
  agentId: string;
}
