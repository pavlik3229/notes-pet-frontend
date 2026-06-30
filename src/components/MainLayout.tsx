import {Nav} from "./Nav.tsx";
import {NotesList} from "./NotesList.tsx";
import {notesData} from "../data/notesData.ts";
import {MainContent} from "./MainContent.tsx";

type MainLayoutProps = {
    notes: typeof notesData[];
}

export function MainLayout({ notes }: MainLayoutProps) {
    return (
        <div className="main-layout">
            <Nav />
            <NotesList notes={notes}/>
            <MainContent />
        </div>
    )
}