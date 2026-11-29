// Sets the footer copyright year to the current year.
// Reference: MDN, Date.prototype.getFullYear()
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getFullYear
document.getElementById("current-year").textContent = new Date().getFullYear();