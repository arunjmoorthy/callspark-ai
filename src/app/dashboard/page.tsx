"use client";

import { useState } from "react";
import Link from "next/link";

// Mock data for demo purposes
const mockCalls = [
  {
    id: "1",
    callerName: "John Smith",
    callerPhone: "(555) 123-4567",
    service: "AC not cooling",
    urgency: "high",
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    duration: "2:34",
    status: "new",
    transcript: "Hi, my AC stopped working and it's really hot. I need someone to come out as soon as possible. My address is 123 Main Street..."
  },
  {
    id: "2",
    callerName: "Sarah Johnson",
    callerPhone: "(555) 987-6543",
    service: "Water heater repair",
    urgency: "medium",
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    duration: "1:52",
    status: "contacted",
    transcript: "Hello, I'm having issues with my water heater. It's making strange noises and the water isn't getting hot enough..."
  },
  {
    id: "3",
    callerName: "Mike Davis",
    callerPhone: "(555) 456-7890",
    service: "Electrical outlet not working",
    urgency: "low",
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    duration: "1:18",
    status: "scheduled",
    transcript: "Hi, I noticed that a couple of outlets in my living room stopped working. No emergency, but I'd like to get it checked out..."
  },
];

function formatTimeAgo(timestamp: string): string {
  const diff = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.floor(diff / 1000 / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function UrgencyBadge({ urgency }: { urgency: string }) {
  const colors = {
    high: "bg-red-100 text-red-700 border-red-200",
    medium: "bg-amber-100 text-amber-700 border-amber-200",
    low: "bg-green-100 text-green-700 border-green-200",
  };
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${colors[urgency as keyof typeof colors]}`}>
      {urgency === "high" ? "Urgent" : urgency === "medium" ? "Normal" : "Low"}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors = {
    new: "bg-blue-100 text-blue-700",
    contacted: "bg-purple-100 text-purple-700",
    scheduled: "bg-green-100 text-green-700",
    completed: "bg-gray-100 text-gray-700",
  };
  const labels = {
    new: "New Lead",
    contacted: "Contacted",
    scheduled: "Scheduled",
    completed: "Completed",
  };
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status as keyof typeof colors]}`}>
      {labels[status as keyof typeof labels]}
    </span>
  );
}

export default function Dashboard() {
  const [selectedCall, setSelectedCall] = useState<typeof mockCalls[0] | null>(null);
  const [calls] = useState(mockCalls);

  const stats = {
    totalCalls: calls.length,
    newLeads: calls.filter(c => c.status === "new").length,
    urgent: calls.filter(c => c.urgency === "high").length,
    thisWeek: calls.length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-gray-900">CallSpark</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">
                Your Number: <span className="font-mono font-medium">(555) 000-1234</span>
              </div>
              <Link href="/" className="text-gray-600 hover:text-gray-900 text-sm">Logout</Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="text-sm text-gray-500 mb-1">Total Calls</div>
            <div className="text-3xl font-bold text-gray-900">{stats.totalCalls}</div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="text-sm text-gray-500 mb-1">New Leads</div>
            <div className="text-3xl font-bold text-blue-600">{stats.newLeads}</div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="text-sm text-gray-500 mb-1">Urgent</div>
            <div className="text-3xl font-bold text-red-600">{stats.urgent}</div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="text-sm text-gray-500 mb-1">This Week</div>
            <div className="text-3xl font-bold text-gray-900">{stats.thisWeek}</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Call List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Recent Calls</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {calls.map((call) => (
                  <button
                    key={call.id}
                    onClick={() => setSelectedCall(call)}
                    className={`w-full px-6 py-4 text-left hover:bg-gray-50 transition ${
                      selectedCall?.id === call.id ? "bg-blue-50" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-gray-900">{call.callerName}</span>
                          <UrgencyBadge urgency={call.urgency} />
                          <StatusBadge status={call.status} />
                        </div>
                        <div className="text-sm text-gray-600 mb-1">{call.service}</div>
                        <div className="text-sm text-gray-500 flex items-center gap-3">
                          <span>{call.callerPhone}</span>
                          <span className="text-gray-300">|</span>
                          <span>{call.duration}</span>
                          <span className="text-gray-300">|</span>
                          <span>{formatTimeAgo(call.timestamp)}</span>
                        </div>
                      </div>
                      <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Call Details Panel */}
          <div className="lg:col-span-1">
            {selectedCall ? (
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden sticky top-8">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                  <h3 className="font-semibold text-gray-900">Call Details</h3>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Caller</div>
                    <div className="font-medium text-gray-900">{selectedCall.callerName}</div>
                    <div className="text-sm text-blue-600">{selectedCall.callerPhone}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Service Needed</div>
                    <div className="font-medium text-gray-900">{selectedCall.service}</div>
                  </div>
                  <div className="flex gap-4">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Urgency</div>
                      <UrgencyBadge urgency={selectedCall.urgency} />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Status</div>
                      <StatusBadge status={selectedCall.status} />
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-2">Transcript</div>
                    <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 leading-relaxed">
                      {selectedCall.transcript}
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={`tel:${selectedCall.callerPhone}`}
                      className="flex-1 bg-blue-600 text-white text-center py-3 rounded-lg font-medium hover:bg-blue-700 transition"
                    >
                      Call Back
                    </a>
                    <a
                      href={`sms:${selectedCall.callerPhone}`}
                      className="flex-1 bg-gray-100 text-gray-900 text-center py-3 rounded-lg font-medium hover:bg-gray-200 transition"
                    >
                      Text
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <p className="text-gray-500">Select a call to view details</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
