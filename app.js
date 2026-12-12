'use strict';

const LANGS = [
  { id: 'javascript', label: 'JavaScript', file: 'app.js' },
  { id: 'python', label: 'Python', file: 'main.py' },
  { id: 'htmlcss', label: 'HTML/CSS', file: 'index.html' },
  { id: 'lua', label: 'Lua (Roblox)', file: 'game.lua' },
];

const MODES = [
  { id: 'quick', label: 'Quick', hint: '1 snippet', count: 1 },
  { id: 'sprint', label: 'Sprint', hint: '3 snippets', count: 3 },
  { id: 'timed', label: 'Timed', hint: '60 seconds', seconds: 60 },
];

const WORD_MODES = [
  { id: 'easy', label: 'Easy sentences', hint: '60 seconds', seconds: 60 },
  { id: 'rush', label: 'Word rush', hint: '15 seconds', seconds: 15 },
  { id: 'sprintwords', label: 'Word sprint', hint: '60 seconds', seconds: 60 },
];

const ALL_MODES = MODES.concat(WORD_MODES);

const WORDS_TRACK = { id: 'words', label: 'Words', file: 'words.txt' };

const EASY_SENTENCES = [
  'the cat sat on the warm mat',
  'we walk to the park at noon',
  'a small bird sits in the tree',
  'the old dog sleeps by the door',
  'milk and bread are on the shelf',
  'rain falls on the quiet street',
  'she reads a book by the lamp',
  'they sing a song in the car',
  'the sun is warm on my face',
  'he runs down the long road',
  'two kids play in the sand',
  'the moon is bright and calm',
];

const WORD_POOLS = {
  easy: [
    'cat', 'dog', 'sun', 'map', 'tree', 'book', 'rain', 'milk', 'blue', 'warm',
    'jump', 'walk', 'kind', 'calm', 'bird', 'road', 'home', 'lamp', 'fish', 'leaf',
    'sand', 'wind', 'song', 'door', 'hand', 'moon', 'star', 'snow', 'farm', 'wave',
    'cake', 'gift', 'frog', 'gold', 'hill', 'iron', 'jade', 'kite', 'lake', 'mint',
  ],
  rush: [
    'about', 'above', 'across', 'after', 'again', 'along', 'always', 'around', 'because',
    'before', 'behind', 'between', 'bright', 'bring', 'build', 'carry', 'change', 'clear',
    'close', 'could', 'cover', 'early', 'earth', 'eight', 'every', 'field', 'first',
    'found', 'friend', 'front', 'green', 'group', 'happy', 'heart', 'house', 'large',
    'light', 'little', 'might', 'music', 'night', 'often', 'order', 'other', 'paper',
    'place', 'point', 'quick', 'quiet', 'reach', 'right', 'river', 'round', 'scene',
    'seven', 'shall', 'short', 'since', 'small', 'sound', 'start', 'still', 'stone',
    'story', 'study', 'table', 'their', 'there', 'these', 'thing', 'think', 'three',
  ],
  sprint: [
    'absolute', 'accepted', 'accident', 'according', 'activity', 'addition', 'advanced',
    'although', 'analysis', 'anything', 'argument', 'assembly', 'attitude', 'audience',
    'baseball', 'birthday', 'boundary', 'building', 'business', 'calendar', 'campaign',
    'capacity', 'category', 'children', 'circuit', 'clothing', 'coastline', 'computer',
    'conflict', 'consider', 'constant', 'consumer', 'contrast', 'coverage', 'creative',
    'crystal', 'cultural', 'customer', 'decision', 'delivery', 'describe', 'designer',
    'dialogue', 'director', 'discover', 'distance', 'document', 'dominant', 'dramatic',
    'economic', 'election', 'electric', 'element', 'emphasis', 'engineer', 'enormous',
    'entirely', 'estimate', 'evaluate', 'evidence', 'exchange', 'exercise', 'familiar',
  ],
};

const BOTS = [
  { id: 'solo', label: 'Solo practice', name: 'No ghost', wpm: 0 },
  { id: 'beginner', label: 'Beginner 35 WPM', name: 'Ghost · Beginner 35 WPM', wpm: 35 },
  { id: 'developer', label: 'Developer 65 WPM', name: 'Ghost · Developer 65 WPM', wpm: 65 },
  { id: 'tenx', label: '10x Engineer 100 WPM', name: 'Ghost · 10x Engineer 100 WPM', wpm: 100 },
];

const STORAGE = {
  pb: 'syntaxsprint.pb.v1',
  history: 'syntaxsprint.history.v1',
  prefs: 'syntaxsprint.prefs.v1',
};

const HISTORY_LIMIT = 12;

