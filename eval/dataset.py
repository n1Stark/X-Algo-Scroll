"""Synthetic video posts that look like X captions. No real account data.

12 topics, including near pairs (motorcycle restoration vs racing, cats vs
dogs, football vs basketball). Mixed caption length like the live sample
(1 Dec 2026: 20% no words, 20% 1-2 words, 60% 3+), 11% hashtags, some
Spanish and Hindi captions, emoji-only captions.
"""
import random

TOPICS = {
    "moto_restore": ("motorcycle restoration rebuild carburetor rust vintage frame paint chrome engine rebuild "
                     "barn find honda cb750 tank polish garage project bike classic bolts welding"),
    "moto_racing": ("motorcycle racing track lap superbike motogp corner knee drag overtake engine speed "
                    "race podium tyres bike circuit qualifying throttle grid crash"),
    "cooking": "recipe cooking pasta garlic onion sauce oven bake dinner kitchen chef butter spicy curry noodles dough grill",
    "football": "football goal striker penalty league match keeper tackle team score stadium derby assist pitch",
    "basketball": "basketball dunk three pointer court rebound nba team score playoff buzzer crossover hoop",
    "cats": "cat kitten meow purr whiskers litter cute pet nap paws feline tabby",
    "dogs": "dog puppy bark fetch walk leash cute pet retriever paws treats tail",
    "travel": "travel beach mountain hike sunset flight hotel island road trip city views backpacking",
    "gaming": "gaming gameplay boss level speedrun controller console stream clutch ranked headshot",
    "guitar": "guitar riff solo chords amp pedal strings acoustic fingerstyle cover metal blues",
    "fitness": "workout gym squat deadlift reps protein cardio bench press gains sets stretch",
    "tech": "phone laptop unboxing review chip battery camera gadget screen keyboard setup specs",
}
SPANISH = {
    "cooking": "receta cocina ajo cebolla salsa horno cena chef picante masa",
    "football": "futbol gol delantero penal liga partido portero equipo estadio",
}
HINDI = {
    "cooking": "रेसिपी खाना मसाला प्याज लहसुन रोटी दाल",
    "football": "फुटबॉल गोल मैच टीम खिलाड़ी",
}
FILLER = "watch this today wow insane look amazing best ever crazy new video moment".split()
EMOJI = ["🔥🔥", "😂", "😍", "👀", "💯", ""]

CREATORS_PER_TOPIC = 8


def make(seed=7, n_posts=3000, now_ms=1_764_600_000_000):
    rng = random.Random(seed)
    topics = list(TOPICS)
    creators = [(f"{t}_{i}", t) for t in topics for i in range(CREATORS_PER_TOPIC)]
    popularity = {c: 1 / (1 + i % CREATORS_PER_TOPIC) for i, (c, _) in enumerate(creators)}
    posts = []
    for k in range(n_posts):
        creator, home = rng.choice(creators)
        topic = home if rng.random() < 0.85 else rng.choice(topics)
        r = rng.random()
        if r < 0.20:
            n_words = 0
        elif r < 0.40:
            n_words = rng.randint(1, 2)
        else:
            n_words = rng.randint(3, 12)
        vocab = TOPICS[topic].split()
        lang = "en"
        lr = rng.random()
        if topic in SPANISH and lr < 0.25:
            vocab, lang = SPANISH[topic].split(), "es"
        elif topic in HINDI and lr < 0.40:
            vocab, lang = HINDI[topic].split(), "hi"
        words = [rng.choice(vocab) if rng.random() < 0.75 else rng.choice(FILLER) for _ in range(n_words)]
        text = " ".join(words)
        hashtags = []
        if rng.random() < 0.11:
            hashtags = [topic.replace("_", "")]
        if not words:
            lang = "zxx"
            text = rng.choice(EMOJI)
        posts.append({
            "id": str(10_000 + k),
            "creator": creator,
            "text": text,
            "hashtags": hashtags,
            "lang": lang,
            "createdAt": now_ms - rng.randint(0, 7 * 24) * 3_600_000,
            "topic": topic,  # ground truth, never sent to the engine
            "pop": popularity[creator],
        })
    return posts, creators


def x_pages(posts, seed, page_size=12):
    """X's order stand-in: popularity-weighted sampling, without repeats."""
    rng = random.Random(seed)
    left = list(posts)
    while len(left) >= page_size:
        page = []
        for _ in range(page_size):
            weights = [p["pop"] for p in left]
            i = rng.choices(range(len(left)), weights=weights)[0]
            page.append(left.pop(i))
        yield page
