/**
 * Validasi format IP Address (IPv4)
 * @param {string} ip - IP address yang akan divalidasi
 * @returns {boolean}
 */
export function isValidIP(ip) {
  const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;

  if (!ipRegex.test(ip)) return false;

  const parts = ip.split('.');
  return parts.every(part => {
    const num = parseInt(part, 10);
    return num >= 0 && num <= 255;
  });
}

/**
 * Format tanggal dari YYYY-MM-DD ke DD/MM/YYYY
 * @param {string} dateString - Tanggal format YYYY-MM-DD
 * @returns {string}
 */
export function formatDate(dateString) {
  const [year, month, day] = dateString.split('-');
  return `${day}/${month}/${year}`;
}

/**
 * Generate nama file dari customer name
 * @param {string} customerName
 * @returns {string}
 */
export function generateFileName(customerName) {
  return customerName
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '') + '.txt';
}

/**
 * Generate konten file konfigurasi LoopStream
 */
export function generateFileContent({ packageType, customerName, ipAddress, expiryDate }) {
  const formattedDate = formatDate(expiryDate);

  return `${packageType}
Nama Pemesan: ${customerName}
IP Address: ${ipAddress}:5000
User: admin
Password: admin
Tanggal Masa Berlaku Sampai: ${formattedDate}

CARA AKSES
Buka Browser CHROME, Masukkan alamat : http://${ipAddress}:5000
klik lanjutkan ke situs
Masukkan User Dan Passwordnya
Simak Link Tutorialnya Di Sini https://bit.ly/loopstream
Pastikan alamat link ip tidak diberitahukan ke orang lain, cukup Anda saja.
Terima kasih, semoga Sukses dan Lancar, AMINN .`;
}

/**
 * Trigger download file .txt
 */
export function downloadTextFile(content, fileName) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Format timestamp untuk display
 */
export function formatTimestamp(timestamp) {
  const date = new Date(timestamp);
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
