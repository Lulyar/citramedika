// ============================================
// KODE.GS — KLINIK CITRA MEDIKA
// Paste seluruh isi file ini ke Kode.gs 
// di Google Apps Script
// ============================================

// Fungsi utama: serve halaman website atau API
function doGet(e) {
  if (e && e.parameter && e.parameter.action) {
    var action = e.parameter.action;
    if (action === "getAllData") {
      var data = getAllData();
      return ContentService.createTextOutput(JSON.stringify(data))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Klinik Citra Medika — Sistem Manajemen Klinik Premium')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}


// Ambil semua data dari 4 sheet
function getAllData() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = ['Pasien', 'RekamMedis', 'Jadwal', 'Users'];
  var result = {};
  
  sheets.forEach(function(name) {
    var sheet = ss.getSheetByName(name);
    if (!sheet || sheet.getLastRow() < 2) {
      result[name] = [];
      return;
    }
    var data = sheet.getDataRange().getValues();
    var headers = data[0];
    var rows = [];
    for (var i = 1; i < data.length; i++) {
      var row = {};
      for (var j = 0; j < headers.length; j++) {
        row[headers[j]] = String(data[i][j]);
      }
      rows.push(row);
    }
    result[name] = rows;
  });
  
  return result;
}

// Upsert (Insert jika baru, Update jika sudah ada)
function upsertData(sheetName, rowData) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return "Sheet not found";
  
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  
  var keyColumnName = "";
  if (sheetName === "Pasien") keyColumnName = "ID_Pasien";
  else if (sheetName === "RekamMedis") keyColumnName = "ID_Rekam";
  else if (sheetName === "Jadwal") keyColumnName = "ID_Jadwal";
  else if (sheetName === "Users") keyColumnName = "Username";
  
  var keyIndex = headers.indexOf(keyColumnName);
  var keyValue = rowData[keyColumnName];
  var existingRowIndex = -1;
  
  if (keyIndex !== -1 && keyValue) {
    var values = sheet.getDataRange().getValues();
    for (var i = 1; i < values.length; i++) {
      if (String(values[i][keyIndex]) === String(keyValue)) {
        existingRowIndex = i + 1;
        break;
      }
    }
  }
  
  var newRow = [];
  headers.forEach(function(h) {
    newRow.push(rowData[h] !== undefined ? rowData[h] : "");
  });
  
  if (existingRowIndex !== -1) {
    sheet.getRange(existingRowIndex, 1, 1, newRow.length).setValues([newRow]);
    return "Updated";
  } else {
    sheet.appendRow(newRow);
    return "Appended";
  }
}

// Hapus baris berdasarkan primary key
function deleteData(sheetName, keyData) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return "Sheet not found";
  
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  
  var keyColumnName = "";
  if (sheetName === "Pasien") keyColumnName = "ID_Pasien";
  else if (sheetName === "RekamMedis") keyColumnName = "ID_Rekam";
  else if (sheetName === "Jadwal") keyColumnName = "ID_Jadwal";
  else if (sheetName === "Users") keyColumnName = "Username";
  
  var keyIndex = headers.indexOf(keyColumnName);
  var keyVal = keyData[keyColumnName];
  
  if (keyIndex !== -1 && keyVal) {
    var values = sheet.getDataRange().getValues();
    for (var i = values.length - 1; i >= 1; i--) {
      if (String(values[i][keyIndex]) === String(keyVal)) {
        sheet.deleteRow(i + 1);
      }
    }
    return "Deleted";
  }
  return "Key not found";
}

// POST API: Handle upsert & delete
function doPost(e) {
  var responsePayload = {};
  try {
    var postData = JSON.parse(e.postData.contents);
    var action = postData.action;
    var sheetName = postData.sheet;
    
    if (action === "upsert") {
      var result = upsertData(sheetName, postData.data);
      responsePayload = { status: "success", message: result };
    } else if (action === "delete") {
      var result = deleteData(sheetName, postData.key);
      responsePayload = { status: "success", message: result };
    } else {
      responsePayload = { status: "error", message: "Invalid action" };
    }
  } catch (err) {
    responsePayload = { status: "error", message: err.toString() };
  }
  
  return ContentService.createTextOutput(JSON.stringify(responsePayload))
    .setMimeType(ContentService.MimeType.JSON);
}

