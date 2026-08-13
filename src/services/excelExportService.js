// Excel / CSV Export Service for Statue of Hindubhushan Ticket & Visitor Reports

export const exportTicketsToCSV = (tickets, timeframe = 'today') => {
  if (!tickets || tickets.length === 0) {
    alert("No visitor ticket records found for the selected timeframe.");
    return false;
  }

  // Headers for Excel / CSV Spreadsheet
  const headers = [
    "Booking ID",
    "Primary Visitor Name",
    "Phone Number",
    "Email Address",
    "Visit Date",
    "Time Slot",
    "Package Category",
    "Adults",
    "Children/Students",
    "Seniors",
    "Total Headcount",
    "Total Paid (INR)",
    "Status",
    "Checked-In Gate Entry",
    "Check-In Time",
    "Booking Timestamp"
  ];

  // Map rows
  const rows = tickets.map((t) => {
    const totalHeadcount = (t.adults || 0) + (t.children || 0) + (t.seniors || 0);
    return [
      `"${t.bookingId}"`,
      `"${(t.name || '').replace(/"/g, '""')}"`,
      `"${t.phone || ''}"`,
      `"${t.email || ''}"`,
      `"${t.visitDate || ''}"`,
      `"${t.timeSlot || ''}"`,
      `"${(t.packageName || '').replace(/"/g, '""')}"`,
      t.adults || 0,
      t.children || 0,
      t.seniors || 0,
      totalHeadcount,
      t.totalPaid || 0,
      `"${t.status || 'CONFIRMED'}"`,
      t.isCheckedIn ? "YES" : "NO",
      `"${t.checkInTime ? new Date(t.checkInTime).toLocaleString() : 'N/A'}"`,
      `"${t.bookingTimestamp ? new Date(t.bookingTimestamp).toLocaleString() : ''}"`
    ];
  });

  // Combine CSV content
  const csvString = [
    headers.join(","),
    ...rows.map((r) => r.join(","))
  ].join("\n");

  // Create downloadable Blob
  const blob = new Blob(["\ufeff" + csvString], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  
  const todayStr = new Date().toISOString().split('T')[0];
  link.href = url;
  link.setAttribute("download", `statue_hindubhushan_visitor_report_${timeframe.toLowerCase()}_${todayStr}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return true;
};
