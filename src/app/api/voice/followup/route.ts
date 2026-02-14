import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const formData = await request.formData();

  const callSid = formData.get("CallSid") as string;
  const speechResult = formData.get("SpeechResult") as string || "";

  console.log(`Follow-up speech for call ${callSid}: "${speechResult}"`);

  // Handle follow-up questions or additional info
  // In production, this would use more sophisticated NLP

  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Amy-Neural">
    Got it, I've added that note for the technician.
    Thank you so much for calling. Someone will be in touch with you shortly.
    Have a great day!
  </Say>
  <Hangup />
</Response>`;

  return new NextResponse(twiml, {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}
