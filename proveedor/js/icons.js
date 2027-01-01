/* The service icons. The server names them after the app's icon set
 * (`musical-notes`, `bed`…); each name maps to a line drawing kept here, so no
 * icon font is ever downloaded. Every path is a constant of this file: an
 * unknown name gets the neutral briefcase, never server text. */
import { lineIcon } from '../../rsvp/js/gallery.js?v=20270101i';

var BRIEFCASE = 'M4 8h16v12H4zM9 8V5h6v3M4 13h16';

export var ICONS = {
    'musical-notes': 'M9 18V5l11-2v13M4 18a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M15 16a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',
    camera: 'M4 7h3l2-2h6l2 2h3v12H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    videocam: 'M3 6h12v12H3zM15 11l6-4v10l-6-4',
    restaurant: 'M5 3v6a2.5 2.5 0 0 0 5 0V3M7.5 3v18M17 21v-7M17 14c-2 0-3-2-3-5.5s1-5.5 3-5.5z',
    bulb: 'M9 18h6M10 21h4M9 15c0-2-3-3-3-6.5a6 6 0 0 1 12 0c0 3.5-3 4.5-3 6.5z',
    wine: 'M7 3h10l-1 6a4 4 0 0 1-8 0zM12 13v8M8 21h8',
    balloon: 'M12 16c-3 0-6-3.5-6-7a6 6 0 0 1 12 0c0 3.5-3 7-6 7zM12 16v2c0 2-2 1.5-2 4',
    sparkles: 'M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8zM19 3v4M17 5h4M19 17v4M17 19h4',
    business: 'M4 21V4h10v17M14 9h6v12M3 21h18M8 8h2M8 12h2M8 16h2M17 13v0M17 17v0',
    bed: 'M3 19V6M3 16h18M21 19v-5a3 3 0 0 0-3-3H3M7 11V9h5v2',
    clipboard: 'M6 5h12v16H6zM9 3h6v4H9zM9 12h6M9 16h4',
    happy: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 14c1 2 2.5 3 4 3s3-1 4-3M9 9v1M15 9v1',
    'shield-checkmark': 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5',
    briefcase: BRIEFCASE,
    chat: 'M4 20l1.5-4A8 8 0 1 1 8.5 19z',
    at: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM16 8v5.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-4 7.5',
    link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',
    // The page's own: the event's facts, a confirmed answer, what the app adds.
    calendar: 'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4',
    pin: 'M12 21c-4-4-7-7.5-7-11a7 7 0 0 1 14 0c0 3.5-3 7-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    phone: 'M7 3h10v18H7zM11 18h2',
    person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6 8-6s8 2 8 6',
    images: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6',
    mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
};

export function serviceIcon(name, d, className) {
    var known = typeof name === 'string' && Object.prototype.hasOwnProperty.call(ICONS, name);
    return lineIcon(known ? ICONS[name] : BRIEFCASE, d, 'rsvp-icon' + (className ? ' ' + className : ''));
}
