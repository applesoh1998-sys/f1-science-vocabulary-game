import { writeFile } from 'node:fs/promises';

// These are the shared science folders supplied for the classroom site.
const folders = {
  1: '1D8YX65rjpbpQJyB4xYA3rKx9BI-v1lzV',
  2: '1z72nM4Hc0jtB-_p7lBIgvfrCioXWGsi-',
  3: '1D-dMi2j0NV3lGmIl4PQ2XabUJh01kL0Q',
  4: '1tjmkTpgqmw_hsVSujVLmGd76uZbuOq3S',
  5: '1QkXFyw-1ILiVqcX99WtmDjyV1m3FAgsE'
};
const decode = value => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  .replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
const resources = [];
for (const [form, folder] of Object.entries(folders)) {
  const response = await fetch('https://drive.google.com/embeddedfolderview?id=' + folder);
  if (!response.ok) throw Error('Cannot read Form ' + form + ' folder: ' + response.status);
  const html = await response.text();
  const entries = html.split(/<div class="flip-entry" id="entry-/).slice(1);
  if (!entries.length) throw Error('No entries found in Form ' + form + ' folder');
  for (const entry of entries) {
    const id = entry.match(/^([A-Za-z0-9_-]+)"/)?.[1];
    const title = decode(entry.match(/<div class="flip-entry-title">([^<]+)<\/div>/)?.[1] || '');
    const chapter = title.match(/(?:\bbab|\bchap(?:ter)?|\bc)\s*(\d{1,2})\b/i)?.[1];
    const type = /\.(pptx?|pdf)$/i.test(title) ? 'slide' : /\.(mp4|webm|mov)$/i.test(title) ? 'video' : '';
    if (!id || !chapter || !type || title.startsWith('~$')) continue;
    const explicitForm = title.match(/\bF(?:orm)?\s*([1-5])(?:\b|Sn)/i)?.[1];
    if (explicitForm && explicitForm !== form) continue;
    resources.push({ form: Number(form), bab: Number(chapter), type, title, url: 'https://drive.google.com/file/d/' + id + '/view' });
  }
}
if (!resources.length) throw Error('No science resources found');
resources.sort((a, b) => a.form - b.form || a.bab - b.bab || a.title.localeCompare(b.title) || a.url.localeCompare(b.url));
await writeFile('science-resources.js', 'window.SCIENCE_RESOURCES = ' + JSON.stringify(resources, null, 2) + ';\n');
console.log('Updated ' + resources.length + ' science resource links.');
