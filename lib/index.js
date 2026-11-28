/**
 * Host entry intentionally has no service dependencies. The submenu runs in
 * the client entry, where its client services are injected separately. A
 * client-only service such as `slots` must not keep the host fiber pending.
 */
export function apply() {}
