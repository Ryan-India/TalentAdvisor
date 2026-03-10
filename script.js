const documents = window.policyDocuments || [];
const documentList = document.getElementById("documentList");
const documentPreview = document.getElementById("documentPreview");
const docSearch = document.getElementById("docSearch");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatWindow = document.getElementById("chatWindow");

let activeDocumentId = null;

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function findRelevantDocs(query) {
  const terms = query.toLowerCase().split(/\W+/).filter(Boolean);
  if (!terms.length) return [];

  return documents
    .map((doc) => {
      const searchable = `${doc.title} ${doc.category} ${doc.content}`.toLowerCase();
      const score = terms.reduce(
        (acc, term) => acc + (searchable.includes(term) ? 1 : 0),
        0
      );
      return { doc, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.doc);
}

function renderDocuments(filter = "") {
  const query = filter.toLowerCase();
  const filtered = documents.filter((doc) => {
    const haystack = `${doc.title} ${doc.category} ${doc.content}`.toLowerCase();
    return haystack.includes(query);
  });

  if (!filtered.length) {
    documentList.innerHTML = "<li>No matching documents found.</li>";
    return;
  }

  documentList.innerHTML = filtered
    .map(
      (doc) => `
        <li>
          <button class="${doc.id === activeDocumentId ? "active" : ""}" data-doc-id="${doc.id}">
            <strong>${escapeHtml(doc.title)}</strong><br />
            <small>${escapeHtml(doc.category)}</small>
          </button>
        </li>`
    )
    .join("");
}

function showDocument(docId) {
  const doc = documents.find((d) => d.id === docId);
  if (!doc) return;

  activeDocumentId = docId;
  documentPreview.innerHTML = `
    <h3>${escapeHtml(doc.title)}</h3>
    <p><strong>Category:</strong> ${escapeHtml(doc.category)}</p>
    <p>${escapeHtml(doc.content)}</p>
  `;

  renderDocuments(docSearch.value);
}

function appendMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;
  msg.textContent = text;
  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function answerQuestion(question) {
  const scopedDocs = activeDocumentId
    ? documents.filter((d) => d.id === activeDocumentId)
    : documents;

  const relevant = findRelevantDocs(question).filter((doc) =>
    scopedDocs.some((item) => item.id === doc.id)
  );

  if (!relevant.length) {
    return "I couldn't find that in the current policy set. Try rephrasing or choose a document from the Policy Library first.";
  }

  const best = relevant[0];
  return `From ${best.title}: ${best.content}`;
}

renderDocuments();
appendMessage(
  "Hello! I can answer questions using the loaded policy documents. Select a document to narrow the context, or ask me anything.",
  "bot"
);

documentList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-doc-id]");
  if (!button) return;
  showDocument(button.dataset.docId);
});

docSearch.addEventListener("input", (event) => {
  renderDocuments(event.target.value);
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;

  appendMessage(question, "user");
  const reply = answerQuestion(question);
  appendMessage(reply, "bot");
  chatInput.value = "";
});
