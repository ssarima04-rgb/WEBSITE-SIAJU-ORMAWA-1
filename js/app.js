document.addEventListener("DOMContentLoaded", () => {
  const dateNode = document.getElementById("currentDate");
  if (dateNode) dateNode.textContent = new Date().toLocaleDateString("id-ID", {
    weekday:"long", day:"numeric", month:"long", year:"numeric"
  });

  const form = document.getElementById("proposalForm");
  if (!form) return;

  const start = form.elements.startDate;
  const end = form.elements.endDate;
  const today = new Date().toISOString().slice(0,10);
  start.min = today;
  end.min = today;

  start.addEventListener("change", () => {
    end.min = start.value || today;
    if (end.value && end.value < start.value) end.value = start.value;
  });

  function validFile(input, required) {
    const file = input.files[0];
    if (!file) return !required;
    const isProposal = input.id === "proposal";
    const allowed = isProposal
      ? file.name.toLowerCase().endsWith(".pdf")
      : /\.(pdf|jpg|jpeg|png)$/i.test(file.name);
    if (!allowed) { alert("Format file tidak sesuai."); input.value = ""; return false; }
    if (file.size > 5 * 1024 * 1024) { alert("Ukuran file maksimal 5 MB."); input.value = ""; return false; }
    return true;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (end.value < start.value) { alert("Tanggal selesai tidak boleh sebelum tanggal kegiatan."); return; }
    if (!validFile(form.elements.proposal, true) || !validFile(form.elements.supporting, false)) return;

    const d = Object.fromEntries(new FormData(form).entries());
    d.proposalName = form.elements.proposal.files[0]?.name || "";
    d.supportingName = form.elements.supporting.files[0]?.name || "";
    d.status = "Menunggu pemeriksaan";
    d.submittedAt = new Date().toISOString();

    const list = JSON.parse(localStorage.getItem("siajOrmawaSubmissions") || "[]");
    list.push(d);
    localStorage.setItem("siajOrmawaSubmissions", JSON.stringify(list));
    localStorage.setItem("siajOrmawaLatestSubmission", JSON.stringify(d));

    const result = document.getElementById("result");
    const summary = document.getElementById("summary");
    const rows = [
      ["Nama kegiatan", d.eventName], ["Organisasi", d.organization],
      ["Tanggal", `${d.startDate} s.d. ${d.endDate}`],
      ["Status", d.status], ["Proposal", d.proposalName]
    ];
    summary.replaceChildren();
    rows.forEach(([label, value]) => {
      const dt = document.createElement("dt"); dt.textContent = label;
      const dd = document.createElement("dd"); dd.textContent = value;
      summary.append(dt, dd);
    });
    result.style.display = "block";
    result.scrollIntoView({behavior:"smooth", block:"center"});
  });

  const tableBody = document.querySelector("#submissionTable tbody");
  if (tableBody) {
    const list = JSON.parse(localStorage.getItem("siajOrmawaSubmissions") || "[]");
    if (!list.length) {
      tableBody.innerHTML = '<tr><td colspan="4" class="empty">Belum ada pengajuan. Silakan ajukan kegiatan terlebih dahulu.</td></tr>';
    } else {
      tableBody.replaceChildren();
      list.slice().reverse().forEach(item => {
        const tr = document.createElement("tr");
        [item.eventName, item.organization, item.startDate, item.status].forEach((value, index) => {
          const td = document.createElement("td"); td.textContent = value || "-";
          if (index === 3) {
            const badge = document.createElement("span");
            badge.className = "status pending"; badge.textContent = value || "Menunggu pemeriksaan";
            td.replaceChildren(badge);
          }
          tr.appendChild(td);
        });
        tableBody.appendChild(tr);
      });
    }
  }
});
