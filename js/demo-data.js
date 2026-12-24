// Fictional demo orders for the portfolio version (no real customer data).
export const SEED_ORDERS = [
  {
    id: "BF260501-A1B2",
    orderNo: "BF260501-A1B2",
    createdAt: "2026-05-01T09:15:00.000Z",
    status: "delivered",
    paymentStatus: "paid",
    zone: "inside",
    paymentMethod: "cod",
    courier: "",
    customer: { name: "Demo Customer", phone: "01700000001", district: "Dhaka City", area: "Mirpur", address: "House 10, Road 2, Mirpur, Dhaka (Demo)", note: "Demo order." },
    items: [
      { id: "silka-soap-135", name: "Silka Papaya Whitening Herbal Soap (135g)", price: 500, qty: 1, dealQty: 0, dealPrice: 0, lineTotal: 500 },
      { id: "kojiesan-soap-100", name: "Kojie San Skin Lightening Soap (100g)", price: 400, qty: 1, dealQty: 0, dealPrice: 0, lineTotal: 400 }
    ],
    subtotal: 900, deliveryCharge: 80, total: 980, source: "website", trackingNo: "", adminNote: "Demo delivered order.", stockAdjusted: true
  },
  {
    id: "BF260503-C3D4",
    orderNo: "BF260503-C3D4",
    createdAt: "2026-05-03T13:40:00.000Z",
    status: "confirmed",
    paymentStatus: "unpaid",
    zone: "inside",
    paymentMethod: "cod",
    courier: "",
    customer: { name: "Sample Buyer", phone: "01800000002", district: "Dhaka City", area: "Dhanmondi", address: "Flat B2, House 12, Dhanmondi, Dhaka (Demo)", note: "" },
    items: [
      { id: "kojiesan-soap-135", name: "Kojie San Skin Lightening Soap (135g)", price: 500, qty: 2, dealQty: 2, dealPrice: 950, lineTotal: 950 }
    ],
    subtotal: 950, deliveryCharge: 80, total: 1030, source: "website", trackingNo: "", adminNote: "", stockAdjusted: true
  },
  {
    id: "BF260505-E5F6",
    orderNo: "BF260505-E5F6",
    createdAt: "2026-05-05T08:05:00.000Z",
    status: "pending",
    paymentStatus: "paid",
    zone: "outside",
    paymentMethod: "bkash",
    courier: "Sundarban Courier",
    customer: { name: "Test Customer", phone: "01900000003", district: "Chattogram", area: "Panchlaish", address: "House 7, Road 2, Panchlaish, Chattogram (Demo)", note: "Leave at reception (demo)." },
    items: [
      { id: "garnier-micellar-vitc-125", name: "Garnier Micellar Cleansing Water Vitamin C (125ml)", price: 550, qty: 1, dealQty: 0, dealPrice: 0, lineTotal: 550 }
    ],
    subtotal: 550, deliveryCharge: 150, total: 700, source: "website", bkash: { trxId: "DEMO1234AB", senderNumber: "01900000003" }, trackingNo: "", adminNote: "Demo bKash paid order.", stockAdjusted: false
  },
  {
    id: "BF260506-G7H8",
    orderNo: "BF260506-G7H8",
    createdAt: "2026-05-06T16:20:00.000Z",
    status: "shipped",
    paymentStatus: "paid",
    zone: "outside",
    paymentMethod: "bkash",
    courier: "Sundarban Courier",
    customer: { name: "Demo Recipient", phone: "01600000004", district: "Sylhet", area: "Zindabazar", address: "Apartment 4A, Zindabazar, Sylhet (Demo)", note: "" },
    items: [
      { id: "kojiesan-lotion-250", name: "Kojie San Skin Lightening Body Lotion (250g)", price: 1000, qty: 1, dealQty: 0, dealPrice: 0, lineTotal: 1000 }
    ],
    subtotal: 1000, deliveryCharge: 150, total: 1150, source: "website", bkash: { trxId: "DEMO5678CD", senderNumber: "01600000004" }, trackingNo: "SC-DEMO-10021", adminNote: "", stockAdjusted: true
  },
  {
    id: "BF260507-J9K1",
    orderNo: "BF260507-J9K1",
    createdAt: "2026-05-07T11:10:00.000Z",
    status: "cancelled",
    paymentStatus: "refunded",
    zone: "inside",
    paymentMethod: "cod",
    courier: "",
    customer: { name: "Example User", phone: "01500000005", district: "Dhaka City", area: "Uttara", address: "House 20, Sector 7, Uttara, Dhaka (Demo)", note: "Cancelled (demo)." },
    items: [
      { id: "silka-lotion-200", name: "Silka Papaya Whitening Lotion (200ml)", price: 600, qty: 1, dealQty: 0, dealPrice: 0, lineTotal: 600 }
    ],
    subtotal: 600, deliveryCharge: 80, total: 680, source: "website", trackingNo: "", adminNote: "Demo cancelled/refunded.", stockAdjusted: false
  }
];
