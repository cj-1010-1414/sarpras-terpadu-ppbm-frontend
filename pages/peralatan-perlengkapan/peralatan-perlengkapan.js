const modal = document.getElementById("preview_modal");
const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalCategory = document.getElementById("modal-category");
const modalHeaderCategory = document.getElementById("modal-header-category");
const modalNumber = document.getElementById("modal-number");
const modalLocation = document.getElementById("modal-location");
const modalFunctional = document.getElementById("modal-condition-functional");
const modalBroken = document.getElementById("modal-condition-broken");
const modalBrokenBox = document.getElementById("modal-condition-broken-box");
const reportDetails = document.getElementById("report-details");

let lastOpenedKey = "";

function openPreviewModal(event) {
  event.preventDefault();

  // condition berupa object dlm bentuk string
  const { img, name, category, number, condition, location } =
    event.currentTarget.dataset;
  const { functional = 0, broken = 0 } = JSON.parse(condition);

  // Populate modal header & description table
  modalImg.src = img;
  modalImg.alt = name;
  modalName.textContent = name;
  modalCategory.textContent = category;
  modalHeaderCategory.textContent = category;
  modalHeaderCategory.classList.toggle(
    "badge-primary",
    category === "Peralatan",
  );
  modalHeaderCategory.classList.toggle(
    "badge-secondary",
    category !== "Peralatan",
  );
  modalNumber.textContent = number;
  modalLocation.textContent = location;

  // Populate condition pills & highlight broken count > 0
  modalFunctional.textContent = functional;
  modalBroken.textContent = broken;

  const hasBroken = Number(broken) > 0;
  modalBrokenBox.classList.toggle("bg-error/10", hasBroken);
  modalBrokenBox.classList.toggle("border-error/25", hasBroken);
  modalBrokenBox.classList.toggle("bg-base-200", !hasBroken);
  modalBrokenBox.classList.toggle("border-base-300", !hasBroken);
  modalBroken.classList.toggle("text-error", hasBroken);
  modalBroken.classList.toggle("text-base-content/70", !hasBroken);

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

  // Reset draft only when switching to a different item
  const itemKey = `${category}:${name}:${location}`;
  if (reportDetails && lastOpenedKey !== itemKey) {
    reportDetails.value = "";
    lastOpenedKey = itemKey;
  }

  modal.showModal();
}

document.querySelectorAll(".daftar a").forEach((a) => {
  a.addEventListener("click", openPreviewModal);
});
