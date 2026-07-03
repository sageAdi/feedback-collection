(function () {
  "use strict";

  const STORAGE_KEY = "feedbackCollector.entries";
  const MAX_NAME_LENGTH = 80;
  const MAX_COMMENT_LENGTH = 500;

  const form = document.querySelector("#feedback-form");
  const reviewerNameInput = document.querySelector("#reviewer-name");
  const productNameInput = document.querySelector("#product-name");
  const ratingInput = document.querySelector("#rating");
  const commentInput = document.querySelector("#review-comment");
  const statusMessage = document.querySelector("#form-status");
  const feedbackList = document.querySelector("#feedback-list");
  const emptyState = document.querySelector("#empty-state");
  const clearButton = document.querySelector("#clear-feedback");

  let entries = loadEntries();

  function loadEntries() {
    try {
      const storedEntries = window.localStorage.getItem(STORAGE_KEY);

      if (!storedEntries) {
        return [];
      }

      const parsedEntries = JSON.parse(storedEntries);

      if (!Array.isArray(parsedEntries)) {
        return [];
      }

      return parsedEntries.filter(isValidStoredEntry);
    } catch (error) {
      showStatus("Saved feedback could not be loaded. Starting with an empty list.", "error");
      return [];
    }
  }

  function isValidStoredEntry(entry) {
    return Boolean(
      entry &&
        typeof entry.id === "string" &&
        typeof entry.reviewerName === "string" &&
        typeof entry.productName === "string" &&
        Number.isInteger(entry.rating) &&
        typeof entry.comment === "string" &&
        typeof entry.createdAt === "string"
    );
  }

  function saveEntries() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      return true;
    } catch (error) {
      showStatus("Feedback could not be saved in this browser.", "error");
      return false;
    }
  }

  function validateForm() {
    const reviewerName = reviewerNameInput.value.trim();
    const productName = productNameInput.value.trim();
    const rating = Number(ratingInput.value);
    const comment = commentInput.value.trim();

    if (!reviewerName || !productName || !ratingInput.value || !comment) {
      return { isValid: false, message: "Complete all fields before saving feedback." };
    }

    if (reviewerName.length > MAX_NAME_LENGTH || productName.length > MAX_NAME_LENGTH) {
      return { isValid: false, message: "Names must be 80 characters or fewer." };
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return { isValid: false, message: "Choose a rating from 1 to 5." };
    }

    if (comment.length > MAX_COMMENT_LENGTH) {
      return { isValid: false, message: "Review comments must be 500 characters or fewer." };
    }

    return {
      isValid: true,
      entry: {
        id: createEntryId(),
        reviewerName,
        productName,
        rating,
        comment,
        createdAt: new Date().toISOString(),
      },
    };
  }

  function createEntryId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }

    return `feedback-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.classList.remove("is-success", "is-error");
    statusMessage.classList.add("is-visible", type === "success" ? "is-success" : "is-error");
  }

  function clearStatus() {
    statusMessage.textContent = "";
    statusMessage.classList.remove("is-visible", "is-success", "is-error");
  }

  function renderEntries() {
    feedbackList.replaceChildren();
    emptyState.classList.toggle("is-hidden", entries.length > 0);
    clearButton.disabled = entries.length === 0;

    entries.forEach((entry) => {
      feedbackList.appendChild(createFeedbackCard(entry));
    });
  }

  function createFeedbackCard(entry) {
    const item = document.createElement("li");
    item.className = "feedback-card";
    item.dataset.feedbackId = entry.id;
    item.dataset.testid = "feedback-card";

    const header = document.createElement("div");
    header.className = "feedback-card__header";

    const titleGroup = document.createElement("div");

    const title = document.createElement("h3");
    title.className = "feedback-card__title";
    title.textContent = entry.productName;

    const meta = document.createElement("p");
    meta.className = "feedback-card__meta";
    meta.textContent = `${entry.reviewerName} · ${formatDate(entry.createdAt)}`;

    const rating = document.createElement("span");
    rating.className = "feedback-card__rating";
    rating.textContent = `${entry.rating}/5`;

    const comment = document.createElement("p");
    comment.className = "feedback-card__comment";
    comment.textContent = entry.comment;

    const actions = document.createElement("div");
    actions.className = "feedback-card__actions";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "button button--danger";
    deleteButton.dataset.action = "delete-feedback";
    deleteButton.dataset.id = entry.id;
    deleteButton.dataset.testid = "delete-feedback";
    deleteButton.textContent = "Delete";

    titleGroup.append(title, meta);
    header.append(titleGroup, rating);
    actions.appendChild(deleteButton);
    item.append(header, comment, actions);

    return item;
  }

  function formatDate(value) {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "Saved locally";
    }

    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  }

  function handleSubmit(event) {
    event.preventDefault();
    clearStatus();

    const result = validateForm();

    if (!result.isValid) {
      showStatus(result.message, "error");
      return;
    }

    entries = [result.entry, ...entries];

    if (!saveEntries()) {
      entries = entries.filter((entry) => entry.id !== result.entry.id);
      renderEntries();
      return;
    }

    form.reset();
    renderEntries();
    showStatus("Feedback saved successfully.", "success");
  }

  function handleListClick(event) {
    const deleteButton = event.target.closest("[data-action='delete-feedback']");

    if (!deleteButton) {
      return;
    }

    const nextEntries = entries.filter((entry) => entry.id !== deleteButton.dataset.id);

    if (nextEntries.length === entries.length) {
      return;
    }

    entries = nextEntries;

    if (saveEntries()) {
      renderEntries();
      showStatus("Feedback deleted.", "success");
    }
  }

  function handleClearAll() {
    if (entries.length === 0) {
      return;
    }

    entries = [];

    if (saveEntries()) {
      renderEntries();
      showStatus("All feedback cleared.", "success");
    }
  }

  form.addEventListener("submit", handleSubmit);
  feedbackList.addEventListener("click", handleListClick);
  clearButton.addEventListener("click", handleClearAll);

  renderEntries();
})();
