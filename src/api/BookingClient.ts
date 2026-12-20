import type { APIRequestContext, APIResponse } from '@playwright/test';

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string;
}

export function buildBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    firstname: 'Test',
    lastname: 'User',
    totalprice: 100,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-15' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}

/** Thin wrapper around the Restful Booker API, so steps read like the business flow. */
export class BookingClient {
  constructor(private readonly api: APIRequestContext) {}

  createToken(username: string, password: string): Promise<APIResponse> {
    return this.api.post('/auth', { data: { username, password } });
  }

  create(booking: Booking): Promise<APIResponse> {
    return this.api.post('/booking', { data: booking });
  }

  get(id: number): Promise<APIResponse> {
    return this.api.get(`/booking/${id}`);
  }

  update(id: number, booking: Booking, token?: string): Promise<APIResponse> {
    return this.api.put(`/booking/${id}`, {
      data: booking,
      headers: token ? { Cookie: `token=${token}` } : {},
    });
  }

  delete(id: number, token?: string): Promise<APIResponse> {
    return this.api.delete(`/booking/${id}`, {
      headers: token ? { Cookie: `token=${token}` } : {},
    });
  }
}
