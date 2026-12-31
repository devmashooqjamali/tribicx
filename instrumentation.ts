import { formEnvReport } from "./app/lib/formEnv";

/** Runs once when a server starts: says in the log whether the forms can send email */
export function register() {
  const { ready, text } = formEnvReport();
  if (ready) console.info(`Form email settings: ready\n${text}`);
  else console.warn(`Form email settings: forms will NOT be sent\n${text}`);
}
