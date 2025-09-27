// Welcoming Speech di Home Page (hanya di index.html)
if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
    document.addEventListener('DOMContentLoaded', function() {
        const userName = prompt('Masukkan nama Anda:');
        const welcomeEl = document.getElementById('welcome');
        if (userName && userName.trim() !== '') {
            welcomeEl.textContent = `Hi ${userName}, welcome to website`;
        } else {
            welcomeEl.textContent = 'Hi Guest, welcome to website';
        }
    });
}

// Form Validation dan Submit Handler (untuk Message Us di home page)
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const resultDiv = document.getElementById('formResult');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Cegah submit default (tidak refresh halaman)

            // Ambil nilai dari fields form
            const name = document.getElementById('name').value.trim();
            const birthdateInput = document.getElementById('birthdate').value; // Format YYYY-MM-DD
            const genderInputs = document.querySelectorAll('input[name="gender"]:checked');
            const gender = genderInputs.length > 0 ? genderInputs[0].value : '';
            const message = document.getElementById('message').value.trim();

            // Fungsi untuk format tanggal dari YYYY-MM-DD ke DD/MM/YYYY
            function formatDate(dateStr) {
                if (!dateStr) return '';
                const date = new Date(dateStr);
                const day = String(date.getDate()).padStart(2, '0');
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const year = date.getFullYear();
                return `${day}/${month}/${year}`;
            }

            // Current date untuk tampilan hasil
            const now = new Date();
            const currentDate = formatDate(now.toISOString().split('T')[0]); // Ambil hari ini

            // Validasi
            let isValid = true;
            let errorMsg = '';

            // Validasi Nama
            if (!name) {
                errorMsg += 'Nama harus diisi.\n';
                isValid = false;
            }

            // Validasi Tanggal Lahir
            if (!birthdateInput) {
                errorMsg += 'Tanggal lahir harus dipilih.\n';
                isValid = false;
            } else {
                const birthDate = new Date(birthdateInput);
                const today = new Date();
                today.setHours(0, 0, 0, 0); // Reset jam untuk perbandingan
                if (birthDate > today) {
                    errorMsg += 'Tanggal lahir tidak boleh di masa depan.\n';
                    isValid = false;
                }
            }

            // Validasi Jenis Kelamin
            if (!gender) {
                errorMsg += 'Jenis kelamin harus dipilih.\n';
                isValid = false;
            }

            // Validasi Pesan
            if (!message) {
                errorMsg += 'Pesan harus diisi.\n';
                isValid = false;
            } else if (message.length < 10) {
                errorMsg += 'Pesan minimal 10 karakter.\n';
                isValid = false;
            }

            // Jika ada error, tampilkan alert
            if (!isValid) {
                alert('Error Validasi:\n' + errorMsg);
                return; // Hentikan eksekusi
            }

            // Jika valid, tampilkan hasil di kotak kanan (#formResult)
            const formattedBirthdate = formatDate(birthdateInput);
            const formData = `
                <h3>Hasil Submit Form</h3>
                <p><strong>Tanggal Pengiriman:</strong> ${currentDate}</p>
                <p><strong>Nama:</strong> ${name}</p>
                <p><strong>Tanggal Lahir:</strong> ${formattedBirthdate}</p>
                <p><strong>Jenis Kelamin:</strong> ${gender}</p>
                <p><strong>Pesan:</strong> ${message}</p>
                <p style="color: #27ae60; font-weight: bold;">Terima kasih! Pesan Anda telah diterima.</p>
            `;
            resultDiv.innerHTML = formData;
            resultDiv.style.display = 'block'; // Tampilkan kotak (jika hidden via CSS)

            // Reset form setelah submit
            form.reset();

            // Alert sukses
            alert('Form berhasil dikirim! Lihat hasil di sebelah kanan.');
        });
    }
});