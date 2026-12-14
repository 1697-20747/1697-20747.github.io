// Where feedback goes: a Google Form owned by the app's maker. People sending feedback see only the form's
// title, never the owner's name or email. No sign-in, no email collected.
// The form has one answer field, so each report is sent as one line: [type] where: message (app version).
// If the form later gets separate questions, fill in their entry ids under `fields` instead of `all`.
const FEEDBACK = {
  formResponse: "https://docs.google.com/forms/d/e/1FAIpQLSewMAaBP1pq6deGSLy3t3Hm-cbyzh2ygf8kdx4vj3ZtUtLsGA/formResponse",
  all: "entry.312982922",
  fields: { type: "", where: "", message: "", version: "" }
};
