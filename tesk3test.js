function createApiClient(baseUrl) {
    let requestCount = 0;

    return {
        async get(path) {
            requestCount++;

            try {
                const response = await fetch(baseUrl + path);
                return await response.json();
            } catch {
                return { error: "Запит не вдався" };
            }
        },

        getRequestCount() {
            return requestCount;
        }
    };
}

const api = createApiClient("https://jsonplaceholder.typicode.com");

async function test() {
    const data = await api.get("/users/1");
    console.log(data);

    console.log("Кількість запитів:", api.getRequestCount());
}

test();