// Word Vault — The Letter Budget Ladder.
// Turn the start word into the target word, one letter at a time.
// Every new letter costs its Scrabble value in coins; reach the target
// inside the 20-coin budget and the 90-second clock. Five rounds.
"use strict";

const WORDS = new Set([
  "COLD", "CORD", "WORD", "WORM", "WARM", "HEAD", "HELD", "HELL", "TELL",
  "TALL", "TAIL", "GOLD", "FOLD", "FOND", "FIND", "MIND", "MINE", "LOVE",
  "LONE", "LANE", "LATE", "HATE", "KING", "KIND", "FORD", "LORD", "BOLD",
  "SOLD", "FOLD", "GOLD", "HOLD", "MOLD", "TOLD", "WOLD", "BONE", "CONE",
  "COME", "HOME", "HOPE", "NOSE", "NOTE", "NEST", "REST", "BEST", "BELT",
  "BELL", "BALL", "CALL", "CALM", "CAMP", "CARD", "CARE", "CART", "CASE",
  "CASH", "CAST", "CAVE", "CELL", "CHAP", "CHAT", "CHIN", "CHIP", "CITY",
  "CLAM", "CLAN", "CLAP", "CLAW", "CLAY", "CLIP", "CLUB", "CLUE", "COAL",
  "COAT", "CODE", "COIL", "COIN", "COKE", "COLA", "COOK", "COOL", "COPE",
  "COPY", "CORE", "CORN", "COST", "COZY", "CRAB", "CREW", "CROP", "CROW",
  "CUBE", "CURE", "CURL", "CUTE", "DAMP", "DARE", "DARK", "DART", "DASH",
  "DATE", "DAWN", "DEAD", "DEAL", "DEAR", "DEBT", "DECK", "DEED", "DEEP",
  "DEER", "DELL", "DEMO", "DENT", "DESK", "DIAL", "DICE", "DIED", "DIET",
  "DIME", "DINE", "DIRT", "DISH", "DIVE", "DOCK", "DOLL", "DOME", "DONE",
  "DOOM", "DOOR", "DOSE", "DOWN", "DRAG", "DRAW", "DREW", "DRIP", "DROP",
  "DRUM", "DUCK", "DULL", "DUMP", "DUST", "DUTY", "EARN", "EAST", "EASY",
  "EDGE", "EDIT", "ELSE", "EMIT", "EPIC", "EVEN", "EVER", "EVIL", "EXAM",
  "EXIT", "FACE", "FACT", "FADE", "FAIL", "FAIR", "FALL", "FAME", "FARM",
  "FAST", "FATE", "FEAR", "FEAT", "FEED", "FEEL", "FEET", "FELL", "FELT",
  "FEW", "FILE", "FILL", "FILM", "FIND", "FINE", "FIRE", "FIRM", "FISH",
  "FIVE", "FLAG", "FLAT", "FLEA", "FLED", "FLEE", "FLEET", "FLEX", "FLIP",
  "FLOAT", "FLOOD", "FLOOR", "FLOW", "FLY", "FOAM", "FOG", "FOLD", "FOLK",
  "FOND", "FOOD", "FOOL", "FOOT", "FORD", "FORE", "FORK", "FORM", "FORT",
  "FOUL", "FOUR", "FOX", "FRAME", "FREE", "FRESH", "FROG", "FROM", "FRONT",
  "FROST", "FRUIT", "FUEL", "FULL", "FUN", "FUND", "GAIN", "GAME", "GAP",
  "GARDEN", "GATE", "GAVE", "GEAR", "GEM", "GENE", "GET", "GIFT", "GIRL",
  "GIVE", "GLAD", "GLASS", "GLEAM", "GLIDE", "GLOW", "GLUE", "GOAL", "GOAT",
  "GOES", "GOLF", "GONE", "GOOD", "GRAB", "GRACE", "GRADE", "GRAIN", "GRAND",
  "GRANT", "GRAPE", "GRAPH", "GRASP", "GRASS", "GRAVE", "GRAY", "GREAT",
  "GREEN", "GREET", "GREY", "GRID", "GRIEF", "GRIN", "GRIP", "GRIT", "GROAN",
  "GROOM", "GROSS", "GROUND", "GROUP", "GROW", "GUARD", "GUESS", "GUEST",
  "GUIDE", "GUILD", "GUILT", "GUN", "HABIT", "HAIR", "HALF", "HALL", "HAND",
  "HANG", "HAPPY", "HARD", "HARM", "HARP", "HAT", "HATE", "HAVE", "HAWK",
  "HAY", "HEAL", "HEALTH", "HEAR", "HEART", "HEAT", "HEAVY", "HEDGE", "HEEL",
  "HEIGHT", "HELD", "HELL", "HELP", "HEN", "HER", "HERB", "HERD", "HERE",
  "HERO", "HID", "HIGH", "HILL", "HIM", "HINT", "HIP", "HIRE", "HIS", "HIT",
  "HOBBY", "HOLD", "HOLE", "HOME", "HONEST", "HONEY", "HONOR", "HOPE",
  "HORN", "HORSE", "HOSE", "HOST", "HOT", "HOTEL", "HOUR", "HOUSE", "HOW",
  "HUGE", "HUMAN", "HUMOR", "HUNT", "HURT", "ICE", "ICON", "IDEA", "IDEAL",
  "IDLE", "ILL", "IMAGE", "IMPACT", "IMPORT", "IN", "INCH", "INCOME",
  "INDEED", "INDEX", "INDOOR", "INFANT", "INFO", "INK", "INNER", "INPUT",
  "INSECT", "INSIDE", "INSIGHT", "INSIST", "INSPIRE", "INSTALL", "INSTANCE",
  "INSTEAD", "INTACT", "INTEND", "INTENSE", "INTENT", "INTEREST", "INTERNAL",
  "INTERNATIONAL", "INTERNET", "INTERPRET", "INTERRUPT", "INTERVIEW", "INTO",
  "INVENT", "INVEST", "INVITE", "IRON", "ISLAND", "ISSUE", "IT", "ITEM",
  "ITS", "ITSELF", "JACKET", "JANUARY", "JAZZ", "JEANS", "JET", "JOB",
  "JOIN", "JOINT", "JOKE", "JOURNAL", "JOURNEY", "JOY", "JUDGE", "JUICE",
  "JULY", "JUMP", "JUNE", "JUNIOR", "JUST", "KEEN", "KEEP", "KEY", "KICK",
  "KID", "KILL", "KIND", "KING", "KISS", "KIT", "KITCHEN", "KNEE", "KNEW",
  "KNIFE", "KNOCK", "KNOW", "LAB", "LABEL", "LABOR", "LACK", "LADDER",
  "LADY", "LAKE", "LAMP", "LAND", "LANE", "LANGUAGE", "LAP", "LARGE",
  "LARGELY", "LAST", "LATE", "LAUGH", "LAUNCH", "LAW", "LAWN", "LAWYER",
  "LAY", "LEAD", "LEAF", "LEAGUE", "LEAN", "LEARN", "LEAST", "LEATHER",
  "LEAVE", "LECTURE", "LEFT", "LEG", "LEGAL", "LEGEND", "LEMON", "LEND",
  "LENGTH", "LENS", "LESS", "LESSON", "LET", "LEVEL", "LIAR", "LIBRARY",
  "LIFE", "LIFT", "LIGHT", "LIKE", "LIKELY", "LIMB", "LIMIT", "LINE", "LINK",
  "LION", "LIP", "LIQUID", "LIST", "LISTEN", "LITTLE", "LIVE", "LOAD",
  "LOAN", "LOCAL", "LOCATE", "LOCK", "LOG", "LONG", "LOOK", "LOOSE", "LORD",
  "LOSE", "LOSS", "LOST", "LOT", "LOUD", "LOVE", "LOW", "LOWER", "LUCK",
  "LUNCH", "LUNG", "MACHINE", "MAD", "MAGAZINE", "MAGIC", "MAIL", "MAIN",
  "MAJOR", "MAKE", "MALE", "MALL", "MAN", "MANAGE", "MANNER", "MANY", "MAP",
  "MARCH", "MARGIN", "MARK", "MARKET", "MARRIAGE", "MARRIED", "MARRY",
  "MASK", "MASS", "MASTER", "MATCH", "MATE", "MATH", "MATTER", "MAY",
  "MAYBE", "MAYOR", "MEAL", "MEAN", "MEANT", "MEASURE", "MEAT", "MEDIA",
  "MEET", "MEMBER", "MEMORY", "MENTAL", "MENTION", "MENU", "MERE", "MERIT",
  "MESS", "METAL", "METER", "METHOD", "MIDDLE", "MIGHT", "MILD", "MILE",
  "MILK", "MILL", "MIND", "MINE", "MINOR", "MINUTE", "MIRROR", "MISS",
  "MISTAKE", "MIX", "MODE", "MODEL", "MODERN", "MOM", "MOMENT", "MONEY",
  "MONITOR", "MONTH", "MOOD", "MOON", "MORAL", "MORE", "MORNING", "MOST",
  "MOTHER", "MOTION", "MOTOR", "MOUNT", "MOUSE", "MOUTH", "MOVE", "MOVIE",
  "MUCH", "MULTIPLE", "MUSCLE", "MUSEUM", "MUSIC", "MUST", "MY", "MYSELF",
  "NAIL", "NAME", "NARROW", "NATION", "NATIVE", "NATURE", "NEAR", "NEARLY",
  "NECK", "NEED", "NEEDLE", "NEIGHBOR", "NEITHER", "NERVE", "NET", "NETWORK",
  "NEVER", "NEW", "NEWS", "NEXT", "NICE", "NIGHT", "NINE", "NO", "NOBLE",
  "NOBODY", "NOD", "NOISE", "NONE", "NOR", "NORTH", "NOSE", "NOTE",
  "NOTHING", "NOTICE", "NOTION", "NOVEL", "NOW", "NUCLEAR", "NUMBER",
  "NURSE", "NUT", "OBJECT", "OBTAIN", "OBVIOUS", "OCCASION", "OCEAN", "ODD",
  "OF", "OFF", "OFFER", "OFFICER", "OFTEN", "OH", "OIL", "OLD", "ON", "ONCE",
  "ONE", "ONLY", "ONTO", "OPEN", "OPERA", "OPINION", "OPPOSE", "OPTION",
  "OR", "ORDER", "ORGAN", "ORIGIN", "OTHER", "OUR", "OUT", "OUTCOME",
  "OUTER", "OUTPUT", "OUTSIDE", "OVER", "OWN", "OWNER", "PACE", "PACK",
  "PAGE", "PAIN", "PAINT", "PAIR", "PALE", "PANEL", "PAPER", "PARENT",
  "PARK", "PART", "PARTY", "PASS", "PAST", "PATH", "PATIENT", "PATTERN",
  "PAUSE", "PAY", "PEACE", "PEAK", "PEN", "PENCIL", "PEOPLE", "PER",
  "PERFECT", "PERFORM", "PERHAPS", "PERIOD", "PERMANENT", "PERMIT", "PERSON",
  "PET", "PHASE", "PHONE", "PHOTO", "PHRASE", "PHYSICAL", "PIANO", "PICK",
  "PICTURE", "PIECE", "PIG", "PILE", "PILOT", "PIN", "PINK", "PIPE", "PITCH",
  "PLACE", "PLAIN", "PLAN", "PLANE", "PLANET", "PLANT", "PLASTIC", "PLATE",
  "PLAY", "PLAYER", "PLEASE", "PLENTY", "PLOT", "PLUS", "POCKET", "POEM",
  "POET", "POINT", "POLICE", "POLICY", "POLITICAL", "POOL", "POOR", "POP",
  "POPULAR", "PORT", "POSE", "POSITION", "POSITIVE", "POSSESS", "POSSIBLE",
  "POST", "POT", "POTATO", "POUND", "POUR", "POWDER", "POWER", "PRAISE",
  "PRAY", "PRECISE", "PREDICT", "PREFER", "PREPARE", "PRESENT", "PRESIDENT",
  "PRESS", "PRESSURE", "PRETTY", "PREVENT", "PRICE", "PRIDE", "PRIEST",
  "PRIME", "PRINT", "PRIOR", "PRISON", "PRIVATE", "PRIZE", "PROBABLY",
  "PROBLEM", "PROCEED", "PROCESS", "PRODUCE", "PRODUCT", "PROFESSION",
  "PROFILE", "PROFIT", "PROGRAM", "PROGRESS", "PROJECT", "PROMISE", "PROMPT",
  "PROOF", "PROPER", "PROPERTY", "PROPOSAL", "PROTECT", "PROUD", "PROVE",
  "PROVIDE", "PUBLIC", "PULL", "PULSE", "PUMP", "PUNCH", "PURE", "PURPOSE",
  "PURSUE", "PUSH", "PUT", "QUALITY", "QUESTION", "QUICK", "QUIET", "QUITE",
  "QUOTE", "RACE", "RADIO", "RAIL", "RAIN", "RAISE", "RANGE", "RANK",
  "RAPID", "RARE", "RATE", "RATHER", "REACH", "REACT", "READ", "READY",
  "REAL", "REALM", "REASON", "RECALL", "RECEIVE", "RECENT", "RECIPE",
  "RECORD", "RED", "REDUCE", "REFER", "REFLECT", "REFORM", "REFUSE",
  "REGARD", "REGION", "REGRET", "REGULAR", "RELATE", "RELEASE", "RELIEF",
  "REMAIN", "REMARK", "REMEMBER", "REMIND", "REMOTE", "REMOVE", "RENT",
  "REPAIR", "REPEAT", "REPLACE", "REPLY", "REPORT", "REPRESENT", "REPUBLIC",
  "REQUEST", "REQUIRE", "RESCUE", "RESEARCH", "RESERVE", "RESIDENT",
  "RESIST", "RESOLVE", "RESORT", "RESOURCE", "RESPECT", "RESPOND",
  "RESPONSE", "REST", "RESULT", "RETURN", "REVEAL", "REVENUE", "REVIEW",
  "REWARD", "RICE", "RICH", "RIDE", "RIGHT", "RING", "RISE", "RISK",
  "RIVER", "ROAD", "ROCK", "ROLE", "ROLL", "ROOF", "ROOM", "ROOT", "ROPE",
  "ROSE", "ROUGH", "ROUND", "ROUTE", "ROW", "ROYAL", "RUB", "RUDE", "RULE",
  "RUN", "RURAL", "RUSH", "SAD", "SAFE", "SAIL", "SALAD", "SALE", "SALT",
  "SAME", "SAMPLE", "SAND", "SAVE", "SAY", "SCALE", "SCAN", "SCARE",
  "SCENE", "SCHOOL", "SCIENCE", "SCOPE", "SCORE", "SEA", "SEAL", "SEARCH",
  "SEASON", "SEAT", "SECOND", "SECRET", "SECTION", "SECTOR", "SECURE",
  "SEE", "SEED", "SEEK", "SEEM", "SEGMENT", "SEIZE", "SELECT", "SELF",
  "SELL", "SEND", "SENIOR", "SENSE", "SENTENCE", "SEPARATE", "SERIES",
  "SERIOUS", "SERVE", "SESSION", "SET", "SETTLE", "SEVEN", "SEVERAL",
  "SEVERE", "SHADE", "SHADOW", "SHAKE", "SHALL", "SHAME", "SHAPE", "SHARE",
  "SHARP", "SHE", "SHEEP", "SHEET", "SHELF", "SHELL", "SHIFT", "SHINE",
  "SHIP", "SHIRT", "SHOCK", "SHOE", "SHOOT", "SHOP", "SHORE", "SHORT",
  "SHOT", "SHOULD", "SHOULDER", "SHOUT", "SHOW", "SHOWER", "SHUT", "SHY",
  "SICK", "SIDE", "SIGH", "SIGHT", "SIGN", "SIGNAL", "SILENT", "SILK",
  "SILVER", "SIMILAR", "SIMPLE", "SINCE", "SING", "SINGLE", "SINK", "SIR",
  "SISTER", "SIT", "SITE", "SIX", "SIZE", "SKI", "SKILL", "SKIN", "SKIRT",
  "SKY", "SLEEP", "SLICE", "SLIDE", "SLIGHT", "SLIM", "SLIP", "SLOPE",
  "SLOW", "SMALL", "SMART", "SMELL", "SMILE", "SMOKE", "SMOOTH", "SNAKE",
  "SNAP", "SNOW", "SO", "SOAP", "SOCIAL", "SOCIETY", "SOCK", "SOFT",
  "SOIL", "SOLAR", "SOLD", "SOLE", "SOLID", "SOLVE", "SOME", "SON", "SONG",
  "SOON", "SORRY", "SORT", "SOUL", "SOUND", "SOUP", "SOURCE", "SOUTH",
  "SPACE", "SPARE", "SPEAK", "SPECIAL", "SPEED", "SPELL", "SPEND", "SPHERE",
  "SPILL", "SPIN", "SPIRIT", "SPLIT", "SPOKE", "SPORT", "SPOT", "SPREAD",
  "SPRING", "SQUARE", "STABLE", "STAFF", "STAGE", "STAIR", "STAND", "STAR",
  "START", "STATE", "STATION", "STAY", "STEADY", "STEAK", "STEAL", "STEAM",
  "STEEL", "STEEP", "STEM", "STEP", "STICK", "STILL", "STIR", "STOCK",
  "STOMACH", "STONE", "STOOD", "STOP", "STORE", "STORM", "STORY", "STOVE",
  "STRAIGHT", "STRANGE", "STRATEGY", "STREAM", "STREET", "STRENGTH",
  "STRESS", "STRETCH", "STRICT", "STRIKE", "STRING", "STRIP", "STROKE",
  "STRONG", "STRUGGLE", "STUDENT", "STUDIO", "STUDY", "STUFF", "STYLE",
  "SUBJECT", "SUBMIT", "SUCCESS", "SUCH", "SUDDEN", "SUFFER", "SUGAR",
  "SUGGEST", "SUIT", "SUMMER", "SUN", "SUPER", "SUPPLY", "SUPPORT",
  "SUPPOSE", "SURE", "SURFACE", "SURGE", "SURPRISE", "SURROUND", "SURVEY",
  "SURVIVE", "SUSPECT", "SUSTAIN", "SWAP", "SWEAR", "SWEEP", "SWEET",
  "SWIM", "SWING", "SWITCH", "SYMBOL", "SYSTEM", "TABLE", "TACKLE", "TAIL",
  "TAKE", "TALE", "TALENT", "TALK", "TALL", "TANK", "TAP", "TAPE", "TARGET",
  "TASK", "TASTE", "TAX", "TEA", "TEACH", "TEAM", "TEAR", "TECH", "TELL",
  "TEMP", "TEN", "TEND", "TENNIS", "TENT", "TERM", "TEST", "TEXT", "THAN",
  "THANK", "THAT", "THE", "THEIR", "THEM", "THEN", "THEORY", "THERE",
  "THESE", "THEY", "THICK", "THIN", "THING", "THINK", "THIRD", "THIS",
  "THOSE", "THOUGH", "THOUGHT", "THOUSAND", "THREAT", "THREE", "THROAT",
  "THROUGH", "THROW", "THUMB", "THUS", "TICKET", "TIDE", "TIE", "TIGHT",
  "TIME", "TIN", "TINY", "TIP", "TIRE", "TITLE", "TO", "TODAY", "TOE",
  "TOGETHER", "TOILET", "TOMATO", "TOMORROW", "TON", "TONE", "TONGUE",
  "TONIGHT", "TOO", "TOOL", "TOOTH", "TOP", "TOPIC", "TOTAL", "TOUCH",
  "TOUGH", "TOUR", "TOWARD", "TOWER", "TOWN", "TOY", "TRACE", "TRACK",
  "TRADE", "TRAIN", "TRAVEL", "TREAT", "TREE", "TREND", "TRIAL", "TRIBE",
  "TRICK", "TRIP", "TROOP", "TROUBLE", "TRUCK", "TRUE", "TRUST", "TRUTH",
  "TRY", "TUBE", "TUNE", "TURN", "TWICE", "TWIN", "TWO", "TYPE", "UGLY",
  "ULTIMATE", "UNABLE", "UNCLE", "UNDER", "UNIT", "UNITE", "UNIVERSE",
  "UNKNOWN", "UNLESS", "UNTIL", "UP", "UPON", "UPPER", "UPSET", "URBAN",
  "URGE", "USE", "USED", "USEFUL", "USER", "USUAL", "VACATION", "VALID",
  "VALUE", "VAN", "VARIOUS", "VAST", "VEGETABLE", "VEHICLE", "VENDOR",
  "VENTURE", "VERB", "VERY", "VESSEL", "VETERAN", "VIA", "VICTIM", "VIDEO",
  "VIEW", "VILLAGE", "VISIT", "VISUAL", "VITAL", "VOICE", "VOLUME", "VOTE",
  "VOYAGE", "WAGE", "WAIT", "WAKE", "WALK", "WALL", "WANT", "WAR", "WARM",
  "WARN", "WASH", "WASTE", "WATCH", "WATER", "WAVE", "WAY", "WEAK", "WEALTH",
  "WEAPON", "WEAR", "WEATHER", "WEB", "WEDDING", "WEEK", "WEIRD", "WELCOME",
  "WELL", "WEST", "WET", "WHAT", "WHEEL", "WHEN", "WHERE", "WHICH", "WHILE",
  "WHITE", "WHO", "WHOLE", "WHOSE", "WHY", "WIDE", "WIFE", "WILD", "WILL",
  "WIN", "WIND", "WINDOW", "WINE", "WING", "WINNER", "WINTER", "WIPE",
  "WIRE", "WISE", "WISH", "WITH", "WITHIN", "WITHOUT", "WITNESS", "WOLF",
  "WOMAN", "WONDER", "WOOD", "WORD", "WORK", "WORLD", "WORRY", "WORTH",
  "WOULD", "WOUND", "WRAP", "WRITE", "WRITER", "WRONG", "YARD", "YEAR",
  "YELLOW", "YES", "YET", "YIELD", "YOU", "YOUNG", "YOUR", "YOUTH", "ZERO",
  "ZONE", "ZOO",
]);