const SNIPPETS = {
  javascript: [
    {
      id: 'js-reduce',
      title: 'array reduce',
      code: [
        'const prices = [12, 45, 8, 99];',
        'const total = prices',
        '  .filter((price) => price > 10)',
        '  .reduce((sum, price) => sum + price, 0);',
        'console.log(`Total: $${total}`);',
      ].join('\n'),
    },
    {
      id: 'js-fetch',
      title: 'async fetch',
      code: [
        'async function loadUser(id) {',
        '  try {',
        '    const res = await fetch(`/api/users/${id}`);',
        '    if (!res.ok) throw new Error("User not found");',
        '    return await res.json();',
        '  } catch (error) {',
        '    console.error(error.message);',
        '    return null;',
        '  }',
        '}',
      ].join('\n'),
    },
    {
      id: 'js-dom',
      title: 'DOM events',
      code: [
        'const button = document.querySelector("#save");',
        'button.addEventListener("click", () => {',
        '  const name = input.value.trim();',
        '  output.textContent = name || "Anonymous";',
        '  button.disabled = true;',
        '});',
      ].join('\n'),
    },
    {
      id: 'js-loop',
      title: 'loop + condition',
      code: [
        'for (let i = 1; i <= 15; i++) {',
        '  let label = i % 3 === 0 ? "Fizz" : String(i);',
        '  if (i % 5 === 0) label += "Buzz";',
        '  console.log(label);',
        '}',
      ].join('\n'),
    },
    {
      id: 'js-class',
      title: 'class state',
      code: [
        'class Timer {',
        '  constructor(seconds) {',
        '    this.left = seconds;',
        '  }',
        '  tick() {',
        '    this.left = Math.max(0, this.left - 1);',
        '    return this.left;',
        '  }',
        '}',
      ].join('\n'),
    },
    {
      id: 'js-count',
      title: 'count with reduce',
      code: [
        'const words = ["code", "sprint", "code", "race"];',
        'const counts = words.reduce((acc, word) => {',
        '  acc[word] = (acc[word] || 0) + 1;',
        '  return acc;',
        '}, {});',
        'console.log(counts.code);',
      ].join('\n'),
    },
    {
      id: 'js-promise',
      title: 'parallel requests',
      code: [
        'async function boot() {',
        '  const [user, posts] = await Promise.all([',
        '    fetch("/api/me").then((res) => res.json()),',
        '    fetch("/api/posts").then((res) => res.json()),',
        '  ]);',
        '  renderProfile(user, posts);',
        '}',
      ].join('\n'),
    },
    {
      id: 'js-debounce',
      title: 'debounce helper',
      code: [
        'function debounce(fn, delay = 250) {',
        '  let timerId;',
        '  return (...args) => {',
        '    clearTimeout(timerId);',
        '    timerId = setTimeout(() => fn(...args), delay);',
        '  };',
        '}',
      ].join('\n'),
    },
  ],
  python: [
    {
      id: 'py-greet',
      title: 'f-string greeting',
      code: [
        'def greet(name, role="guest"):',
        '    label = f"{name} ({role})"',
        '    print(f"Welcome, {label}!")',
        '    return label.lower()',
      ].join('\n'),
    },
    {
      id: 'py-enumerate',
      title: 'loop with enumerate',
      code: [
        'numbers = [4, 8, 15, 16, 23, 42]',
        'for index, value in enumerate(numbers):',
        '    if value % 2 == 0:',
        '        print(index, value ** 2)',
        '    else:',
        '        print(index, "odd")',
      ].join('\n'),
    },
    {
      id: 'py-comprehension',
      title: 'comprehensions',
      code: [
        'squares = [n * n for n in range(10) if n % 2 == 0]',
        'odds = {n: n ** 2 for n in range(6) if n % 2}',
        'print(sorted(odds, reverse=True))',
        'print(squares[1:4])',
      ].join('\n'),
    },
    {
      id: 'py-class',
      title: 'class with methods',
      code: [
        'class Player:',
        '    def __init__(self, name, health=100):',
        '        self.name = name',
        '        self.health = health',
        '',
        '    def hit(self, damage):',
        '        self.health -= damage',
        '        return max(self.health, 0)',
      ].join('\n'),
    },
    {
      id: 'py-try',
      title: 'try / except',
      code: [
        'def read_config(path):',
        '    try:',
        '        with open(path, "r") as handle:',
        '            return handle.read()',
        '    except FileNotFoundError:',
        '        print(f"Missing file: {path}")',
        '        return ""',
      ].join('\n'),
    },
    {
      id: 'py-lambda',
      title: 'lambda sorting',
      code: [
        'words = ["race", "code", "syntax", "wpm"]',
        'longest = max(words, key=len)',
        'by_length = sorted(words, key=lambda w: (len(w), w))',
        'print(longest, by_length)',
      ].join('\n'),
    },
    {
      id: 'py-while',
      title: 'while + continue',
      code: [
        'count = 0',
        'while count < 5:',
        '    count += 1',
        '    if count == 3:',
        '        continue',
        '    print(f"lap {count}")',
      ].join('\n'),
    },
    {
      id: 'py-generator',
      title: 'generator chunks',
      code: [
        'def chunks(items, size):',
        '    for start in range(0, len(items), size):',
        '        yield items[start:start + size]',
        '',
        'print(list(chunks(range(7), 3)))',
      ].join('\n'),
    },
  ],
  htmlcss: [
    {
      id: 'html-nav',
      title: 'semantic nav',
      code: [
        '<nav class="topbar">',
        '  <a class="brand" href="/">SyntaxSprint</a>',
        '  <ul class="links">',
        '    <li><a href="#race">Race</a></li>',
        '    <li><a href="#stats">Stats</a></li>',
        '  </ul>',
        '</nav>',
      ].join('\n'),
    },
    {
      id: 'html-form',
      title: 'accessible form',
      code: [
        '<form class="signup" action="/join" method="post">',
        '  <label for="email">Email</label>',
        '  <input id="email" name="email" type="email" required>',
        '  <button type="submit">Join the race</button>',
        '</form>',
      ].join('\n'),
    },
    {
      id: 'css-vars',
      title: 'theme variables',
      code: [
        ':root {',
        '  --bg: #0f172a;',
        '  --surface: #1e293b;',
        '  --accent: #22d3ee;',
        '}',
        'body {',
        '  background: var(--bg);',
        '  color: #e2e8f0;',
        '}',
      ].join('\n'),
    },
    {
      id: 'css-card',
      title: 'flex card',
      code: [
        '.card {',
        '  display: flex;',
        '  gap: 1rem;',
        '  padding: 1.25rem;',
        '  border-radius: 14px;',
        '  background: var(--surface);',
        '  transition: transform 200ms ease;',
        '}',
        '.card:hover {',
        '  transform: translateY(-4px);',
        '}',
      ].join('\n'),
    },
    {
      id: 'css-grid',
      title: 'responsive grid',
      code: [
        '.grid {',
        '  display: grid;',
        '  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));',
        '  gap: 1rem;',
        '}',
        '@media (max-width: 640px) {',
        '  .grid {',
        '    grid-template-columns: 1fr;',
        '  }',
        '}',
      ].join('\n'),
    },
    {
      id: 'css-button',
      title: 'button states',
      code: [
        '.btn {',
        '  border: 1px solid #22d3ee;',
        '  background: transparent;',
        '  color: #22d3ee;',
        '  padding: 0.6rem 1.1rem;',
        '  cursor: pointer;',
        '}',
        '.btn:hover {',
        '  background: rgba(34, 211, 238, 0.15);',
        '}',
      ].join('\n'),
    },
    {
      id: 'html-table',
      title: 'score table',
      code: [
        '<table class="scores">',
        '  <thead>',
        '    <tr><th>Player</th><th>WPM</th></tr>',
        '  </thead>',
        '  <tbody>',
        '    <tr><td>Ghost</td><td>65</td></tr>',
        '  </tbody>',
        '</table>',
      ].join('\n'),
    },
    {
      id: 'css-animation',
      title: 'keyframe pulse',
      code: [
        '@keyframes pulse {',
        '  from { opacity: 0.4; }',
        '  to { opacity: 1; }',
        '}',
        '.status {',
        '  animation: pulse 1.2s ease-in-out infinite alternate;',
        '}',
      ].join('\n'),
    },
  ],
  lua: [
    {
      id: 'lua-touch',
      title: 'touched damage',
      code: [
        'local part = script.Parent',
        'part.Touched:Connect(function(hit)',
        '    local humanoid = hit.Parent:FindFirstChild("Humanoid")',
        '    if humanoid then',
        '        humanoid:TakeDamage(10)',
        '    end',
        'end)',
      ].join('\n'),
    },
    {
      id: 'lua-loop',
      title: 'ipairs obstacles',
      code: [
        'local folder = workspace.Obstacles',
        'for index, obstacle in ipairs(folder:GetChildren()) do',
        '    obstacle.Position += Vector3.new(0, 2, 0)',
        '    obstacle.Transparency = 0.5',
        'end',
      ].join('\n'),
    },
    {
      id: 'lua-remote',
      title: 'remote validation',
      code: [
        'local ReplicatedStorage = game:GetService("ReplicatedStorage")',
        'local event = ReplicatedStorage:WaitForChild("Purchase")',
        'event.OnServerEvent:Connect(function(player, itemId)',
        '    if typeof(itemId) ~= "string" then return end',
        '    print(player.Name, "bought", itemId)',
        'end)',
      ].join('\n'),
    },
    {
      id: 'lua-module',
      title: 'module script',
      code: [
        'local Utils = {}',
        '',
        'function Utils.lerp(a, b, t)',
        '    return a + (b - a) * t',
        'end',
        '',
        'return Utils',
      ].join('\n'),
    },
    {
      id: 'lua-while',
      title: 'coin counter',
      code: [
        'local coins = 0',
        'while task.wait(1) do',
        '    coins += 1',
        '    label.Text = "Coins: " .. coins',
        '    if coins >= 10 then break end',
        'end',
      ].join('\n'),
    },
    {
      id: 'lua-datastore',
      title: 'datastore save',
      code: [
        'local DataStore = game:GetService("DataStoreService")',
        'local store = DataStore:GetDataStore("PlayerData")',
        'local function save(player, data)',
        '    local ok, err = pcall(function()',
        '        store:SetAsync(tostring(player.UserId), data)',
        '    end)',
        '    if not ok then warn(err) end',
        'end',
      ].join('\n'),
    },
    {
      id: 'lua-gui',
      title: 'GUI button',
      code: [
        'local button = script.Parent',
        'button.MouseButton1Click:Connect(function()',
        '    button.Text = "Racing..."',
        '    button.BackgroundColor3 = Color3.fromRGB(34, 211, 238)',
        '    print("Go!")',
        'end)',
      ].join('\n'),
    },
    {
      id: 'lua-leaderstats',
      title: 'leaderstats setup',
      code: [
        'game.Players.PlayerAdded:Connect(function(player)',
        '    local stats = Instance.new("Folder")',
        '    stats.Name = "leaderstats"',
        '    local wins = Instance.new("IntValue", stats)',
        '    wins.Name = "Wins"',
        '    stats.Parent = player',
        'end)',
      ].join('\n'),
    },
  ],
};

