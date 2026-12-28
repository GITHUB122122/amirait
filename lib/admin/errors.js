/* An error whose message is safe and useful to show in the admin. */
export class AdminError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}
