#!/usr/bin/env python3
"""Banka projesi: work/words.json'dan sound.json üretir (efektler kelimelere bağlı).
Kullanım: python3 make_sound.py  (timing.py'den sonra), ardından python3 tools/audio.py ."""
import json, glob, os
here = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(os.path.join(here, "work/words.json"), encoding="utf8"))
s = lambda i: round(W[i]["s"], 2)
vs = sorted(glob.glob(os.path.join(here, "work/voice.*")), key=lambda p: not p.endswith(".wav")); voice = vs[0] if vs else "work/voice.wav"
sfx = [
  (0.05, "whoosh", 0), (s(6), "thud", -5), (s(8), "ding", -5), (s(11), "cash", -4),
  (s(12) - 0.1, "whoosh", 0), (s(13), "bell", -8), (s(16), "door", -4), (s(20), "footsteps", -7),
  (s(26), "pop", -4), (s(28) - 0.45, "click", -4), (s(28), "door", -5), (s(31) - 0.1, "magic", -5),
  (s(41), "pop", -5), (s(44), "glass", -10), (s(48), "pop", -4), (s(53) - 0.45, "click", -4), (s(53), "door", -5),
  (s(55) - 0.1, "magic", -5), (s(60), "glass", -10), (s(62), "boing", -6), (s(66), "boing", -7),
  (s(71), "footsteps", -7), (s(74) - 0.1, "whoosh", 0), (s(75), "paper", -4), (s(78) - 0.1, "swish", -2),
  (s(81), "impact", -5), (W[-1]["e"] + 0.15, "crash", -8),
]
snd = {"voice": "work/" + os.path.basename(voice),
       "music": {"style": "mischief", "bpm": 112, "start": 0.0, "stop": round(s(78) - 0.1, 2), "sting": True, "level_db": -16},
       "sfx": [{"t": round(t, 2), "kind": k, **({"gain_db": g} if g else {})} for t, k, g in sfx]}
json.dump(snd, open(os.path.join(here, "sound.json"), "w"), indent=1)
print("sound.json yazıldı:", len(sfx), "efekt; müzik", snd["music"]["stop"], "sn'de kesilir")
