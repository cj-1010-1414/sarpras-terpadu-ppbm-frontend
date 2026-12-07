const categorySelect = document.getElementById("category");
const reportGroup = document.getElementById("report-reason-group");
const reportSelect = document.getElementById("report-reason");

categorySelect.addEventListener("change", (e) => {
  const isReport = e.target.value === "report";

  reportGroup.classList.toggle("hidden", !isReport);
  reportSelect.disabled = !isReport;
  reportSelect.required = isReport;

  if (!isReport) {
    reportSelect.value = "";
  }
});
