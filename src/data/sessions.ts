/** Visitor browser sessions (IP + device) for in-app notifications */

export type VisitorSession = {
  id: string;
  ip: string;
  device: string;
  userAgent: string;
  lastSeen: string;
  createdAt: string;
};

export const sessions: VisitorSession[] = [];
