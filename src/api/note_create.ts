import axios from "axios";

const API_URL = "http://localhost:8000/ai/notes";

export async function createNote(title: string, content: string) {
    const response = await axios.post(
        API_URL,
        {"title": title, "content": content}
    );

    return response.data;
}