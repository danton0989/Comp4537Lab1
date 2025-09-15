import { NotesManager } from './note.js';
import {
    MSG_ADD_NOTE,
    MSG_LAST_SAVED,
    MSG_BACK_BUTTON
} from '../lang/messages/en/user.js';

const SAVE_TIME_KEY = 'saveTime';
const LAST_ID_KEY = 'lastNoteId';
const CARDS_ID = 'cards';
const SAVE_TIME_ID = 'save-time';
const ADD_BTN_ID = 'add-btn';
const BACK_BTN_ID = 'back-btn';

class Writer {
    constructor() {
        this.notes = new NotesManager();;
    }

    init() {
        document.getElementById(BACK_BTN_ID).textContent = MSG_BACK_BUTTON;
        const addBtn = document.getElementById(ADD_BTN_ID);
        addBtn.textContent = MSG_ADD_NOTE;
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
        const cardsContainer = document.getElementById(CARDS_ID);

        // Find the currently focused textarea and its cursor position (ChatGPT helped me with this part)
        const activeElement = document.activeElement;
        let focusedNoteId = null;
        let cursorPos = null;
        if (activeElement && activeElement.tagName === 'TEXTAREA' && activeElement.dataset.noteId) {
            focusedNoteId = activeElement.dataset.noteId;
            cursorPos = activeElement.selectionStart;
        }

        this.notes.renderWritableNotes(cardsContainer);

        // Restore focus and cursor position if possible (ChatGPT helped me with this part)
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
            document.getElementById(SAVE_TIME_ID).textContent = MSG_LAST_SAVED + formattedDate;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Writer().init();
});
