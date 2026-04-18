import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            FleetCopilots Customer Portal
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Track your shipments and access delivery information
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4">Track Order</h2>
              <p className="text-gray-600 mb-4">
                Enter your order number to track your shipment in real-time
              </p>
              <Link
                href="/track"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
              >
                Track Shipment
              </Link>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4">Customer Login</h2>
              <p className="text-gray-600 mb-4">
                Access your account to view all orders and download PODs
              </p>
              <Link
                href="/login"
                className="inline-block bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700"
              >
                Customer Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
