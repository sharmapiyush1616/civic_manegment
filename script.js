const form = document.getElementById("issueForm");
const imageInput = document.getElementById("image");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const file = imageInput.files[0];

  if (!file) {
    alert("Please upload an image");
    return;
  }

  const reader = new FileReader();

  reader.onload = function () {
    const issue = {
      title: document.getElementById("title").value,
      category: document.getElementById("category").value,
      location: document.getElementById("location").value,
      description: document.getElementById("description").value,
      image: reader.result,
      status: "Pending",
      date: new Date().toLocaleDateString()
    };

    let issues = JSON.parse(localStorage.getItem("issues")) || [];
    issues.push(issue);
    localStorage.setItem("issues", JSON.stringify(issues));

    alert("Problem submitted successfully!");
    form.reset();
  };

  reader.readAsDataURL(file);
});