import { useRef, useState } from "react";
import { createNote } from "../api/note_create.ts";

export function SearchCreateForm() {
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const titleRef = useRef<HTMLTextAreaElement | null>(null);

    const [bodyInputVal, setBodyInputVal] = useState("");
    const [titleInputVal, setTitleInputVal] = useState("");

    const handleInput = () => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        textarea.style.height = "auto";

        if (textarea.value === "") {
            textarea.style.height = "";
        } else {
            textarea.style.height = `${textarea.scrollHeight}px`;
        }

        setBodyInputVal(textarea.value);
    };

    const handleTitleInput = () => {
        const textarea = titleRef.current;
        if (!textarea) return;

        textarea.style.height = "auto";

        if (textarea.value === "") {
            textarea.style.height = "";
        } else {
            textarea.style.height = `${textarea.scrollHeight}px`;
        }

        setTitleInputVal(textarea.value);
    };

    const handleCreate = async () => {
        try {
            const NewNote = await createNote(titleInputVal, bodyInputVal);
            console.log('New Note created', NewNote);

            setBodyInputVal("");
            setTitleInputVal("");

            if (textareaRef.current) {
                textareaRef.current.style.height = "";
            }
            if (titleRef.current) {
                titleRef.current.style.height = "";
            }

        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="search-create-form form-floating">
            <textarea
                ref={textareaRef}
                value={bodyInputVal}
                className="form-control auto-grow-textarea rounded-5"
                placeholder="Type here to search or create note"
                id="floatingTextarea"
                onInput={handleInput}
                rows={3}
            />
            <label htmlFor="floatingTextarea">
                Type to search or create note
            </label>

            {(bodyInputVal.trim() !== "" || titleInputVal !== "") && (
                <div className="form-actions-block animate-fade-in">
                    <div className="form-floating mb-2 mt-2">
                        <textarea
                            ref={titleRef}
                            value={titleInputVal}
                            rows={1}
                            className="form-control rounded-4 auto-grow-title"
                            id="titleInput"
                            placeholder="Title (optional)"
                            maxLength={255}
                            onInput={handleTitleInput}
                        />
                        <label htmlFor="titleInput">Title (optional)</label>
                    </div>

                    <div className="d-flex gap-2 justify-content-center">
                        <button type="button">
                            Find
                        </button>
                        <button type="button" onClick={handleCreate}>
                            Create
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}