const TEXT_TRACKS = [
  { id: 'essay', label: 'Essay', file: 'essay.txt' },
  { id: 'fiction', label: 'Fiction', file: 'story.txt' },
  { id: 'tech', label: 'Tech', file: 'notes.md' },
  { id: 'nature', label: 'Nature', file: 'field.txt' },
];

const TEXT_SNIPPETS = {
  essay: [
    {
      id: 'es-morning',
      title: 'the quiet hour',
      code: 'The first hour of the day belongs to no one else. The phone is quiet, the street is dark, and the only sound is the soft hum of the machine in front of you. Use that hour for the work that needs your whole mind. The rest of the day will bring enough noise to fill the gaps.',
    },
    {
      id: 'es-reading',
      title: 'reading slowly',
      code: 'Reading slowly is a form of respect. It gives the writer time to finish a thought and gives you time to disagree with it. A page turned too quickly leaves nothing behind but a blur of sentences. When a paragraph matters, read it twice, then close the book and say it out loud.',
    },
    {
      id: 'es-speed',
      title: 'the cost of speed',
      code: 'Speed is useful until it becomes the only measure. A fast answer to the wrong question wastes more time than a slow answer to the right one. Before you rush, ask what the work is really for. Deliberate steps often finish sooner, because they do not need to be repeated.',
    },
    {
      id: 'es-rooms',
      title: 'rooms and moods',
      code: 'Every room teaches a mood. A kitchen with warm light invites people to stay, while a bare hallway asks them to keep moving. We rarely notice these cues, yet they shape what we say and how long we linger. Choose the room for the conversation you want to have, not the one that is easiest to book.',
    },
    {
      id: 'es-notice',
      title: 'learning to notice',
      code: 'Attention is a muscle, and it grows with use. Notice the colour of the light at four in the afternoon, the way a stranger holds a cup, the pause before someone answers a hard question. These details are not decoration. They are the raw material of memory, and they are free.',
    },
    {
      id: 'es-boredom',
      title: 'the value of boredom',
      code: 'Boredom is not an emergency. It is the quiet space where an idea can finally be heard. When we fill every gap with a screen, we lose the slow drift of thought that connects one thing to another. Sit with the stillness a little longer. Something interesting is usually waiting at the end of it.',
    },
  ],
  fiction: [
    {
      id: 'fi-train',
      title: 'the last train',
      code: 'The platform was empty except for a man in a grey coat and a pigeon that had decided to trust him. The last train was late, as usual. He checked his watch, then the dark tunnel, then his watch again. Somewhere below the city, the rails began to hum, and the pigeon lifted one wing as if to say finally.',
    },
    {
      id: 'fi-library',
      title: 'signal from the stacks',
      code: 'In the back room of the library, a radio that no one had plugged in began to whisper. Mira put down her book and listened. The voice read out coordinates, slowly, the way a teacher reads a list of names. She copied them onto the inside cover and went to find the map that matched.',
    },
    {
      id: 'fi-lighthouse',
      title: 'the lighthouse keeper',
      code: 'The storm arrived before the forecast did. Waves climbed the rocks and threw white water against the tower, and the keeper climbed the stairs twice to check the lamp. At midnight the light went out. He worked by the glow of a hand torch, fingers numb, until the beam turned again and the sea stepped back.',
    },
    {
      id: 'fi-map',
      title: 'a map in pencil',
      code: 'The map was drawn in pencil, which meant it could be wrong and still be useful. It showed a path behind the orchard, a bridge that might have been a fallen log, and a small circle labelled home. We followed it until the paper went soft with rain, then folded it away and kept walking east.',
    },
    {
      id: 'fi-bakery',
      title: 'the bakery at four',
      code: 'At four in the morning the bakery smelled like a promise. The baker moved between the ovens without looking, dusting flour from his wrists, sliding trays in and out with a rhythm that sounded like breathing. By six the shelves were full and the street was awake. He poured himself one cup of coffee and sat by the window.',
    },
    {
      id: 'fi-snow',
      title: 'snow on the rooftops',
      code: 'Snow settled on the rooftops first, then on the wires, then on the shoulders of the people walking home. The city grew quieter with every hour. From the top floor you could see the whole street glowing under one lamp, and for a moment it looked like a place you had only read about.',
    },
  ],
  tech: [
    {
      id: 'te-docs',
      title: 'writing clear docs',
      code: 'Good documentation answers the question the reader is already asking. Start with what the thing does, then show the smallest example that works, then explain the parts that surprise people. Leave out the history of the design unless it changes how someone should use it. Clear writing is a feature of the product.',
    },
    {
      id: 'te-commits',
      title: 'small commits',
      code: 'A small commit is easier to review, easier to test, and easier to undo. Keep each change focused on a single idea, and write the message so a stranger can understand why it exists. When something breaks later, that habit turns a painful investigation into a short walk through history.',
    },
    {
      id: 'te-debug',
      title: 'debugging with patience',
      code: 'Debugging rewards patience more than cleverness. Reproduce the problem once, write down what you expected and what happened, then change one thing at a time. If you skip a step, you will eventually repeat it with worse notes. The goal is not to guess faster. The goal is to stop guessing.',
    },
    {
      id: 'te-function',
      title: 'the readable function',
      code: 'A readable function has a name that sounds like the job it does. It accepts a small number of arguments, returns one clear result, and does not surprise the person who reads it next month. If you need a comment to explain the control flow, rewrite the control flow instead.',
    },
    {
      id: 'te-defaults',
      title: 'good defaults',
      code: 'Most people never change the default settings, so the defaults are the product. Pick the option that is safe, useful, and easy to explain. Make the advanced path visible but not loud. A thoughtful default removes a decision from the user and gives them confidence that the first choice was a good one.',
    },
    {
      id: 'te-edges',
      title: 'testing the edges',
      code: 'Happy paths are easy to test because we walk them every day. Real quality lives at the edges: empty lists, long names, slow networks, the second click, the file that does not exist. Write those cases down before you write the code. The edge is where the product either keeps its promise or quietly breaks it.',
    },
  ],
  nature: [
    {
      id: 'na-rain',
      title: 'rain on the ridge',
      code: 'Rain came over the ridge in a grey wall, slow enough to watch. First it touched the far pines, then the stones on the path, then the brim of my hat. The air changed before the water arrived, cool and metallic. We waited under the rock and listened to the whole valley fill with sound.',
    },
    {
      id: 'na-river',
      title: 'the river at dusk',
      code: 'At dusk the river turned the colour of old coins. A heron stood in the shallows, perfectly still, and the water moved around its legs as if it had always been there. The hills lost their edges first, then their colour. We stayed until the last light left the surface and the frogs began.',
    },
    {
      id: 'na-frost',
      title: 'first frost',
      code: 'The first frost arrived without warning and turned the garden into a page of thin white writing. Every leaf had an outline, every cobweb a border. By nine the sun had erased most of it, but the shadow side of the fence kept its silver for another hour. Winter had introduced itself politely.',
    },
    {
      id: 'na-birds',
      title: 'birds before dawn',
      code: 'Before dawn the birds begin with a single voice, then two, then a whole argument in the trees. The sound is not random. Each species keeps its own line, and the oldest singers start first. By the time the sky turns pale, the chorus has already made its case for the morning.',
    },
    {
      id: 'na-field',
      title: 'the long field',
      code: 'The long field had been cut, and the stubble shone like a brush of pale gold. Grasshoppers moved ahead of my steps in short, surprised flights. At the far end, a line of oaks held the wind. I walked the edge slowly, and the afternoon felt wider than it had any right to be.',
    },
    {
      id: 'na-tide',
      title: 'tide pools',
      code: 'The tide pools held small worlds that had nothing to do with us. Anemones opened like slow flowers, crabs moved sideways under the weed, and a single fish waited in a pocket of water for the sea to return. We knelt at the edge and looked in, careful not to block the light.',
    },
  ],
};

