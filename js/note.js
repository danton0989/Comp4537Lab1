export const NOTES_KEY = 'notes';

export class Note {
    constructor(id, content = '') {
        this.id = id;
        this.content = content;
    }

    updateContent(newContent) {
        this.content = newContent;
    }

    toJSON() {
        return {
            id: this.id,
            content: this.content
        };
    }

    // renderNote(writable) {
    //     // TODO render individual note (editable or read-only based on context)
    // }
}

export class NotesManager {
    constructor() {
        this.notes = this.loadNotes();
    }

    addNote(id, content) {
        const note = new Note(id, content);
        this.notes.push(note);
        this.saveNotes();
    }

    // TODO load notes from local storage to note objects (Working?)
    loadNotes() {
        const notes = localStorage.getItem(NOTES_KEY);
        const notesArray = notes ? JSON.parse(notes) : [];
        return notesArray.map(noteData => new Note(noteData.id, noteData.content));
    }

    updateNotes() {
        this.notes = this.loadNotes();
    }

    saveNotes() {
        localStorage.setItem(NOTES_KEY, JSON.stringify(this.notes));
    }

    removeNote(noteId) {
        this.notes = this.notes.filter(note => note.id !== noteId);
        this.saveNotes();
    }

    renderWritableNotes(container) {
        container.innerHTML = '';

        this.notes.forEach(note => {
            const card = document.createElement('div');
            card.className = 'card';

            const textarea = document.createElement('textarea');
            textarea.value = note.content;
            textarea.dataset.noteId = note.id; // Add this line
            textarea.addEventListener('input', (e) => {
                note.updateContent(e.target.value);
                this.saveNotes();
            });

            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Remove';
            removeBtn.className = 'remove-btn';
            removeBtn.addEventListener('click', () => {
                this.removeNote(note.id);
                // Re-render after removal
                if (window.writerInstance) {
                    window.writerInstance.render();
                }
            });

            card.appendChild(textarea);
            card.appendChild(removeBtn);
            container.appendChild(card);
        });
    }

    renderReadOnlyNotes(container) {
        container.innerHTML = '';
        this.notes.forEach(note => {
            const card = document.createElement('div');
            card.className = 'read-only';
            card.innerText = note.content;
            container.appendChild(card);
        });
    }

}