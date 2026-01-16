/**
 * Mock API Server - สำหรับจำลอง External API
 * ใช้สำหรับการพัฒนาและทดสอบเมื่อยังไม่มี External API จริง
 * 
 * รันด้วย: node mock-api-server.js
 * จะรันที่พอร์ต 8080 (หรือตาม MOCK_API_PORT ใน .env)
 */

const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const port = process.env.MOCK_API_PORT || 8080;

console.log("🚀 Mock API Server starting...");
console.log(`📡 Will run on port: ${port}`);

// ============================================
// Authentication Endpoints
// ============================================

app.post("/Login", (req, res) => {
  const { UserCode, Password } = req.query;
  
  console.log(`[MOCK API] POST /Login - UserCode: ${UserCode}`);
  
  // Mock response - จำลองการ login สำเร็จ
  res.json({
    success: true,
    message: "Login successful",
    data: {
      UserCode: UserCode || "demo",
      UserName: "Demo User",
      Token: "mock_token_" + Date.now(),
      SessionID: "mock_session_" + Date.now()
    }
  });
});

app.post("/Logout", (req, res) => {
  const { UserCode } = req.query;
  
  console.log(`[MOCK API] POST /Logout - UserCode: ${UserCode}`);
  
  res.json({
    success: true,
    message: "Logout successful"
  });
});

// ============================================
// Items Endpoints
// ============================================

app.get("/Items/Groups", (req, res) => {
  console.log("[MOCK API] GET /Items/Groups");
  
  res.json([
    { Code: "GRP001", Name: "Hardware" },
    { Code: "GRP002", Name: "Electronics" },
    { Code: "GRP003", Name: "Tools" }
  ]);
});

app.get("/Items/Categories", (req, res) => {
  console.log("[MOCK API] GET /Items/Categories");
  
  res.json([
    { Code: "CAT001", Name: "Screws" },
    { Code: "CAT002", Name: "Bolts" },
    { Code: "CAT003", Name: "Nuts" }
  ]);
});

app.get("/Items/Standards", (req, res) => {
  console.log("[MOCK API] GET /Items/Standards");
  
  res.json([
    { Code: "STD001", Name: "ISO 9001" },
    { Code: "STD002", Name: "ANSI" },
    { Code: "STD003", Name: "DIN" }
  ]);
});

app.get("/Items/Materials", (req, res) => {
  console.log("[MOCK API] GET /Items/Materials");
  
  res.json([
    { Code: "MAT001", Name: "Steel" },
    { Code: "MAT002", Name: "Aluminum" },
    { Code: "MAT003", Name: "Brass" }
  ]);
});

app.get("/Items/PatchCoatings", (req, res) => {
  console.log("[MOCK API] GET /Items/PatchCoatings");
  
  res.json([
    { Code: "COAT001", Name: "Zinc" },
    { Code: "COAT002", Name: "Nickel" },
    { Code: "COAT003", Name: "Chrome" }
  ]);
});

app.get("/Items/Finisheds", (req, res) => {
  console.log("[MOCK API] GET /Items/Finisheds");
  
  res.json([
    { Code: "FIN001", Name: "Polished" },
    { Code: "FIN002", Name: "Matte" },
    { Code: "FIN003", Name: "Brushed" }
  ]);
});

app.get("/Items/SOMs", (req, res) => {
  console.log("[MOCK API] GET /Items/SOMs");
  
  res.json([
    { Code: "SOM001", Name: "Metric" },
    { Code: "SOM002", Name: "Imperial" }
  ]);
});

