import { NextRequest, NextResponse } from "next/server";

interface CallData {
  callSid: string;
  callerPhone: string;
  speechResult: string;
  timestamp: string;
  urgency: "high" | "medium" | "low";
  service: string;
}

// Simple urgency detection based on keywords
function detectUrgency(text: string): "high" | "medium" | "low" {
  const lowercaseText = text.toLowerCase();

  const emergencyKeywords = [
    "emergency", "urgent", "flooding", "flood", "burst", "leak", "leaking",
    "no heat", "no hot water", "frozen", "fire", "smoke", "sparking",
    "electrical fire", "gas smell", "carbon monoxide", "co detector",
    "sewage", "backup", "broken", "immediate", "asap", "right away",
    "dangerous", "hazard", "water damage"
  ];

  const urgentKeywords = [
    "today", "soon", "quickly", "problem", "not working", "stopped",
    "broken", "issue", "help", "need"
  ];

  if (emergencyKeywords.some(kw => lowercaseText.includes(kw))) {
    return "high";
  }

  if (urgentKeywords.some(kw => lowercaseText.includes(kw))) {
    return "medium";
  }

  return "low";
}

// Detect service type from speech
function detectService(text: string): string {
  const lowercaseText = text.toLowerCase();

  if (lowercaseText.includes("plumb") || lowercaseText.includes("water") ||
      lowercaseText.includes("pipe") || lowercaseText.includes("drain") ||
      lowercaseText.includes("toilet") || lowercaseText.includes("faucet") ||
      lowercaseText.includes("leak")) {
    return "Plumbing";
  }

  if (lowercaseText.includes("heat") || lowercaseText.includes("hvac") ||
      lowercaseText.includes("ac") || lowercaseText.includes("air condition") ||
      lowercaseText.includes("furnace") || lowercaseText.includes("cool")) {
    return "HVAC";
  }

  if (lowercaseText.includes("electric") || lowercaseText.includes("outlet") ||
      lowercaseText.includes("wire") || lowercaseText.includes("power") ||
      lowercaseText.includes("light") || lowercaseText.includes("circuit")) {
    return "Electrical";
  }

  return "General Service";
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();

  const callSid = formData.get("CallSid") as string;
  const callerPhone = formData.get("From") as string;
  const speechResult = formData.get("SpeechResult") as string || "";

  console.log(`Processing speech for call ${callSid}: "${speechResult}"`);

  const urgency = detectUrgency(speechResult);
  const service = detectService(speechResult);

  const callData: CallData = {
    callSid,
    callerPhone,
    speechResult,
    timestamp: new Date().toISOString(),
    urgency,
    service,
  };

  // Log the call data (in production, save to database)
  console.log("Call data:", JSON.stringify(callData, null, 2));

  // TODO: Send SMS notification to contractor
  // TODO: Save to database (Supabase)
  // TODO: Send email notification

  // Generate response based on urgency
  let responseMessage: string;

  if (urgency === "high") {
    responseMessage = `
      I understand this is urgent. Don't worry, I'm marking this as a high priority.
      A technician will call you back at this number within the next 15 minutes.
      If this is a true emergency involving gas or fire, please also call 911.
      Is there anything else you'd like me to note for the technician?
    `;
  } else if (urgency === "medium") {
    responseMessage = `
      Thank you for that information. I've noted that you need ${service} service.
      A technician will call you back within the hour to schedule an appointment.
      Is there a specific time that works best for you?
    `;
  } else {
    responseMessage = `
      Great, thank you. I've logged your request for ${service} service.
      A technician will reach out to you within 24 hours to schedule a convenient time.
      Have a wonderful day!
    `;
  }

  // Continue conversation or end call
  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Amy-Neural">${responseMessage}</Say>
  <Gather input="speech" timeout="3" speechTimeout="auto" action="/api/voice/followup">
    <Say voice="Polly.Amy-Neural">Go ahead, I'm listening.</Say>
  </Gather>
  <Say voice="Polly.Amy-Neural">
    Alright, thank you so much for calling. A technician will be in touch soon. Goodbye!
  </Say>
  <Hangup />
</Response>`;

  return new NextResponse(twiml, {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}
