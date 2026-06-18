(function() {
    const stats = {};
    
    // 1. ดึงข้อมูลพื้นฐานจาก DataBlock (ใช้ attribute selector แทนการใช้จุด)
    const dataBlocks = document.querySelectorAll('[class*="DataBlock_small"]');
    dataBlocks.forEach(block => {
        const valueEl = block.querySelector('[class*="DataBlock_dataField"]');
        const labelEl = block.querySelector('[class*="DataBlock_dataLabel"]');
        
        if (valueEl && labelEl) {
            const label = labelEl.innerText.trim();
            const value = valueEl.innerText.trim();
            if (label) stats[label] = value;
        }
    });

    // 2. ดึงข้อมูล Laps จาก Table
    const laps = [];
    const rows = document.querySelectorAll('[class*="SortableTable_tableRow"]');
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 18) { // ตรวจสอบว่ามีคอลัมน์ครบ
            laps.push({
                lap: cells[0].innerText.trim(),
                time: cells[1].innerText.trim(),
                distance: cells[3].innerText.trim(),
                avgPace: cells[4].innerText.trim(),
                avgHR: cells[6].innerText.trim(),
                maxHR: cells[7].innerText.trim(),
                avgPower: cells[10].innerText.trim(),
                maxPower: cells[12].innerText.trim(),
                avgCadence: cells[14].innerText.trim(),
                groundContactTime: cells[15].innerText.trim(),
                strideLength: cells[17].innerText.trim(),
                verticalOsc: cells[18].innerText.trim()
            });
        }
    });
    
    // 3. ดึง Heart Rate Zones (ถ้ามี)
    const hrZones = [];
    const zoneRows = document.querySelectorAll('[class*="TimeInZonesChart_barRoot"]');
    zoneRows.forEach(row => {
        const zoneName = row.querySelector('[class*="TimeInZonesChart_zoneNumber"]')?.innerText.trim();
        const details = row.innerText.split('\n');
        if (zoneName) {
            hrZones.push({
                zone: zoneName,
                time: details[details.length - 2],
                percent: details[details.length - 1]
            });
        }
    });

    const exportData = {
        activity_summary: stats,
        laps_detail: laps,
        hr_zones: hrZones,
        device: "Garmin FR965",
        exported_at: new Date().toISOString()
    };

    // สร้างไฟล์ JSON และดาวน์โหลด
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `garmin_pro_analysis_${new Date().getTime()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    console.log("✅สกัดข้อมูลสำเร็จ! ตรวจสอบไฟล์ในโฟลเดอร์ Download ของคุณ", exportData);
})();