app.get("/Items", (req, res) => {
  console.log("[MOCK API] GET /Items");
  
  // Mock ข้อมูลสินค้าตัวอย่าง
  const mockItems = [
    {
      ItemCode: "ITEM001",
      ItemName: "Screw M6 x 20",
      ItmsGrpCod: "GRP001",
      ItmsGrpNam: "Hardware",
      FrgnName: "Screw",
      CodeBars: "1234567890123",
      OnHand: 150.00,
      IsCommited: 50.00,
      OnOrder: 100.00,
      InvntryUom: "PCS",
      U_Part_No: "PN001",
      U_Product_cate: "Screws",
      U_Mfg_PN: "Mfg001",
      U_OEM_PN: "OEM001",
      U_SysOfMea: "Metric",
      U_Standard: "ISO 9001",
      U_Size: "M6 x 20",
      U_Material: "Steel",
      U_Finished: "Zinc",
      Picture1: null,
      Picture2: null,
      Picture3: null
    },
    {
      ItemCode: "ITEM002",
      ItemName: "Bolt M8 x 30",
      ItmsGrpCod: "GRP001",
      ItmsGrpNam: "Hardware",
      FrgnName: "Bolt",
      CodeBars: "1234567890124",
      OnHand: 200.00,
      IsCommited: 30.00,
      OnOrder: 150.00,
      InvntryUom: "PCS",
      U_Part_No: "PN002",
      U_Product_cate: "Bolts",
      U_Mfg_PN: "Mfg002",
      U_OEM_PN: "OEM002",
      U_SysOfMea: "Metric",
      U_Standard: "ANSI",
      U_Size: "M8 x 30",
      U_Material: "Aluminum",
      U_Finished: "Nickel",
      Picture1: null,
      Picture2: null,
      Picture3: null
    }
  ];
  
  res.json(mockItems);
});

app.get("/Items/Stock", (req, res) => {
  const { ItemCode } = req.query;
  
  console.log(`[MOCK API] GET /Items/Stock - ItemCode: ${ItemCode}`);
  
  res.json([
    {
      ItemCode: ItemCode || "ITEM001",
      Warehouse: "WH001",
      OnHand: 150.00,
      IsCommited: 50.00,
      OnOrder: 100.00
    }
  ]);
});

app.get("/Items/StockBatch", (req, res) => {
  const { ItemCode } = req.query;
  
  console.log(`[MOCK API] GET /Items/StockBatch - ItemCode: ${ItemCode}`);
  
  res.json([
    {
      ItemCode: ItemCode || "ITEM001",
      BatchNum: "BATCH001",
      Quantity: 50.00,
      ExpDate: null
    }
  ]);
});

app.get("/Items/Searchfields", (req, res) => {
  const { ItemGroupCode } = req.query;
  
  console.log(`[MOCK API] GET /Items/Searchfields - ItemGroupCode: ${ItemGroupCode}`);
  
  res.json([
    { FieldName: "ItemCode", FieldLabel: "Item Code" },
    { FieldName: "ItemName", FieldLabel: "Item Name" },
    { FieldName: "U_Part_No", FieldLabel: "Part Number" }
  ]);
});

// ============================================
// Receipt Endpoints
// ============================================

app.get("/Receipt", (req, res) => {
  console.log("[MOCK API] GET /Receipt");
  
  res.json([
    {
      DocNum: "RCP001",
      DocDate: new Date().toISOString(),
      Status: "Open",
      VendorName: "Demo Vendor"
    }
  ]);
});

app.get("/Receipt/Doc", (req, res) => {
  const { DocNum, UserCode } = req.query;
  
  console.log(`[MOCK API] GET /Receipt/Doc - DocNum: ${DocNum}, UserCode: ${UserCode}`);
  
  res.json({
    DocNum: DocNum || "RCP001",
    DocDate: new Date().toISOString(),
    Lines: [
      {
        ItemCode: "ITEM001",
        ItemName: "Screw M6 x 20",
        Quantity: 100.00,
        BatchNo: "BATCH001"
      }
    ]
  });
});

