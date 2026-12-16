"use strict";

const LessonStorage = (() => {
  const open = new Promise((resolve, reject) => {
    const request = indexedDB.open("bilimland-pilot-lessons", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("lessons", {keyPath: "id"});
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  open.catch(() => {});
  async function all() {
    const db = await open;
    return new Promise((resolve, reject) => {
      const request = db.transaction("lessons").objectStore("lessons").getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  async function update(id, values) {
    const db = await open;
    return new Promise((resolve, reject) => {
      const tx = db.transaction("lessons", "readwrite");
      const store = tx.objectStore("lessons");
      const prev = store.get(id);
      let lesson;
      prev.onsuccess = () => {
        const changes=typeof values==="function"?values(prev.result):values;
        lesson = {...prev.result, ...changes, id};
        store.put(lesson);
      };
      tx.oncomplete = () => resolve(lesson);
      tx.onabort = () => reject(tx.error);
      tx.onerror = () => reject(tx.error);
    });
  }
  return {all, update};
})();

const LessonZip = (() => {
  const limit = 5 * 1024 * 1024;
  const view = bytes => new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  async function bytes(blob, start, length) {
    return new Uint8Array(await blob.slice(start, start + length).arrayBuffer());
  }
  function decode(data, zipName = false) {
    try { return new TextDecoder("utf-8", {fatal: true}).decode(data); }
    catch {
      if (data[0] === 255 && data[1] === 254) return new TextDecoder("utf-16le").decode(data);
      if (data[0] === 254 && data[1] === 255) return new TextDecoder("utf-16be").decode(data);
      return new TextDecoder(zipName ? "ibm866" : "windows-1251").decode(data);
    }
  }
  async function entries(blob) {
    const start = Math.max(0, blob.size - 65557);
    const tail = view(await bytes(blob, start, blob.size - start));
    let end = tail.byteLength - 22;
    while (end >= 0 && (tail.getUint32(end, true) !== 0x06054b50 ||
      end + 22 + tail.getUint16(end + 20, true) !== tail.byteLength)) end--;
    if (end < 0 || tail.getUint16(end + 4, true) || tail.getUint16(end + 6, true)) throw Error("zip");
    const count = tail.getUint16(end + 10, true);
    const size = tail.getUint32(end + 12, true);
    const offset = tail.getUint32(end + 16, true);
    if (tail.getUint16(end + 8, true) !== count || count > 3000 ||
        size > 8 * 1024 * 1024 || offset + size > start + end) throw Error("zip");
    const directory = await bytes(blob, offset, size);
    const d = view(directory);
    const result = [];
    for (let i = 0, pos = 0; i < count; i++) {
      if (pos + 46 > size || d.getUint32(pos, true) !== 0x02014b50) throw Error("zip");
      const nameSize = d.getUint16(pos + 28, true);
      const next = pos + 46 + nameSize + d.getUint16(pos + 30, true) + d.getUint16(pos + 32, true);
      if (!nameSize || next > size) throw Error("zip");
      const flags = d.getUint16(pos + 8, true);
      const name = decode(directory.subarray(pos + 46, pos + 46 + nameSize), !(flags & 2048));
      const packed = d.getUint32(pos + 20, true);
      const unpacked = d.getUint32(pos + 24, true);
      const local = d.getUint32(pos + 42, true);
      if (packed === 0xffffffff || unpacked === 0xffffffff || local + 30 > offset) throw Error("zip");
      if (!name.endsWith("/") && !name.split("/").includes("__MACOSX")) {
        result.push({name, flags, packed, unpacked, local, method: d.getUint16(pos + 10, true)});
      }
      pos = next;
    }
    return result;
  }
  async function extract(blob, entry) {
    if (!entry || entry.unpacked > limit || entry.packed > limit || (entry.flags & 1)) throw Error("extract");
    const local = view(await bytes(blob, entry.local, 30));
    if (local.byteLength < 30 || local.getUint32(0, true) !== 0x04034b50) throw Error("extract");
    const start = entry.local + 30 + local.getUint16(26, true) + local.getUint16(28, true);
    if (start + entry.packed > blob.size) throw Error("extract");
    const content = blob.slice(start, start + entry.packed);
    if (entry.method === 0 && entry.packed === entry.unpacked) return content;
    if (entry.method !== 8) throw Error("extract");
    const reader = content.stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader();
    const parts = [];
    let size = 0;
    try {
      for (;;) {
        const {done, value} = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > entry.unpacked || size > limit) throw Error("extract");
        parts.push(value);
      }
    } finally { await reader.cancel().catch(() => {}); }
    if (size !== entry.unpacked) throw Error("extract");
    return new Blob(parts);
  }
  function readable(entry) {
    return /\.(txt|md|docx)$/i.test(entry.name) && entry.unpacked <= limit &&
      !(entry.flags & 1) && [0, 8].includes(entry.method);
  }
  async function text(blob, entry) {
    const payload = await extract(blob, entry);
    if (!/\.docx$/i.test(entry.name)) return decode(new Uint8Array(await payload.arrayBuffer())).trim();
    const inner = (await entries(payload)).find(x => x.name === "word/document.xml");
    const xml = await (await extract(payload, inner)).text();
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    const ns = doc.documentElement.namespaceURI;
    if (!["http://schemas.openxmlformats.org/wordprocessingml/2006/main", "http://purl.oclc.org/ooxml/wordprocessingml/main"].includes(ns)) throw Error("document");
    return Array.from(doc.getElementsByTagNameNS(ns, "p"), p =>
      Array.from(p.getElementsByTagNameNS(ns, "t"), t => t.textContent).join("")
    ).join("\n").trim();
  }
  return {entries, readable, text};
})();
