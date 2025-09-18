const addBtn = document.getElementById("add-btn");
const namaInput = document.getElementById("nama-input");
const pelanggaranInput = document.getElementById("pelanggaran-input");
const todoList = document.getElementById("todo-list");
const tbody = document.querySelector("#pelanggar-table tbody");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let idCounter = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;

function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach(todo => {
    const li = document.createElement("li");
    li.className = "todo-item";

    const span = document.createElement("span");
    span.textContent = `${todo.nama} : ${todo.pelanggaran}`;

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️ Edit";
    editBtn.className = "edit-btn";
    editBtn.dataset.id = todo.id;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑 Hapus";
    deleteBtn.className = "delete-btn";
    deleteBtn.dataset.id = todo.id;

    const btnGroup = document.createElement("div");
    btnGroup.style.display = "flex";
    btnGroup.style.gap = "10px";
    btnGroup.append(editBtn, deleteBtn);

    li.append(span, btnGroup);
    todoList.appendChild(li);
  });
}

function renderTable() {
  tbody.innerHTML = "";
  if (todos.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 3;
    td.textContent = "Tidak ada data pelanggaran.";
    td.style.textAlign = "center";
    tr.appendChild(td);
    tbody.appendChild(tr);
  } else {
    todos.forEach(todo => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${todo.id}</td>
        <td>${todo.nama}</td>
        <td>${todo.pelanggaran}</td>
      `;
      tbody.appendChild(tr);
    });
  }
}

// Inisialisasi awal
renderTodos();
renderTable();

addBtn.addEventListener("click", () => {
  const nama = namaInput.value.trim();
  const pelanggaran = pelanggaranInput.value.trim();

  if (!nama || !pelanggaran) {
    return Swal.fire({
      icon: "warning",
      title: "Oops!",
      text: "Harap isi kedua kolom terlebih dahulu.",
      confirmButtonText: "Oke",
    });
  }

  todos.push({ id: idCounter++, nama, pelanggaran });
  localStorage.setItem("todos", JSON.stringify(todos));

  renderTodos();
  renderTable();

  namaInput.value = "";
  pelanggaranInput.value = "";
});

todoList.addEventListener("click", e => {
  if (e.target.classList.contains("delete-btn")) {
    const id = parseInt(e.target.dataset.id);
    const li = e.target.closest("li");

    Swal.fire({
      title: "Yakin mau menghapus?",
      text: "Data ini akan hilang permanen!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e53e3e",
      cancelButtonColor: "#3182ce",
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal",
    }).then(result => {
      if (result.isConfirmed) {
        li.style.animation = "fadeOut 0.4s forwards";
        setTimeout(() => {
          todos = todos.filter(todo => todo.id !== id);
          localStorage.setItem("todos", JSON.stringify(todos));
          renderTodos();
          renderTable();
          Swal.fire({ icon: "success", title: "Terhapus!", timer: 1200, showConfirmButton: false });
        }, 400);
      }
    });
  }

  if (e.target.classList.contains("edit-btn")) {
    const id = e.target.dataset.id;
    Swal.fire({
      title: "Membuka editor...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });
    setTimeout(() => {
      window.location.href = `edit.html?id=${id}`;
    }, 1000);
  }
});
