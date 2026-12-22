/**
 * Parse JSON from a Response, returning a user-friendly error message
 * when the response is not valid JSON (e.g. HTML error page from a down API).
 */
export async function safeJson(res: Response): Promise<unknown> {
    const contentType = res.headers.get('content-type') || ''

    if (!contentType.includes('application/json')) {
        // The API returned something other than JSON (HTML error page, etc.)
        throw new Error('API is not available')
    }

    try {
        return await res.json()
    } catch (e) {
        // Fallback: if JSON.parse fails even though content-type says JSON,
        // still show the friendly message.
        throw new Error('API is not available')
    }
}

/**
 * Return a user-friendly error message when the API call fails.
 * Replaces raw JSON parse errors (e.g. "Unexpected token '<'") with
 * a simple "API is not available" message.
 */
export function friendlyErrorMessage(error: unknown): string {
    const message = error instanceof Error ? error.message : String(error)

    // Detect JSON parse errors caused by non-JSON responses (HTML error pages, etc.)
    if (
        message.includes('Unexpected token') ||
        message.includes('is not valid JSON') ||
        message.includes('<!DOCTYPE') ||
        message.includes('<html') ||
        message.startsWith('<')
    ) {
        return 'API is not available'
    }

    return message
}
