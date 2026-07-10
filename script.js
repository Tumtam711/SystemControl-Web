document.addEventListener('DOMContentLoaded', () => {
  const downloadBtn = document.getElementById('downloadBtn');

  downloadBtn.addEventListener('click', (e) => {
    e.preventDefault();
    alert('กำลังเตรียมไฟล์ดาวน์โหลด (จำลองปุ่ม) - ในอนาคตจะลิงก์ไปยังไฟล์ .exe จริงครับ!');
  });
});
