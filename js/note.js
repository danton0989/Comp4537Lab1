export const NOTES_KEY = 'notes';
const REMOVE_LABEL = 'Remove';
const CARD_CLASS = 'card';
const READ_ONLY_CLASS = 'read-only';
const REMOVE_BTN_CLASS = 'remove-btn';
const DIV = 'div';
const TEXTAREA = 'textarea';
const BUTTON = 'button';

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
            const card = document.createElement(DIV);
            card.className = CARD_CLASS;

            const textarea = document.createElement(TEXTAREA);
            textarea.value = note.content;
            textarea.dataset.noteId = note.id;
            textarea.addEventListener('input', (e) => {
                note.updateContent(e.target.value);
                this.saveNotes();
            });

            const removeBtn = document.createElement(BUTTON);
            removeBtn.textContent = REMOVE_LABEL;
            removeBtn.className = REMOVE_BTN_CLASS;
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
            const card = document.createElement(DIV);
            card.className = READ_ONLY_CLASS;
            card.innerText = note.content;
            container.appendChild(card);
        });
    }

}