app.get("/Receipt/Line", (req, res) => {
  const { DocNum, ItemCode, BatchNo } = req.query;
  
  console.log(`[MOCK API] GET /Receipt/Line - DocNum: ${DocNum}, ItemCode: ${ItemCode}`);
  
  res.json({
    DocNum: DocNum || "RCP001",
    ItemCode: ItemCode || "ITEM001",
    ItemName: "Screw M6 x 20",
    Quantity: 100.00,
    BatchNo: BatchNo || "BATCH001"
  });
});

app.post("/Receipt", (req, res) => {
  console.log("[MOCK API] POST /Receipt");
  console.log("Body:", JSON.stringify(req.body));
  
  res.json({
    success: true,
    message: "Receipt created successfully",
    DocNum: "RCP" + Date.now()
  });
});

app.put("/Receipt", (req, res) => {
  console.log("[MOCK API] PUT /Receipt");
  console.log("Body:", JSON.stringify(req.body));
  
  res.json({
    success: true,
    message: "Receipt updated successfully"
  });
});

app.delete("/Receipt/Line", (req, res) => {
  const { DocNum, ItemCode, BatchNo, UserCode } = req.query;
  
  console.log(`[MOCK API] DELETE /Receipt/Line - DocNum: ${DocNum}`);
  
  res.json({
    success: true,
    message: "Line deleted successfully"
  });
});

app.get("/Receipt/FailRemark", (req, res) => {
  console.log("[MOCK API] GET /Receipt/FailRemark");
  
  res.json([
    { Code: "FR001", Name: "Damaged" },
    { Code: "FR002", Name: "Wrong Item" },
    { Code: "FR003", Name: "Quantity Mismatch" }
  ]);
});

// ============================================
// Delivery Endpoints
// ============================================

app.get("/Delivery", (req, res) => {
  console.log("[MOCK API] GET /Delivery");
  
  res.json([
    {
      DocNum: "DEL001",
      DocType: "S",
      DocDate: new Date().toISOString(),
      Status: "Open",
      CustomerName: "Demo Customer"
    }
  ]);
});

app.get("/Delivery/Doc", (req, res) => {
  const { DocNum, DocType, UserCode } = req.query;
  
  console.log(`[MOCK API] GET /Delivery/Doc - DocNum: ${DocNum}, DocType: ${DocType}`);
  
  res.json({
    DocNum: DocNum || "DEL001",
    DocType: DocType || "S",
    DocDate: new Date().toISOString(),
    Lines: [
      {
        ItemCode: "ITEM001",
        ItemName: "Screw M6 x 20",
        Quantity: 50.00,
        BatchNo: "BATCH001"
      }
    ]
  });
});

app.get("/Delivery/Line", (req, res) => {
  const { DocType, DocNum, ItemCode, BatchNo } = req.query;
  
  console.log(`[MOCK API] GET /Delivery/Line - DocNum: ${DocNum}, ItemCode: ${ItemCode}`);
  
  res.json({
    DocNum: DocNum || "DEL001",
    ItemCode: ItemCode || "ITEM001",
    ItemName: "Screw M6 x 20",
    Quantity: 50.00,
    BatchNo: BatchNo || "BATCH001"
  });
});

app.post("/Delivery", (req, res) => {
  console.log("[MOCK API] POST /Delivery");
  console.log("Body:", JSON.stringify(req.body));
  
  res.json({
    success: true,
    message: "Delivery created successfully",
    DocNum: "DEL" + Date.now()
  });
});

app.delete("/Delivery/Line", (req, res) => {
  const { DocNum, DocType, ItemCode, BatchNo, UserCode } = req.query;
  
  console.log(`[MOCK API] DELETE /Delivery/Line - DocNum: ${DocNum}`);
  
  res.json({
    success: true,
    message: "Line deleted successfully"
  });
});

// ============================================
// Stock Transfer Endpoints
// ============================================

