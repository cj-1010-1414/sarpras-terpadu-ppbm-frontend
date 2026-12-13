function openPreviewModal(event) {
  event.preventDefault();

  // condition berupa object dlm bentuk string
  const { img, name, category, number, condition, location } = this.dataset;

  // Populate Description table
  document.getElementById("modal-img").src = img;
  document.getElementById("modal-img").alt = name;
  document.getElementById("modal-name").textContent = name;
  document.getElementById("modal-category").textContent = category;
  document.getElementById("modal-number").textContent = number;
  document.getElementById("modal-location").textContent = location;

  const { functional, broken } = JSON.parse(condition);
  document.getElementById("modal-condition-functional").textContent =
    functional;
  document.getElementById("modal-condition-broken").textContent = broken;

  // Populate locked dropdowns and matching hidden inputs
  const nameOption = document.getElementById("report-name-option");
  nameOption.value = name;
  nameOption.textContent = name;
  document.getElementById("report-name-hidden").value = name;

  const categoryOption = document.getElementById("report-category-option");
  categoryOption.value = category;
  categoryOption.textContent = category;
  document.getElementById("report-category-hidden").value = category;

  const locOption = document.getElementById("report-location-option");
  locOption.value = location;
  locOption.textContent = location;
  document.getElementById("report-location-hidden").value = location;

  document.getElementById("preview_modal").showModal();
}

document.querySelectorAll(".daftar a").forEach((a) => {
  a.addEventListener("click", openPreviewModal);
});
