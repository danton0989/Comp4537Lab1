import { NotesManager } from './note.js';
import {
    MSG_BACK_BUTTON,
    MSG_LAST_SAVED
} from '../lang/messages/en/user.js';

const SAVE_TIME_KEY = 'saveTime';
const CARDS_ID = 'cards';
const SAVE_TIME_ID = 'save-time';
const BACK_BTN_ID = 'back-btn';

class Reader {
    constructor() {
        this.notes = new NotesManager();
    }

    init() {
        document.getElementById(BACK_BTN_ID).textContent = MSG_BACK_BUTTON;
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
        const cardsContainer = document.getElementById(CARDS_ID);

        this.notes.renderReadOnlyNotes(cardsContainer);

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
    new Reader().init();
});