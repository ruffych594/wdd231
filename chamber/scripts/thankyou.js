// Thank you page: show the submitted form data from the URL (GET method)
// (menu and footer dates are handled by navigation.js and date.js)
const params = new URLSearchParams(window.location.search);

const formatDate = (value) => {
  const date = new Date(value);
  if (!value || isNaN(date)) return "Not available";
  return date.toLocaleString("en-ZW", { dateStyle: "long", timeStyle: "short" });
};

const fields = [
  ["First Name", params.get("first")],
  ["Last Name", params.get("last")],
  ["Email", params.get("email")],
  ["Mobile Phone", params.get("phone")],
  ["Business / Organization", params.get("business")],
  ["Date Submitted", formatDate(params.get("timestamp"))],
];

const results = document.querySelector("#results");
fields.forEach(([label, value]) => {
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.textContent = value || "Not provided";
  results.append(dt, dd);
});