app.get("/StockTransfer/Locations", (req, res) => {
  const { loc } = req.query;
  
  console.log(`[MOCK API] GET /StockTransfer/Locations - loc: ${loc}`);
  
  res.json([
    { Code: "WH001", Name: "Warehouse 1" },
    { Code: "WH002", Name: "Warehouse 2" },
    { Code: "WH003", Name: "Warehouse 3" }
  ]);
});

app.get("/StockTransfer", (req, res) => {
  const { QrCode } = req.query;
  
  console.log(`[MOCK API] GET /StockTransfer - QrCode: ${QrCode}`);
  
  res.json({
    ItemCode: "ITEM001",
    ItemName: "Screw M6 x 20",
    Location: "WH001",
    Quantity: 100.00,
    BatchNo: "BATCH001"
  });
});

app.post("/StockTransfer", (req, res) => {
  console.log("[MOCK API] POST /StockTransfer");
  console.log("Body:", JSON.stringify(req.body));
  
  res.json({
    success: true,
    message: "Stock transfer created successfully"
  });
});

app.put("/StockTransfer", (req, res) => {
  const { User, ToLocation } = req.query;
  
  console.log(`[MOCK API] PUT /StockTransfer - User: ${User}, ToLocation: ${ToLocation}`);
  
  res.json({
    success: true,
    message: "Stock transfer updated successfully"
  });
});

app.delete("/StockTransfer", (req, res) => {
  const { itemCode, LotNo, user } = req.query;
  
  console.log(`[MOCK API] DELETE /StockTransfer - itemCode: ${itemCode}`);
  
  res.json({
    success: true,
    message: "Stock transfer deleted successfully"
  });
});

// ============================================
// Stock Count Endpoints
// ============================================

app.get("/StockCount", (req, res) => {
  console.log("[MOCK API] GET /StockCount");
  
  res.json([
    {
      DocNum: "SC001",
      DocDate: new Date().toISOString(),
      Status: "Open",
      Location: "WH001"
    }
  ]);
});

app.get("/StockCount/Doc", (req, res) => {
  const { DocNum } = req.query;
  
  console.log(`[MOCK API] GET /StockCount/Doc - DocNum: ${DocNum}`);
  
  res.json({
    DocNum: DocNum || "SC001",
    DocDate: new Date().toISOString(),
    Location: "WH001",
    Lines: [
      {
        ItemCode: "ITEM001",
        ItemName: "Screw M6 x 20",
        SystemQty: 150.00,
        CountedQty: 0.00
      }
    ]
  });
});

app.get("/StockCount/Location", (req, res) => {
  const { DocNum } = req.query;
  
  console.log(`[MOCK API] GET /StockCount/Location - DocNum: ${DocNum}`);
  
  res.json([
    {
      Location: "WH001",
      ItemCode: "ITEM001",
      ItemName: "Screw M6 x 20",
      SystemQty: 150.00
    }
  ]);
});

app.post("/StockCount", (req, res) => {
  console.log("[MOCK API] POST /StockCount");
  console.log("Body:", JSON.stringify(req.body));
  
  res.json({
    success: true,
    message: "Stock count created successfully"
  });
});

app.post("/StockCount/Location", (req, res) => {
  console.log("[MOCK API] POST /StockCount/Location");
  console.log("Body:", JSON.stringify(req.body));
  
  res.json({
    success: true,
    message: "Stock count location updated successfully"
  });
});

app.post("/StockCount/NotIN", (req, res) => {
  console.log("[MOCK API] POST /StockCount/NotIN");
  console.log("Body:", JSON.stringify(req.body));
  
  res.json({
    success: true,
    message: "Not in stock count created successfully"
  });
});

app.put("/StockCount", (req, res) => {
  const { DocNum, UserCode } = req.query;
  
  console.log(`[MOCK API] PUT /StockCount - DocNum: ${DocNum}`);
  
  res.json({
    success: true,
    message: "Stock count completed successfully"
  });
});

