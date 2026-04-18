import { TrackingWidget } from '@/components/TrackingWidget'

export default function TrackPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Track Your Shipment
          </h1>
          <p className="text-gray-600">
            Enter your order number to see real-time tracking information
          </p>
        </div>

        <TrackingWidget />
      </div>
    </main>
  )
}
