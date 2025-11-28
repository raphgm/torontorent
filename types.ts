import React from 'react';

export enum UserRole {
  RENTER = 'RENTER',
  LANDLORD = 'LANDLORD',
  VISITOR = 'VISITOR'
}

export enum ViewState {
  HOME = 'HOME',
  RENTER_DASHBOARD = 'RENTER_DASHBOARD',
  LANDLORD_DASHBOARD = 'LANDLORD_DASHBOARD'
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  location: string;
  matchScore: number;
  competitionLevel: 'Low' | 'Medium' | 'High' | 'Very High';
  image: string;
  tags: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}

export interface StatCardProps {
  label: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: React.ReactNode;
}