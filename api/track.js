// File: /api/track.js
// This is your Vercel Serverless Function (your backend API)

export default function handler(request, response) {
  // Get the tracking ID from the URL (e.g., /api/track?id=OT123)
  const { id } = request.query;

  // --- SAMPLE DATABASE ---
  const shipments = {
    "OT123456789US": {
        trackingId: "OT123456789US",
        status: "Pending Payment",
        destination: "New York, NY",
        expectedDate: "Aug 20, 2025",
        progressPercent: 45,
        recentEvent: {
            status: "Held at Facility",
            location: "Kearny, NJ",
            timestamp: "Aug 17, 2025, 08:30 AM",
            description: "Package held pending payment of import duties and taxes."
        },
        requiresPayment: true,
        paymentAmount: 2.75,
        events: [
          { timestamp: 'Aug 17, 2025, 08:30 AM', status: 'Held at Facility', location: 'Kearny, NJ' },
          { timestamp: 'Aug 16, 2025, 10:15 PM', status: 'In Transit', location: 'Harrisburg, PA' }
        ],
        shipmentDetails: { service: 'OnTrac Ground', weight: '2.5 lbs' }
    },
    "DELIVERED789": {
        trackingId: "DELIVERED789",
        status: "Delivered",
        destination: "Miami, FL",
        expectedDate: "Aug 16, 2025",
        progressPercent: 100,
        recentEvent: {
            status: "Delivered",
            location: "Miami, FL",
            timestamp: "Aug 16, 2025, 01:15 PM",
            description: "Package was delivered to the front porch."
        },
        requiresPayment: false,
        paymentAmount: 0,
        events: [
          { timestamp: 'Aug 16, 2025, 01:15 PM', status: 'Delivered', location: 'Miami, FL' },
          { timestamp: 'Aug 16, 2025, 07:00 AM', status: 'Out for Delivery', location: 'Miami, FL' }
        ],
        shipmentDetails: { service: 'OnTrac Express', weight: '1.2 lbs' }
    }
  };
  // --- END OF SAMPLE DATABASE ---

  const shipmentData = shipments[id];

  if (shipmentData) {
    return response.status(200).json(shipmentData);
  } else {
    return response.status(404).json({ message: `Shipment with ID ${id} not found.` });
  }
}