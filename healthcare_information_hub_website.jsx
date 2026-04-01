<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>HealthInfo Hub</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 p-6">

  <div class="max-w-6xl mx-auto">

    <!-- Header -->
    <div class="flex flex-col md:flex-row justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">HealthInfo Hub</h1>
      <div class="flex items-center gap-2 mt-4 md:mt-0">
        <input id="searchInput" type="text" placeholder="Search health topics..." class="border p-2 rounded" />
        <button onclick="searchArticles()" class="bg-black text-white px-3 py-2 rounded">Search</button>
      </div>
    </div>

    <!-- Banner -->
    <div class="bg-blue-600 text-white p-6 rounded-2xl shadow mb-6">
      <h2 class="text-xl font-semibold">Your Trusted Source for Health Information</h2>
      <p class="mt-2">Access reliable, easy-to-understand health resources anytime.</p>
    </div>

    <!-- Articles -->
    <div id="articles" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"></div>

    <!-- Modal -->
    <div id="modal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div class="bg-white p-6 rounded-2xl max-w-lg">
        <h2 id="modalTitle" class="text-xl font-bold mb-2"></h2>
        <p id="modalContent" class="text-sm"></p>
        <button onclick="closeModal()" class="mt-4 bg-red-500 text-white px-4 py-2 rounded">Close</button>
      </div>
    </div>

    <!-- Footer -->
    <div class="mt-10 text-center text-sm text-gray-500">
      © 2026 HealthInfo Hub | Community Health Education Platform
    </div>

  </div>

<script>
const data = [
  {
    title: "Medical Emergency",
    content: "Call emergency services immediately. Check airway, breathing, and circulation. Provide first aid if trained."
  },
  {
    title: "Blood Donation",
    content: "Blood donation saves lives. Ensure you are healthy, hydrated, and meet eligibility requirements before donating."
  },
  {
    title: "Dengue Prevention",
    content: "Remove stagnant water, clean surroundings, and use mosquito protection to prevent dengue."
  },
  {
    title: "Mental Health First Aid",
    content: "Listen non-judgmentally, provide reassurance, and refer to professional help if needed."
  }
];

function renderArticles(list) {
  const container = document.getElementById("articles");
  container.innerHTML = "";

  list.forEach(item => {
    container.innerHTML += `
      <div class="bg-white p-4 rounded-2xl shadow">
        <h3 class="text-lg font-semibold">${item.title}</h3>
        <p class="mt-2 text-sm">${item.content.substring(0, 60)}...</p>
        <button onclick="openModal('${item.title}', '${item.content}')" class="mt-4 w-full bg-blue-600 text-white p-2 rounded">Read More</button>
      </div>
    `;
  });
}

function openModal(title, content) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalContent").innerText = content;
  document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}

function searchArticles() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = data.filter(item => item.title.toLowerCase().includes(query));
  renderArticles(filtered);
}

// Initial load
renderArticles(data);
</script>

</body>
</html>
