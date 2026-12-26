// WhatsApp Cloud API + Gemini AI integration stub (to be connected last)
export interface WhatsAppMessagePayload {
  to: string;
  templateName: "absent_alert" | "fee_reminder" | "exam_notice" | "login_otp";
  variables: string[];
}

export async function sendWhatsAppMessageStub(payload: WhatsAppMessagePayload): Promise<{ queued: boolean }> {
  console.log("[WhatsApp Stub] Queued message:", payload);
  return { queued: true };
}
