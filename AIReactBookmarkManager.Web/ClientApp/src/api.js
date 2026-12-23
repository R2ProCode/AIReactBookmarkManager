export async function api(path, options = {}) {
    const response = await fetch(`/api${path}`, {
        credentials: 'same-origin',
        ...options,
        headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            ...options.headers
        }
    });
    const data = response.status === 204 ? null : await response.json().catch(() => null);
    if (!response.ok) {
        const validation = data?.errors && Object.values(data.errors).flat().join(' ');
        const error = new Error(data?.message || validation || 'Something went wrong. Please try again.');
        error.status = response.status;
        throw error;
    }
    return data;
}

export const send = (path, method, body) =>
    api(path, { method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
