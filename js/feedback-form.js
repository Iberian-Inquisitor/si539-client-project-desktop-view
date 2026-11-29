// Accessible feedback form: inline error messages, an error summary, a character counter,
// and submission to Formspree without leaving the page. Without JavaScript the form still
// posts normally and the browser's built-in required-field checks apply.
// Written with Claude Code (Anthropic).
// References:
// GOV.UK Design System, "Error summary" and "Error message" patterns
//   https://design-system.service.gov.uk/components/error-summary/
// Formspree, "Submit with AJAX"
//   https://help.formspree.io/hc/en-us/articles/360013470814-Submit-forms-with-JavaScript-AJAX
// MDN, "Client-side form validation"
//   https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation

const form = document.getElementById("feedback-form");
const summary = document.getElementById("form-errors");
const summaryList = summary.querySelector("ul");
const status = document.getElementById("form-status");
const feedback = document.getElementById("feedback");
const counter = document.getElementById("feedback-count");

// Our own messages replace the browser's validation bubbles once the script is running.
form.noValidate = true;

const messages = {
  "first-name": "Enter your first name.",
  "last-name": "Enter your last name.",
  "email": "Enter an email address, like name@umich.edu.",
  "program": "Select your academic program.",
  "stage": "Select your current or most recent project stage.",
  "feedback": "Enter your feedback."
};

function updateCounter() {
  counter.textContent = feedback.value.length + " of 1000 characters used.";
}

// Shows or clears the inline error for one field. Radio groups get one message on their fieldset.
function setError(name, message) {
  const isStage = name === "stage";
  const target = isStage ? document.getElementById("stage-group") : document.getElementById(name);
  const holder = isStage ? target : target.parentElement;
  const errorId = name + "-error";
  let error = document.getElementById(errorId);
  const inputs = isStage ? form.querySelectorAll('input[name="stage"]') : [target];

  if (!message) {
    if (error) {
      error.remove();
    }
    holder.classList.remove("has-error");
    inputs.forEach(function (input) {
      input.removeAttribute("aria-invalid");
    });
    return;
  }

  if (!error) {
    error = document.createElement("p");
    error.id = errorId;
    error.className = "field-error";
    const legendOrLabel = isStage ? target.querySelector("legend") : holder.querySelector("label");
    legendOrLabel.after(error);
  }
  error.textContent = message;
  holder.classList.add("has-error");
  inputs.forEach(function (input) {
    input.setAttribute("aria-invalid", "true");
    const describedBy = (input.getAttribute("aria-describedby") || "").split(" ").filter(Boolean);
    if (!describedBy.includes(errorId)) {
      describedBy.unshift(errorId);
      input.setAttribute("aria-describedby", describedBy.join(" "));
    }
  });
}

function validate() {
  const problems = [];
  Object.keys(messages).forEach(function (name) {
    let valid;
    if (name === "stage") {
      valid = form.querySelector('input[name="stage"]:checked') !== null;
    } else {
      const field = document.getElementById(name);
      valid = field.value.trim() !== "" && field.checkValidity();
    }
    setError(name, valid ? "" : messages[name]);
    if (!valid) {
      problems.push(name);
    }
  });
  return problems;
}

function showSummary(problems) {
  summaryList.innerHTML = "";
  problems.forEach(function (name) {
    const link = document.createElement("a");
    link.href = "#" + (name === "stage" ? "stage-preparing" : name);
    link.textContent = messages[name];
    const item = document.createElement("li");
    item.append(link);
    summaryList.append(item);
  });
  summary.hidden = false;
  summary.focus();
}

feedback.addEventListener("input", updateCounter);

// Re-check a field as soon as the student fixes it, so stale errors disappear.
form.addEventListener("change", function (event) {
  const name = event.target.name;
  if (messages[name] && document.getElementById(name + "-error")) {
    validate();
  }
});

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  status.textContent = "";
  const problems = validate();
  if (problems.length > 0) {
    showSummary(problems);
    return;
  }
  summary.hidden = true;

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  status.textContent = "Sending your feedback…";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });
    if (!response.ok) {
      throw new Error("Formspree returned " + response.status);
    }
    form.reset();
    updateCounter();
    status.textContent = "Thank you! Your feedback was sent to the Engaged Learning Office.";
  } catch (error) {
    status.textContent = "Sorry, your feedback could not be sent. Please try again, or email umsi.engagement@umich.edu.";
  } finally {
    button.disabled = false;
  }
});
