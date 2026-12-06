/* Isla Liwanag - area: math (The Market). See ../BUILDING.md
   One continuing story: the quiet market wakes up, stall by stall, until Market Day.
   Grade 2 math done with the hands: count, pack tens, pay and give change, share, tell time, measure.
   The mini-games live in math/kit.js (Island.mathKit). Chapter ids are saved on the device: never rename. */
(function () {
  'use strict';
  var I = window.Island, K = I.mathKit, S = K.story, chapters = [];
  function x(en, fil) { return { en: en, fil: fil }; }
  function chapter(id, en, fil, scenes) { chapters.push({ id: id, title: x(en, fil), scenes: scenes }); }
  // If the page forgot the stylesheet, add it.
  (function () {
    var l = document.getElementsByTagName('link'), i, el;
    for (i = 0; i < l.length; i++) { if (String(l[i].href).indexOf('math.css') >= 0) { return; } }
    el = document.createElement('link'); el.rel = 'stylesheet'; el.href = 'css/math.css';
    document.getElementsByTagName('head')[0].appendChild(el);
  }());


  // The store in full color, drawn when shown so it has the roof the player chose.
  var shop = { toString: function () { return K.pic.store(false); } };

  /* ===== 1. The Quiet Store: counting, comparing, making ten, adding and taking away ===== */
  chapter('first-day', 'The Quiet Store', 'Ang Tahimik na Tindahan', [
    S('tala', K.pic.store(true), 'This is the market. It is so quiet! Nobody sells. Nobody buys.', 'Ito ang palengke. Ang tahimik dito! Walang nagtitinda. Walang bumibili.'),
    S('nena', null, 'I am Aling Nena. My little store lost its colors. Will you help me open it again?', 'Ako si Aling Nena. Nawalan ng kulay ang maliit kong tindahan. Tutulungan mo ba akong buksan ito ulit?'),
    K.tapAll({ who: 'nena', item: 'leaf', n: 9,
      text: x('Dry leaves are all over the floor. Tap each leaf to sweep it. Count them!', 'Maraming tuyong dahon sa sahig. Pindutin ang bawat dahon para walisin. Bilangin mo!'),
      win: x('9 leaves! The floor is clean now.', '9 na dahon! Malinis na ang sahig.') }),
    K.sort({ who: 'nena',
      text: x('The goods are mixed up. Tap the shelf where each one belongs.', 'Halo-halo ang mga paninda. Pindutin ang istante kung saan dapat ilagay ang bawat isa.'),
      bins: [{ id: 'f', label: x('Fruit', 'Prutas') }, { id: 'b', label: x('Bread', 'Tinapay') }, { id: 'c', label: x('Candy', 'Kendi') }],
      items: [{ art: 'banana', bin: 'f' }, { art: 'apple', bin: 'f' }, { art: 'pine', bin: 'f' }, { art: 'orange', bin: 'f' },
        { art: 'bread', bin: 'b' }, { art: 'pan', bin: 'b' }, { art: 'candy', bin: 'c' }, { art: 'lolli', bin: 'c' }, { art: 'choco', bin: 'c' }],
      win: x('Every shelf is neat. Thank you!', 'Maayos na ang bawat istante. Salamat!') }),
    S('sela', null, 'Is the store open? I am Lola Sela. I need eggs for my cooking.', 'Bukas na ba ang tindahan? Ako si Lola Sela. Kailangan ko ng itlog para sa lulutuin ko.'),
    K.count({ who: 'sela', wants: [{ item: 'egg', n: 6, pile: 12 }],
      text: x('Please put 6 eggs in my basket.', 'Pakilagay ng 6 na itlog sa basket ko.'),
      win: x('Six eggs. Just right! Thank you, {name}.', 'Anim na itlog. Tamang-tama! Salamat, {name}.') }),
    K.frame({ who: 'nena', a: 7,
      text: x('This tray holds 10 eggs. It has 7. Tap the empty places to fill it.', 'Kasya ang 10 itlog sa tray na ito. May 7 na. Pindutin ang mga bakanteng lugar para mapuno ito.'),
      ask: { text: x('How many eggs did you add?', 'Ilang itlog ang idinagdag mo?'), hint: x('Count the eggs with a yellow box.', 'Bilangin ang mga itlog na may dilaw na kahon.') },
      win: x('7 and 3 make 10. A full tray!', 'Ang 7 at 3 ay 10. Puno na ang tray!') }),
    K.count({ who: 'kiko', wants: [{ item: 'banana', n: 5, pile: 8 }, { item: 'apple', n: 3, pile: 6 }],
      text: x('Hi! I am Kiko. I want 5 bananas and 3 apples for my team.', 'Hi! Ako si Kiko. Gusto ko ng 5 saging at 3 mansanas para sa team ko.'),
      ask: { text: x('How many fruits are in the basket?', 'Ilang prutas ang nasa basket?') },
      win: x('5 + 3 = 8. Eight fruits for the team!', '5 + 3 = 8. Walong prutas para sa team!') }),
    K.take({ who: 'maya', o: 9, n: 4, item: 'pan', from: x('Tray', 'Bandehado'), to: x('Maya\'s bag', 'Supot ni Maya'),
      text: x('I am Maya. There are 9 pandesal. May I have 4, please?', 'Ako si Maya. May 9 na pandesal. Pabili po ng 4.'),
      ask: { text: x('How many pandesal are left on the tray?', 'Ilang pandesal ang natira sa bandehado?') },
      win: x('9 − 4 = 5. Five are left.', '9 − 4 = 5. Lima ang natira.') }),
    K.ask({ who: 'nena', text: x('Which jar has more candy? Tap it.', 'Aling garapon ang mas maraming kendi? Pindutin ito.'),
      options: [{ art: '<span class="mk-jar">' + K.units(12, 'candy') + '</span>', reply: x('Count again. One bag holds 10.', 'Bilangin ulit. 10 ang laman ng isang supot.') },
        { art: '<span class="mk-jar">' + K.units(15, 'candy') + '</span>', ok: true, reply: x('Yes! 15 is more than 12.', 'Tama! Mas marami ang 15 kaysa 12.') }] }),
    K.hop({ who: 'kiko', start: 6, delta: 7, jumps: [-1, 1],
      text: x('I will skate this bread to a house. I am at house 6. Move me 7 houses forward.', 'Ihahatid ko ang tinapay sakay ng skateboard. Nasa bahay 6 ako. Iabante mo ako ng 7 bahay.'),
      win: x('6 + 7 = 13. House 13! Thanks for the ride.', '6 + 7 = 13. Bahay 13! Salamat sa tulong.') }),
    K.stones({ who: 'nena', seq: [3, 8, 11, 14, 17, 20],
      text: x('Switch on the lights! Tap the numbers from smallest to biggest.', 'Buksan ang mga ilaw! Pindutin ang mga bilang mula pinakamaliit hanggang pinakamalaki.'),
      win: x('All the lights are on. The store shines!', 'Bukas na ang lahat ng ilaw. Ang liwanag ng tindahan!') }),
    K.paint({ who: 'nena', text: x('One last thing. Choose a new color for the store roof!', 'Isa na lang. Pumili ng bagong kulay para sa bubong ng tindahan!'),
      win: x('Beautiful! You can tap another color if you like.', 'Ang ganda! Puwede kang pumili ng iba kung gusto mo.') }),
    K.ask({ who: 'tala', open: true, fixed: true,
      text: x('The store is open again! Imagine you are Aling Nena. What would you do first?', 'Bukas na ulit ang tindahan! Isipin mong ikaw si Aling Nena. Ano ang una mong gagawin?'),
      options: [
        { label: x('Greet every customer', 'Batiin ang bawat mamimili'), reply: x('A warm hello makes people come back.', 'Babalik ang mga tao kapag masaya ang bati mo.') },
        { label: x('Sing a happy song', 'Kumanta ng masayang awit'), reply: x('The market loves music!', 'Mahilig sa musika ang palengke!') },
        { label: x('Give thanks to {name}', 'Magpasalamat kay {name}'), reply: x('She does thank you. Tomorrow, sacks of candy will come!', 'Nagpapasalamat nga siya. Bukas, darating ang mga sako ng kendi!') }] })
  ]);

  /* ===== 2. Bags of Ten: tens and ones, then hundreds ===== */
  chapter('bags-of-ten', 'Bags of Ten', 'Sampu sa Bawat Supot', [
    S('ben', K.pic.duo('&#128104;', '&#128666;'), 'Beep beep! I am Mang Ben. I bring candy for the store. So much candy!', 'Bip bip! Ako si Mang Ben. May dala akong kendi para sa tindahan. Ang dami!'),
    S('nena', null, 'Counting one by one is slow. Let us put ten in every bag.', 'Mabagal magbilang nang isa-isa. Maglagay tayo ng sampu sa bawat supot.'),
    K.pack({ who: 'nena', n: 14, item: 'candy',
      text: x('Tap the candies to drop them in the bag. A full bag has 10.', 'Pindutin ang mga kendi para ilagay sa supot. 10 ang laman ng punong supot.'),
      ask: { text: x('How many candies are there in all?', 'Ilan lahat ang kendi?'), hint: x('One bag is 10. Count on: 11, 12...', '10 ang isang supot. Ituloy ang bilang: 11, 12...') },
      win: x('1 ten and 4 ones make 14.', 'Ang 1 sampuan at 4 na isahan ay 14.') }),
    K.pack({ who: 'ben', n: 23, item: 'lolli',
      text: x('Here are the lollipops. Pack them in tens too!', 'Heto ang mga lollipop. Ibalot din nang sampu-sampu!'),
      ask: { text: x('How many lollipops are there in all?', 'Ilan lahat ang lollipop?'), hint: x('Count the bags by tens: 10, 20. Then count the loose ones.', 'Bilangin ang mga supot nang sampu-sampu: 10, 20. Saka bilangin ang mga natira.') },
      win: x('2 tens and 3 ones make 23.', 'Ang 2 sampuan at 3 isahan ay 23.') }),
    K.build({ who: 'sela', n: 31, item: 'candy', to: x('Lola Sela\'s basket', 'Basket ni Lola Sela'),
      text: x('I will make sweets for the children. I need 31 candies. Give me bags of ten and single ones.', 'Gagawa ako ng matamis para sa mga bata. Kailangan ko ng 31 kendi. Bigyan mo ako ng mga supot na tig-10 at mga piraso.'),
      win: x('3 tens and 1 one. That is 31!', '3 sampuan at 1 isahan. 31 nga!') }),
    K.look({ who: 'nena', art: K.units(46, 'choco'),
      text: x('This shelf needs a tag. Count the chocolates.', 'Kailangan ng tatak ang istanteng ito. Bilangin ang mga tsokolate.'),
      ask: { text: x('Type the number for the tag.', 'I-type ang bilang para sa tatak.'), answer: 46, hint: x('Count the bags by tens first. Then add the loose ones.', 'Bilangin muna ang mga supot nang sampu-sampu. Saka idagdag ang mga piraso.') },
      win: x('4 tens and 6 ones make 46.', 'Ang 4 na sampuan at 6 na isahan ay 46.') }),
    K.ask({ who: 'tala', open: true, fixed: true,
      text: x('Imagine there were no bags. We count 100 candies one by one. What would happen?', 'Isipin mong walang supot. Bibilangin natin ang 100 kendi nang isa-isa. Ano kaya ang mangyayari?'),
      options: [
        { label: x('It would take very long', 'Sobrang tatagal'), reply: x('Yes. Tens make counting quick.', 'Oo. Mas mabilis magbilang kapag sampu-sampu.') },
        { label: x('We might lose count', 'Baka malito tayo sa bilang'), reply: x('True! With tens it is easy to check.', 'Totoo! Madaling tingnan ulit kapag sampu-sampu.') },
        { label: x('It would still be fun', 'Masaya pa rin'), reply: x('Ha ha! You do love counting.', 'Ha ha! Mahilig ka talagang magbilang.') }] }),
    K.build({ who: 'kiko', n: 58, item: 'cookie', to: x('Kiko\'s box', 'Kahon ni Kiko'),
      text: x('Our school fair needs 58 cookies. Can you pack them for me?', 'Kailangan ng 58 biskwit sa perya ng paaralan namin. Maibabalot mo ba para sa akin?'),
      win: x('5 tens and 8 ones. 58 cookies!', '5 sampuan at 8 isahan. 58 biskwit!') }),
    K.stones({ who: 'ben', seq: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
      text: x('Help me stack the bags. Count by tens!', 'Tulungan mo akong ipatong ang mga supot. Magbilang nang sampu-sampu!'),
      win: x('Ten bags make 100. They fit in one box!', 'Ang sampung supot ay 100. Kasya sila sa isang kahon!') }),
    K.build({ who: 'ben', n: 124, item: 'candy', units: [100, 10, 1], to: x('Truck', 'Trak'),
      text: x('The far village wants 124 candies. Use a box of 100, bags of 10 and single ones.', 'Gusto ng malayong nayon ng 124 kendi. Gumamit ng kahon na 100, mga supot na tig-10 at mga piraso.'),
      win: x('1 hundred, 2 tens and 4 ones make 124.', 'Ang 1 daanan, 2 sampuan at 4 na isahan ay 124.') }),
    K.ask({ who: 'nena', text: x('Which shelf has more? Tap it.', 'Aling istante ang mas marami? Pindutin ito.'),
      options: [{ art: '<span class="mk-jar">' + K.units(38, 'cookie') + '</span>', reply: x('Look at the bags of ten first.', 'Tingnan muna ang mga supot na tig-10.') },
        { art: '<span class="mk-jar">' + K.units(41, 'cookie') + '</span>', ok: true, reply: x('Yes! 4 tens are more than 3 tens. 41 is more than 38.', 'Tama! Mas marami ang 4 na sampuan kaysa 3. Mas malaki ang 41 kaysa 38.') }] }),
    K.stones({ who: 'nena', seq: [19, 27, 43, 61, 72, 90],
      text: x('Hang the tags in order. Tap from the smallest number to the biggest.', 'Isabit ang mga tatak nang sunod-sunod. Pindutin mula pinakamaliit hanggang pinakamalaking bilang.'),
      win: x('All in order. The shelves look great!', 'Sunod-sunod na lahat. Ang ganda ng mga istante!') }),
    K.hop({ who: 'kiko', start: 24, delta: 23, jumps: [-10, -1, 1, 10],
      text: x('A delivery! I am at house 24. Move me 23 houses forward. Jump by tens to go fast!', 'May ihahatid! Nasa bahay 24 ako. Iabante mo ako ng 23 bahay. Tumalon nang sampu-sampu para mabilis!'),
      win: x('24 + 23 = 47. Two tens and three ones more!', '24 + 23 = 47. Dalawang sampuan at tatlong isahan pa!') }),
    S('nena', K.pic.duo('&#128105;', '&#128176;'), 'The shelves are full! But my coin box is all mixed up. How will customers pay?', 'Puno na ang mga istante! Pero halo-halo ang kahon ko ng barya. Paano magbabayad ang mga mamimili?')
  ]);

  /* ===== 3. Coins on the Counter: Philippine money, paying, giving change ===== */
  var pay = x('Pay', 'Bayaran'), giveChange = x('Give the change', 'Ibigay ang sukli'), M = K.money;
  chapter('coins', 'Coins on the Counter', 'Barya sa Mesa', [
    S('nena', K.pic.duo('&#128105;', '&#128176;'), 'Customers are coming! But look at my coin box. The coins are all mixed up.', 'Dumarating na ang mga mamimili! Pero tingnan mo ang kahon ko ng barya. Halo-halo ang mga barya.'),
    K.sort({ who: 'nena',
      text: x('Tap the cup where each coin belongs.', 'Pindutin ang lalagyan kung saan dapat ilagay ang bawat barya.'),
      bins: [{ id: '1', label: '₱1' }, { id: '5', label: '₱5' }, { id: '10', label: '₱10' }],
      items: [{ art: M(1), bin: '1' }, { art: M(5), bin: '5' }, { art: M(10), bin: '10' }, { art: M(1), bin: '1' }, { art: M(10), bin: '10' },
        { art: M(5), bin: '5' }, { art: M(1), bin: '1' }, { art: M(5), bin: '5' }, { art: M(10), bin: '10' }],
      win: x('Ones, fives and tens. Now we are ready!', 'Mga piso, lima at sampu. Handa na tayo!') }),
    K.make({ who: 'sela', tags: [{ art: 'candy', p: 7 }], target: 7, pieces: [1, 5], showSum: true, go: pay,
      text: x('My eyes are weak, child. The candy is ₱7. Please put ₱7 on the counter for me.', 'Malabo na ang mata ko, apo. ₱7 ang kendi. Pakilagay ng ₱7 sa mesa para sa akin.'),
      win: x('₱5 and ₱1 and ₱1 make ₱7. Thank you!', 'Ang ₱5 at ₱1 at ₱1 ay ₱7. Salamat!') }),
    K.make({ who: 'kiko', tags: [{ art: 'bread', p: 13 }], target: 13, pieces: [1, 5, 10], showSum: true, go: pay,
      text: x('One loaf of bread, please! It costs ₱13. Help me count my coins.', 'Isang tinapay po! ₱13 ito. Tulungan mo akong bilangin ang barya ko.'),
      win: x('₱13 exactly. Thanks!', 'Eksaktong ₱13. Salamat!') }),
    K.look({ who: 'nena', art: M(10) + ' ' + M(5) + ' ' + M(1) + ' ' + M(1) + ' ' + M(1),
      text: x('Maya paid with these coins. Let us count them.', 'Ito ang mga baryang ibinayad ni Maya. Bilangin natin.'),
      ask: { text: x('How many pesos is that?', 'Ilang piso iyan?'), answer: 18, hint: x('Start with the biggest coin: 10, 15, 16...', 'Magsimula sa pinakamalaking barya: 10, 15, 16...') },
      win: x('10, 15, 16, 17, 18. It is ₱18!', '10, 15, 16, 17, 18. ₱18 nga!') }),
    K.make({ who: 'maya', tags: [{ art: 'juice', p: 28 }], target: 28, pieces: [1, 5, 10, 20], go: pay,
      text: x('I am thirsty after badminton! The juice is ₱28. Which money should I give?', 'Nauhaw ako sa badminton! ₱28 ang juice. Aling pera ang ibibigay ko?'),
      win: x('₱28. No change needed!', '₱28. Walang sukli!') }),
    S('nena', null, 'Sometimes a customer pays too much. We give back the extra money. That is the change.', 'Minsan, sobra ang ibinayad ng mamimili. Ibinabalik natin ang sobra. Iyon ang sukli.'),
    K.make({ who: 'nena', tags: [{ art: 'lolli', p: 8 }], price: 8, paid: 10, pieces: [1, 5], go: giveChange,
      text: x('Kiko buys a lollipop for ₱8. He pays ₱10. Put his change on the counter.', 'Bumili si Kiko ng lollipop na ₱8. ₱10 ang ibinayad niya. Ilagay ang sukli niya sa mesa.'),
      hint: x('Count up from 8 to 10.', 'Magbilang mula 8 hanggang 10.'),
      win: x('₱10 − ₱8 = ₱2. Two pesos change.', '₱10 − ₱8 = ₱2. Dalawang piso ang sukli.') }),
    K.make({ who: 'nena', tags: [{ art: 'choco', p: 14 }], price: 14, paid: 20, pieces: [1, 5, 10], go: giveChange,
      text: x('Lola Sela buys chocolate for ₱14. She pays ₱20. Give her the change.', 'Bumili si Lola Sela ng tsokolate na ₱14. ₱20 ang ibinayad niya. Ibigay ang sukli.'),
      hint: x('Count up from 14 to 20.', 'Magbilang mula 14 hanggang 20.'),
      win: x('₱20 − ₱14 = ₱6. Six pesos change.', '₱20 − ₱14 = ₱6. Anim na piso ang sukli.') }),
    K.make({ who: 'sela', tags: [{ art: 'bread', p: 12 }, { art: 'banana', p: 7 }], target: 19, pieces: [1, 5, 10], go: pay,
      text: x('I will take bread and a banana. How much is that in all? Put the money on the counter.', 'Kukuha ako ng tinapay at saging. Magkano lahat? Ilagay ang pera sa mesa.'),
      hint: x('Add the two prices: 12 and 7.', 'Pagsamahin ang dalawang presyo: 12 at 7.'),
      win: x('₱12 + ₱7 = ₱19.', '₱12 + ₱7 = ₱19.') }),
    K.make({ who: 'ben', tags: [{ art: 'rice', p: 65 }], target: 65, pieces: [1, 5, 10, 20, 50], go: pay,
      text: x('I need rice for my lunch stop. It costs ₱65. Help me find the right money.', 'Kailangan ko ng bigas para sa tanghalian. ₱65 ito. Tulungan mo akong hanapin ang tamang pera.'),
      win: x('₱50 and ₱10 and ₱5 make ₱65.', 'Ang ₱50 at ₱10 at ₱5 ay ₱65.') }),
    K.make({ who: 'nena', tags: [{ art: 'pine', p: 35 }], price: 35, paid: 50, pieces: [1, 5, 10], go: giveChange,
      text: x('Maya buys a pineapple for ₱35. She pays ₱50. Give her the change.', 'Bumili si Maya ng pinya na ₱35. ₱50 ang ibinayad niya. Ibigay ang sukli.'),
      hint: x('Count up from 35: 40, then 50.', 'Magbilang mula 35: 40, tapos 50.'),
      win: x('₱50 − ₱35 = ₱15.', '₱50 − ₱35 = ₱15.') }),
    K.ask({ who: 'tala', open: true, fixed: true,
      text: x('A customer left ₱20 on the counter and walked away. Imagine you are the storekeeper. What would you do?', 'May mamimiling nakaiwan ng ₱20 sa mesa at umalis. Isipin mong ikaw ang tindera. Ano ang gagawin mo?'),
      options: [
        { label: x('Run after her and give it back', 'Habulin siya at isauli'), reply: x('She would be so thankful!', 'Tiyak na magpapasalamat siya!') },
        { label: x('Keep it safe until she returns', 'Itabi hanggang bumalik siya'), reply: x('An honest store is a loved store.', 'Minamahal ang tapat na tindahan.') },
        { label: x('Tell Aling Nena', 'Sabihin kay Aling Nena'), reply: x('Good thinking. She knows every customer.', 'Magaling. Kilala niya ang bawat mamimili.') }] }),
    S('ben', K.pic.duo('&#128104;', '&#128666;'), 'Big news! The school wants snacks for its fiesta. Tomorrow I will bring a very big delivery!', 'May balita! Gusto ng paaralan ng meryenda para sa pista nila. Bukas, magdadala ako ng napakalaking deliveri!')
  ]);

  /* ===== 4. The Big Delivery: adding and taking away with regrouping, up to hundreds ===== */
  var openHint = x('Count the bags and the loose ones again. You can open a bag!', 'Bilangin ulit ang mga supot at piraso. Puwede kang magbukas ng supot!');
  chapter('delivery', 'The Big Delivery', 'Ang Malaking Deliveri', [
    S('ben', K.pic.duo('&#128104;', '&#128666;'), 'Here is the big delivery! Boxes, bags and loose packs. Help me count them all.', 'Heto na ang malaking deliveri! Mga kahon, supot at piraso. Tulungan mo akong bilangin lahat.'),
    K.frame({ who: 'nena', a: 8, b: 5,
      text: x('8 eggs here and 5 eggs there. Tap the eggs on the right to fill the first tray.', 'May 8 itlog dito at 5 itlog doon. Pindutin ang mga itlog sa kanan para mapuno ang unang tray.'),
      ask: { text: x('One full tray and some more. How many eggs in all?', 'Isang punong tray at may sobra pa. Ilan lahat ang itlog?'), hint: x('A full tray is 10. Count on from 10.', '10 ang punong tray. Ituloy ang bilang mula 10.') },
      win: x('8 + 5 is the same as 10 + 3. That is 13!', 'Ang 8 + 5 ay katulad ng 10 + 3. 13 iyon!') }),
    K.join({ who: 'ben', a: 26, b: 17, item: 'juice',
      text: x('26 juice packs came this morning. 17 more came just now.', '26 na juice ang dumating kaninang umaga. 17 pa ang kadarating lang.'),
      ask: { text: x('How many juice packs in all?', 'Ilan lahat ang juice?') },
      win: x('26 + 17 = 43. The loose ones made a new bag of ten!', '26 + 17 = 43. Nakabuo ng bagong supot ang mga piraso!') }),
    K.join({ who: 'nena', a: 38, b: 25, item: 'cookie',
      text: x('I had 38 cookies. Mang Ben brought 25 more.', 'May 38 akong biskwit. Nagdala pa si Mang Ben ng 25.'),
      ask: { text: x('How many cookies now?', 'Ilan na ang biskwit ngayon?') },
      win: x('38 + 25 = 63.', '38 + 25 = 63.') }),
    K.take({ who: 'maya', t: 3, o: 2, n: 15, item: 'candy', to: x('Maya\'s bag', 'Supot ni Maya'), hint: openHint,
      text: x('Our badminton team wants 15 candies. I see 32 on the shelf.', 'Gusto ng badminton team namin ng 15 kendi. May 32 sa istante.'),
      ask: { text: x('How many candies are left on the shelf?', 'Ilang kendi ang natira sa istante?') },
      win: x('32 − 15 = 17. You opened a ten to do it!', '32 − 15 = 17. Nagbukas ka ng isang sampuan para magawa iyan!') }),
    S('kiko', K.pic.duo('&#128102;', '&#127850;'), 'The skate park has a contest today! We need 28 cookies for the skaters.', 'May paligsahan sa skate park ngayon! Kailangan namin ng 28 biskwit para sa mga skater.'),
    K.take({ who: 'kiko', t: 5, o: 3, n: 28, item: 'cookie', to: x('Kiko\'s box', 'Kahon ni Kiko'), hint: openHint,
      text: x('There are 53 cookies. Please give me 28.', 'May 53 biskwit. Pabili po ng 28.'),
      ask: { text: x('How many cookies are left?', 'Ilang biskwit ang natira?') },
      win: x('53 − 28 = 25.', '53 − 28 = 25.') }),
    K.hop({ who: 'kiko', start: 36, delta: -12, jumps: [-10, -1, 1, 10],
      text: x('Now I skate to the park. I am at house 36. The park is 12 houses back.', 'Pupunta na ako sa park. Nasa bahay 36 ako. 12 bahay pabalik ang park.'),
      win: x('36 − 12 = 24. One ten back, then two ones.', '36 − 12 = 24. Isang sampu pabalik, tapos dalawang isa.') }),
    K.join({ who: 'ben', a: 86, b: 47, item: 'candy',
      text: x('Now the candy. 86 on the shelf and 47 in my truck. Fill bags, then a box!', 'Ngayon, ang kendi. 86 sa istante at 47 sa trak ko. Punuin ang mga supot, tapos ang kahon!'),
      ask: { text: x('How many candies in all?', 'Ilan lahat ang kendi?'), hint: x('Ten loose ones fill a bag. Ten bags fill a box of 100.', 'Sampung piraso ang pupuno sa supot. Sampung supot ang pupuno sa kahon na 100.') },
      win: x('86 + 47 = 133. One hundred, three tens, three ones.', '86 + 47 = 133. Isang daanan, tatlong sampuan, tatlong isahan.') }),
    K.build({ who: 'ben', n: 215, item: 'candy', units: [100, 10, 1], to: x('Truck', 'Trak'),
      text: x('The far village wants 215 candies. Load my truck!', 'Gusto ng malayong nayon ng 215 kendi. Ikarga sa trak ko!'),
      win: x('2 hundreds, 1 ten and 5 ones make 215.', 'Ang 2 daanan, 1 sampuan at 5 isahan ay 215.') }),
    K.join({ who: 'nena', a: 145, b: 138, item: 'lolli',
      text: x('Two big orders of lollipops: 145 and 138.', 'Dalawang malaking order ng lollipop: 145 at 138.'),
      ask: { text: x('How many lollipops in all?', 'Ilan lahat ang lollipop?') },
      win: x('145 + 138 = 283.', '145 + 138 = 283.') }),
    K.take({ who: 'nena', h: 1, t: 5, n: 60, item: 'juice', to: x('School cart', 'Kariton ng paaralan'),
      hint: x('You need 6 bags of ten. Open the box to get more bags!', 'Kailangan mo ng 6 na supot na tig-10. Buksan ang kahon para dumami ang supot!'),
      text: x('The school takes 60 juice packs. We have 150.', 'Kukuha ang paaralan ng 60 juice. May 150 tayo.'),
      ask: { text: x('How many juice packs are left?', 'Ilang juice ang natira?') },
      win: x('150 − 60 = 90. A box of 100 is ten bags of ten.', '150 − 60 = 90. Ang kahon na 100 ay sampung supot na tig-10.') }),
    K.ask({ who: 'ben', open: true, fixed: true,
      text: x('The far village is across the river, and the old bridge is broken. Imagine my truck cannot cross. What would happen?', 'Nasa kabila ng ilog ang malayong nayon, at sira ang lumang tulay. Isipin mong hindi makatawid ang trak ko. Ano ang mangyayari?'),
      options: [
        { label: x('The village gets no food', 'Walang pagkain ang nayon'), reply: x('That would be sad. We must find a way.', 'Nakakalungkot iyon. Dapat tayong humanap ng paraan.') },
        { label: x('You carry it across by hand', 'Bubuhatin mo patawid'), reply: x('Oof! 215 candies are heavy.', 'Naku! Mabigat ang 215 kendi.') },
        { label: x('We should fix the bridge', 'Dapat ayusin ang tulay'), reply: x('Yes! Let us do that soon.', 'Oo! Gawin natin iyan sa susunod.') }] }),
    S('sela', K.pic.duo('&#128117;', '&#127841;'), 'All this work makes people hungry! I will open my kakanin stall again. Will you help me tomorrow?', 'Nakakagutom ang trabahong ito! Bubuksan ko ulit ang puwesto ko ng kakanin. Tutulungan mo ba ako bukas?')
  ]);

  /* ===== 5. Kakanin for Everyone: equal groups, sharing, halves and fourths ===== */
  chapter('kakanin', 'Kakanin for Everyone', 'Kakanin para sa Lahat', [
    S('sela', K.pic.duo('&#128117;', '&#127841;'), 'Welcome to my stall! I make puto, kutsinta and bibingka. Let us fill the plates.', 'Tuloy ka sa puwesto ko! Gumagawa ako ng puto, kutsinta at bibingka. Punuin natin ang mga plato.'),
    K.groups({ who: 'sela', plates: 3, each: 2, item: 'puto',
      text: x('Tap a plate to add a puto. Put 2 puto on each plate.', 'Pindutin ang plato para maglagay ng puto. Maglagay ng 2 puto sa bawat plato.'),
      ask: { text: x('How many puto in all?', 'Ilan lahat ang puto?'), hint: x('Count by twos: 2, 4...', 'Magbilang nang dala-dalawa: 2, 4...') } }),
    K.groups({ who: 'sela', plates: 4, each: 5, item: 'kuts',
      text: x('Kutsinta is sold in fives. Put 5 kutsinta on each of the 4 plates.', 'Lima-lima ang benta ng kutsinta. Maglagay ng 5 kutsinta sa bawat isa sa 4 na plato.'),
      ask: { text: x('How many kutsinta in all?', 'Ilan lahat ang kutsinta?'), hint: x('Count by fives: 5, 10, 15...', 'Magbilang nang lima-lima: 5, 10, 15...') } }),
    K.stones({ who: 'kiko', seq: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
      text: x('I pack puto two at a time. Count by twos with me!', 'Dala-dalawa ako kung magbalot ng puto. Samahan mo akong magbilang nang dala-dalawa!'),
      win: x('2, 4, 6... up to 20. That is 10 twos!', '2, 4, 6... hanggang 20. Sampung dalawa iyan!') }),
    K.groups({ who: 'sela', plates: 3, each: 4, item: 'puto', rows: true,
      text: x('The big tray has 3 rows. Put 4 puto in every row.', 'May 3 hanay ang malaking bandehado. Maglagay ng 4 na puto sa bawat hanay.'),
      ask: { text: x('How many puto are on the tray?', 'Ilang puto ang nasa bandehado?'), hint: x('Add the rows: 4 + 4 + 4.', 'Pagsamahin ang mga hanay: 4 + 4 + 4.') } }),
    K.groups({ who: 'kiko', plates: 3, share: 12, item: 'puto', faces: ['&#128102;', '&#128103;', '&#128104;'],
      text: x('We are three hungry friends with 12 puto. Tap a plate to give one. Make it fair!', 'Tatlo kaming gutom na magkakaibigan at may 12 puto. Pindutin ang plato para magbigay ng isa. Gawing patas!'),
      ask: { text: x('How many puto does each friend get?', 'Ilang puto ang nakuha ng bawat isa?') } }),
    S('sela', null, 'Now the bibingka! I have one bibingka but two customers. We must cut it fairly.', 'Ngayon, ang bibingka! Isa lang ang bibingka pero dalawa ang mamimili. Dapat patas ang hati.'),
    K.ask({ who: 'sela', text: x('Which cut is fair? The two parts must be the same size.', 'Aling hati ang patas? Dapat magkasinlaki ang dalawang bahagi.'),
      options: [{ art: K.cutPic('h2'), ok: true, reply: x('Yes! Two equal parts. Each part is one half.', 'Tama! Dalawang magkasinlaking bahagi. Kalahati ang bawat isa.') },
        { art: K.cutPic('u2'), reply: x('One part is bigger. That is not fair.', 'Mas malaki ang isang bahagi. Hindi iyan patas.') },
        { art: K.cutPic('w2'), reply: x('One part is bigger. That is not fair.', 'Mas malaki ang isang bahagi. Hindi iyan patas.') }] }),
    K.cut({ who: 'sela', shape: 'round', parts: 2, need: 1, face: '&#128103;', to: x('Maya\'s plate', 'Plato ni Maya'),
      text: x('The bibingka is cut in 2 equal parts. Tap to give Maya one half.', 'Hinati ang bibingka sa 2 magkasinlaking bahagi. Pindutin para bigyan si Maya ng kalahati.'),
      win: x('One half for Maya. The other half is for the next customer.', 'Kalahati para kay Maya. Ang isa pang kalahati ay para sa susunod na mamimili.') }),
    K.cut({ who: 'sela', shape: 'round', parts: 4, need: 1, face: '&#128102;', to: x('Kiko\'s plate', 'Plato ni Kiko'),
      text: x('This one has 4 equal parts. Each part is one fourth. Give Kiko one fourth.', 'May 4 na magkasinlaking bahagi ito. Sangkapat ang bawat bahagi. Bigyan si Kiko ng sangkapat.'),
      hint: x('One fourth is 1 of the 4 equal parts.', 'Ang sangkapat ay 1 sa 4 na magkasinlaking bahagi.'),
      win: x('One fourth for Kiko. Three fourths are left.', 'Sangkapat para kay Kiko. Tatlong sangkapat ang natira.') }),
    K.cut({ who: 'ben', shape: 'bar', parts: 4, need: 2, kind: 'biko', face: '&#128104;', to: x('Mang Ben\'s plate', 'Plato ni Mang Ben'),
      text: x('That biko smells good! It has 4 equal parts. May I have one half of it?', 'Ang bango ng biko! May 4 na magkasinlaking bahagi ito. Puwede ko bang makuha ang kalahati nito?'),
      hint: x('One half means 2 of the 4 equal parts.', 'Ang kalahati ay 2 sa 4 na magkasinlaking bahagi.'),
      win: x('Two fourths are the same as one half!', 'Ang dalawang sangkapat ay katumbas ng kalahati!') }),
    K.count({ who: 'sela', wants: [{ item: 'banana', n: 5, pile: 10 }], to: x('For Aling Nena', 'Para kay Aling Nena'),
      text: x('I have 10 bananas. Put half of them in the basket for Aling Nena.', 'May 10 saging ako. Ilagay ang kalahati sa basket para kay Aling Nena.'),
      hint: x('Half means two equal groups. The shelf and the basket must have the same.', 'Ang kalahati ay dalawang magkaparehong pangkat. Dapat pareho ang nasa istante at nasa basket.'),
      win: x('Half of 10 is 5.', 'Ang kalahati ng 10 ay 5.') }),
    K.ask({ who: 'tala', open: true, fixed: true,
      text: x('Only one puto is left, and two friends both want it. Imagine you are one of them. What would you do?', 'Isang puto na lang ang natira, at dalawang magkaibigan ang may gusto nito. Isipin mong isa ka sa kanila. Ano ang gagawin mo?'),
      options: [
        { label: x('Cut it in half and share', 'Hatiin sa gitna at maghati'), reply: x('One half each. Fair and friendly!', 'Tigkalahati. Patas at magkaibigan pa rin!') },
        { label: x('Let my friend have it', 'Ibigay sa kaibigan ko'), reply: x('What a kind heart.', 'Ang bait naman.') },
        { label: x('Ask Lola Sela to cook more', 'Hilingin kay Lola Sela na magluto pa'), reply: x('Good idea. She loves to cook!', 'Magandang ideya. Mahilig siyang magluto!') }] }),
    S('tala', I.art.emoji('&#128347;'), 'Uh-oh. People ask, "What time does the market open?" But the big market clock has stopped!', 'Naku. Nagtatanong ang mga tao, "Anong oras bubukas ang palengke?" Pero huminto ang malaking orasan ng palengke!')
  ]);

  /* ===== 6. The Market Clock: hours, half hours, quarters, five minutes; a first pattern ===== */
  var F = { r: K.flag('#e05a7a'), y: K.flag('#ffc928'), b: K.flag('#2f9bd6'), g: K.flag('#3fa66b') };
  chapter('clock', 'The Market Clock', 'Ang Orasan ng Palengke', [
    S('nena', I.art.emoji('&#128347;'), 'When the clock is right, everyone knows when to come. Let us set it together.', 'Kapag tama ang orasan, alam ng lahat kung kailan pupunta. Itakda natin ito.'),
    K.clock({ who: 'nena', h: 6, m: 0,
      text: x('The market opens at 6 o\'clock. Tap the arrows. Move the short hand to 6.', 'Alas-6 bumubukas ang palengke. Pindutin ang mga arrow. Ilipat ang maikling kamay sa 6.'),
      win: x('6:00. The short hand tells the hour.', '6:00. Ang maikling kamay ang nagsasabi ng oras.') }),
    K.clock({ who: 'ben', mode: 'read', h: 9, m: 0,
      text: x('My truck comes when the clock looks like this. Set the sign to the same time.', 'Dumarating ang trak ko kapag ganito ang orasan. Itakda ang karatula sa parehong oras.'),
      win: x('9:00. Nine o\'clock!', '9:00. Alas-nuwebe!') }),
    K.clock({ who: 'sela', h: 7, m: 30, from: { h: 7, m: 0 }, step: 30,
      text: x('My pandesal is ready at 7:30. Use the red arrows. The long hand points to 6 for half past.', 'Luto na ang pandesal ko nang 7:30. Gamitin ang pulang arrow. Nakaturo sa 6 ang mahabang kamay kapag kalahating oras.'),
      win: x('7:30 is half past seven.', 'Ang 7:30 ay alas-siyete y medya.') }),
    K.clock({ who: 'maya', mode: 'read', h: 10, m: 30, step: 30,
      text: x('I buy my snack when the clock looks like this. What time is it? Set the sign.', 'Bumibili ako ng meryenda kapag ganito ang orasan. Anong oras ito? Itakda ang karatula.'),
      hint: x('The short hand is between 10 and 11. The long hand is on 6.', 'Nasa pagitan ng 10 at 11 ang maikling kamay. Nasa 6 ang mahabang kamay.'),
      win: x('10:30. Half past ten.', '10:30. Alas-diyes y medya.') }),
    K.stones({ who: 'nena', cls: 'wide',
      seq: [{ l: '&#127749; 6:00 AM' }, { l: '&#128666; 9:00 AM' }, { l: '&#127834; 12:00' }, { l: '&#127841; 3:00 PM' }, { l: '&#127769; 6:00 PM' }],
      text: x('This is our market day. Tap the times in order, from morning to evening.', 'Ito ang araw natin sa palengke. Pindutin ang mga oras nang sunod-sunod, mula umaga hanggang gabi.'),
      win: x('Open at 6 in the morning, close at 6 in the evening.', 'Bukas nang alas-6 ng umaga, sarado nang alas-6 ng gabi.') }),
    K.clock({ who: 'kiko', h: 8, m: 15, from: { h: 8, m: 0 }, step: 15,
      text: x('My skate lesson is at 8:15. The long hand points to 3 for a quarter past.', 'Alas-8:15 ang skate lesson ko. Nakaturo sa 3 ang mahabang kamay kapag labinlimang minuto.'),
      win: x('8:15. A quarter past eight.', '8:15. Labinlimang minuto makalipas ang alas-otso.') }),
    K.clock({ who: 'nena', mode: 'read', h: 4, m: 45, step: 15,
      text: x('The ice candy man comes at this time. Set the sign.', 'Ganitong oras dumarating ang nagtitinda ng ice candy. Itakda ang karatula.'),
      hint: x('The long hand is on 9. Count by fives to 9: that is 45 minutes.', 'Nasa 9 ang mahabang kamay. Magbilang nang lima-lima hanggang 9: 45 minuto iyon.'),
      win: x('4:45. A quarter to five.', '4:45. Labinlimang minuto bago mag-alas-singko.') }),
    K.clock({ who: 'maya', h: 2, m: 25, from: { h: 2, m: 0 }, step: 5,
      text: x('Badminton practice starts at 2:25. Each number is 5 minutes for the long hand. Count by fives!', 'Alas-2:25 ang simula ng badminton. 5 minuto ang bawat bilang para sa mahabang kamay. Magbilang nang lima-lima!'),
      win: x('5, 10, 15, 20, 25. It is 2:25!', '5, 10, 15, 20, 25. Alas-2:25 na!') }),
    K.clock({ who: 'sela', h: 3, m: 30, from: { h: 3, m: 0 }, step: 10, sign: false,
      text: x('The bibingka goes in the oven at 3:00. It bakes for 30 minutes. Move the clock to when it is done.', 'Ilalagay ang bibingka sa pugon nang 3:00. 30 minuto itong lulutuin. Ilipat ang orasan sa oras na luto na ito.'),
      hint: x('30 minutes is half an hour. The long hand goes halfway around, to 6.', 'Kalahating oras ang 30 minuto. Iikot ang mahabang kamay hanggang 6.'),
      win: x('3:00 and 30 minutes more is 3:30.', 'Ang 3:00 at 30 minuto pa ay 3:30.') }),
    K.clock({ who: 'ben', h: 11, m: 0, from: { h: 9, m: 0 }, step: 30, sign: false,
      text: x('I leave at 9:00. The trip to the city takes 2 hours. Show the time I arrive.', 'Aalis ako nang 9:00. 2 oras ang biyahe papuntang lungsod. Ipakita ang oras ng dating ko.'),
      hint: x('Start at 9. Two hours later: 10, 11.', 'Magsimula sa 9. Pagkalipas ng dalawang oras: 10, 11.'),
      win: x('9:00 and 2 hours more is 11:00.', 'Ang 9:00 at 2 oras pa ay 11:00.') }),
    K.pattern({ who: 'kiko', seq: ['r', 'y', 'r', 'y', 'r', 'y', 'r', 'y'], show: 4, tiles: F, extra: ['b'],
      text: x('The clock works! Let us dress up the tower with flags. Finish my pattern.', 'Gumagana na ang orasan! Lagyan natin ng banderitas ang tore. Tapusin ang pattern ko.'),
      win: x('Pink, yellow, pink, yellow. It repeats!', 'Rosas, dilaw, rosas, dilaw. Paulit-ulit!') }),
    K.ask({ who: 'tala', open: true, fixed: true,
      text: x('Imagine the market had no clock at all. What would happen?', 'Isipin mong walang orasan ang palengke. Ano kaya ang mangyayari?'),
      options: [
        { label: x('People would come too early', 'Masyadong maaga darating ang mga tao'), reply: x('And they would wait a long time.', 'At matagal silang maghihintay.') },
        { label: x('The bread might burn', 'Baka masunog ang tinapay'), reply: x('Yes! Bakers need to watch the time.', 'Oo! Kailangang bantayan ng panadero ang oras.') },
        { label: x('We could look at the sun', 'Puwedeng tingnan ang araw'), reply: x('Clever! People did that long ago.', 'Ang galing! Ganyan ang ginagawa noong unang panahon.') }] }),
    S('ben', K.pic.bridge(false), 'The clock is ticking, but the far village still cannot come. The bridge is broken! Tomorrow we fix it.', 'Tumatakbo na ang orasan, pero hindi pa rin makapunta ang malayong nayon. Sira ang tulay! Bukas, aayusin natin ito.')
  ]);

  I.registerArea({
    id: 'math',
    name: { en: 'The Market', fil: 'Ang Palengke' },
    icon: '🍎',
    color: '#e8853a',
    intro: {
      en: 'The market went quiet. Help Aling Nena open her store and wake up every stall!',
      fil: 'Tumahimik ang palengke. Tulungan si Aling Nena na buksan ang tindahan at gisingin ang bawat puwesto!'
    },
    chapters: chapters
  });
}());