const CONTENT_SETS = { code: SNIPPETS, prose: TEXT_SNIPPETS, words: {} };
const CONTENT_TRACKS = { code: LANGS, prose: TEXT_TRACKS, words: [WORDS_TRACK] };
const ALL_TRACKS = LANGS.concat(TEXT_TRACKS, [WORDS_TRACK]);

const els = {
  langTabs: document.getElementById('langTabs'),
  modeTabs: document.getElementById('modeTabs'),
  languageLabel: document.getElementById('languageLabel'),
  editorHelp: document.getElementById('editorHelp'),
  brandTag: document.getElementById('brandTag'),
  footNote: document.getElementById('footNote'),
  contentSwitch: document.getElementById('contentSwitch'),
  botSelect: document.getElementById('botSelect'),
  botLane: document.getElementById('botLane'),
  botName: document.getElementById('botName'),
  botValue: document.getElementById('botValue'),
  botFill: document.getElementById('botFill'),
  youValue: document.getElementById('youValue'),
  youFill: document.getElementById('youFill'),
  autoIndent: document.getElementById('autoIndent'),
  autoIndentChip: document.getElementById('autoIndentChip'),
  soundBtn: document.getElementById('soundBtn'),
  soundIcon: document.getElementById('soundIcon'),
  soundLabel: document.querySelector('#soundBtn .icon-label'),
  drawerBtn: document.getElementById('drawerBtn'),
  drawer: document.getElementById('drawer'),
  drawerClose: document.getElementById('drawerClose'),
  scrim: document.getElementById('scrim'),
  pbList: document.getElementById('pbList'),
  historyList: document.getElementById('historyList'),
  clearHistory: document.getElementById('clearHistory'),
  raceMode: document.getElementById('raceMode'),
  raceSnippet: document.getElementById('raceSnippet'),
  raceStatus: document.getElementById('raceStatus'),
  wpmValue: document.getElementById('wpmValue'),
  accValue: document.getElementById('accValue'),
  timeLabel: document.getElementById('timeLabel'),
  timeValue: document.getElementById('timeValue'),
  errValue: document.getElementById('errValue'),
  editorCard: document.getElementById('editorCard'),
  editor: document.getElementById('editor'),
  gutter: document.getElementById('gutter'),
  code: document.getElementById('code'),
  fileName: document.getElementById('fileName'),
  snippetTitle: document.getElementById('snippetTitle'),
  restartBtn: document.getElementById('restartBtn'),
  modal: document.getElementById('modal'),
  modalBackdrop: document.getElementById('modalBackdrop'),
  modalCard: document.querySelector('#modal .modal-card'),
  resultMode: document.getElementById('resultMode'),
  resultBadge: document.getElementById('resultBadge'),
  resultTitle: document.getElementById('resultTitle'),
  finalWpm: document.getElementById('finalWpm'),
  heroNote: document.getElementById('heroNote'),
  finalAcc: document.getElementById('finalAcc'),
  finalErrors: document.getElementById('finalErrors'),
  finalChars: document.getElementById('finalChars'),
  charsLabel: document.getElementById('charsLabel'),
  finalTime: document.getElementById('finalTime'),
  missChips: document.getElementById('missChips'),
  nextBtn: document.getElementById('nextBtn'),
  retryBtn: document.getElementById('retryBtn'),
};

const caretEl = document.createElement('span');
caretEl.className = 'caret';
caretEl.setAttribute('aria-hidden', 'true');

let lineEls = [];
let charEls = [];
let modalTabHeld = false;

const state = {
  content: 'code',
  lang: 'javascript',
  mode: 'quick',
  bot: 'developer',
  autoIndent: true,
  sound: true,
  status: 'idle',
  queue: [],
  qi: 0,
  current: null,
  lines: [],
  typed: [],
  indent: 2,
  line: 0,
  col: 0,
  startAt: 0,
  elapsed: 0,
  correctChars: 0,
  rawKeys: 0,
  goodKeys: 0,
  errors: 0,
  wordsDone: 0,
  misses: new Map(),
  goalChars: 0,
  botChars: 0,
  botStarted: false,
  rafId: 0,
  transitionTimer: 0,
  result: null,
};

const hudCache = {
  wpm: '',
  acc: '',
  time: '',
  errors: '',
  you: '',
  bot: '',
  status: '',
  counter: '',
  youWidth: '',
  botWidth: '',
};

/* ---------------- helpers ---------------- */

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function formatClock(totalSeconds) {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}

function detectIndent(lines) {
  let smallest = Infinity;
  for (const line of lines) {
    const match = line.match(/^( +)/);
    if (match) smallest = Math.min(smallest, match[1].length);
  }
  if (!Number.isFinite(smallest)) return 2;
  return smallest <= 2 ? 2 : 4;
}

function langById(id) {
  return ALL_TRACKS.find((track) => track.id === id) || LANGS[0];
}

function tracksNow() {
  return CONTENT_TRACKS[state.content];
}

function poolNow() {
  return CONTENT_SETS[state.content][state.lang];
}

function modeById(id) {
  return ALL_MODES.find((mode) => mode.id === id) || MODES[0];
}

function modesNow() {
  return state.content === 'words' ? WORD_MODES : MODES;
}

function secondsNow() {
  return modeById(state.mode).seconds || 0;
}

function isTimedMode() {
  return secondsNow() > 0;
}

function botById(id) {
  return BOTS.find((bot) => bot.id === id) || BOTS[0];
}

function labelForChar(char) {
  if (char === ' ') return 'space';
  if (char === '\t') return 'tab';
  return char;
}

function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    return;
  }
}

/* ---------------- preferences ---------------- */

function loadPrefs() {
  const prefs = readJSON(STORAGE.prefs, {});
  if (CONTENT_TRACKS[prefs.content]) state.content = prefs.content;
  const list = CONTENT_TRACKS[state.content];
  const storedTracks = prefs.tracks || {};
  const wanted = storedTracks[state.content] || prefs.lang;
  state.lang = list.some((track) => track.id === wanted) ? wanted : list[0].id;
  const modes = modesNow();
  const storedModes = prefs.modes || {};
  const wantedMode = storedModes[state.content] || prefs.mode;
  state.mode = modes.some((mode) => mode.id === wantedMode) ? wantedMode : modes[0].id;
  if (BOTS.some((bot) => bot.id === prefs.bot)) state.bot = prefs.bot;
  if (typeof prefs.autoIndent === 'boolean') state.autoIndent = prefs.autoIndent;
  if (typeof prefs.sound === 'boolean') state.sound = prefs.sound;
}

function savePrefs() {
  const prefs = readJSON(STORAGE.prefs, {});
  const tracks = Object.assign({ code: 'javascript', prose: 'essay', words: 'words' }, prefs.tracks || {});
  tracks[state.content] = state.lang;
  const modes = Object.assign({ code: 'quick', prose: 'quick', words: 'easy' }, prefs.modes || {});
  modes[state.content] = state.mode;
  writeJSON(STORAGE.prefs, {
    content: state.content,
    lang: state.lang,
    tracks,
    modes,
    mode: state.mode,
    bot: state.bot,
    autoIndent: state.autoIndent,
    sound: state.sound,
  });
}

/* ---------------- audio ---------------- */

let audioCtx = null;

function ensureAudio() {
  if (!state.sound) return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) audioCtx = new Ctor();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, duration, type, peak, delay) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const start = ctx.currentTime + (delay || 0);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peak, start + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function playClick() {
  tone(760 + Math.random() * 120, 0.028, 'triangle', 0.03, 0);
}

function playError() {
  tone(150, 0.09, 'sawtooth', 0.045, 0);
}

