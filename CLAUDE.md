# cizgi-short

Seslendirmeli dikey çizgi film Short'ları üretme projesi. Video üretimi için `cizgi-short` skill'ini kullan (`.claude/skills/cizgi-short`).

## Oturum sürekliliği (zorunlu)
- **Oturum başında** `DURUM.md` dosyasını oku ve kullanıcıya kısaca "en son şurada kalmıştık, sıradaki adım şu" diye özetle.
- `.claude/oturum-gecmisi.md` her kullanıcı mesajını otomatik kaydeder (hook); gerekirse son mesajlara oradan bak.
- **Her kullanıcı isteğinden sonra** (bir adım bittiğinde, karar verildiğinde, dosya üretildiğinde) `DURUM.md`'yi güncelle: "Şu an neredeyiz", "Açık sorular", "Sıradaki" bölümleri her zaman güncel olsun. Tarihleri mutlak yaz.

## Ortam notları
- Windows; Türkçe karakterli Python çıktısı için PYTHONUTF8=1 gerekli (`.claude/settings.json`'da tanımlı).
- Chatterbox ayrı venv'de: `~/.chatterbox/Scripts/python.exe tools/chatterbox_tts.py`.
- NVIDIA GPU yok: Chatterbox CPU'da yavaş (~10 sn ses ≈ 3,5–4 dk). Render ise hızlı (~0,6 sn/kare).

## Bulutta çalışma (claude.ai/code)
- Kurulum `bulut-kurulum.sh` ile otomatik (SessionStart hook, sadece `CLAUDE_CODE_REMOTE=true` iken). Kurulum başarısızsa elle: `bash bulut-kurulum.sh --force`.
- Bulutta Python `python3`; Chatterbox yok → seslendirme **edge-tts en-GB-RyanNeural** (`python3 -m edge_tts --proxy "$HTTPS_PROXY" --voice en-GB-RyanNeural --text "..." --write-media work/voice.mp3`).
- Bulutta GPU yok: render kare başına ~2,3 sn. **Tam render'ı 3 paralel işçiyle al** (kareleri 3 aralığa böl, her biri `python3 tools/render.py . frames A-B --resume`, aynı anda arka planda) → ~1,5 sn/kare etkin. Önce düşük çözünürlüklü önizleme / qa_sheet ile kontrol et, sonra tam render.
- Bitmiş MP4'ü `teslim/<proje>.mp4` olarak kopyala, commit'le ve gönder (push) — kullanıcı GitHub'dan indirir. Ara dosyaları (frames, .remotion) gönderme.
- **Dal/PR kullanma — her şeyi doğrudan `main`'e commit'le ve gönder** (kullanıcının kalıcı izni, 2026-11-24). Oturum başka bir `claude/...` dalında başlasa bile işini `main`'e gönder: `git fetch origin main && git merge --no-edit origin/main` (gerekirse), sonra `git push origin HEAD:main`. PR açma. Proje tamamlandı; kullanıcı sadece senaryo verip video istiyor.
- Bitince kullanıcıya **doğrudan indirme linkini** ver: `https://github.com/ahmetr46/cizgi-shorts/raw/main/teslim/<dosya>.mp4`.
- Ağ: bulut ortamı olarak **`cizgi-shorts`** seçilmeli (izinli: speech.platform.bing.com = edge-tts; huggingface.co + hf.co CDN'leri = faster-whisper modeli). 403 alırsan kullanıcıya yeni oturumu `cizgi-shorts` ortamıyla açmasını söyle.

## Bilinen hatalar (tekrarlanmasın)
- **Üst üste binen zemin (2026-12-01, banka videosu):** iç mekân zemini `E.ground` ile aynı y=0'daydı → karo ve sokak taşı iç içe titredi. Kitte düzeltildi (`kit/engine/sets.js`: `S.room` zemini y=0,006). Elle düz yüzey eklerken aynı yüksekliğe iki düzlem koyma (sıra SKILL.md 4.3 "Zemin katmanları"). Önizlemede iç mekân zeminine özellikle bak.
