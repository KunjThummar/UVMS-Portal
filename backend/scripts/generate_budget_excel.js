const ExcelJS = require('exceljs');
const path = require('path');

async function createBudgetExcel() {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'University Volunteer Management System (UVMS) Team';
  workbook.lastModifiedBy = 'UVMS Project Architect';
  workbook.created = new Date();
  workbook.modified = new Date();

  // Color Palette (Professional Corporate / Academic Navy & Slate)
  const colors = {
    navyHeader: '1E3A8A',    // Deep Navy
    navyLight: 'DBEAFE',     // Soft Blue
    accentBlue: '2563EB',    // Vibrant Royal Blue
    slateDark: '1E293B',     // Slate Charcoal
    slateMuted: '64748B',    // Gray Text
    grayRowEven: 'F8FAFC',   // Light zebra
    grayRowOdd: 'FFFFFF',    // White
    borderLight: 'CBD5E1',   // Light border
    totalBg: 'EFF6FF',       // Highlight total row
    kpiBg: 'F1F5F9',         // KPI box bg
    accentGreen: '15803D',   // Dark Green for cost efficiency
    greenLight: 'DCFCE7',    // Light Green
  };

  // Border helper
  const thinBorder = {
    top: { style: 'thin', color: { argb: colors.borderLight } },
    left: { style: 'thin', color: { argb: colors.borderLight } },
    bottom: { style: 'thin', color: { argb: colors.borderLight } },
    right: { style: 'thin', color: { argb: colors.borderLight } },
  };

  // -------------------------------------------------------------------------
  // SHEET 1: Executive Budget & Financials
  // -------------------------------------------------------------------------
  const sheet1 = workbook.addWorksheet('Executive Budget & Cost', {
    views: [{ showGridLines: true }]
  });

  sheet1.columns = [
    { key: 'A', width: 6 },
    { key: 'B', width: 28 },
    { key: 'C', width: 24 },
    { key: 'D', width: 22 },
    { key: 'E', width: 18 },
    { key: 'F', width: 18 },
    { key: 'G', width: 18 },
    { key: 'H', width: 20 },
  ];

  // Title Banner
  sheet1.mergeCells('B2:H2');
  const titleCell = sheet1.getCell('B2');
  titleCell.value = 'UVMS PORTAL - CLOUD INFRASTRUCTURE BUDGET PROPOSAL';
  titleCell.font = { name: 'Calibri', size: 16, bold: true, color: { argb: 'FFFFFFFF' } };
  titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colors.navyHeader } };
  titleCell.alignment = { vertical: 'middle', horizontal: 'center' };
  sheet1.getRow(2).height = 36;

  // Subtitle
  sheet1.mergeCells('B3:H3');
  const subtitleCell = sheet1.getCell('B3');
  subtitleCell.value = 'Target Capacity: 10,000 University Students & 400+ Faculty | High-Availability Architecture';
  subtitleCell.font = { name: 'Calibri', size: 11, italic: true, color: { argb: colors.slateDark } };
  subtitleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colors.navyLight } };
  subtitleCell.alignment = { vertical: 'middle', horizontal: 'center' };
  sheet1.getRow(3).height = 24;

  // Exchange rate note
  sheet1.mergeCells('B4:H4');
  const fxCell = sheet1.getCell('B4');
  fxCell.value = 'Currency Conversion Benchmark: 1 USD = ₹86.50 INR | Billing Cycle: Monthly / Annual Estimates';
  fxCell.font = { name: 'Calibri', size: 9, italic: true, color: { argb: colors.slateMuted } };
  fxCell.alignment = { vertical: 'middle', horizontal: 'right' };
  sheet1.getRow(4).height = 18;

  // KPI Cards (Summary)
  sheet1.mergeCells('B6:C6');
  sheet1.getCell('B6').value = 'ESTIMATED MONTHLY COST';
  sheet1.getCell('B6').font = { name: 'Calibri', size: 9, bold: true, color: { argb: colors.slateMuted } };
  sheet1.getCell('B6').alignment = { horizontal: 'center' };

  sheet1.mergeCells('B7:C7');
  sheet1.getCell('B7').value = '$14.00 – $32.00 (₹1,210 – ₹2,770)';
  sheet1.getCell('B7').font = { name: 'Calibri', size: 13, bold: true, color: { argb: colors.accentBlue } };
  sheet1.getCell('B7').alignment = { horizontal: 'center' };

  sheet1.mergeCells('D6:E6');
  sheet1.getCell('D6').value = 'ESTIMATED ANNUAL COST';
  sheet1.getCell('D6').font = { name: 'Calibri', size: 9, bold: true, color: { argb: colors.slateMuted } };
  sheet1.getCell('D6').alignment = { horizontal: 'center' };

  sheet1.mergeCells('D7:E7');
  sheet1.getCell('D7').value = '$168.00 – $384.00 (₹14,500 – ₹33,200)';
  sheet1.getCell('D7').font = { name: 'Calibri', size: 13, bold: true, color: { argb: colors.navyHeader } };
  sheet1.getCell('D7').alignment = { horizontal: 'center' };

  sheet1.mergeCells('F6:H6');
  sheet1.getCell('F6').value = 'ANNUAL COST PER STUDENT';
  sheet1.getCell('F6').font = { name: 'Calibri', size: 9, bold: true, color: { argb: colors.slateMuted } };
  sheet1.getCell('F6').alignment = { horizontal: 'center' };

  sheet1.mergeCells('F7:H7');
  sheet1.getCell('F7').value = '₹1.45 – ₹3.32 / student / year';
  sheet1.getCell('F7').font = { name: 'Calibri', size: 13, bold: true, color: { argb: colors.accentGreen } };
  sheet1.getCell('F7').alignment = { horizontal: 'center' };

  ['B6', 'C6', 'D6', 'E6', 'F6', 'G6', 'H6', 'B7', 'C7', 'D7', 'E7', 'F7', 'G7', 'H7'].forEach(c => {
    sheet1.getCell(c).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colors.kpiBg } };
    sheet1.getCell(c).border = thinBorder;
  });
  sheet1.getRow(6).height = 20;
  sheet1.getRow(7).height = 28;

  // Table Header
  const headers = [
    'Component / Role',
    'Provider & Selected Plan',
    'Allocated Capacity / Quota',
    'Monthly Cost (USD)',
    'Monthly Cost (INR)',
    'Annual Cost (INR)',
    'Key Advantage for College'
  ];

  sheet1.getRow(10).height = 28;
  headers.forEach((h, idx) => {
    const colLetter = String.fromCharCode(66 + idx); // 'B' is 66
    const cell = sheet1.getCell(`${colLetter}10`);
    cell.value = h;
    cell.font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colors.navyHeader } };
    cell.alignment = { vertical: 'middle', horizontal: idx >= 3 && idx <= 5 ? 'right' : 'left' };
    cell.border = thinBorder;
  });

  // Data Rows
  const items = [
    {
      comp: 'Frontend Portal (Web UI)',
      provider: 'Vercel (Production)',
      capacity: 'Global Edge CDN, 100 GB Bandwidth, Unlimited Requests',
      usd: 0.00,
      inr: 0.00,
      annualInr: 0.00,
      advantage: 'Instant loading across campus, 95% caching offloads backend, 99.99% uptime.'
    },
    {
      comp: 'Backend API Server',
      provider: 'Render (Web Service)',
      capacity: 'Starter: 0.5–1 CPU, 512MB–2GB RAM, Auto-recovery, Health Checks',
      usd: 7.00,
      inr: 605.50,
      annualInr: 7266.00,
      advantage: 'Direct Git CI/CD, auto-restarts, zero Linux sysadmin overhead, SSL included.'
    },
    {
      comp: 'Database Engine',
      provider: 'MongoDB Atlas Flex (Serverless)',
      capacity: 'Auto-scaling IOPS & Storage, 3-Node Replica Set, Daily Snapshots',
      usd: 5.00,
      inr: 432.50,
      annualInr: 5190.00,
      advantage: 'Zero idle cost during vacations; scales instantly during event registration rush.'
    },
    {
      comp: 'Email Dispatch Engine',
      provider: 'Amazon SES (Simple Email Service)',
      capacity: '20,000–30,000 emails/mo (Rate: $0.10 per 1,000 emails)',
      usd: 2.50,
      inr: 216.25,
      annualInr: 2595.00,
      advantage: 'Bypasses Gmail 500/day limit. Broadcasts reach 10,000 inboxes without spam blacklisting.'
    },
    {
      comp: 'Media & Asset Storage',
      provider: 'None (Optimized In-Code / CSS)',
      capacity: 'Zero External Dependency (Vector/CSS UI styling)',
      usd: 0.00,
      inr: 0.00,
      annualInr: 0.00,
      advantage: 'Eliminates cloud storage subscription costs, zero third-party data vulnerability.'
    },
    {
      comp: 'Domain, DNS & Anti-DDoS',
      provider: 'Cloudflare / University DNS',
      capacity: 'Unmetered DDoS mitigation, Web Application Firewall, Global DNS',
      usd: 0.00,
      inr: 0.00,
      annualInr: 0.00,
      advantage: 'Protects college server against malicious traffic & brute-force login attempts.'
    }
  ];

  let currentRow = 11;
  items.forEach((item, index) => {
    sheet1.getRow(currentRow).height = 24;
    const isEven = index % 2 === 0;
    const rowBg = isEven ? colors.grayRowOdd : colors.grayRowEven;

    sheet1.getCell(`B${currentRow}`).value = item.comp;
    sheet1.getCell(`C${currentRow}`).value = item.provider;
    sheet1.getCell(`D${currentRow}`).value = item.capacity;
    
    sheet1.getCell(`E${currentRow}`).value = item.usd;
    sheet1.getCell(`E${currentRow}`).numFmt = '"$"#,##0.00';

    sheet1.getCell(`F${currentRow}`).value = item.inr;
    sheet1.getCell(`F${currentRow}`).numFmt = '"₹"#,##0.00';

    sheet1.getCell(`G${currentRow}`).value = item.annualInr;
    sheet1.getCell(`G${currentRow}`).numFmt = '"₹"#,##0.00';

    sheet1.getCell(`H${currentRow}`).value = item.advantage;

    ['B', 'C', 'D', 'E', 'F', 'G', 'H'].forEach((col, cIdx) => {
      const cell = sheet1.getCell(`${col}${currentRow}`);
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: rowBg } };
      cell.border = thinBorder;
      cell.font = { name: 'Calibri', size: 10, color: { argb: colors.slateDark } };
      if (cIdx >= 3 && cIdx <= 5) {
        cell.alignment = { vertical: 'middle', horizontal: 'right' };
      } else {
        cell.alignment = { vertical: 'middle', horizontal: 'left' };
      }
    });

    currentRow++;
  });

  // Subtotal Row
  sheet1.getRow(currentRow).height = 26;
  sheet1.getCell(`B${currentRow}`).value = 'BASE INFRASTRUCTURE SUBTOTAL';
  sheet1.getCell(`C${currentRow}`).value = 'Expected Standard Workload';
  sheet1.getCell(`D${currentRow}`).value = 'All essential services combined';
  sheet1.getCell(`E${currentRow}`).value = { formula: `SUM(E11:E${currentRow - 1})` };
  sheet1.getCell(`E${currentRow}`).numFmt = '"$"#,##0.00';
  sheet1.getCell(`F${currentRow}`).value = { formula: `SUM(F11:F${currentRow - 1})` };
  sheet1.getCell(`F${currentRow}`).numFmt = '"₹"#,##0.00';
  sheet1.getCell(`G${currentRow}`).value = { formula: `SUM(G11:G${currentRow - 1})` };
  sheet1.getCell(`G${currentRow}`).numFmt = '"₹"#,##0.00';
  sheet1.getCell(`H${currentRow}`).value = 'Highly economical baseline cost';

  ['B', 'C', 'D', 'E', 'F', 'G', 'H'].forEach((col, cIdx) => {
    const cell = sheet1.getCell(`${col}${currentRow}`);
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colors.navyLight } };
    cell.border = thinBorder;
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: colors.navyHeader } };
    if (cIdx >= 3 && cIdx <= 5) {
      cell.alignment = { vertical: 'middle', horizontal: 'right' };
    } else {
      cell.alignment = { vertical: 'middle', horizontal: 'left' };
    }
  });
  currentRow++;

  // Contingency Buffer (15% for college fest surge spikes)
  sheet1.getRow(currentRow).height = 24;
  sheet1.getCell(`B${currentRow}`).value = 'Fest Surge Contingency Buffer (15%)';
  sheet1.getCell(`C${currentRow}`).value = 'Recommended Safety Margin';
  sheet1.getCell(`D${currentRow}`).value = 'Covers extra peak Atlas IOPS & mail bursts';
  sheet1.getCell(`E${currentRow}`).value = { formula: `E${currentRow - 1} * 0.15` };
  sheet1.getCell(`E${currentRow}`).numFmt = '"$"#,##0.00';
  sheet1.getCell(`F${currentRow}`).value = { formula: `F${currentRow - 1} * 0.15` };
  sheet1.getCell(`F${currentRow}`).numFmt = '"₹"#,##0.00';
  sheet1.getCell(`G${currentRow}`).value = { formula: `G${currentRow - 1} * 0.15` };
  sheet1.getCell(`G${currentRow}`).numFmt = '"₹"#,##0.00';
  sheet1.getCell(`H${currentRow}`).value = 'Guarantees zero downtime during annual festivals';

  ['B', 'C', 'D', 'E', 'F', 'G', 'H'].forEach((col, cIdx) => {
    const cell = sheet1.getCell(`${col}${currentRow}`);
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colors.grayRowEven } };
    cell.border = thinBorder;
    cell.font = { name: 'Calibri', size: 9, italic: true, color: { argb: colors.slateMuted } };
    if (cIdx >= 3 && cIdx <= 5) {
      cell.alignment = { vertical: 'middle', horizontal: 'right' };
    } else {
      cell.alignment = { vertical: 'middle', horizontal: 'left' };
    }
  });
  currentRow++;

  // Grand Total Row
  sheet1.getRow(currentRow).height = 30;
  sheet1.getCell(`B${currentRow}`).value = 'TOTAL ESTIMATED ANNUAL BUDGET';
  sheet1.getCell(`C${currentRow}`).value = 'Comprehensive Production Package';
  sheet1.getCell(`D${currentRow}`).value = 'Includes Base + Fest Contingency';
  sheet1.getCell(`E${currentRow}`).value = { formula: `E${currentRow - 2} + E${currentRow - 1}` };
  sheet1.getCell(`E${currentRow}`).numFmt = '"$"#,##0.00';
  sheet1.getCell(`F${currentRow}`).value = { formula: `F${currentRow - 2} + F${currentRow - 1}` };
  sheet1.getCell(`F${currentRow}`).numFmt = '"₹"#,##0.00';
  sheet1.getCell(`G${currentRow}`).value = { formula: `G${currentRow - 2} + G${currentRow - 1}` };
  sheet1.getCell(`G${currentRow}`).numFmt = '"₹"#,##0.00';
  sheet1.getCell(`H${currentRow}`).value = 'Ready for college administration / departmental approval';

  ['B', 'C', 'D', 'E', 'F', 'G', 'H'].forEach((col, cIdx) => {
    const cell = sheet1.getCell(`${col}${currentRow}`);
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colors.totalBg } };
    cell.border = {
      top: { style: 'thin', color: { argb: colors.navyHeader } },
      bottom: { style: 'double', color: { argb: colors.navyHeader } },
      left: { style: 'thin', color: { argb: colors.borderLight } },
      right: { style: 'thin', color: { argb: colors.borderLight } },
    };
    cell.font = { name: 'Calibri', size: 11, bold: true, color: { argb: colors.navyHeader } };
    if (cIdx >= 3 && cIdx <= 5) {
      cell.alignment = { vertical: 'middle', horizontal: 'right' };
    } else {
      cell.alignment = { vertical: 'middle', horizontal: 'left' };
    }
  });


  // -------------------------------------------------------------------------
  // SHEET 2: Cloud vs On-Premise Comparison (College Presentation Ready)
  // -------------------------------------------------------------------------
  const sheet2 = workbook.addWorksheet('Cloud vs On-Premises ROI', {
    views: [{ showGridLines: true }]
  });

  sheet2.columns = [
    { key: 'A', width: 6 },
    { key: 'B', width: 28 },
    { key: 'C', width: 26 },
    { key: 'D', width: 26 },
    { key: 'E', width: 34 },
  ];

  sheet2.mergeCells('B2:E2');
  const compTitle = sheet2.getCell('B2');
  compTitle.value = 'RETURN ON INVESTMENT (ROI) & FEASIBILITY ANALYSIS';
  compTitle.font = { name: 'Calibri', size: 15, bold: true, color: { argb: 'FFFFFFFF' } };
  compTitle.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colors.navyHeader } };
  compTitle.alignment = { vertical: 'middle', horizontal: 'center' };
  sheet2.getRow(2).height = 34;

  sheet2.mergeCells('B3:E3');
  const compSub = sheet2.getCell('B3');
  compSub.value = 'Comparison: Proposed Cloud Stack vs Traditional On-Campus Physical Server Hosting';
  compSub.font = { name: 'Calibri', size: 11, italic: true, color: { argb: colors.slateDark } };
  compSub.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colors.navyLight } };
  compSub.alignment = { vertical: 'middle', horizontal: 'center' };
  sheet2.getRow(3).height = 24;

  const compHeaders = [
    'Evaluation Criteria',
    'Proposed Cloud Stack\n(Vercel + Render + Atlas + SES)',
    'Traditional Physical Server\n(College Lab / Server Room)',
    'Decision Justification for College'
  ];

  sheet2.getRow(5).height = 32;
  compHeaders.forEach((h, idx) => {
    const colLetter = String.fromCharCode(66 + idx);
    const cell = sheet2.getCell(`${colLetter}5`);
    cell.value = h;
    cell.font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colors.navyHeader } };
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    cell.border = thinBorder;
  });

  const comparisonData = [
    {
      metric: 'Capital Expenditure (CapEx)',
      cloud: '₹0 upfront cost',
      onprem: '₹2,50,000 – ₹3,50,000\n(Physical server rack hardware purchase)',
      win: 'Saves 100% of upfront equipment budget.'
    },
    {
      metric: 'Annual Operating Cost (OpEx)',
      cloud: '₹17,000 – ₹25,000 / year total',
      onprem: '₹60,000 – ₹1,20,000 / year\n(Electricity, 24/7 AC, static IP fiber line)',
      win: '75%–80% net operational savings annually.'
    },
    {
      metric: 'Reliability & Uptime SLA',
      cloud: '99.9% Uptime guaranteed\n(Multi-zone cloud data centers)',
      onprem: 'Vulnerable to college power outages, generator switches & campus network cuts',
      win: 'Students can register 24/7 from home without campus server dependency.'
    },
    {
      metric: 'Surge Scalability (10k Students)',
      cloud: 'Elastic auto-scaling\n(Serverless Atlas + Vercel Edge)',
      onprem: 'Fixed CPU/RAM bottlenecks; crashes when 1,000 students register simultaneously',
      win: 'Guaranteed performance during peak festival rush.'
    },
    {
      metric: 'Email Deliverability',
      cloud: 'Amazon SES with verified DKIM\n(Inboxes guaranteed, no spam flags)',
      onprem: 'IP blacklisted rapidly by Gmail & Microsoft due to lack of reputation',
      win: 'Broadcast announcements reach all 10,000 student inboxes.'
    },
    {
      metric: 'Maintenance & IT Staffing',
      cloud: 'Zero server maintenance\n(Fully managed platform)',
      onprem: 'Requires dedicated system administrator for Linux patching & RAID backups',
      win: 'Frees university IT staff from manual maintenance.'
    },
    {
      metric: 'Data Backup & Disaster Recovery',
      cloud: 'Automated point-in-time snapshots across 3 availability zones',
      onprem: 'Manual hard-drive backups; high risk of catastrophic data loss',
      win: 'Audit-ready, tamper-proof student records.'
    }
  ];

  let compRow = 6;
  comparisonData.forEach((row, idx) => {
    sheet2.getRow(compRow).height = 36;
    const isEven = idx % 2 === 0;
    const rowBg = isEven ? colors.grayRowOdd : colors.grayRowEven;

    sheet2.getCell(`B${compRow}`).value = row.metric;
    sheet2.getCell(`C${compRow}`).value = row.cloud;
    sheet2.getCell(`D${compRow}`).value = row.onprem;
    sheet2.getCell(`E${compRow}`).value = row.win;

    ['B', 'C', 'D', 'E'].forEach((col, cIdx) => {
      const cell = sheet2.getCell(`${col}${compRow}`);
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: rowBg } };
      cell.border = thinBorder;
      cell.font = { name: 'Calibri', size: 10, color: { argb: colors.slateDark } };
      cell.alignment = { vertical: 'middle', horizontal: cIdx === 0 ? 'left' : 'center', wrapText: true };
    });

    // Highlight winning column (Cloud) with green accent border or text
    sheet2.getCell(`C${compRow}`).font = { name: 'Calibri', size: 10, bold: true, color: { argb: colors.accentGreen } };

    compRow++;
  });


  // -------------------------------------------------------------------------
  // SHEET 3: Technical Specifications & Traffic Workload
  // -------------------------------------------------------------------------
  const sheet3 = workbook.addWorksheet('Technical Sizing & Workload', {
    views: [{ showGridLines: true }]
  });

  sheet3.columns = [
    { key: 'A', width: 6 },
    { key: 'B', width: 32 },
    { key: 'C', width: 28 },
    { key: 'D', width: 45 },
  ];

  sheet3.mergeCells('B2:D2');
  const techTitle = sheet3.getCell('B2');
  techTitle.value = 'UVMS WORKLOAD SIZING & TECHNICAL SPECIFICATIONS';
  techTitle.font = { name: 'Calibri', size: 15, bold: true, color: { argb: 'FFFFFFFF' } };
  techTitle.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colors.navyHeader } };
  techTitle.alignment = { vertical: 'middle', horizontal: 'center' };
  sheet3.getRow(2).height = 34;

  const techHeaders = ['Workload Metric / Attribute', 'Allocated Capacity', 'Design Rationale & Safety Factor'];
  sheet3.getRow(4).height = 26;
  techHeaders.forEach((h, idx) => {
    const colLetter = String.fromCharCode(66 + idx);
    const cell = sheet3.getCell(`${colLetter}4`);
    cell.value = h;
    cell.font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colors.navyHeader } };
    cell.alignment = { vertical: 'middle', horizontal: 'left' };
    cell.border = thinBorder;
  });

  const techRows = [
    ['Total Registered Student Base', '10,000 Students', 'Complete coverage of undergraduate & postgraduate departments'],
    ['Total Faculty & Administrators', '400+ Faculty / 20 Admins', 'Departmental coordinators, event conveners, Dean of Student Affairs'],
    ['Standard Concurrent Active Users', '20 – 80 concurrent users', 'Normal daily browsing, viewing event certificates, status checking'],
    ['Peak Event Rush Concurrent Users', '500 – 1,500 concurrent users', 'Opening minute of popular college fest/hackathon registrations'],
    ['Average Request Latency Target', '< 120 ms', 'Fast UI response delivered via CDN caching and indexed queries'],
    ['Database Connection Pool Limit', '50 sockets per backend instance', 'Configured in Mongoose (`maxPoolSize: 50`) to prevent DB overload'],
    ['Monthly Email Dispatch Volume', '20,000 – 40,000 emails/month', 'Event registration confirmations, attendance notifications, broadcasts'],
    ['Email Dispatch Speed / Rate', '14 – 50 emails / second', 'Asynchronous queue dispatch via BullMQ avoiding event-loop blocking'],
    ['Data Storage Growth Rate', '~1.5 GB – 3.0 GB per year', 'Stores user profiles, event logs, attendance, and application history'],
    ['Media Storage Requirement', '0 GB (Direct CSS/Vector assets)', 'No external media bucket required; lean, lightweight architecture']
  ];

  let tRow = 5;
  techRows.forEach((r, idx) => {
    sheet3.getRow(tRow).height = 24;
    const isEven = idx % 2 === 0;
    const rowBg = isEven ? colors.grayRowOdd : colors.grayRowEven;

    sheet3.getCell(`B${tRow}`).value = r[0];
    sheet3.getCell(`C${tRow}`).value = r[1];
    sheet3.getCell(`D${tRow}`).value = r[2];

    ['B', 'C', 'D'].forEach(col => {
      const cell = sheet3.getCell(`${col}${tRow}`);
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: rowBg } };
      cell.border = thinBorder;
      cell.font = { name: 'Calibri', size: 10, color: { argb: colors.slateDark } };
      cell.alignment = { vertical: 'middle', horizontal: 'left' };
    });
    sheet3.getCell(`B${tRow}`).font = { name: 'Calibri', size: 10, bold: true, color: { argb: colors.slateDark } };

    tRow++;
  });

  const outputPath = path.join(__dirname, '..', '..', 'UVMS_Infrastructure_Budget_10000_Students.xlsx');
  await workbook.xlsx.writeFile(outputPath);
  console.log(`Excel file successfully created at: ${outputPath}`);
}

createBudgetExcel().catch(err => {
  console.error('Error generating Excel file:', err);
  process.exit(1);
});
