/* The settings the forms need to send email. Only names and "set / missing" are ever logged, never the values. */

const variables = [
  { name: "RESEND_API_KEY", required: true, help: "API key from resend.com/api-keys" },
  { name: "CONTACT_TO_EMAIL", required: true, help: "address that receives the forms" },
  { name: "CONTACT_FROM_EMAIL", required: false, help: "sender on a domain verified in Resend; without it Resend's test sender is used, which only delivers to the Resend account's own address" },
];

/** A setting without spaces or quotes around it. Vercel keeps quotes that were pasted with the value; .env files drop them. */
export const readSetting = (name: string) => (process.env[name] ?? "").trim().replace(/^(["'])(.*)\1$/, "$2").trim();

const isSet = (name: string) => readSetting(name) !== "";

/** A report for the server log: what is set, what is missing, and where to set it */
export function formEnvReport() {
  const missing = variables.filter((v) => v.required && !isSet(v.name));
  const lines = variables.map(({ name, required, help }) =>
    `  ${name}: ${isSet(name) ? "set" : required ? `MISSING (${help})` : `not set, optional (${help})`}`,
  );
  if (missing.length > 0) {
    lines.push(
      process.env.VERCEL
        ? `  This is Vercel (${process.env.VERCEL_ENV ?? "unknown environment"}). Add them in Vercel: your project > Settings > Environment Variables, tick this environment, save, then redeploy.`
        : "  This is a local server. Add them to .env.local (or .env) in the project folder, as NAME=value, then restart the server.",
    );
  }
  return { ready: missing.length === 0, text: lines.join("\n") };
}
