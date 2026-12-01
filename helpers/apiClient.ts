/**
 * Thin client around Playwright's `APIRequestContext`.
 *
 * Tests should describe behaviour, not repeat headers and status handling.
 * Keeping requests here also means a change of endpoint base is one edit.
 */
export class ApiClient {
  private readonly request: import('@playwright/test').APIRequestContext;
  private readonly baseUrl: string;

  constructor(request: import('@playwright/test').APIRequestContext, baseUrl: string) {
    this.request = request;
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  async get<T>(path: string): Promise<{ status: number; body: T }> {
    const response = await this.request.get(`${this.baseUrl}${path}`);
    const status = response.status();
    const body = (await response.json()) as T;

    return { status, body };
  }

  async post<T>(path: string, data: unknown): Promise<{ status: number; body: T }> {
    const response = await this.request.post(`${this.baseUrl}${path}`, { data });
    const status = response.status();
    const body = (await response.json()) as T;

    return { status, body };
  }
}