function playEnter() {
  tone(430, 0.04, 'sine', 0.035, 0);
}

function playFinish() {
  tone(660, 0.09, 'sine', 0.05, 0);
  tone(990, 0.12, 'sine', 0.045, 0.11);
}

/* ---------------- editor rendering ---------------- */

function buildEditor() {
  els.code.textContent = '';
  els.gutter.textContent = '';
  lineEls = [];
  charEls = [];

  state.lines.forEach((text, index) => {
    const lineEl = document.createElement('div');
    lineEl.className = 'line';
    const spans = [];

    for (const char of text) {
      const span = document.createElement('span');
      span.className = 'ch c-pending';
      span.textContent = char;
      lineEl.appendChild(span);
      spans.push(span);
    }

    els.code.appendChild(lineEl);
    lineEls.push(lineEl);
    charEls.push(spans);

    const numberEl = document.createElement('div');
    numberEl.className = 'ln';
    numberEl.textContent = String(index + 1);
    els.gutter.appendChild(numberEl);
  });
}

function paintChar(line, col, value) {
  const span = charEls[line] && charEls[line][col];
  if (!span) return;
  span.classList.toggle('c-correct', value === true);
  span.classList.toggle('c-wrong', value === false);
  span.classList.toggle('c-pending', value === null || value === undefined);
}

function updateCursor() {
  lineEls.forEach((lineEl, index) => {
    lineEl.classList.toggle('is-active', index === state.line);
    const numberEl = els.gutter.children[index];
    if (numberEl) numberEl.classList.toggle('is-active', index === state.line);
  });

  const lineEl = lineEls[state.line];
  if (!lineEl) return;
  const spans = charEls[state.line];
  const reference = spans[state.col] || null;
  lineEl.insertBefore(caretEl, reference);
  ensureCaretVisible();
}

function ensureCaretVisible() {
  const pad = 14;
  const editorRect = els.editor.getBoundingClientRect();
  const caretRect = caretEl.getBoundingClientRect();
  const gutterWidth = els.gutter.getBoundingClientRect().width + pad;

  if (caretRect.top < editorRect.top + pad) {
    els.editor.scrollTop -= editorRect.top + pad - caretRect.top;
  } else if (caretRect.bottom > editorRect.bottom - pad) {
    els.editor.scrollTop += caretRect.bottom - (editorRect.bottom - pad);
  }

  if (caretRect.left < editorRect.left + gutterWidth) {
    els.editor.scrollLeft -= editorRect.left + gutterWidth - caretRect.left;
  } else if (caretRect.right > editorRect.right - pad) {
    els.editor.scrollLeft += caretRect.right - (editorRect.right - pad);
  }
}

/* ---------------- session control ---------------- */

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function makeWordSnippet(modeId, index) {
  let text;
  let title;

  if (modeId === 'easy') {
    const phrases = [];
    for (let i = 0; i < 6; i += 1) phrases.push(pickRandom(EASY_SENTENCES));
    text = phrases.join(' ');
    title = 'easy sentences';
  } else {
    const pool = modeId === 'rush' ? WORD_POOLS.rush : WORD_POOLS.sprint;
    const total = modeId === 'rush' ? 46 : 38;
    const words = [];
    for (let i = 0; i < total; i += 1) words.push(pickRandom(pool));
    text = words.join(' ');
    title = modeId === 'rush' ? 'word rush' : 'word sprint';
  }

  return {
    id: `w-${modeId}-${index}-${Math.random().toString(36).slice(2, 7)}`,
    title,
    code: text,
  };
}

function buildQueue() {
  if (state.content === 'words') {
    const queue = [];
    for (let i = 0; i < 10; i += 1) queue.push(makeWordSnippet(state.mode, i));
    return queue;
  }

  const pool = poolNow();
  const count = modeById(state.mode).count;
  const previous = new Set(state.queue.map((snippet) => snippet.id));
  const fresh = shuffle(pool.filter((snippet) => !previous.has(snippet.id)));

  if (!Number.isFinite(count)) {
    return fresh.length ? fresh : shuffle(pool);
  }

  const source = fresh.length >= count ? fresh : shuffle(pool);
  const queue = [];
  for (let i = 0; i < count; i += 1) queue.push(source[i % source.length]);
  return queue;
}

function resetStats() {
  state.startAt = 0;
  state.elapsed = 0;
  state.correctChars = 0;
  state.rawKeys = 0;
  state.goodKeys = 0;
  state.errors = 0;
  state.wordsDone = 0;
  state.misses = new Map();
  state.botChars = 0;
  state.botStarted = false;
  state.status = 'idle';
  state.result = null;
  hudCache.status = '';
}

function snippetCounterText() {
  const noun = state.content === 'prose' ? 'Passage' : state.content === 'words' ? 'Word set' : 'Snippet';
  if (isTimedMode()) return `${noun} ${state.qi + 1}`;
  return `${noun} ${state.qi + 1} of ${state.queue.length}`;
}

function loadSnippet(snippet) {
  state.current = snippet;
  state.lines = snippet.code.split('\n');
  state.indent = detectIndent(state.lines);
  state.typed = state.lines.map(() => []);
  state.line = 0;
  state.col = 0;
  buildEditor();
  updateCursor();
  els.fileName.textContent = langById(state.lang).file;
  els.snippetTitle.textContent = snippet.title;
  els.raceSnippet.textContent = snippetCounterText();
  updateHud(true);
}

function startNewRound(options) {
  const opts = options || {};
  window.clearTimeout(state.transitionTimer);
  window.cancelAnimationFrame(state.rafId);
  state.rafId = 0;
  state.transitionTimer = 0;

  if (!opts.sameQueue) state.queue = buildQueue();
  state.qi = 0;
  resetStats();
  state.goalChars = state.queue.reduce(
    (sum, snippet) => sum + snippet.code.replace(/\n/g, '').length,
    0
  );

  closeModal();
  if (isDrawerOpen()) closeDrawer();
  loadSnippet(state.queue[0]);
  setStatus();
  updateHud(true);
  savePrefs();
  syncControls();
  focusEditor();
}

function switchContent(content) {
  if (!CONTENT_TRACKS[content]) return;
  if (state.content === content) {
    focusEditor();
    return;
  }

  const prefs = readJSON(STORAGE.prefs, {});
  state.content = content;
  const list = CONTENT_TRACKS[content];
  const stored = prefs.tracks && prefs.tracks[content];
  state.lang = list.some((track) => track.id === stored) ? stored : list[0].id;
  const modeList = content === 'words' ? WORD_MODES : MODES;
  const storedMode = prefs.modes && prefs.modes[content];
  state.mode = modeList.some((mode) => mode.id === storedMode) ? storedMode : modeList[0].id;
  buildTabs();
  startNewRound();
}

function retryRound() {
  startNewRound({ sameQueue: true });
}

function nextRound() {
  startNewRound();
}

function beginRun() {
  if (state.status !== 'idle') return;
  state.status = 'running';
  state.startAt = performance.now();
  state.botStarted = true;
  state.elapsed = 0;
  state.rafId = window.requestAnimationFrame(frame);
  setStatus();
}

function autoTypeIndent() {
  const text = state.lines[state.line];
  while (state.col < text.length && text[state.col] === ' ') {
    state.typed[state.line][state.col] = true;
    state.correctChars += 1;
    paintChar(state.line, state.col, true);
    state.col += 1;
  }
}

function handleChar(key) {
  if (state.status === 'finished' || state.status === 'transition') return;
  if (state.status === 'idle') beginRun();

  const text = state.lines[state.line];
  if (state.col >= text.length) return;

  const expected = text[state.col];
  const correct = key === expected;
  state.typed[state.line][state.col] = correct;
  state.rawKeys += 1;

  if (correct) {
    state.goodKeys += 1;
    state.correctChars += 1;
    if (expected === ' ') state.wordsDone += 1;
    playClick();
  } else {
    state.errors += 1;
    state.misses.set(expected, (state.misses.get(expected) || 0) + 1);
    playError();
  }

  paintChar(state.line, state.col, correct);
  state.col += 1;
  updateCursor();
  updateHud(false);

  if (state.col >= text.length && state.line === state.lines.length - 1) {
    advanceSnippet();
  }
}

