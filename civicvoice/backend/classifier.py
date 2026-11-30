"""Keyword classifier for English + Kannada. Pure Python (no extra packages)."""

CATEGORIES = {
    "Sanitation": ["garbage", "trash", "waste", "dustbin", "dump", "litter", "smell", "ಕಸ", "ಕೊಳಕು"],
    "Water Supply": ["no water", "water supply", "bwssb", "tap", "pipeline", "borewell", "ನೀರು", "ನಲ್ಲಿ", "ಕಾವೇರಿ"],
    "Drainage": ["drain", "sewage", "sewer", "overflow", "manhole", "flood", "waterlogging", "ಚರಂಡಿ"],
    "Health & Hospitals": ["hospital", "clinic", "doctor", "medicine", "ambulance", "dengue", "mosquito", "fever", "health", "nurse", "ಆಸ್ಪತ್ರೆ", "ಆರೋಗ್ಯ", "ವೈದ್ಯ"],
    "Education & Schools": ["school", "college", "teacher", "classroom", "anganwadi", "library", "student", "education", "midday meal", "ಶಾಲೆ", "ಶಿಕ್ಷಣ", "ಕಾಲೇಜು"],
    "Government Services": ["certificate", "ration", "aadhaar", "khata", "property tax", "bribe", "corruption", "ward office", "bbmp office", "government office", "not responding", "pension", "ಪ್ರಮಾಣಪತ್ರ", "ಲಂಚ", "ಪಡಿತರ", "ಕಚೇರಿ"],
    "Electricity": ["power cut", "electric", "bescom", "transformer", "wire", "voltage", "ವಿದ್ಯುತ್", "ಕರೆಂಟ್"],
    "Parks & Public Spaces": ["park", "playground", "garden", "tree", "lake", "bench", "ಉದ್ಯಾನ", "ಪಾರ್ಕ್", "ಕೆರೆ"],
    "Public Safety": ["theft", "unsafe", "harass", "crime", "stray dog", "fire", "ಕಳ್ಳತನ"],
}
HIGH = ["accident", "danger", "fire", "flood", "injur", "urgent", "emergency", "open manhole",
        "live wire", "no water", "overflow", "collapse", "ಅಪಾಯ", "ತುರ್ತು", "ಅಪಘಾತ"]
LOW = ["suggest", "idea", "would be nice", "improve", "ಸಲಹೆ"]


def _hits(text, words):
    return sum(1 for w in words if w in text)


def classify(title, description=""):
    text = f"{title} {description}".lower()
    best, best_score = "Other", 0
    for cat, words in CATEGORIES.items():
        s = _hits(text, words)
        if s > best_score:
            best, best_score = cat, s
    hi, lo = _hits(text, HIGH), _hits(text, LOW)
    priority = "High" if hi else ("Low" if lo else "Medium")
    kind = "suggestion" if _hits(text, ["suggest", "idea", "propose", "ಸಲಹೆ"]) else "complaint"
    return {"category": best, "priority": priority, "kind": kind}
