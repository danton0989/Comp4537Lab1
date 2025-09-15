import { NotesManager } from './note.js';

const SAVE_TIME_KEY = 'saveTime';

class Reader {
    constructor() {
        this.notes = new NotesManager();
    }

    init() {
        this.autoRead();
        this.render();
    }

    autoRead() {
        setInterval(() => {
            this.notes.updateNotes();
            this.render();
        }, 2000);
    }

    render() {
        const cardsContainer = document.getElementById('cards');

        this.notes.renderReadOnlyNotes(cardsContainer);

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
    new Reader().init();
});