/* Moves the app's data between the page and the tables in schema.sql. */
module.exports = {
  port: 3009,
  page: 'mind.js',
  tables: ['mood_tags', 'moods', 'journal'],   // emptied in this order before each save
  load(all) {
    return {
      log: all('SELECT * FROM moods ORDER BY day').map(m => ({ d: m.day, m: m.mood, t: all('SELECT tag FROM mood_tags WHERE day = ? ORDER BY rowid', m.day).map(t => t.tag) })),
      note: all('SELECT * FROM journal ORDER BY rowid').map(n => ({ id: n.id, d: n.day, at: n.time, t: n.text }))
    };
  },
  store(add, s) {
    s.log.forEach(l => { add('moods', { day: l.d, mood: l.m }); l.t.forEach(tag => add('mood_tags', { day: l.d, tag })); });
    s.note.forEach(n => add('journal', { id: n.id, day: n.d, time: n.at, text: n.t }));
  }
};