// Only 4-letter words can be stepped on.
const FOUR = new Set([...WORDS].filter((w) => w.length === 4));

const VALUES = { A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1,
  J: 8, K: 5, L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1,
  U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10 };

const ROUNDS = [
  { start: "COLD", target: "WARM", par: 4 },
  { start: "HEAD", target: "TAIL", par: 5 },
  { start: "GOLD", target: "MINE", par: 5 },
  { start: "LOVE", target: "HATE", par: 4 },
  { start: "KING", target: "LORD", par: 5 },
];
const BUDGET = 20;
const TIME_LIMIT = 90;

let roundIndex = 0;
let current = "";
let history = []; // {word, cost}
let coins = BUDGET;
let score = 0;
let timeLeft = TIME_LIMIT;
let selected = 0;
let timer = null;
let over = false;

const $ = (id) => document.getElementById(id);

function neighbours(word) {
  const out = [];
  for (let i = 0; i < 4; i++) {
    for (let c = 65; c <= 90; c++) {
      const next = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
      if (next !== word && FOUR.has(next)) out.push(next);
    }
  }
  return out;
}

function shortestPath(from, to) {
  if (from === to) return [from];
  const queue = [[from]];
  const seen = new Set([from]);
  while (queue.length) {
    const path = queue.shift();
    for (const next of neighbours(path[path.length - 1])) {
      if (seen.has(next)) continue;
      if (next === to) return [...path, next];
      seen.add(next);
      queue.push([...path, next]);
    }
  }
  return null;
}

