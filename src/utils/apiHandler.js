// Custom error class for handling API errors
export class ApiError extends Error {
    constructor(statusCode, message, data = null) {
        super(message); // Passes the message to the built-in Error class

        this.name = "ApiError";
        this.statusCode = statusCode;
        this.data = data;
    }
}

export const apiRequest = async (url, options = {}) => {
    try {
        const response = await fetch(url, options);

        // Get the response format from HTTP headers
        const contentType = response.headers.get('content-type');

        // Parse JSON responses as objects, otherwise read as text
        const data = contentType?.includes('application/json')
            ? await response.json()
            : await response.text();

        // Check if the HTTP request was successful
        if (!response.ok) {
            throw new ApiError(
                response.status,
                `Request failed: ${response.statusText}`,
                data
            );
        }
        return data;

    } catch (e) {
        // Rethrow if the error is already in our custom format
        if (e instanceof ApiError) {
            throw e;
        }

        // Convert unexpected errors into our custom API error
        throw new ApiError(0, e.message || "Network error occurred");
    }
};