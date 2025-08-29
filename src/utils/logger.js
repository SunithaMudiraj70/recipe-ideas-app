export function logEvent(message) {
  // Simple audit trail via console; could be extended to remote logging
  // Example: logEvent("Search: chicken")
  // eslint-disable-next-line no-console
  console.log(`[LOG] ${new Date().toISOString()} - ${message}`);
}
