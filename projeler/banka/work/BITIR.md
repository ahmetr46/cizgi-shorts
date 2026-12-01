# Kalan adımlar (cizgi-shorts ortamında yeni oturum)
cd projeler/banka
1. python3 -m edge_tts --proxy "$HTTPS_PROXY" --voice tr-TR-AhmetNeural --text "$(cat script.txt)" --write-media work/voice.mp3
2. Cümle arası boşlukları ~0,3–0,4 sn'ye indir (önceki projelerdeki gibi) → work/voice.wav  (sesin kendisini hızlandırma!)
3. python3 tools/timing.py .   (work/words.json'daki TAHMİNİ zamanlamanın üstüne yazar; 84 kelime olmalı)
4. python3 make_sound.py && python3 tools/audio.py .
5. Önizleme: python3 tools/render.py . stills <her çekimin ortası> --scale 0.5 → sheet.py → kontrol
6. Tam render 3 paralel işçiyle (--resume), sonra python3 tools/finish.py . "Temel ile Dursun Banka Soyuyor"
7. out/*.mp4 → ../../teslim/banka.mp4 (git add -f), main'e gönder.
