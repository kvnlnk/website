/**
 * sessionStorage wrappers that never throw. Accessing storage raises a
 * SecurityError when the browser blocks site data (strict privacy settings,
 * sandboxed iframes); callers should then behave as if nothing was stored.
 */
export function sessionGet(key: string): string | null {
	try {
		return sessionStorage.getItem(key);
	} catch {
		return null;
	}
}

export function sessionSet(key: string, value: string): void {
	try {
		sessionStorage.setItem(key, value);
	} catch {
		// Storage unavailable: nothing gets cached, which is fine
	}
}
