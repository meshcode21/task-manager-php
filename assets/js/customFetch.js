async function customFetch(endpoint, option) {
    const baseURL = "http://task-manager.localhost/"
    return await fetch(baseURL + endpoint, option);
}