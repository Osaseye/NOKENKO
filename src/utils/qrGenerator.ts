// QR Code generation utility for Digital Twin export

import type { QRCodeData } from '@/types';

export const generateQRData = (
  twinId: string,
  versionId: string,
  expiresInHours?: number
): QRCodeData => {
  const timestamp = new Date().toISOString();
  const expiresAt = expiresInHours
    ? new Date(Date.now() + expiresInHours * 3600000).toISOString()
    : undefined;

  return {
    twinId,
    versionId,
    timestamp,
    verificationBadge: true,
    expiresAt,
  };
};

export const encodeQRData = (data: QRCodeData): string => {
  // In production, this would generate a secure URL
  // For now, we encode as JSON string
  return btoa(JSON.stringify(data));
};

export const decodeQRData = (encoded: string): QRCodeData | null => {
  try {
    const decoded = atob(encoded);
    return JSON.parse(decoded) as QRCodeData;
  } catch (error) {
    console.error('Failed to decode QR data:', error);
    return null;
  }
};

export const isQRCodeExpired = (data: QRCodeData): boolean => {
  if (!data.expiresAt) return false;
  return new Date(data.expiresAt) < new Date();
};

export const generateShareableLink = (qrData: QRCodeData): string => {
  const encoded = encodeQRData(qrData);
  // In production, this would be your actual domain
  return `${window.location.origin}/twin/view/${encoded}`;
};
