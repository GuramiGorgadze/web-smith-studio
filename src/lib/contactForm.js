import { describeEstimate, searchParamsToEstimate } from "@/lib/estimator";

export const EMPTY_CONTACT_VALUES = {
  name: "",
  email: "",
  company: "",
  projectType: "unsure",
  budget: "unsure",
  timeline: "flexible",
  message: "",
  hosting: false,
  consent: false,
  website: "",
};

/** The budget ranges to show for `currency`, in order, with "not sure yet" (which has no currency) last. */
export function budgetOptionsFor(options, currency) {
  return options.filter((option) => !option.currency || option.currency === currency);
}

/**
 * The same budget range in another currency, by position: the second range in dollars becomes the second range
 * in lari. "Not sure yet", and a range that is already in `currency`, stay as they are.
 */
export function budgetInCurrency(options, id, currency) {
  const option = options.find((item) => item.id === id);
  if (!option?.currency || option.currency === currency) return id;
  const from = options.filter((item) => item.currency === option.currency);
  const to = options.filter((item) => item.currency === currency);
  return to[from.indexOf(option)]?.id ?? "unsure";
}

/** The range of `currency` that holds the middle of an estimate (which was worked out in that currency). */
function budgetForEstimate(result, options, currency) {
  const middle = (result.low + result.high) / 2;
  const ranges = options.filter((option) => option.currency === currency);
  const range = ranges.find((option) => typeof option.max === "number" && middle < option.max) ?? ranges.at(-1);
  return range?.id ?? "unsure";
}

/** The budget range that the estimate in the page address falls in, in the visitor's currency, or null. */
export function budgetFromParams(params, i18n) {
  const estimate = searchParamsToEstimate(params, i18n.currency);
  return estimate ? budgetForEstimate(estimate.result, i18n.content.contact.budgetOptions, i18n.currency) : null;
}

/**
 * The estimate the page address describes, written in the visitor's language and currency, or null.
 * Worked out again whenever the currency changes, so the attached estimate always matches the prices on screen.
 */
export function describeEstimateFromParams(params, i18n) {
  const estimate = searchParamsToEstimate(params, i18n.currency);
  return estimate ? describeEstimate(estimate.input, estimate.result, i18n) : null;
}

/**
 * Starting values for the form, taken from the page address.
 *
 * - `/contact?type=landing&hosting=yes` (services and package buttons)
 * - `/contact?type=business&pages=6...` (the "Try it live" estimator)
 *
 * Unknown values are ignored, so a hand-edited link can never put the form in a broken state.
 * `i18n` is what useI18n() returns: the estimate summary and the budget are in the visitor's language and currency.
 */
export function getInitialContactState(params, i18n) {
  const { contact } = i18n.content;
  const estimate = searchParamsToEstimate(params, i18n.currency);
  const requestedType = params.get("type");
  const projectType = contact.projectTypes.some((option) => option.id === requestedType) ? requestedType : "unsure";

  return {
    values: {
      ...EMPTY_CONTACT_VALUES,
      projectType,
      budget: budgetFromParams(params, i18n) ?? "unsure",
      // Asked for on a package card, by the domain and hosting service, or as an add-on in the estimator.
      hosting:
        params.get("hosting") === "yes" ||
        projectType === "hosting" ||
        Boolean(estimate?.input.features.includes("hosting")),
    },
    estimate: estimate ? describeEstimate(estimate.input, estimate.result, i18n) : null,
  };
}

const labelOf = (options, id) => options.find((option) => option.id === id)?.label ?? id;

/**
 * Turns validated form values into the message we receive. Ids become readable labels (in the visitor's
 * language), so the email or form-service notification reads like a note from a person, not a database row.
 * The honeypot field is dropped on purpose.
 *
 * `ids` and `locale` are extras for our own server (server/): the stable option ids let it write its
 * emails in the studio's wording, and `locale` is the language of the visitor's confirmation email.
 * Other form services simply ignore them.
 */
export function buildInquiry(values, estimate, i18n) {
  const { projectTypes, budgetOptions, timelineOptions, mail } = i18n.content.contact;

  return {
    name: values.name,
    email: values.email,
    company: values.company,
    projectType: labelOf(projectTypes, values.projectType),
    budget: labelOf(budgetOptions, values.budget),
    timeline: labelOf(timelineOptions, values.timeline),
    hostingInterest: values.hosting ? mail.hostingYes : mail.hostingNo,
    estimate: estimate?.text ?? "",
    message: values.message,
    ids: {
      projectType: values.projectType,
      budget: values.budget,
      timeline: values.timeline,
      hosting: values.hosting,
    },
    locale: i18n.locale,
  };
}
