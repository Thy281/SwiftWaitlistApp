const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

interface RequestOptions {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
}

class ApiError extends Error {
  constructor(
    public status: number,
    public message: string,
    public data?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, headers = {} } = options;

  const config: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data?.message || `Request failed with status ${response.status}`,
      data
    );
  }

  return data as T;
}

// Public endpoints
export const waitlistApi = {
  subscribe: (email: string) =>
    request<{
      message: string;
      lead: {
        id: string;
        email: string;
        status: string;
        createdAt: string;
      };
    }>("/api/waitlist", {
      method: "POST",
      body: { email },
    }),

  getPosition: async (email: string): Promise<number | null> => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/waitlist/position/${encodeURIComponent(email)}`);
      if (!response.ok) return null;
      const data = await response.json();
      return data.position;
    } catch {
      return null;
    }
  },
};

// Admin endpoints
export const adminApi = {
  setApiKey: (key: string) => {
    return {
      getStats: () =>
        request<{
          stats: {
            total: number;
            pending: number;
            accepted: number;
            rejected: number;
            nextInQueue: Array<{
              id: string;
              email: string;
              status: string;
              position: number | null;
              createdAt: string;
            }>;
          };
          limit: {
            enabled: boolean;
            max: number;
            used: number;
            remaining: number;
          };
          recentLogs: Array<{
            id: string;
            leadId: string;
            action: string;
            performedBy: string;
            createdAt: string;
          }>;
        }>("/api/admin/stats", {
          headers: { "x-api-key": key },
        }),

      getLeads: (status?: string) =>
        request<{
          stats: { total: number; pending: number; accepted: number; rejected: number };
          total: number;
          leads: Array<{
            id: string;
            email: string;
            status: string;
            position: number | null;
            acceptedAt: string | null;
            acceptedBy: string | null;
            createdAt: string;
          }>;
        }>(`/api/admin/leads${status ? `?status=${status}` : ""}`, {
          headers: { "x-api-key": key },
        }),

      getLead: (id: string) =>
        request<{
          id: string;
          email: string;
          status: string;
          position: number | null;
          acceptedAt: string | null;
          acceptedBy: string | null;
          createdAt: string;
          logs: Array<{
            id: string;
            leadId: string;
            action: string;
            performedBy: string;
            metadata: unknown;
            createdAt: string;
          }>;
        }>(`/api/admin/leads/${id}`, {
          headers: { "x-api-key": key },
        }),

      acceptLead: (id: string) =>
        request<{ success: boolean; lead: unknown }>(`/api/admin/leads/${id}/accept`, {
          method: "PATCH",
          headers: { "x-api-key": key },
        }),

      rejectLead: (id: string) =>
        request<{ success: boolean; lead: unknown }>(`/api/admin/leads/${id}/reject`, {
          method: "PATCH",
          headers: { "x-api-key": key },
        }),

      revertLead: (id: string) =>
        request<{ success: boolean; lead: unknown }>(`/api/admin/leads/${id}/revert`, {
          method: "PATCH",
          headers: { "x-api-key": key },
        }),

      acceptBatch: (count: number) =>
        request<{
          success: boolean;
          accepted: number;
          requested: number;
          limit?: { enabled: boolean; max: number; remaining: number };
          remainingSlots?: number;
        }>("/api/admin/leads/accept-batch", {
          method: "POST",
          body: { count },
          headers: { "x-api-key": key },
        }),

      getLogs: (leadId?: string) =>
        request<{
          total: number;
          logs: Array<{
            id: string;
            leadId: string;
            action: string;
            performedBy: string;
            metadata: unknown;
            createdAt: string;
          }>;
        }>(`/api/admin/logs${leadId ? `?leadId=${leadId}` : ""}`, {
          headers: { "x-api-key": key },
        }),
    };
  },
};

export { ApiError };