function handleEnter() {
  if (state.status !== 'running') return;
  if (state.line >= state.lines.length - 1) return;
  state.line += 1;
  state.col = 0;
  if (state.autoIndent && state.content === 'code') autoTypeIndent();
  playEnter();
  updateCursor();
  updateHud(true);
}

function handleBackspace() {
  if (state.status === 'finished' || state.status === 'transition') return;

  if (state.col > 0) {
    state.col -= 1;
    const value = state.typed[state.line][state.col];
    if (value !== undefined) {
      state.typed[state.line].length = state.col;
      if (value === true) {
        state.correctChars -= 1;
        const removed = state.lines[state.line][state.col];
        if (removed === ' ' && state.wordsDone > 0) state.wordsDone -= 1;
      }
      paintChar(state.line, state.col, null);
    }
    updateCursor();
    updateHud(true);
    return;
  }

  if (state.line > 0) {
    state.line -= 1;
    state.col = state.lines[state.line].length;
    updateCursor();
    updateHud(true);
  }
}

function handleTab() {
  if (state.status !== 'running') return;
  const text = state.lines[state.line];
  const stop = state.indent - (state.col % state.indent);
  let inserted = 0;

  for (let i = 0; i < stop; i += 1) {
    if (text[state.col] !== ' ') break;
    state.typed[state.line][state.col] = true;
    state.correctChars += 1;
    paintChar(state.line, state.col, true);
    state.col += 1;
    inserted += 1;
  }

  if (inserted > 0) {
    playClick();
    updateCursor();
    updateHud(true);
  }
}

function advanceSnippet() {
  if (state.status !== 'running') return;
  const isLast = state.qi >= state.queue.length - 1;

  if (state.mode === 'quick' || (state.mode === 'sprint' && isLast)) {
    finishRound('complete');
    return;
  }

  state.status = 'transition';
  setStatus();
  els.editor.classList.add('is-switching');
  window.clearTimeout(state.transitionTimer);

  state.transitionTimer = window.setTimeout(() => {
    els.editor.classList.remove('is-switching');
    if (state.status === 'finished') return;

    state.qi += 1;
    if (isTimedMode() && state.qi >= state.queue.length) {
      state.queue = buildQueue();
      state.qi = 0;
    }

    loadSnippet(state.queue[state.qi]);
    state.status = 'running';
    setStatus();
    updateHud(true);
  }, 340);
}

/* ---------------- live stats & race ---------------- */

function liveStats() {
  const elapsed = state.elapsed;
  const minutes = elapsed / 60;
  const wpm = state.rawKeys > 0 && elapsed > 0.6 && minutes > 0
    ? Math.round((state.correctChars / 5) / minutes)
    : 0;
  const accuracy = state.rawKeys ? Math.round((state.goodKeys / state.rawKeys) * 100) : 100;
  return { elapsed, wpm, accuracy };
}

function progressNow() {
  const bot = botById(state.bot);
  const elapsed = state.botStarted ? state.elapsed : 0;
  const botChars = bot.wpm > 0 ? (bot.wpm * 5 * elapsed) / 60 : 0;
  let goal = state.goalChars;

  if (isTimedMode() || !goal) {
    const minutes = isTimedMode() ? secondsNow() / 60 : 1;
    goal = bot.wpm > 0 ? bot.wpm * 5 * minutes : 300;
  }

  return {
    bot,
    botChars,
    goal,
    youPct: clamp((state.correctChars / goal) * 100, 0, 100),
    botPct: bot.wpm > 0 ? clamp((botChars / goal) * 100, 0, 100) : 0,
    botDone: bot.wpm > 0 && botChars >= goal,
  };
}

function setText(el, value, key, force) {
  if (!force && hudCache[key] === value) return;
  hudCache[key] = value;
  el.textContent = value;
}

function setWidth(el, pct, key, force) {
  const value = pct.toFixed(1);
  if (!force && hudCache[key] === value) return;
  hudCache[key] = value;
  el.style.width = `${value}%`;
}

function updateHud(force) {
  const stats = liveStats();
  const progress = progressNow();
  const timed = isTimedMode();
  const words = state.content === 'words';

  setText(els.wpmValue, String(stats.wpm), 'wpm', force);
  setText(els.accValue, `${stats.accuracy}%`, 'acc', force);
  setText(els.errValue, String(state.errors), 'errors', force);
  setText(els.timeLabel, timed ? 'Remaining' : 'Elapsed', 'timeLabel', force);
  setText(
    els.timeValue,
    formatClock(timed ? Math.max(0, secondsNow() - stats.elapsed) : stats.elapsed),
    'time',
    force
  );

  let youLabel;
  if (words) {
    youLabel = `${state.wordsDone} words · ${Math.round(progress.youPct)}%`;
  } else if (timed) {
    youLabel = `${state.correctChars} chars`;
  } else {
    youLabel = `${state.correctChars} chars · ${Math.round(progress.youPct)}%`;
  }

  let botLabel;
  if (progress.bot.wpm === 0) {
    botLabel = 'No ghost';
  } else if (words) {
    botLabel = `${Math.round(progress.botChars / 5.3)} words · ${progress.bot.wpm} WPM`;
  } else {
    botLabel = `${Math.round(progress.botChars)} chars · ${progress.bot.wpm} WPM`;
  }

  setText(els.youValue, youLabel, 'you', force);
  setText(els.botValue, botLabel, 'bot', force);
  setWidth(els.youFill, progress.youPct, 'youWidth', force);
  setWidth(els.botFill, progress.botPct, 'botWidth', force);
  els.botLane.classList.toggle('is-solo', progress.bot.wpm === 0);
}

function statusText() {
  if (state.status === 'finished') return 'Finished';
  if (state.status === 'transition') {
    return state.content === 'words' ? 'Next words…' : 'Next snippet…';
  }
  if (state.status === 'running') {
    return progressNow().botDone ? 'Ghost finished' : 'Racing';
  }
  return 'Ready — start typing';
}

function setStatus() {
  const text = statusText();
  if (hudCache.status !== text) {
    hudCache.status = text;
    els.raceStatus.textContent = text;
  }
  els.raceStatus.classList.toggle('is-live', state.status === 'running');
  els.raceStatus.classList.toggle('is-warn', text === 'Ghost finished');
}

function frame(now) {
  if (state.status !== 'running' && state.status !== 'transition') return;
  if (!state.startAt) return;
  state.elapsed = (now - state.startAt) / 1000;

  if (isTimedMode() && state.elapsed >= secondsNow()) {
    finishRound('time');
    return;
  }

  updateHud(false);
  setStatus();
  state.rafId = window.requestAnimationFrame(frame);
}

/* ---------------- results ---------------- */

