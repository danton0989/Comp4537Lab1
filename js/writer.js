import { NotesManager } from './note.js';

const SAVE_TIME_KEY = 'saveTime';
const LAST_ID_KEY = 'lastNoteId';

class Writer {
    constructor() {
        this.notes = new NotesManager();;
    }

    init() {
        const addBtn = document.getElementById('add-btn');
        addBtn.addEventListener('click', () => this.addNote());

        this.render();
        this.autoSave();
    }

    getNextNoteId() {
        let lastId = parseInt(localStorage.getItem(LAST_ID_KEY), 10);
        if (isNaN(lastId)) lastId = 0;
        const nextId = lastId + 1;
        localStorage.setItem(LAST_ID_KEY, nextId);
        return nextId.toString();
    }

    updateSaveTime() {
        localStorage.setItem(SAVE_TIME_KEY, Date.now());
    }

    // TODO update/save notes roughly every 2seconds, update save time, and rerender
    autoSave() {
        setInterval(() => {
            this.notes.saveNotes();
            this.updateSaveTime();
            this.render();
        }, 2000);
    }

    addNote() {
        const newId = this.getNextNoteId();
        this.notes.addNote(newId, '');
        this.updateSaveTime();
        this.render();
    }

    removeNote(noteId) {
        this.notes.removeNote(noteId);
        this.updateSaveTime();
        this.render();
    }

    render() {
        const cardsContainer = document.getElementById('cards');

        // Find the currently focused textarea and its cursor position
        const activeElement = document.activeElement;
        let focusedNoteId = null;
        let cursorPos = null;
        if (activeElement && activeElement.tagName === 'TEXTAREA' && activeElement.dataset.noteId) {
            focusedNoteId = activeElement.dataset.noteId;
            cursorPos = activeElement.selectionStart;
        }

        this.notes.renderWritableNotes(cardsContainer);

        // Restore focus and cursor position if possible
        if (focusedNoteId) {
            const newTextarea = cardsContainer.querySelector(`textarea[data-note-id='${focusedNoteId}']`);
            if (newTextarea) {
                newTextarea.focus();
                if (cursorPos !== null) {
                    newTextarea.setSelectionRange(cursorPos, cursorPos);
                }
            }
        }

        const saveTime = localStorage.getItem(SAVE_TIME_KEY);
        if (saveTime) {
            const date = new Date(parseInt(saveTime, 10));
            const options = { year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' };
            const formattedDate = date.toLocaleDateString(undefined, options);
            document.getElementById('save-time').textContent = `Last saved: ${formattedDate}`;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Writer().init();
});
