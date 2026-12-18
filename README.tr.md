# My Life Calendar

🌐 [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Bahasa Indonesia](README.id.md) · [Nederlands](README.nl.md)

Obsidian için haftalara göre bir yaşam görünümü: tüm hayatınız kalp şeklindeki hücrelerden oluşan bir ızgarada (52 sütun = yılın haftaları, her satır = bir yıl), dahili bir günlük, etkinlikler ve **Life Calendar** Android uygulamasıyla uyumlu JSON yedekleme (içe/dışa aktarma) ile birlikte.

> WaitButWhy'nin [Life in Weeks](https://waitbutwhy.com/2014/05/life-weeks.html) fikrine dayanır. Görsel stil eşleşir: yaşanmış haftalar kırmızı kalpler ♥, gelecek haftalar gri ♡, doğum günü haftaları yeşil, etkinlikler kendi renginde kalpler ve günlük kaydı olan haftalar sarı bir nokta alır.

## Kurulum

### Topluluk eklentileri kataloğundan

1. Obsidian'da: **Ayarlar → Topluluk eklentileri → Göz at**.
2. **My Life Calendar** için arama yapın — eklenti Obsidian kataloğunda yalnızca Life Calendar değil, bu adla listelenir — ve yükleyin.
3. Eklentiyi etkinleştirin ve istenirse **Kısıtlı mod**'u kapatın.

> Manuel kurulum (eklenti henüz katalogda görünmüyorsa — örn. gönderim inceleme aşamasındayken):
>
> 1. En son sürümü indirin veya kaynaktan derleyin (aşağıya bakın).
> 2. `main.js`, `manifest.json`, `styles.css` içeren klasörü kasanıza kopyalayın:
>    `<YourVault>/.obsidian/plugins/my-life-calendar/`
> 3. Obsidian'da: **Ayarlar → Topluluk eklentileri → Eklentileri yeniden yükle** (veya Obsidian'ı yeniden başlatın), ardından **My Life Calendar** eklentisini etkinleştirin.

## İlk başlatma (ilk kurulum)

Eklentiyi ilk kez etkinleştirdiğinizde sizden **doğum tarihinizi** ister (zorunlu — ızgara ondan başlar). Kaydettikten sonra eklenti kendi klasörlerini oluşturur, böylece diğer notlarınızla asla çakışmaz:

- `Life Calendar/Journal/` — günlük kayıtları, her gün için bir dosya (`DD.MM.YYYY.md`);
- `Life Calendar/Events.md` — YAML frontmatter içinde etkinlikler (`date`, `color`, `title`);
- `Life Calendar/backup.json` — JSON yedekleme dosyası (içe/dışa aktarma).

Tüm yollar eklenti ayarlarından yapılandırılabilir.

## Özellikler

