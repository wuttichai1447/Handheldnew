-- สคริปต์สร้างฐานข้อมูลและตารางสำหรับโปรเจกต์ SScanner
-- รันผ่าน phpMyAdmin หรือ MySQL Command Line

-- สร้างฐานข้อมูล (ถ้ายังไม่มี)
CREATE DATABASE IF NOT EXISTS sscanner_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

USE sscanner_db;

-- สร้างตาราง item_details สำหรับเก็บข้อมูลสินค้า
CREATE TABLE IF NOT EXISTS item_details (
  id INT AUTO_INCREMENT PRIMARY KEY,
  
  -- ข้อมูลพื้นฐานสินค้า
  ItemCode VARCHAR(255),
  ItemName VARCHAR(255),
  ItmsGrpCod VARCHAR(255),
  ItmsGrpNam VARCHAR(255),
  FrgnName VARCHAR(255),
  CodeBars VARCHAR(255),
  
  -- ข้อมูลสต็อก
  OnHand DECIMAL(10,2),
  IsCommited DECIMAL(10,2),
  OnOrder DECIMAL(10,2),
  InvntryUom VARCHAR(50),
  
  -- ข้อมูลส่วนตัว
  U_Part_No VARCHAR(255),
  U_Product_cate VARCHAR(255),
  U_Mfg_PN VARCHAR(255),
  U_OEM_PN VARCHAR(255),
  U_SysOfMea VARCHAR(255),
  U_Standard VARCHAR(255),
  U_Size VARCHAR(255),
  U_Material VARCHAR(255),
  U_Finished VARCHAR(255),
  U_Extra VARCHAR(255),
  U_Rel_Stand VARCHAR(255),
  U_Patch_Coa VARCHAR(255),
  U_Bak_Con VARCHAR(255),
  
  -- ข้อมูล Heat Treatment และ Thread
  U_Heat_Tre VARCHAR(255),
  U_Thread_Size VARCHAR(255),
  U_Nom_Size VARCHAR(255),
  U_Thread_Len VARCHAR(255),
  U_Thread_Pit VARCHAR(255),
  U_Threading VARCHAR(255),
  U_Thread_End VARCHAR(255),
  
  -- ข้อมูล Head และ Drive
  U_Head_Type VARCHAR(255),
  U_Drive_Type VARCHAR(255),
  U_Drive_Size VARCHAR(255),
  U_Internal_Dia VARCHAR(255),
  
  -- ข้อมูล Thickness และ Nut
  U_Thickness VARCHAR(255),
  U_Nut_Type VARCHAR(255),
  U_Washer_Type VARCHAR(255),
  U_SEM_Type VARCHAR(255),
  
  -- ข้อมูล Standoff
  U_Standoff_Body VARCHAR(255),
  U_Standoff_Thre VARCHAR(255),
  U_Body_Len VARCHAR(255),
  U_Overall_Len VARCHAR(255),
  
  -- ข้อมูล Rivet
  U_Rivet_Type VARCHAR(255),
  U_Rivet_Head VARCHAR(255),
  U_Grip_Rang VARCHAR(255),
  U_Rivet_Body VARCHAR(255),
  U_Rivet_Man VARCHAR(255),
  
  -- ข้อมูล Rivet Nut
  U_Rivet_Nut_Head VARCHAR(255),
  U_Rivet_Nut_Body VARCHAR(255),
  U_Rivet_Nut_End VARCHAR(255),
  
  -- ข้อมูล Dimensions
  U_Outside_Dia VARCHAR(255),
  U_Across_Flat VARCHAR(255),
  U_Hole_Dia VARCHAR(255),
  U_Body_Dia VARCHAR(255),
  
  -- ข้อมูล Panel และ Sheet
  U_Panel_Thick VARCHAR(255),
  U_Metal_Sheet VARCHAR(255),
  U_Material_Dia VARCHAR(255),
  U_Material_Thick VARCHAR(255),
  
  -- ข้อมูล Parts อื่น ๆ
  U_Weld_Part VARCHAR(255),
  U_Metal_Clip VARCHAR(255),
  U_Plastic_Clip VARCHAR(255),
  U_Thread_Nom VARCHAR(255),
  
  -- รูปภาพ
  Picture1 TEXT,
  Picture2 TEXT,
  Picture3 TEXT,
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  -- Indexes สำหรับการค้นหา
  INDEX idx_itemcode (ItemCode),
  INDEX idx_itemname (ItemName),
  INDEX idx_group (ItmsGrpCod),
  INDEX idx_codebars (CodeBars),
  INDEX idx_partno (U_Part_No)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
