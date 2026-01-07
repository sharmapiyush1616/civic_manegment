const container = document.getElementById("issuesContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");

//admin.js
function loadIssues() {
  let issues = JSON.parse(localStorage.getItem("issues")) || [];
  container.innerHTML = "";

  // Apply filters
  const searchText = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const status = statusFilter.value;

  let filtered = issues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchText) || 
                          issue.location.toLowerCase().includes(searchText);
    const matchesCategory = category === "" || issue.category === category;
    const matchesStatus = status === "" || issue.status === status;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  if (filtered.length === 0) {
    container.innerHTML = "<p>No issues found.</p>";
    return;
  }

  filtered.forEach((issue, index) => {
    const div = document.createElement("div");
    div.classList.add("issueCard");

    div.innerHTML = `
  <h3>${issue.title}</h3>
  <p><strong>Category:</strong> ${issue.category}</p>
  <p><strong>Location:</strong> ${issue.location}</p>
  <p><strong>Description:</strong> ${issue.description}</p>
  <p><strong>Date:</strong> ${issue.date}</p>
  <p><strong>Status:</strong> ${issue.status}</p>

  <img src="${issue.image}" alt="Problem Image" class="issueImage">

  <button onclick="changeStatus(${index})">Next Status</button>
  <button onclick="deleteIssue(${index})" class="deleteBtn">Delete</button>

  <hr>
`;

    container.appendChild(div);
  });
}

function changeStatus(index) {
  let issues = JSON.parse(localStorage.getItem("issues")) || [];
  const statusOrder = ["Pending", "In Progress", "Resolved"];
  let currentStatus = issues[index].status;
  let nextStatus = statusOrder[(statusOrder.indexOf(currentStatus) + 1) % statusOrder.length];
  issues[index].status = nextStatus;
  localStorage.setItem("issues", JSON.stringify(issues));
  loadIssues();
}
function deleteIssue(index) {
  let issues = JSON.parse(localStorage.getItem("issues")) || [];

  if (!confirm("Are you sure you want to delete this report?")) return;

  issues.splice(index, 1);

  localStorage.setItem("issues", JSON.stringify(issues));

  loadIssues();
}


// Event listeners for filters
searchInput.addEventListener("input", loadIssues);
categoryFilter.addEventListener("change", loadIssues);
statusFilter.addEventListener("change", loadIssues);

// Initial load
loadIssues();
