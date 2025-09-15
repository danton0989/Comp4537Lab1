import {
    MSG_WRITE_BUTTON,
    MSG_READ_BUTTON
} from '../lang/messages/en/user.js';

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('write-btn').textContent = MSG_WRITE_BUTTON;
    document.getElementById('read-btn').textContent = MSG_READ_BUTTON;
});