- **Yaşam ızgarası**: doğum tarihinizden itibaren tüm yaşam boyu (varsayılan 100 yıl, 50–120 arası yapılandırılabilir) her hafta için kalpler.
- **Gösterge**: doğum tarihi, bugün, yaş (yıl + hafta), kayıtlı hafta sayısı.
- **İpuçları**: haftanın kayıtlarını görmek için bir kalbin üzerine gelin. Kayıtlı haftalar için renk paleti (8 renk) ve halka paleti (8 halka rengi) içeren etkileşimli bir ipucu görünür — kalbi yeniden renklendirmek için bir renk örneğine tıklayın, sıfırlamak için tekrar tıklayın (veya ✕ düğmesine). Ayarlar kalıcıdır ve anında uygulanır.
- **Bir haftaya tıklama**: o haftanın günlük kayıtları ve etkinlikleriyle hafta penceresini açar. Her kayıtta günün dosyasını açmak için **📄 Open note** bulunur.
- **Yıl planları ve sonuçları**: yılın planını düzenlemek için soldaki yaşa veya sonuçlarını yazmak için sağdaki yıla tıklayın. Notlar `Life Calendar/Years/` içindeki `YYYY-plan.md` ve `YYYY-summary.md` Markdown dosyalarıdır ve etiketin yanındaki bir nokta doldurulmuş bir notu işaretler.
- **🗓 Yıl ızgarası modu**: araç çubuğundaki **🗓 Years** düğmesi hafta ızgarasını yılda bir hücreli bir ızgaraya dönüştürür (10 sütun, dar ekranlarda 5), yaşam bölgelerine göre renklendirilir (bölgeler bir yıl içinde değiştiğinde çapraz renk geçişleri) ve yıl ile mevcut bölge etiketi, ayrıca planlar, sonuçlar, günlük kayıtları ve etkinlikler için işaretçi noktaları içerir. **📅 Weeks** standart kalp ızgarasına geri döner. Ayrıntılı görünümünü açmak için herhangi bir yıla tıklayın: düzenleme düğmeleriyle plan ve sonuçlar, yaşam bölgeleri, günlük kayıtları (etiket çipleri ve günün notunu açma düğmesiyle işlenmiş Markdown) ve etkinlikler.
- **➕ Add journal entry**: tarih + metin → `Life Calendar/Journal/` içindeki günün dosyasına eklenir.
- **Events**: Etkinlikler penceresi veya komut paleti aracılığıyla ekle / düzenle / sil (tarih, başlık, renk). Etkinlikler ızgarada renkli kalpler olarak görünür.
- **🎨 Yaşam bölgeleri**: hayat dönemlerini (örn. okul, üniversite, kariyer) kapsadıkları haftalar boyunca pastel bir arka planla işaretleyin. Araç çubuğundaki **Zones** düğmesi veya komut paleti ile açın: bir başlık, başlangıç ve bitiş tarihleri ekleyin ve pastel bir renk seçin. Bölgeler çakıştığında daha yeni bölgenin rengi gösterilir; ipucu tüm çakışan bölgeleri listeler. Bölgeler ayarlarda saklanır ve yedeğe dahil edilir.
- **📤 Export backup**: tüm eklenti verileriyle `Life Calendar/backup.json` dosyasını oluşturur: `version`, `birthDate`, `lifespanYears`, `entries`, `events` (Android uygulamasının BackupManager'ının içe aktardığı tam JSON biçimi), ayrıca Android uygulamasının yok saydığı (`ignoreUnknownKeys`) ek anahtarlar: `zones`, `yearNotes` (yıl planları ve sonuçları), `custom` (hafta başına renkler ve halkalar) ve `settings` (klasörler, etkinlikler/dışa aktarma dosya yolları, dil). Dosyayı Android uygulamasına (Profil → yedek) veya başka bir Obsidian kasasına aktarın.
- **📥 Import backup**: yedeği kaynak kasanın tam anlık görüntüsü olarak geri yükler — doğum tarihi ve yaşam süresi, ayarlar (klasörler, dosya yolları, dil), günlük kayıtları, etkinlikler, yıl planları ve sonuçları, bölgeler ve hafta renkleri/halkaları dosyadan yeniden oluşturulur; mevcut günlük günleri, etkinlikler, yıl notları, bölgeler ve özel hafta stilleri değiştirilir. Yeni ek anahtarları (`zones`, `yearNotes`, `custom`, `settings`) içermeyen eski yedekler yine de desteklenir: bu bölümler dokunulmadan bırakılırken kayıtlar, etkinlikler ve doğum tarihi/yaşam süresi geri yüklenir. Takviminizi yeni bir Obsidian hesabına taşımak veya Android dışa aktarımından geri yüklemek için kullanın.
- **📜 Feed**: tüm günlük tek bir listede — **Feed** araç çubuğu düğmesi tüm kayıtları yıla, aya ve güne göre gruplanmış olarak gösteren bir pencere açar. Metin araması, tarih aralığı filtresi, "yalnızca görselli" filtresi, sıralama değiştirici (en yeniden eskiye / en eskiden yeniye) ve doğrudan listeden günün notunu açma (**📄**), düzenleme, silme ve kayıtları yeniden sıralama.
- **Komutlar** (Komut paleti):
  - `My Life Calendar: Open Life Calendar`
  - `My Life Calendar: Add entry to journal`
  - `My Life Calendar: Events (add / edit / delete)`
  - `My Life Calendar: Zones (add / edit / delete)`
  - `My Life Calendar: Export backup (JSON)`
  - `My Life Calendar: Import from backup (JSON)`

## Yaşam Bölgeleri (yaşam dönemleri)

Yaşam Bölgeleri, hayat dönemlerini — okul, üniversite, iş, evlilik vb. — kapsadıkları haftalar boyunca kesintisiz bir pastel şeritle işaretlemenizi sağlar; böylece her haftanın hayatın hangi aşamasına ait olduğunu bir bakışta görebilirsiniz.

### Bir bölge nasıl oluşturulur

1. **Life Calendar** görünümünü açın.
2. Araç çubuğundaki **🎨 Zones** düğmesine tıklayın veya `My Life Calendar: Zones (add / edit / delete)` komutunu çalıştırın.
3. **Zones** penceresinde **➕** (Add) öğesine tıklayın.
4. Formu doldurun:
   - **Name** — örn. "University" (zorunlu);
   - **Start date** — dönemin başladığı gün;
   - **End date** — dönemin bittiği gün (başlangıçtan önce olamaz);
   - **Color** — paletten 8 pastel renkten birini seçin.
5. **Save** öğesine tıklayın. Bölge, ızgarada başlangıç tarihini içeren haftada başlayıp bitiş tarihini içeren haftada biten düz bir şerit olarak boyanır.

### Düzenleme ve silme

- **Edit**: Zones penceresini açın ve bölge satırına tıklayın — düzenleme formu aynı alanlarla açılır.
- **Delete**: Zones penceresinde bölgenin yanındaki **🗑** öğesine tıklayın.

### Nasıl görünür

- Şerit, kalplerin arkasında **kesintisiz bir dolgudur**: kalp hücreleri arasında veya yıllar arasında boşluk yoktur.
- Dolgu **en alt katmandadır** — bir kalbin rengini veya halkasını değiştirmek arkasındaki bölgeyi asla gizlemez.
- **Çakışan bölgeler**: iki bölge aynı haftaları kapsadığında, **başlangıç tarihi daha sonra olan** bölgenin rengi üstte gösterilir; böyle bir haftanın üzerine gelindiğinde ipucu **tüm** çakışan bölgeleri (tarih aralıklarıyla birlikte) listeler.
- Bölge şeridi yalnızca görsel bir işaretçidir: not veya etkinlik oluşturmaz.

### Bölgeler nerede saklanır

Bölgeler eklenti ayarlarında kaydedilir. Bir yedeği **📤 dışa aktardığınızda** bölgeler `backup.json` içine `zones` anahtarı altında yazılır (renk, etkinliklerdeki gibi ARGB olarak). **📥 İçe aktarma** kasanın bölgelerini yedekteki bölgelerle değiştirir. Android uygulaması `zones` anahtarını yok sayar, böylece dosya uyumlu kalır.

## 📜 Kayıt Akışı

Feed, `Life Calendar/Journal/` içindeki tüm günlük kayıtlarının tek bir kronolojik listesidir. Tüm geçmişe bir kerede göz atmak, bir kaydı metin veya görsellere göre bulmak ve dosyaları elle açmadan düzenlemek için kullanışlıdır.

### Nasıl açılır

1. **Life Calendar** görünümünü açın.
2. Araç çubuğundaki **📜 Feed** düğmesine tıklayın.

### Neler yapabilir

- **Gruplama**: kayıtlar yıl → ay → gün olarak gruplanır; her gün başlığı tarihi ve haftanın gününü gösterir.
- **Metin araması**: arama alanı kayıtları içeriğe göre filtreler (wiki bağlantıları ve görsel başlıkları dahildir).
- **Tarih aralığı filtresi**: **From** / **To** alanları görünür aralığı sınırlar.
- **Only with images**: onay kutusu yalnızca `![[images]]` içeren kayıtları tutar.
- **Sıralama**: ⬇/⬆ değiştirici en yeniden eskiye ile en eskiden yeniye arasında geçiş yapar.
- **Kayıt eylemleri** (her kartın sağ üstü):
  - **📄** — günün notunu açar (`DD.MM.YYYY.md` dosyası);
  - **▲ / ▼** — kaydı gün içinde yukarı/aşağı taşır (gün dosyasındaki blokları yeniden sıralar);
  - **✏️** — tarihi ve metni düzenler (wiki bağlantıları ve görseller korunur);
  - **🗑** — kaydı siler (onay isteyerek).

Kayıtlar canlı Markdown olarak işlenir: wiki bağlantıları tıklanabilir ve görseller doğrudan listede görünür.

## Ayarlar

- Doğum tarihi
- Yaşam süresi (50–120 yıl)
- Dil: otomatik (Obsidian dili) / Rusça / İngilizce
- Günlük klasörü, etkinlikler dosyası, dışa aktarma dosyası yolları
- Yaşam bölgeleri (Zones penceresi aracılığıyla ekle / düzenle / sil)
- Kalp renklerini/halkalarını sıfırla

## Geliştirme

Gereksinimler: Node.js ≥ 18.

```
npm install
npm run dev     # watch mode
npm run build   # production build -> main.js
```

## Projeyi Destekleyin

Uygulama ücretsizdir ve reklam içermez, boş zamanlarımda geliştirilmiştir. Projeyi şu şekillerde destekleyebilirsiniz:

- ⭐ depoyu yıldızlayarak;
- arkadaşlarınıza projeden bahsederek;
- Issues bölümünde hata ve fikir bildirerek.

**Finansal destek:**

- ☕ **Boosty** — https://boosty.to/pws/donate
- 🍩 **DonationAlerts** — https://www.donationalerts.com/r/photowithoutstudio

**Kripto para:**

- USDT (TRC20): `TRcWS42MhyFRGdGSc6LqTH8CdTy6pLUMn6`
- USDT (BEP20): `0x0905134db34d8d54abf5b60a55406821ed7b8de0`
- BTC: `17hDrZL62DBpTjK6xNCGFFG682jN9PiVF1`
- TON: `UQCzoPJlYLHSoFGmRyh_-_ox1nOMCzx3LwG79xPR5pbjs3Aq`

## İletişim

- **Telegram:** [GraphiCoreOne](https://t.me/GraphiCoreOne) — sorular, geri bildirim ve fikirler.

## Lisans

MIT