function raceOutcome() {
  const bot = botById(state.bot);
  if (bot.wpm === 0) {
    return {
      kind: 'solo',
      badge: 'Solo',
      title: 'Solo run complete',
      note: state.content === 'words'
        ? 'No ghost this time — just you and the clock'
        : state.content === 'prose'
          ? 'No ghost this time — just you and the page'
          : 'No ghost this time — just you and the code',
    };
  }

  if (isTimedMode()) {
    const seconds = secondsNow();
    const ghostChars = bot.wpm * 5 * (seconds / 60);
    const diff = Math.round(state.correctChars - ghostChars);
    if (diff > 0) {
      return {
        kind: 'win',
        badge: 'Win',
        title: `You out-typed the ${bot.wpm} WPM ghost`,
        note: `${diff} characters ahead in ${seconds} seconds`,
      };
    }
    if (diff === 0) {
      return {
        kind: 'tie',
        badge: 'Tie',
        title: 'Dead even with the ghost',
        note: 'You matched it character for character',
      };
    }
    return {
      kind: 'loss',
      badge: 'Loss',
      title: 'The ghost got away',
      note: `${Math.abs(diff)} characters behind in ${seconds} seconds`,
    };
  }

  const botSeconds = state.goalChars / ((bot.wpm * 5) / 60);
  const diff = botSeconds - state.elapsed;

  if (diff > 0.05) {
    return {
      kind: 'win',
      badge: 'Win',
      title: `You beat the ${bot.wpm} WPM ghost`,
      note: `Finished ${diff.toFixed(1)}s ahead of the ghost`,
    };
  }
  if (diff < -0.05) {
    return {
      kind: 'loss',
      badge: 'Loss',
      title: 'The ghost got away',
      note: `The ghost finished ${Math.abs(diff).toFixed(1)}s earlier`,
    };
  }
  return {
    kind: 'tie',
    badge: 'Tie',
    title: 'Photo finish',
    note: 'You crossed the line together',
  };
}

function finalStats() {
  const minutes = Math.max(state.elapsed, 1) / 60;
  const wpm = Math.round((state.correctChars / 5) / minutes);
  const accuracy = state.rawKeys ? Math.round((state.goodKeys / state.rawKeys) * 100) : 100;
  const misses = Array.from(state.misses.entries()).sort((a, b) => b[1] - a[1]);

  return {
    wpm,
    accuracy,
    errors: state.errors,
    correctChars: state.correctChars,
    wordsDone: state.wordsDone,
    elapsed: state.elapsed,
    misses,
    lang: state.lang,
    mode: state.mode,
    outcome: raceOutcome(),
  };
}

function finishRound(reason) {
  if (state.status === 'finished') return;

  window.clearTimeout(state.transitionTimer);
  window.cancelAnimationFrame(state.rafId);
  state.rafId = 0;
  els.editor.classList.remove('is-switching');

  if (state.startAt) {
    const liveElapsed = (performance.now() - state.startAt) / 1000;
    state.elapsed = reason === 'time' ? secondsNow() : Math.max(state.elapsed, liveElapsed);
  } else if (reason === 'time') {
    state.elapsed = secondsNow();
  }

  state.status = 'finished';
  updateHud(true);
  setStatus();

  const result = finalStats();
  state.result = result;
  recordRound(result);
  renderResults(result);
  openModal();
  playFinish();
}

function setNextLabel() {
  const label = isTimedMode()
    ? 'Race again'
    : state.mode === 'sprint'
      ? 'New sprint'
      : 'Next snippet';
  els.nextBtn.textContent = '';
  els.nextBtn.appendChild(document.createTextNode(`${label} `));
  const hint = document.createElement('kbd');
  hint.textContent = '↵';
  els.nextBtn.appendChild(hint);
}

function renderMisses(misses) {
  els.missChips.textContent = '';

  if (!misses.length) {
    const chip = document.createElement('span');
    chip.className = 'miss-chip flawless';
    chip.textContent = 'Flawless — no missed keys';
    els.missChips.appendChild(chip);
    return;
  }

  misses.slice(0, 6).forEach(([char, count]) => {
    const chip = document.createElement('span');
    chip.className = 'miss-chip';
    const code = document.createElement('code');
    code.textContent = labelForChar(char);
    const countEl = document.createElement('span');
    countEl.className = 'miss-count';
    countEl.textContent = `${count}×`;
    chip.append(code, countEl);
    els.missChips.appendChild(chip);
  });
}

function renderResults(result) {
  const outcome = result.outcome;
  els.resultMode.textContent = `${modeById(result.mode).label} · ${langById(result.lang).label}`;
  els.resultBadge.textContent = outcome.badge;
  els.resultBadge.className = `result-badge ${outcome.kind}`;
  els.resultTitle.textContent = outcome.title;
  els.finalWpm.textContent = String(result.wpm);
  els.heroNote.textContent = outcome.note;
  els.finalAcc.textContent = `${result.accuracy}%`;
  els.finalErrors.textContent = String(result.errors);
  const wordRun = state.content === 'words';
  els.charsLabel.textContent = wordRun ? 'Words' : 'Correct chars';
  els.finalChars.textContent = String(wordRun ? result.wordsDone : result.correctChars);
  els.finalTime.textContent = formatClock(result.elapsed);
  renderMisses(result.misses);
  setNextLabel();
}

/* ---------------- persistence ---------------- */

function shortDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function recordRound(result) {
  const pbs = readJSON(STORAGE.pb, {});
  const previous = pbs[result.lang];

  if (!previous || result.wpm > previous.wpm) {
    pbs[result.lang] = {
      wpm: result.wpm,
      accuracy: result.accuracy,
      mode: result.mode,
      date: new Date().toISOString(),
    };
    writeJSON(STORAGE.pb, pbs);
  }

  const history = readJSON(STORAGE.history, []);
  history.unshift({
    lang: result.lang,
    mode: result.mode,
    wpm: result.wpm,
    accuracy: result.accuracy,
    kind: result.outcome.kind,
    date: new Date().toISOString(),
  });
  writeJSON(STORAGE.history, history.slice(0, HISTORY_LIMIT));
  renderRecords();
}

function renderRecords() {
  const pbs = readJSON(STORAGE.pb, {});
  els.pbList.textContent = '';

  ALL_TRACKS.forEach((lang) => {
    const entry = pbs[lang.id];
    const item = document.createElement('li');
    item.className = 'pb-item';

    const left = document.createElement('div');
    const name = document.createElement('span');
    name.className = 'pb-lang';
    name.textContent = lang.label;
    const meta = document.createElement('span');
    meta.className = 'pb-meta';
    meta.textContent = entry
      ? `${entry.accuracy}% · ${modeById(entry.mode).label} · ${shortDate(entry.date)}`
      : 'No run yet';
    left.append(name, meta);

    const value = document.createElement('span');
    value.className = 'pb-wpm';
    if (entry) {
      value.textContent = String(entry.wpm);
      const unit = document.createElement('small');
      unit.textContent = ' WPM';
      value.appendChild(unit);
    } else {
      value.classList.add('pb-empty');
      value.textContent = '—';
    }

    item.append(left, value);
    els.pbList.appendChild(item);
  });

  const history = readJSON(STORAGE.history, []);
  els.historyList.textContent = '';

  if (!history.length) {
    const empty = document.createElement('li');
    empty.className = 'history-empty';
    empty.textContent = 'Finish a round to start your race log.';
    els.historyList.appendChild(empty);
    return;
  }

  history.forEach((entry) => {
    const item = document.createElement('li');
    item.className = 'history-item';

    const main = document.createElement('div');
    main.className = 'history-main';
    const lang = document.createElement('span');
    lang.className = 'history-lang';
    lang.textContent = langById(entry.lang).label;
    const meta = document.createElement('span');
    meta.className = 'history-meta';
    meta.textContent = `${modeById(entry.mode).label} · ${entry.accuracy}% · ${shortDate(entry.date)}`;
    main.append(lang, meta);

    const wpm = document.createElement('span');
    wpm.className = 'history-wpm';
    wpm.textContent = `${entry.wpm}`;

    const badge = document.createElement('span');
    const kind = entry.kind || 'solo';
    badge.className = `history-badge ${kind}`;
    badge.textContent = kind === 'solo' ? 'Solo' : kind === 'win' ? 'Win' : kind === 'loss' ? 'Loss' : 'Tie';

    item.append(main, wpm, badge);
    els.historyList.appendChild(item);
  });
}

/* ---------------- chrome: tabs, modal, drawer ---------------- */

