import {notesData} from "../data/notesData.ts";

type NotesListProps = {
    notes: typeof notesData[];
}



export function NotesList({ notes}: NotesListProps) {

    const formatDate = (dateString: any) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="notes-sidebar">
            <h1>List of notes</h1>
            <div className="list-group">
                {notes.map((note: any) => (
                    <a
                        key={note.id}
                        className="list-group-item list-group-item-action note-item"
                    >
                        <h5 className="note-title">{note.title}</h5>
                        <p className="note-content">{note.content}</p>
                        <small className="note-date">{formatDate(note.created_at)}</small>
                    </a>
                    ))}
            </div>
        </div>
    );
}


