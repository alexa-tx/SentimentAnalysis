export interface AnalyzeResponse {
    sentiment: "positive" | "neutral" | "negative";
    score: number;
}

export async function analyzeText(text: string): Promise<AnalyzeResponse> {
    const response = await fetch("http://localhost:5000/", { //заменить
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
    });

    return response.json();
}
