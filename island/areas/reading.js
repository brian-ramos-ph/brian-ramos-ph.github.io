/* Isla Liwanag - area: reading (The Library Tree). See ../BUILDING.md
   English track: tricky sound pairs (sh / ch / th), then blending longer words.
   Filipino track: building words from syllables (pantig).
   `say` is a spelling the English voice can pronounce when the device has no Filipino voice. */
(function () {
  var book = Island.art.emoji('&#128218;');
  var gate = Island.art.emoji('&#128682;');
  var note = Island.art.emoji('&#128220;');

  Island.registerArea({
    id: 'reading',
    name: { en: 'The Library Tree', fil: 'Punong Aklatan' },
    icon: '&#128218;',
    color: '#7b5cc4',
    intro: {
      en: 'The stories of the island sleep inside this tree. Read the magic words to wake them!',
      fil: 'Natutulog sa punong ito ang mga kuwento ng isla. Basahin ang mga mahiwagang salita para gisingin sila!'
    },
    chapters: [{
      id: 'gate',
      title: { en: 'The Sleeping Gate', fil: 'Ang Natutulog na Tarangkahan' },
      scenes: [
        { type: 'story', who: 'Tala', art: book,
          text: { en: 'This is the Library Tree. All the stories of the island live inside.', fil: 'Ito ang Punong Aklatan. Dito nakatira ang lahat ng kuwento ng isla.' } },
        { type: 'story', who: 'Tala', art: gate,
          text: { en: 'But the gate is asleep! It opens only when someone reads its magic words.', fil: 'Pero tulog ang tarangkahan! Bubukas lang ito kapag may bumasa ng mga mahiwagang salita nito.' } },
        { type: 'build', art: gate,
          prompt: { en: 'Listen to the magic word. Tap the pieces to build it.', fil: 'Pakinggan ang mahiwagang salita. Pindutin ang mga piraso para mabuo ito.' },
          target: { text: 'ship', lang: 'en', parts: ['sh', 'ip'] },
          tiles: [{ t: 'sh', say: 'shh' }, { t: 'ch', say: 'chuh' }, { t: 'th', say: 'thuh' }, { t: 'ip' }, { t: 'op' }] },
        { type: 'choose', art: gate,
          prompt: { en: 'The gate whispers a word. Which one is it?', fil: 'May ibinubulong na salita ang tarangkahan. Alin ito?' },
          hear: { text: 'thin', lang: 'en' },
          options: [{ label: 'chin', lang: 'en' }, { label: 'shin', lang: 'en' }, { label: 'thin', lang: 'en', ok: true, reply: { en: 'Yes! That word is thin.', fil: 'Tama! Ang salita ay thin.' } }] },
        { type: 'build', art: gate,
          prompt: { en: 'One more English word. Listen and build it.', fil: 'Isa pang salitang Ingles. Pakinggan at buuin ito.' },
          target: { text: 'chop', lang: 'en', parts: ['ch', 'op'] },
          tiles: [{ t: 'sh', say: 'shh' }, { t: 'ch', say: 'chuh' }, { t: 'th', say: 'thuh' }, { t: 'ip' }, { t: 'op' }] },
        { type: 'story', who: 'Tala', art: gate,
          text: { en: 'The gate is waking up! Now it wants Filipino words.', fil: 'Nagigising na ang tarangkahan! Ngayon, mga salitang Filipino naman ang gusto nito.' } },
        { type: 'build', art: Island.art.emoji('&#128103;'),
          prompt: { en: 'Listen to the Filipino word. Build it from its parts.', fil: 'Pakinggan ang salita. Buuin ito mula sa mga pantig.' },
          target: { text: 'bata', lang: 'fil', say: 'bah-tah', parts: ['ba', 'ta'] },
          tiles: [{ t: 'ba', say: 'bah' }, { t: 'ta', say: 'tah' }, { t: 'bo', say: 'boh' }, { t: 'to', say: 'toh' }, { t: 'bu', say: 'boo' }] },
        { type: 'choose', art: gate,
          prompt: { en: 'Listen. Which Filipino word do you hear?', fil: 'Makinig. Aling salita ang naririnig mo?' },
          hear: { text: 'bato', lang: 'fil', say: 'bah-toh' },
          options: [{ label: 'bata', lang: 'fil', say: 'bah-tah' }, { label: 'buto', lang: 'fil', say: 'boo-toh' }, { label: 'bato', lang: 'fil', say: 'bah-toh', ok: true, reply: { en: 'Yes! Bato means stone.', fil: 'Tama! Bato ang salita.' } }] },
        { type: 'story', who: 'Tala', art: note,
          text: { en: 'The gate is open! Look, a little note is waiting inside.', fil: 'Bukas na ang tarangkahan! Tingnan mo, may maliit na sulat sa loob.' } },
        { type: 'choose', art: note, passageLang: 'en',
          passage: { en: 'Tala sat on a ship. The ship had a red chest.', fil: 'Tala sat on a ship. The ship had a red chest.' },
          prompt: { en: 'What was on the ship?', fil: 'Ano ang nasa ship?' },
          options: [
            { label: 'a red chest', lang: 'en', ok: true, reply: { en: 'Yes! You read the note.', fil: 'Tama! Nabasa mo ang sulat.' } },
            { label: 'a thin chin', lang: 'en', reply: { en: 'Read the note again.', fil: 'Basahin ulit ang sulat.' } },
            { label: 'a fish shop', lang: 'en', reply: { en: 'Read the note again.', fil: 'Basahin ulit ang sulat.' } }] },
        { type: 'choose', open: true, fixed: true,
          prompt: { en: 'The first color is back! Imagine you are Tala. How do you feel?', fil: 'Bumalik na ang unang kulay! Isipin mong ikaw si Tala. Ano ang nararamdaman mo?' },
          options: [
            { label: { en: 'Proud', fil: 'Ipinagmamalaki' }, reply: { en: 'Proud! You worked hard for it.', fil: 'Dapat lang! Pinaghirapan mo iyan.' } },
            { label: { en: 'Excited', fil: 'Sabik' }, reply: { en: 'Excited! There is more to find.', fil: 'Sabik! Marami pa tayong matutuklasan.' } },
            { label: { en: 'Thankful', fil: 'Nagpapasalamat' }, reply: { en: 'Thankful! Tala is glad you came.', fil: 'Salamat din! Masaya si Tala na dumating ka.' } }] }
      ]
    }]
  });
}());