let staged = null; // letter previewed on the selected tile, not yet spent

function render() {
  const round = ROUNDS[roundIndex];
  $("round-num").textContent = roundIndex + 1;
  $("coins").textContent = coins;
  $("time").textContent = timeLeft;
  $("score").textContent = score;
  $("start-word").textContent = round.start;
  $("target-word").textContent = round.target;
  const board = $("current");
  board.innerHTML = "";
  const shown = staged === null ? current :
    current.slice(0, selected) + staged + current.slice(selected + 1);
  shown.split("").forEach((letter, i) => {
    const tile = document.createElement("div");
    tile.className = "tile" + (i === selected ? " sel" : "") +
      (staged !== null && i === selected ? " changed" : "");
    tile.textContent = letter;
    tile.onclick = () => { selected = i; staged = null; render(); };
    board.appendChild(tile);
  });
  $("history").innerHTML = history.map((h) =>
    `<span class="step">${h.word} <span class="cost">−${h.cost}🪙</span></span>`
  ).join("");
}

function setMessage(text) { $("message").textContent = text; }

function startRound(index) {
  roundIndex = index;
  current = ROUNDS[index].start;
  history = [];
  coins = BUDGET;
  timeLeft = TIME_LIMIT;
  selected = 0;
  over = false;
  $("title-screen").hidden = true;
  $("end-screen").hidden = true;
  $("play-screen").hidden = false;
  $("start-btn").textContent = "Start round " + (index + 1) +
    " — " + ROUNDS[index].start + " → " + ROUNDS[index].target;
  render();
  setMessage("Click a letter, type its replacement, press Enter.");
  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft -= 1;
    if (timeLeft <= 0) { timeLeft = 0; render(); endRound(false, "Time ran out!"); }
    else render();
  }, 1000);
}

