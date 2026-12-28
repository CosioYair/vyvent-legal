/* THE PROVIDER'S PHOTO, prepared on the phone before it travels.
 *
 * Whatever they pick becomes a centred 512 x 512 JPEG of at most 280 KB (the
 * bucket refuses anything over 300 KB or that is not a JPEG). Drawing it on a
 * canvas also drops the file's metadata, so a photo's GPS position is never
 * published.
 *
 * The file is decoded through an <img> on a `blob:` URL (the one reason this
 * page's `img-src` names `blob:`): it opens on every phone browser and honours
 * the photo's orientation.
 */
export var SIDE = 512;
export var MAX_BYTES = 280 * 1024;
var QUALITIES = [0.88, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3];

/** The largest centred square of a picture. */
export function centredSquare(width, height) {
    var side = Math.min(width, height);
    return { x: Math.round((width - side) / 2), y: Math.round((height - side) / 2), side: side };
}

function toJpeg(canvas, quality) {
    return new Promise(function (resolve) { canvas.toBlob(resolve, 'image/jpeg', quality); });
}

/** The best quality that fits, or null when the browser cannot make a JPEG. */
export async function encodeWithin(canvas, maxBytes) {
    for (var i = 0; i < QUALITIES.length; i += 1) {
        var blob = await toJpeg(canvas, QUALITIES[i]);
        if (!blob || blob.type !== 'image/jpeg') return null;
        if (blob.size <= maxBytes) return blob;
    }
    return null;
}

function decode(url, d) {
    return new Promise(function (resolve, reject) {
        var img = d.createElement('img');
        img.onload = function () { resolve(img); };
        img.onerror = reject;
        img.src = url;
    });
}

/**
 * @returns {Promise<?{blob: Blob, url: string}>} the JPEG and a local preview
 *   URL, or null when the file is not a picture this browser can open.
 */
export async function preparePhoto(file, d) {
    var source = null;
    try {
        source = URL.createObjectURL(file);
        var img = await decode(source, d);
        var crop = centredSquare(img.naturalWidth, img.naturalHeight);
        if (!crop.side) return null;
        var canvas = d.createElement('canvas');
        canvas.width = SIDE;
        canvas.height = SIDE;
        var ctx = canvas.getContext('2d');
        // A transparent logo would turn black in a JPEG: give it white.
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, SIDE, SIDE);
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, crop.x, crop.y, crop.side, crop.side, 0, 0, SIDE, SIDE);
        var blob = await encodeWithin(canvas, MAX_BYTES);
        return blob ? { blob: blob, url: URL.createObjectURL(blob) } : null;
    } catch (_) {
        return null;
    } finally {
        if (source) URL.revokeObjectURL(source);
    }
}
