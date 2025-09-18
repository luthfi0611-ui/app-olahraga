const namaInput = document.getElementById('edit-nama');
const pelanggaranInput = document.getElementById('edit-pelanggaran');
const saveBtn = document.getElementById('save-btn');

// Ambil ID dari URL
const urlParams = new URLSearchParams(window.location.search);
const todoId = parseInt(urlParams.get('id'), 10);

// Validasi ID dari URL
if (isNaN(todoId)) {
  Swal.fire({
    icon: 'error',
    title: 'ID Tidak Valid',
    text: 'URL tidak mengandung ID tugas yang benar.',
    confirmButtonText: 'Kembali',
  }).then(() => {
    window.location.href = 'index.html';
  });
  throw new Error('ID tidak valid');
}

// Ambil data dari localStorage
let todos = JSON.parse(localStorage.getItem('todos')) || [];
const todoIndex = todos.findIndex(todo => todo.id === todoId);

// Jika data ditemukan, tampilkan di input
if (todoIndex !== -1) {
  namaInput.value = todos[todoIndex].nama;
  pelanggaranInput.value = todos[todoIndex].pelanggaran;
} else {
  Swal.fire({
    icon: 'error',
    title: 'Data Tidak Ditemukan',
    text: 'Tugas dengan ID tersebut tidak ditemukan.',
    confirmButtonText: 'Kembali',
  }).then(() => {
    window.location.href = 'index.html';
  });
  throw new Error('Data tidak ditemukan');
}

// Saat tombol Simpan ditekan
saveBtn.addEventListener('click', function () {
  const newNama = namaInput.value.trim();
  const newPelanggaran = pelanggaranInput.value.trim();

  // Validasi kolom
  if (!newNama || !newPelanggaran) {
    Swal.fire({
      icon: 'warning',
      title: 'Oops!',
      text: 'Harap isi semua kolom sebelum menyimpan.',
      confirmButtonText: 'Oke',
    });
    return;
  }

  // Update data
  todos[todoIndex].nama = newNama;
  todos[todoIndex].pelanggaran = newPelanggaran;

  // Simpan kembali ke localStorage
  localStorage.setItem('todos', JSON.stringify(todos));

  // Tampilkan alert sukses
  Swal.fire({
    icon: 'success',
    title: 'Berhasil Disimpan!',
    text: 'Data siswa berhasil diperbarui.',
    showConfirmButton: false,
    timer: 1500,
    timerProgressBar: true,
    willClose: () => {
      window.location.href = 'index.html';
    }
  });
});

if (target.classList.contains("delete-btn")) {
  const id = parseInt(target.getAttribute("data-id"));
  const li = target.closest("li");
  
  // Tambahin class animasi sebelum dihapus
  li.classList.add("removing");
  setTimeout(() => {
    todos = todos.filter((todo) => todo.id !== id);
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
    renderTable();
  }, 400); // sesuai durasi fadeOut
}