function buildTabs() {
  els.langTabs.textContent = '';

  tracksNow().forEach((track) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'tab';
    tab.dataset.lang = track.id;
    tab.setAttribute('role', 'tab');
    tab.textContent = track.label;
    tab.addEventListener('click', () => {
      if (state.lang === track.id) {
        focusEditor();
        return;
      }
      state.lang = track.id;
      startNewRound();
    });
    els.langTabs.appendChild(tab);
  });

  buildModeTabs();
  syncControls();
}

function buildModeTabs() {
  els.modeTabs.textContent = '';
  modesNow().forEach((mode) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'tab';
    tab.dataset.mode = mode.id;
    tab.setAttribute('role', 'tab');
    tab.title = mode.hint;
    tab.textContent = mode.label;
    tab.addEventListener('click', () => {
      if (state.mode === mode.id) {
        focusEditor();
        return;
      }
      state.mode = mode.id;
      startNewRound();
    });
    els.modeTabs.appendChild(tab);
  });
}

function syncControls() {
  document.body.dataset.content = state.content;

  els.contentSwitch.querySelectorAll('.content-btn').forEach((btn) => {
    const active = btn.dataset.content === state.content;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const content = state.content;
  els.languageLabel.textContent = content === 'prose' ? 'Subject' : 'Language';
  els.editorHelp.textContent = content === 'prose'
    ? 'Type the passage exactly as written. The timer and the ghost start on your first keystroke.'
    : content === 'words'
      ? 'Type the words as they appear and press space to move on. The clock starts on your first key.'
      : 'Start typing anywhere \u2014 the timer and the ghost start on your first keystroke.';
  els.brandTag.textContent = content === 'prose'
    ? 'Write at speed. Read for rhythm. Break your record.'
    : content === 'words'
      ? 'Warm up your fingers. Beat the clock. Chase the score.'
      : 'Type real code. Race the ghost. Break your record.';
  els.footNote.textContent = content === 'prose'
    ? 'Built for people who love a good sentence.'
    : content === 'words'
      ? 'Built for people who think in words per minute.'
      : 'Built for developers who type braces for fun.';
  els.editor.setAttribute(
    'aria-label',
    content === 'prose'
      ? 'Type the passage shown here'
      : content === 'words'
        ? 'Type the words shown here'
        : 'Type the code shown here'
  );

  els.langTabs.querySelectorAll('.tab').forEach((tab) => {
    const active = tab.dataset.lang === state.lang;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  els.modeTabs.querySelectorAll('.tab').forEach((tab) => {
    const active = tab.dataset.mode === state.mode;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  const mode = modeById(state.mode);
  let modeHint = mode.hint;
  if (state.content === 'prose') {
    modeHint = mode.id === 'quick' ? '1 passage' : mode.id === 'sprint' ? '3 passages' : '60 seconds';
  }
  els.raceMode.textContent = `${mode.label} · ${modeHint}`;

  els.botSelect.value = state.bot;
  els.autoIndent.checked = state.autoIndent;
  els.autoIndentChip.textContent = state.autoIndent ? 'Auto-indent on' : 'Auto-indent off';
  els.soundBtn.setAttribute('aria-pressed', String(state.sound));
  els.soundIcon.textContent = state.sound ? '\uD83D\uDD0A' : '\uD83D\uDD07';
  els.soundLabel.textContent = state.sound ? 'Sound on' : 'Sound off';

  const bot = botById(state.bot);
  els.botName.textContent = bot.wpm ? bot.name : 'Ghost · off';
  els.botLane.classList.toggle('is-solo', !bot.wpm);
  els.autoIndentChip.title = state.autoIndent
    ? 'Leading spaces are filled in automatically after Enter'
    : 'You type every leading space yourself';
}

function openModal() {
  els.modal.classList.add('is-open');
  els.modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  els.modalCard.focus({ preventScroll: true });
}

function closeModal() {
  els.modal.classList.remove('is-open');
  els.modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  modalTabHeld = false;
}

function isModalOpen() {
  return els.modal.classList.contains('is-open');
}

function isDrawerOpen() {
  return els.drawer.classList.contains('is-open');
}

function openDrawer() {
  els.drawer.classList.add('is-open');
  els.scrim.classList.add('is-open');
  els.drawer.setAttribute('aria-hidden', 'false');
  els.drawerBtn.setAttribute('aria-expanded', 'true');
  document.body.classList.add('is-locked');
  els.drawerClose.focus({ preventScroll: true });
}

function closeDrawer() {
  els.drawer.classList.remove('is-open');
  els.scrim.classList.remove('is-open');
  els.drawer.setAttribute('aria-hidden', 'true');
  els.drawerBtn.setAttribute('aria-expanded', 'false');
  if (!isModalOpen()) document.body.classList.remove('is-locked');
  focusEditor();
}

function focusEditor() {
  const active = document.activeElement;
  if (active && active !== document.body && active.closest && active.closest('button, select, input, a')) {
    active.blur();
  }
  els.editor.focus({ preventScroll: true });
}

/* ---------------- input ---------------- */

function handleModalKeys(event) {
  if (event.key === 'Tab') {
    event.preventDefault();
    modalTabHeld = true;
    return;
  }

  if (event.key === 'Enter') {
    event.preventDefault();
    if (modalTabHeld) {
      retryRound();
    } else {
      nextRound();
    }
    return;
  }

  if (event.key === 'Escape') {
    event.preventDefault();
    nextRound();
  }
}

function isInteractiveTarget(target) {
  return target instanceof Element
    && Boolean(target.closest('button, select, input, textarea, a, [contenteditable="true"]'));
}

function onKeyDown(event) {
  if (isModalOpen()) {
    handleModalKeys(event);
    return;
  }

  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (isInteractiveTarget(event.target)) return;

  if (event.key === 'Tab') {
    event.preventDefault();
    handleTab();
    return;
  }

  if (event.key === 'Enter') {
    event.preventDefault();
    handleEnter();
    return;
  }

  if (event.key === 'Backspace') {
    event.preventDefault();
    handleBackspace();
    return;
  }

  if (event.key === 'Escape') {
    if (isDrawerOpen()) closeDrawer();
    return;
  }

  if (event.key.length === 1) {
    event.preventDefault();
    handleChar(event.key);
  }
}

/* ---------------- init ---------------- */

function init() {
  loadPrefs();
  buildTabs();
  renderRecords();
  syncControls();

  els.contentSwitch.querySelectorAll('.content-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchContent(btn.dataset.content));
  });

  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('keyup', (event) => {
    if (event.key === 'Tab') modalTabHeld = false;
  });

  els.editor.addEventListener('click', focusEditor);

  els.botSelect.addEventListener('change', () => {
    state.bot = els.botSelect.value;
    savePrefs();
    syncControls();
    updateHud(true);
    setStatus();
    focusEditor();
  });

  els.autoIndent.addEventListener('change', () => {
    state.autoIndent = els.autoIndent.checked;
    syncControls();
    savePrefs();
    focusEditor();
  });

  els.soundBtn.addEventListener('click', () => {
    state.sound = !state.sound;
    savePrefs();
    syncControls();
    if (state.sound) {
      tone(880, 0.06, 'triangle', 0.04, 0);
      tone(1320, 0.06, 'triangle', 0.03, 0.07);
    }
    focusEditor();
  });

  els.drawerBtn.addEventListener('click', openDrawer);
  els.drawerClose.addEventListener('click', closeDrawer);
  els.scrim.addEventListener('click', closeDrawer);
  els.clearHistory.addEventListener('click', () => {
    writeJSON(STORAGE.history, []);
    renderRecords();
  });

  els.restartBtn.addEventListener('click', retryRound);
  els.nextBtn.addEventListener('click', nextRound);
  els.retryBtn.addEventListener('click', retryRound);
  els.modalBackdrop.addEventListener('click', nextRound);

  window.addEventListener('resize', () => {
    if (lineEls.length) ensureCaretVisible();
  });

  startNewRound();
}

init();
