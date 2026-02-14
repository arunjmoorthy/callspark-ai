import { NextRequest, NextResponse } from "next/server";

// This webhook is called when a call is completed
// It sends SMS notifications to the contractor

interface CallCompletionData {
  callSid: string;
  callDuration: string;
  callerPhone: string;
  recordingUrl?: string;
  callStatus: string;
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();

  const callData: CallCompletionData = {
    callSid: formData.get("CallSid") as string,
    callDuration: formData.get("CallDuration") as string,
    callerPhone: formData.get("From") as string,
    recordingUrl: formData.get("RecordingUrl") as string || undefined,
    callStatus: formData.get("CallStatus") as string,
  };

  console.log("Call completed:", JSON.stringify(callData, null, 2));

  // In production:
  // 1. Save call to database
  // 2. Send SMS to contractor with call summary
  // 3. Send email notification
  // 4. Update dashboard in real-time

  // Example SMS notification (using Twilio)
  // const twilioClient = require('twilio')(accountSid, authToken);
  // await twilioClient.messages.create({
  //   body: `New lead! Call from ${callData.callerPhone}. Duration: ${callData.callDuration}s. Check dashboard for details.`,
  //   from: process.env.TWILIO_PHONE_NUMBER,
  //   to: process.env.CONTRACTOR_PHONE_NUMBER,
  // });

  return NextResponse.json({
    success: true,
    message: "Call completion processed",
    callSid: callData.callSid,
  });
}
