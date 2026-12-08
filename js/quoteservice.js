// API-il ninn quote fetch cheyyuka


export async function fetchQuote() {
    const response = await fetch(
        "https://dummyjson.com/quotes/random"
    );

    if (!response.ok) {
        throw new Error("Unable to fetch quote");
    }

    const data = await response.json();

    return {
        quote: data.quote,
        author: data.author
    };
}
