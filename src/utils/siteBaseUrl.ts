const baseUrl = import.meta.env.BASE_URL;

export const siteBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