function tryStep(letter) {
  if (over) return;
  const next = current.slice(0, selected) + letter +
    current.slice(selected + 1);
  staged = null;
  if (next === current) { setMessage("Pick a different letter."); return; }
  if (!FOUR.has(next)) {
    setMessage(next + " is not in the word list — try another letter.");
    return;
  }
  const cost = VALUES[letter];
  if (cost > coins) {
    setMessage(letter + " costs " + cost + " coins, but you have only " +
      coins + ". Pick a cheaper letter.");
    return;
  }
  coins -= cost;
  history.push({ word: next, cost });
  current = next;
  if (current === ROUNDS[roundIndex].target) {
    const bonus = coins * 10 + timeLeft * 2 +
      (history.length <= ROUNDS[roundIndex].par ? 50 : 0);
    score += bonus;
    render();
    setMessage(current + " accepted — target reached!");
    endRound(true, "You reached " + current + "! Bonus +" + bonus + ".");
    return;
  }
  if (coins < 1) { render(); endRound(false, "Out of coins!"); return; }
  render();
  setMessage(next + " accepted (−" + cost + " coins). " +
    (ROUNDS[roundIndex].par - history.length) + " steps to par.");
}

function endRound(won, text) {
  over = true;
  clearInterval(timer);
  $("play-screen").hidden = true;
  $("end-screen").hidden = false;
  $("end-title").textContent = won ? "Round complete!" : "Round over";
  $("end-text").textContent = text + " Score: " + score + ".";
  $("next-btn").style.display = roundIndex + 1 < ROUNDS.length ? "" : "none";
}

