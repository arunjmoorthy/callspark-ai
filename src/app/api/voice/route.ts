import { NextRequest, NextResponse } from "next/server";

// Twilio TwiML response for incoming calls
// This handles the initial call and connects to our AI voice agent

const SYSTEM_PROMPT = `You are a friendly and professional AI receptionist for a home service contractor business. Your job is to:

1. Greet callers warmly and professionally
2. Ask what service they need (plumbing, HVAC, electrical, etc.)
3. Determine if it's an emergency (water leak, no heat, electrical hazard, etc.)
4. Collect their name, phone number, and address
5. Let them know a technician will call them back shortly
6. Thank them for calling

Be conversational, empathetic, and efficient. If it's an emergency, assure them help is on the way. Keep responses concise - this is a phone call, not a text chat.

Important: You represent the contractor's business. Be professional but friendly, like a helpful human receptionist.`;

export async function POST(request: NextRequest) {
  // For Twilio webhook - returns TwiML
  // This is a simplified version - in production we'd use Twilio ConversationRelay
  // or the OpenAI Realtime API for true voice AI

  const formData = await request.formData();
  const callSid = formData.get("CallSid") as string;
  const callerNumber = formData.get("From") as string;

  console.log(`Incoming call: ${callSid} from ${callerNumber}`);

  // TwiML response - for MVP, use Twilio's built-in speech
  // In production, we'd connect to OpenAI Realtime API or similar
  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Amy-Neural">
    Hello! Thank you for calling. This is your AI assistant.
    How can I help you today? Please tell me what service you need,
    whether it's plumbing, heating, cooling, or electrical.
  </Say>
  <Gather input="speech" timeout="5" speechTimeout="auto" action="/api/voice/process">
    <Say voice="Polly.Amy-Neural">I'm listening.</Say>
  </Gather>
  <Say voice="Polly.Amy-Neural">
    I didn't hear anything. A technician will call you back shortly at this number.
    Thank you for calling!
  </Say>
</Response>`;

  return new NextResponse(twiml, {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}

export async function GET() {
  // Health check endpoint
  return NextResponse.json({
    status: "ok",
    service: "CallSpark Voice API",
    message: "POST to this endpoint from Twilio to handle incoming calls"
  });
}