app.delete("/StockCount", (req, res) => {
  const { DocNum, ItemCode, BatchNo, UserCode } = req.query;
  
  console.log(`[MOCK API] DELETE /StockCount - DocNum: ${DocNum}`);
  
  res.json({
    success: true,
    message: "Stock count deleted successfully"
  });
});

// ============================================
// Stock On Hand Endpoints
// ============================================

app.get("/StockOnHand/Check", (req, res) => {
  const { QrCode } = req.query;
  
  console.log(`[MOCK API] GET /StockOnHand/Check - QrCode: ${QrCode}`);
  
  res.json({
    ItemCode: "ITEM001",
    ItemName: "Screw M6 x 20",
    Location: "WH001",
    Quantity: 150.00,
    BatchNo: "BATCH001"
  });
});

// ============================================
// Order Endpoints
// ============================================

app.get("/Order", (req, res) => {
  console.log("[MOCK API] GET /Order");
  
  res.json([
    {
      DocNum: "PO001",
      DocDate: new Date().toISOString(),
      Status: "Open",
      VendorName: "Demo Vendor"
    }
  ]);
});

app.get("/Order/Doc", (req, res) => {
  const { DocNum, UserCode } = req.query;
  
  console.log(`[MOCK API] GET /Order/Doc - DocNum: ${DocNum}`);
  
  res.json({
    DocNum: DocNum || "PO001",
    DocDate: new Date().toISOString(),
    Lines: [
      {
        ItemCode: "ITEM001",
        ItemName: "Screw M6 x 20",
        Quantity: 200.00,
        OrderedQty: 100.00
      }
    ]
  });
});

app.get("/Order/Line", (req, res) => {
  const { DocNum, ItemCode } = req.query;
  
  console.log(`[MOCK API] GET /Order/Line - DocNum: ${DocNum}, ItemCode: ${ItemCode}`);
  
  res.json({
    DocNum: DocNum || "PO001",
    ItemCode: ItemCode || "ITEM001",
    ItemName: "Screw M6 x 20",
    Quantity: 200.00,
    OrderedQty: 100.00
  });
});

app.post("/Order", (req, res) => {
  console.log("[MOCK API] POST /Order");
  console.log("Body:", JSON.stringify(req.body));
  
  res.json({
    success: true,
    message: "Order created successfully",
    DocNum: "PO" + Date.now()
  });
});

app.post("/Order/Location", (req, res) => {
  console.log("[MOCK API] POST /Order/Location");
  console.log("Body:", JSON.stringify(req.body));
  
  res.json({
    success: true,
    message: "Order location updated successfully"
  });
});

app.put("/Order", (req, res) => {
  const { DocNum, UserCode } = req.query;
  
  console.log(`[MOCK API] PUT /Order - DocNum: ${DocNum}`);
  
  res.json({
    success: true,
    message: "Order updated successfully"
  });
});

app.delete("/Order/Line", (req, res) => {
  console.log("[MOCK API] DELETE /Order/Line");
  console.log("Body:", JSON.stringify(req.body));
  
  res.json({
    success: true,
    message: "Order line deleted successfully"
  });
});

// ============================================
// Health Check
// ============================================

app.get("/", (req, res) => {
  res.json({
    message: "Mock API Server is running",
    version: "1.0.0",
    port: port,
    endpoints: [
      "POST /Login",
      "POST /Logout",
      "GET /Items",
      "GET /Items/Groups",
      "GET /Receipt",
      "GET /Delivery",
      "GET /StockCount",
      "GET /StockTransfer",
      "GET /Order"
    ]
  });
});

// ============================================
// Start Server
// ============================================

app.listen(port, () => {
  console.log(`✅ Mock API Server is running on http://localhost:${port}`);
  console.log(`📝 You can access it at: http://localhost:${port}`);
  console.log(`📋 Health check: http://localhost:${port}/`);
  console.log(`\n💡 To use this Mock API, set in your .env:`);
  console.log(`   NEXT_URL_ENDPOINT=http://localhost:${port}`);
});