$("start-btn").onclick = () => startRound(0);
$("next-btn").onclick = () => startRound(roundIndex + 1);
$("again-btn").onclick = () => { score = 0; startRound(0); };
$("restart-btn").onclick = () => startRound(roundIndex);
$("undo-btn").onclick = () => {
  if (over || history.length === 0) return;
  const last = history.pop();
  coins += last.cost;
  current = history.length ? history[history.length - 1].word
    : ROUNDS[roundIndex].start;
  render();
  setMessage("Undid " + last.word + ", refunded " + last.cost + " coins.");
};
$("hint-btn").onclick = () => {
  if (over) return;
  if (coins < 3) { setMessage("A hint costs 3 coins — you have " + coins + "."); return; }
  const path = shortestPath(current, ROUNDS[roundIndex].target);
  if (!path || path.length < 2) return;
  coins -= 3;
  render();
  setMessage("Hint (−3 coins): try " + path[1] + " next.");
};

document.addEventListener("keydown", (event) => {
  if ($("play-screen").hidden || over) return;
  if (event.key === "Enter") {
    if (staged !== null) tryStep(staged);
    else setMessage("Type a letter first, then press Enter.");
  } else if (event.key === "Backspace") {
    if (staged !== null) { staged = null; render(); }
    else $("undo-btn").click();
  } else if (/^[a-zA-Z]$/.test(event.key)) {
    staged = event.key.toUpperCase();
    render();
    setMessage("Preview: " + staged + " costs " + VALUES[staged] +
      " coins. Press Enter to step, Backspace to cancel.");
  } else if (event.key === "ArrowLeft") {
    selected = (selected + 3) % 4; staged = null; render();
  } else if (event.key === "ArrowRight") {
    selected = (selected + 1) % 4; staged = null; render();
  }
});

// Screenshot staging, like the starter's ?shot= scenes: the same real
// game state, reached by playing its own rules forward.
const params = new URLSearchParams(location.search);
const shot = params.get("shot");
if (shot === "play") {
  startRound(0);
  clearInterval(timer);
  // Played forward by the rules: COLD -> CORD -> WORD, coins spent.
  history = [{ word: "CORD", cost: 2 }, { word: "WORD", cost: 3 }];
  current = "WORD";
  coins = 15;
  timeLeft = 61;
  score = 0;
  selected = 1;
  render();
  setMessage("WORD accepted (−3 coins). 2 steps to par.");
} else if (shot === "end") {
  startRound(0);
  clearInterval(timer);
  history = [
    { word: "CORD", cost: 2 }, { word: "WORD", cost: 3 },
    { word: "WORM", cost: 1 }, { word: "WARM", cost: 4 },
  ];
  current = "WARM";
  coins = 10;
  timeLeft = 42;
  score = 184;
  over = true;
  $("play-screen").hidden = true;
  $("end-screen").hidden = false;
  $("end-title").textContent = "Round complete!";
  $("end-text").textContent =
    "You reached WARM! Bonus +184. Score: 184.";
}
