'use client'

import { useState } from 'react'
import axios from 'axios'

interface TrackingInfo {
  orderNumber: string
  status: string
  scheduledDate: string
  estimatedDelivery: string | null
  deliveredAt: string | null
  driverName: string | null
  vehicleNumber: string | null
}

export function TrackingWidget() {
  const [orderNumber, setOrderNumber] = useState('')
  const [trackingInfo, setTrackingInfo] = useState<TrackingInfo | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'

  const handleTrack = async () => {
    if (!orderNumber.trim()) {
      setError('Please enter an order number')
      return
    }

    setLoading(true)
    setError(null)
    setTrackingInfo(null)

    try {
      const response = await axios.get(
        `${apiUrl}/customer-portal/tracking/${orderNumber}`
      )
      setTrackingInfo(response.data)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Order not found')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-4">Track Your Order</h2>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Enter order number"
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleTrack()}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        onClick={handleTrack}
        disabled={loading}
        className="w-full bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? 'Tracking...' : 'Track Order'}
      </button>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {trackingInfo && (
        <div className="mt-6 space-y-4">
          <div className="border-t pt-4">
            <h3 className="text-lg font-semibold mb-3">Order Status</h3>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="font-semibold">{trackingInfo.status}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Scheduled Date:</span>
                <span>{new Date(trackingInfo.scheduledDate).toLocaleDateString()}</span>
              </div>

              {trackingInfo.estimatedDelivery && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated Delivery:</span>
                  <span>{trackingInfo.estimatedDelivery}</span>
                </div>
              )}

              {trackingInfo.deliveredAt && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivered At:</span>
                  <span>{new Date(trackingInfo.deliveredAt).toLocaleString()}</span>
                </div>
              )}

              {trackingInfo.driverName && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Driver:</span>
                  <span>{trackingInfo.driverName}</span>
                </div>
              )}

              {trackingInfo.vehicleNumber && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Vehicle:</span>
                  <span>{trackingInfo.vehicleNumber}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
