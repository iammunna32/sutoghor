/**
 * Pluggable email notification adapter.
 * Uses ConsoleEmailAdapter until a live provider (Resend / Postmark / SMTP) is configured.
 */

export interface EmailMessage {
  to: string;
  subject: string;
  text: string;
  meta?: Record<string, unknown>;
}

export interface EmailAdapter {
  send(message: EmailMessage): Promise<{ delivered: boolean; provider: string }>;
}

export class ConsoleEmailAdapter implements EmailAdapter {
  async send(message: EmailMessage) {
    // Never log passwords or secrets — only order/store notification summaries
    console.info('[Suto Ghor EmailAdapter:console]', {
      to: message.to,
      subject: message.subject
    });
    return { delivered: true, provider: 'console' };
  }
}

export const emailAdapter: EmailAdapter = new ConsoleEmailAdapter();
