import axios from "axios";

const API_URL = "http://localhost:8000/ai/notes";

export async function fetchNotes(limit = 20, offset = 0) {
    const response = await axios.get(API_URL, {
        params: {
            limit: limit,
            offset: offset
        }
    });

    return response.data;
}