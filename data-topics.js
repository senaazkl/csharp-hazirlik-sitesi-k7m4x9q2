window.COURSE_TOPICS = [
  {
    id: "genel-bakis",
    group: "Temel & Form",
    icon: "🗺️",
    shortTitle: "1. Büyük Resim (Başla)",
    title: "Büyük Resim: C# WinForms Kontrolleri",
    subtitle: "3 slaytın tamamı (Bölüm 10 Form Özellikleri → Bölüm 6 ListView.GridLines) tek yerde, sıfır yorum satırlı temiz kodlarla.",
    eli5Intro:
      "Bir Windows programını bir <strong>mutfak tezgâhı</strong> gibi düşün. Üzerine koyduğun boş tepsi <code>Form</code>'dur. Tepsiye dizdiğin tencere, bıçak ve kaşıklar ise <strong>kontrollerdir</strong> (<code>TextBox</code>, <code>Button</code>, <code>ListBox</code>, <code>ComboBox</code>, <code>ListView</code>...). Tüm bu rehber bu kontrollerin özelliklerini, metotlarını ve sınav tuzaklarını canlı örneklerle öğretir.",
    blocks: [
      {
        type: "tiles",
        title: "Bu 4 Kavramı Bildin mi Her Şeyi Okursun",
        items: [
          { icon: "🪟", title: "Form (Pencere)", desc: "Programın ana penceresidir. Tüm kontroller bunun içine yerleştirilir." },
          { icon: "🧩", title: "Kontrol (Control)", desc: "<code>TextBox</code>, <code>Button</code>, <code>Label</code>, <code>ListBox</code>, <code>ComboBox</code>, <code>ListView</code>..." },
          { icon: "🎨", title: "Özellik (Property)", desc: "Durumu veya görünümü ayarlar. Sonunda <code>()</code> <strong>OLMAZ</strong>. Örn: <code>txtAd.Text = \"Ali\";</code>" },
          { icon: "⚡", title: "Metot (Method)", desc: "Kontrole iş yaptırır (fiil). Sonunda <code>()</code> <strong>OLUR</strong>. Örn: <code>txtAd.Clear();</code>" }
        ]
      },
      {
        type: "card",
        title: "Bu Revizyondaki 3 Slaytın Kesin Kapsamı",
        html: "<ul>" +
          "<li><strong>Başlangıç (Bölüm 4 · Slayt 27–40):</strong> <em>BÖLÜM 10 C# Kontrolleri</em> — Form Özellikleri, Form Metotları, MDI Form.</li>" +
          "<li><strong>Orta Bölüm (Bölüm 5 · Slayt 1–40):</strong> MainMenu ile MDI, <code>LinkLabel</code>, <code>HelpProvider</code>, <code>ErrorProvider</code>, <code>TextBox</code>, <code>Label</code>, <code>Button</code>, <code>ToolTip</code>, <code>CheckBox</code>, <code>RadioButton</code>, <code>GroupBox</code>, <code>Panel</code>, <code>ListBox</code> (giriş).</li>" +
          "<li><strong>Bitiş (Bölüm 6 · Slayt 1–24):</strong> <code>ListBox</code> (devamı &amp; sürükle-bırak), <code>CheckedListBox</code>, <code>ComboBox</code>, <code>ImageList</code>, <code>ListView</code> (<strong><code>listView1.GridLines</code> dahil</strong>).</li>" +
          "</ul>"
      },
      {
        type: "code",
        title: "Form1_Load İçinde this vs ActiveForm",
        code: `private void Form1_Load(object sender, System.EventArgs e)
{
    this.Text = "Prestige Education Center";
}

private void Form1_Activated(object sender, System.EventArgs e)
{
    Form1.ActiveForm.Text = "Form Aktif Oldu";
}`,
        annotations: [
          { lines: [1], title: "Form1_Load Olayı", desc: "Form ilk açılırken (ekranda henüz aktif olmadan) bir kez çalışır." },
          { lines: [3], title: "Güvenli Kullanım: this", desc: "this bu formun kendisini ifade eder. Hem Form_Load hem Activated hem de Click olaylarında hatasız çalışır." },
          { lines: [6], title: "Form1_Activated Olayı", desc: "Form ekranda çizilip odak aldığında çalışır; kullanıcı başka pencereden geri döndüğünde tekrar tetiklenir." },
          { lines: [8], title: "ActiveForm Sınırı", desc: "ActiveForm yalnızca form gerçekten aktifken güvenlidir. Form1_Load içine yazılırsa NullReferenceException hatası verebilir." }
        ]
      },
      {
        type: "tip",
        title: "Temiz Kod & Etkileşimli İnceleme Notu",
        body: "Bu sitedeki tüm C# kodları <strong>sıfır yorum satırlı</strong> ve doğrudan kopyalanıp yapıştırılabilir haldedir. Bir kod bloğunun satırlarına tıklayarak veya <strong>Tüm Satırları Açıkla</strong> butonuna basarak hangi satırın ne işe yaradığını hemen görebilirsin."
      },
      {
        type: "card",
        title: "Sık Kullanılan Kontrol Ön Ekleri (/csharp-asistan)",
        html: "<div class='table-wrap'><table class='prop-table'><thead><tr><th>Kontrol</th><th>Standart Ön Ek</th><th>Örnek İsim</th></tr></thead><tbody>" +
          "<tr><td><code>Button</code></td><td><code>btn</code></td><td><code>btnHesapla</code></td></tr>" +
          "<tr><td><code>TextBox</code></td><td><code>txt</code></td><td><code>txtToplamFiyat</code></td></tr>" +
          "<tr><td><code>Label</code></td><td><code>lbl</code></td><td><code>lblSonuc</code></td></tr>" +
          "<tr><td><code>CheckBox</code></td><td><code>chk</code></td><td><code>chkOgrenciIndirimi</code></td></tr>" +
          "<tr><td><code>RadioButton</code></td><td><code>rb</code></td><td><code>rbKdv20</code></td></tr>" +
          "<tr><td><code>ListBox</code></td><td><code>lst</code></td><td><code>lstSehirler</code></td></tr>" +
          "<tr><td><code>ComboBox</code></td><td><code>cmb</code></td><td><code>cmbEgitim</code></td></tr>" +
          "<tr><td><code>ListView</code></td><td><code>lvw</code></td><td><code>lvwKurslar</code></td></tr>" +
          "</tbody></table></div>"
      }
    ]
  },

  {
    id: "form-ozellikleri",
    group: "Temel & Form",
    icon: "🪟",
    shortTitle: "2. Form Özellikleri",
    title: "Form Özellikleri (Pencerenin Kendisi)",
    subtitle: "Pencere başlığı, Enter/Esc butonları, çerçeve tipleri, opaklık, ActiveControl ve KeyPreview.",
    eli5Intro:
      "<code>Form</code> bir evin dış cephesidir. Tabelası (<code>Text</code>), cam saydamlığı (<code>Opacity</code>), sağ üst düğmeleri (<code>MaximizeBox</code>, <code>MinimizeBox</code>, <code>ControlBox</code>), zil kısa yolu (<code>AcceptButton</code>) ve çerçevesi (<code>FormBorderStyle</code>) hep buradan ayarlanır.",
    playgroundId: "form-props",
    blocks: [
      {
        type: "table",
        title: "Temel Form Özellikleri",
        columns: ["Özellik", "Ne İşe Yarar?", "Kod Kalıbı", "Tuzak / Not"],
        rows: [
          ["<code>Text</code>", "Üst başlık çubuğundaki yazı.", "<code>this.Text = \"Hesap\";</code>", "<code>ActiveForm.Text</code> Load'da patlar, <code>this</code> kullan."],
          ["<code>AcceptButton</code>", "Enter tuşuna basınca çalışacak buton.", "<code>this.AcceptButton = button2;</code>", "Odak başka bir butondaysa Enter o butonu tıklar."],
          ["<code>CancelButton</code>", "Esc tuşuna basınca çalışacak buton.", "<code>this.CancelButton = button2;</code>", "Odak nerede olursa olsun Esc her zaman bu butonu çalıştırır."],
          ["<code>AllowDrop</code>", "Sürükle-bırak (Drag & Drop) izni.", "<code>this.AllowDrop = true;</code>", "Varsayılan <code>false</code>. Açılmazsa DragDrop olayları çalışmaz."],
          ["<code>AutoScroll</code>", "Kontroller sığmazsa kaydırma çubuğu çıkar.", "<code>this.AutoScroll = true;</code>", "Varsayılan <code>false</code>."],
          ["<code>ShowInTaskbar</code>", "Görev çubuğunda görünsün mü?", "<code>this.ShowInTaskbar = false;</code>", "Varsayılan <code>true</code>."],
          ["<code>TopMost</code>", "Diğer tüm pencerelerin üstünde kal.", "<code>this.TopMost = true;</code>", "Başka programa tıklansa da önde durur."],
          ["<code>MaximizeBox</code>", "Sağ üst Ekranı Kapla (□) düğmesi.", "<code>this.MaximizeBox = false;</code>", "Tek başına false ise soluk/pasif olur."],
          ["<code>MinimizeBox</code>", "Sağ üst Simge Durumu (_) düğmesi.", "<code>this.MinimizeBox = false;</code>", "<strong>İkisi birden false</strong> ise ikisi de tamamen gizlenir!"],
          ["<code>ControlBox</code>", "Sağ üstteki 3 düğmenin tamamı (<code>_ □ X</code>).", "<code>this.ControlBox = false;</code>", "False olunca Kapat (X) dahil üçü de gizlenir."],
          ["<code>Opacity</code>", "Formun saydamlık oranı.", "<code>this.Opacity = 0.8;</code>", "<strong>0 ile 1</strong> arasında değer alır."],
          ["<code>ActiveControl</code>", "İmleç o an hangi kontrolde?", "<code>if (this.ActiveControl == textBox1)</code>", "<code>Timer.Tick</code> veya <code>Application.Idle</code> ile izlenir."],
          ["<code>KeyPreview</code>", "Klavye tuşlarını önce Form yakalasın.", "<code>this.KeyPreview = true;</code>", "Form geneli kısayol ve yön tuşları için şarttır."]
        ]
      },
      {
        type: "table",
        title: "StartPosition & WindowState",
        columns: ["Enum Değeri", "Kategori", "Sonuç"],
        rows: [
          ["<code>FormStartPosition.CenterScreen</code>", "StartPosition", "Ekranın tam ortasında açılır."],
          ["<code>FormStartPosition.CenterParent</code>", "StartPosition", "Tasarım anındaki yerde açılır <em>(slayt tanımı)</em>."],
          ["<code>FormStartPosition.Manual</code>", "StartPosition", "Sol üst köşede açılır <em>(slayt tanımı)</em>."],
          ["<code>FormStartPosition.WindowsDefaultBounds</code>", "StartPosition", "Boyut değişerek ortada açılır."],
          ["<code>FormStartPosition.WindowsDefaultLocation</code>", "StartPosition", "Rastgele konumda açılır."],
          ["<code>FormWindowState.Maximized</code>", "WindowState", "Tam ekran açılır."],
          ["<code>FormWindowState.Minimized</code>", "WindowState", "<code>ShowInTaskbar = true</code> ise Taskbar'da açılır."],
          ["<code>FormWindowState.Normal</code>", "WindowState", "Tasarım boyutunda açılır."]
        ]
      },
      {
        type: "table",
        title: "FormBorderStyle — 7 Çerçeve Seçeneği",
        columns: ["Değer", "Taşınır mı?", "Boyutlanır mı?", "Açıklama"],
        rows: [
          ["<code>Sizable</code> <span class='badge badge-default'>Varsayılan</span>", "Evet", "Evet", "Standart pencere; Min, Max, X vardır."],
          ["<code>Fixed3D</code>", "Evet", "<strong>Hayır</strong>", "3 boyutlu çerçeve, boyut kilitli."],
          ["<code>FixedSingle</code>", "Evet", "<strong>Hayır</strong>", "Tek çizgi çerçeve, boyut kilitli."],
          ["<code>FixedDialog</code>", "Evet", "<strong>Hayır</strong>", "İletişim kutusu tarzı, boyut kilitli."],
          ["<code>FixedToolWindow</code>", "Evet", "<strong>Hayır</strong>", "Min/Max yok, küçük X düğmeli araç penceresi."],
          ["<code>SizableToolWindow</code>", "Evet", "Evet", "Min/Max yok, küçük X düğmeli, boyutlanır."],
          ["<code>None</code>", "<strong>Hayır</strong>", "<strong>Hayır</strong>", "Başlık ve tüm düğmeler yok."]
        ]
      },
      {
        type: "code",
        title: "ActiveControl (Application.Idle) ve KeyPreview Kalıbı",
        code: `private void Form1_Load(object sender, System.EventArgs e)
{
    this.KeyPreview = true;
    this.AcceptButton = button2;
    this.CancelButton = button1;
    Application.Idle += new System.EventHandler(aktif);
}

private void aktif(object sender, System.EventArgs e)
{
    if (this.ActiveControl == textBox1)
    {
        this.Text = "Kontrol textBox1 icinde";
    }
    else if (this.ActiveControl == button1)
    {
        this.Text = "Kontrol button1 icinde";
    }
}

private void Form1_KeyDown(object sender, KeyEventArgs e)
{
    if (e.KeyCode == Keys.Left)
    {
        textBox1.Left = textBox1.Left - 50;
    }
    else if (e.KeyCode == Keys.Right)
    {
        textBox1.Left = textBox1.Left + 50;
    }
}`,
        annotations: [
          { lines: [3], title: "KeyPreview = true", desc: "İmleç bir TextBox içinde olsa bile tuşa basıldığında ilk olarak Form1_KeyDown olayı çalışır." },
          { lines: [4, 5], title: "AcceptButton / CancelButton", desc: "Enter tuşu button2'yi, Esc tuşu button1'i otomatik tetikler." },
          { lines: [6], title: "Application.Idle Aboneliği", desc: "Timer kontrolü koymadan uygulama her boşa düştüğünde aktif metodunu çalıştırır." },
          { lines: [11, 15], title: "this.ActiveControl", desc: "İmlecin o an hangi kontrolde olduğunu nesne eşitliği ile kontrol eder." },
          { lines: [23, 27], title: "Yön Tuşu Kontrolü", desc: "e.KeyCode ile basılan tuş yakalanır; sol/sağ oklarla textBox1 yatay olarak 50 px kaydırılır." }
        ]
      }
    ]
  },

  {
    id: "form-metotlari-mdi",
    group: "Temel & Form",
    icon: "🗂️",
    shortTitle: "3. Form Metotları & MDI",
    title: "Form Metotları ve MDI (Ana–Yavru) Formlar",
    subtitle: "Show, ShowDialog, Hide, Close, dinamik kontrol ekleme ve MainMenu ile MDI yönetimi.",
    eli5Intro:
      "MDI formu büyük bir <strong>çalışma masası</strong> gibi düşün. <code>IsMdiContainer = true</code> ana masayı kurar; <code>MdiParent = this</code> ise yeni açılan küçük formların o masadan dışarı taşmasını engeller.",
    playgroundId: "form-mdi",
    blocks: [
      {
        type: "table",
        title: "Form Metotları Özeti",
        columns: ["Metot", "İşlevi", "Kritik Fark"],
        rows: [
          ["<code>this.Controls.Add(yeni)</code>", "Kodla yaratılan kontrolü forma ekler.", "Önce <code>new Button()</code> ile nesne oluşturulmalı."],
          ["<code>yeni.Show()</code>", "Formu normal açar.", "Açıkken arkadaki forma tıklanabilir."],
          ["<code>yeni.ShowDialog()</code>", "Formu <strong>modal</strong> açar.", "Kapanmadan diğer formlarla işlem yapılamaz."],
          ["<code>this.Hide()</code>", "Aktif formu gizler.", "Bellekte (RAM) kalmaya devam eder; <code>Show()</code> ile döner."],
          ["<code>this.Close()</code>", "Aktif formu kapatır.", "Bellekten silinir; başka açık form yoksa uygulama biter."]
        ]
      },
      {
        type: "code",
        title: "MDI Ana Form, MainMenu ve Yavru Form Açma",
        code: `private void Form1_Load(object sender, System.EventArgs e)
{
    this.IsMdiContainer = true;
}

private void menuItem2_Click(object sender, System.EventArgs e)
{
    Form2 yeni = new Form2();
    yeni.MdiParent = this;
    yeni.Show();
}

private void btnModalAc_Click(object sender, System.EventArgs e)
{
    Form2 onay = new Form2();
    onay.ShowDialog();
}`,
        annotations: [
          { lines: [3], title: "IsMdiContainer = true", desc: "Form1'i ana (kapsayıcı) MDI formuna dönüştürür. Arka planı koyu gri olur." },
          { lines: [6], title: "MainMenu Alt Menü Tıklaması", desc: "Tasarım anında MainMenu'deki Aç → Yavru Formu Aç öğesine çift tıklanınca otomatik oluşur." },
          { lines: [8], title: "Nesne Oluşturma", desc: "Başka bir formu göstermek için önce new Form2() ile bellekte bir örneği üretilmelidir." },
          { lines: [9], title: "MdiParent = this", desc: "Yavru formun babası Form1 olur; yavru form ana pencerenin dışına çıkamaz." },
          { lines: [10], title: "Show()", desc: "Yavru formu ana formun içinde normal (modal olmayan) şekilde açar." },
          { lines: [16], title: "ShowDialog()", desc: "Formu modal açar; kullanıcı kapatmadan Form1'e dönemez. MDI yavru formlarda ShowDialog değil Show kullanılır." }
        ]
      }
    ]
  },

  {
    id: "yardimci-kontroller",
    group: "Temel & Form",
    icon: "🔗",
    shortTitle: "4. LinkLabel, Help & Error",
    title: "LinkLabel, HelpProvider ve ErrorProvider",
    subtitle: "Tıklanabilir web bağlantıları, F1 yardım balonları ve doğrulama hata simgeleri.",
    eli5Intro:
      "Bu üçlü arayüzü kullanıcı dostu yapar: <strong>LinkLabel</strong> web sitesine götürür, <strong>HelpProvider</strong> <code>F1</code>'de ne yazacağını anlatır, <strong>ErrorProvider</strong> boş bırakılan kutunun yanında kırmızı <code>!</code> yakar.",
    playgroundId: "helpers",
    blocks: [
      {
        type: "table",
        title: "3 Yardımcı Kontrolün Temel Özellik & Metotları",
        columns: ["Kontrol", "Üye", "Ne İşe Yarar?"],
        rows: [
          ["<code>LinkLabel</code>", "<code>Text</code> / <code>LinkColor</code> / <code>VisitedLinkColor</code>", "Görünen metin, normal link rengi ve ziyaret sonrası renk."],
          ["<code>LinkLabel</code>", "<code>Links.Add(baslangic, kacTane, adres)</code>", "Belirtilen karakter aralığını link yapar ve hedef URL'i atar."],
          ["<code>LinkLabel</code>", "<code>LinkClicked</code> olayı", "Linke tıklandığında <code>Process.Start</code> ile tarayıcıyı açar."],
          ["<code>HelpProvider</code>", "<code>SetHelpString(kontrol, mesaj)</code>", "Kontrol odaktayken <code>F1</code> tuşuna basınca yardım balonu çıkarır."],
          ["<code>ErrorProvider</code>", "<code>SetError(kontrol, mesaj)</code>", "Kontrolün sağında yanıp sönen kırmızı uyarı simgesi gösterir."]
        ]
      },
      {
        type: "code",
        title: "LinkLabel, HelpProvider ve ErrorProvider Bir Arada",
        code: `private void Form2_Load(object sender, System.EventArgs e)
{
    linkLabel1.Text = "Prestige Education Center";
    linkLabel1.LinkColor = Color.Aqua;
    linkLabel1.VisitedLinkColor = Color.Red;
    linkLabel1.Links.Add(0, 8, "http://prestigeturk.com");
    helpProvider1.SetHelpString(textBox1, "Toplam Fiyat Girilecek");
    helpProvider1.SetHelpString(textBox2, "Kac Adet Oldugu Girilecek");
}

private void linkLabel1_LinkClicked(object sender, LinkLabelLinkClickedEventArgs e)
{
    System.Diagnostics.Process.Start(e.Link.LinkData.ToString());
}

private void button1_Click(object sender, System.EventArgs e)
{
    errorProvider1.Clear();
    if (textBox1.Text == "")
    {
        errorProvider1.SetError(textBox1, "Toplam Fiyati Yazmalisiniz");
    }
    else if (textBox2.Text == "")
    {
        errorProvider1.SetError(textBox2, "Kac Adet Oldugunu Yazmadan Olmaz");
    }
}`,
        annotations: [
          { lines: [4, 5], title: "Link Renkleri", desc: "LinkColor tıklanmadan önceki rengi, VisitedLinkColor tıklandıktan sonraki rengi belirler." },
          { lines: [6], title: "Links.Add(0, 8, url)", desc: "0. indeksten başlayarak ilk 8 karakteri (Prestige) tıklanabilir yapar ve URL bilgisini LinkData içinde saklar." },
          { lines: [7, 8], title: "HelpProvider.SetHelpString", desc: "Kullanıcı ilgili kutuya tıklayıp klavyeden F1'e bastığında bu açıklamayı balon olarak gösterir." },
          { lines: [13], title: "Tarayıcıyı Başlatma", desc: "e.Link.LinkData içindeki URL string'e çevrilip işletim sisteminin varsayılan tarayıcısında açılır." },
          { lines: [18], title: "Önceki Hataları Temizleme", desc: "Kullanıcı hatayı düzelttikten sonra eski kırmızı simgenin kalkması için Clear() iyi bir pratiktir." },
          { lines: [21, 25], title: "ErrorProvider.SetError", desc: "Hatalı veya boş kontrolün hemen sağına kırmızı uyarı simgesi yerleştirir; fare üstüne gelince mesaj görünür." }
        ]
      }
    ]
  },

  {
    id: "textbox-ozellikleri",
    group: "Giriş & Seçim",
    icon: "⌨️",
    shortTitle: "5. TextBox Özellikleri",
    title: "TextBox Özellikleri ve Tip Dönüşümleri",
    subtitle: "En temel veri giriş kontrolü, Convert tuzakları, ReadOnly vs Enabled ve Cursor tablosu.",
    eli5Intro:
      "<code>TextBox</code> içindeki her şeyi metin (<code>string</code>) olarak tutar. Matematik yapabilmek için önce sayıya çevirirsin. Dikkat: <code>float</code> için <code>Convert.ToSingle</code> kullanılır, <code>ToDouble</code> hata verir!",
    playgroundId: "textbox-props",
    blocks: [
      {
        type: "table",
        title: "Tip Dönüşümleri (Slayt Kalıpları + Güvenli Pratik)",
        columns: ["Yön", "Slayt / Sınav Kodu", "Tuzak / Not"],
        rows: [
          ["<code>string</code> → TextBox", "<code>textBox1.Text = adres;</code>", "Dönüşüm gerekmez."],
          ["Sayı → TextBox", "<code>textBox1.Text = sonuc.ToString();</code>", "Her sayısal değer <code>.ToString()</code> ile metne çevrilir."],
          ["TextBox → <code>int</code>", "<code>int s = Convert.ToInt32(textBox1.Text);</code>", "Boş/harf girilirse çöker; projede <code>int.TryParse</code> tercih et."],
          ["TextBox → <code>float</code> <span class='badge badge-trap'>TUZAK</span>", "<code>float s = Convert.ToSingle(textBox1.Text);</code>", "<strong><code>ToDouble</code> yazmak derleme hatası verir!</strong>"],
          ["TextBox → <code>double</code>", "<code>double s = Convert.ToDouble(textBox1.Text);</code>", "<code>ToSingle</code> da atanabilir ama precision düşer."],
          ["TextBox → <code>DateTime</code>", "<code>DateTime t = Convert.ToDateTime(textBox1.Text);</code>", "İki tarih farkı: <code>(son - ilk).ToString()</code> (TimeSpan döner)."]
        ]
      },
      {
        type: "table",
        title: "TextBox Görünüm, Kısıtlama ve Konum Özellikleri",
        columns: ["Özellik", "Değerler / Kullanım", "Kritik Not"],
        rows: [
          ["<code>CharacterCasing</code>", "<code>Normal</code>, <code>Upper</code>, <code>Lower</code>", "Upper/Lower durumunda Caps Lock etkisiz kalır."],
          ["<code>PasswordChar</code>", "<code>textBox1.PasswordChar = '*';</code>", "<code>char</code> tipindedir; mutlaka tek tırnak!"],
          ["<code>AutoSize</code>", "<code>true</code> / <code>false</code>", "Punto büyüyünce yüksekliği otomatik ayarlar."],
          ["<code>Anchor</code>", "Top, Bottom, Left, Right", "Form yeniden boyutlanınca kutu da esner/sabitlenir."],
          ["<code>TextAlign</code>", "<code>HorizontalAlignment.Left / Center / Right</code>", "Yazıyı yatay hizalar."],
          ["<code>ReadOnly</code>", "<code>true</code> / <code>false</code>", "Klavyeden yazılamaz; <strong>tıklanır, kopyalanır, kodla değişir!</strong>"],
          ["<code>Enabled</code>", "<code>true</code> / <code>false</code>", "<code>false</code> olunca tamamen kilitlenir, olaylar işlemez."],
          ["<code>Visible</code>", "<code>true</code> / <code>false</code>", "<code>false</code> gizler ama bellekten atmaz."],
          ["<code>Multiline</code>", "<code>true</code> / <code>false</code>", "Enter ile alt satıra inmeyi sağlar (varsayılan <code>false</code>)."],
          ["<code>ScrollBars</code> <span class='badge badge-trap'>TUZAK</span>", "<code>ScrollBars.Vertical / Horizontal</code>", "<strong><code>Multiline = true</code> olmadan çalışmaz!</strong>"],
          ["<code>MaxLength</code>", "<code>6</code> veya <code>0</code>", "<code>0</code> sınırı kaldırır. Kodla atamayı kısıtlamaz."],
          ["<code>TabStop</code> / <code>TabIndex</code>", "<code>bool</code> / <code>int</code>", "Tab ile odaklanılıp odaklanılmayacağı ve sırası."],
          ["<code>Cursor</code>", "<code>Cursors.AppStarting</code>, <code>Arrow</code>, <code>Cross</code>, <code>Default</code>, <code>Hand</code>, <code>Help</code>, <code>HSplit</code>, <code>IBeam</code>, <code>No</code>, <code>NoMove2D/Horiz/Vert</code>, <code>PanEast/NE/North/NW/SE/South/SW/West</code>", "Fare üzerine gelince imleç şekli."],
          ["<code>Left</code> / <code>Top</code>", "<code>int</code> piksel", "Formun sol ve üst kenarına uzaklık."],
          ["<code>Width</code> / <code>Height</code>", "<code>int</code> piksel", "Genişlik ve yükseklik."],
          ["<code>Location</code> / <code>Size</code>", "<code>new Point(x, y)</code> / <code>new Size(w, h)</code>", "Konum veya boyutu tek satırda atar."],
          ["<code>BorderStyle</code>", "<code>FixedSingle</code>, <code>Fixed3D</code>, <code>None</code>", "Kenarlık çizim stili."],
          ["<code>Font</code>", "<code>new Font(\"Arial\", 20)</code>", "1. parametre yazı tipi, 2. parametre punto."],
          ["<code>TextLength</code>", "<code>int</code>", "Karakter sayısını döndürür."],
          ["<code>CanFocus</code>", "<code>bool</code>", "<code>Visible</code> ve <code>Enabled</code> true ise <code>true</code> döner."],
          ["<code>Focused</code> <span class='badge badge-trap'>TUZAK</span>", "<code>bool</code>", "Button Click içinde bakılırsa odak butonda olduğu için hep <code>false</code> gelir."],
          ["<code>SelectedText</code> / <code>SelectionStart</code> / <code>SelectionLength</code>", "<code>string</code> / <code>int</code> / <code>int</code>", "Seçili metni okuma ve seçim aralığı belirleme."]
        ]
      },
      {
        type: "code",
        title: "Güvenli Dönüşüm, Dinamik TextBox ve Tarih Farkı",
        code: `private void btnHesapla_Click(object sender, System.EventArgs e)
{
    int sayi;
    if (!int.TryParse(txtSayi.Text, out sayi))
    {
        MessageBox.Show("Gecerli bir tam sayi giriniz.");
        return;
    }
    lblSonuc.Text = (sayi * 2).ToString();
}

private void btnTarihFark_Click(object sender, System.EventArgs e)
{
    DateTime ilk = Convert.ToDateTime(txtIlk.Text);
    DateTime son = Convert.ToDateTime(txtSon.Text);
    this.Text = (son - ilk).ToString();
}

private void Form1_Load(object sender, System.EventArgs e)
{
    TextBox dinamik = new TextBox();
    dinamik.Location = new Point(0, 0);
    dinamik.Size = new Size(152, 20);
    dinamik.Multiline = true;
    dinamik.ScrollBars = ScrollBars.Vertical;
    panel1.Controls.Add(dinamik);
}`,
        annotations: [
          { lines: [4, 7], title: "Güvenli Dönüşüm (int.TryParse)", desc: "Convert.ToInt32 boş veya harfli girişte programı çökertir. int.TryParse hatalı girişte false döner ve güvenli uyarı verdirir." },
          { lines: [9], title: "ToString()", desc: "Sayısal sonuç doğrudan Label.Text içine atanamaz; ToString() ile metne çevrilir." },
          { lines: [14, 16], title: "DateTime Çıkarma İşlemi", desc: "İki DateTime birbirinden çıkarıldığında sonuç gün ve saat bilgisini içeren bir TimeSpan olur." },
          { lines: [21, 23], title: "Kodla TextBox Oluşturma", desc: "new TextBox() ile nesne yaratılır, Point ve Size ile konumu/boyutu verilir." },
          { lines: [24, 25], title: "ScrollBars Ön Koşulu", desc: "Kaydırma çubuğunun görünmesi için önce Multiline = true ayarlanmalıdır." },
          { lines: [26], title: "panel1.Controls.Add", desc: "Kontrolün görünmesi için bir kapsayıcıya (Form veya Panel) eklenmesi zorunludur." }
        ]
      }
    ]
  },

  {
    id: "textbox-metotlari",
    group: "Giriş & Seçim",
    icon: "🛠️",
    shortTitle: "6. TextBox Metotları",
    title: "TextBox Metotları (Eylemler)",
    subtitle: "Focus, Cut, Copy, Paste, Undo, AppendText, Clear, ResetText, SelectAll, SetBounds ve Dispose.",
    eli5Intro:
      "Metotlar TextBox'a doğrudan komut verir: kes, kopyala, geri al, temizle, gizle veya kalıcı olarak yok et. Hepsinin sonunda parantez <code>()</code> bulunur.",
    playgroundId: "textbox-methods",
    blocks: [
      {
        type: "table",
        title: "Tüm TextBox Metotları",
        columns: ["Metot", "Görevi", "Sınav Notu"],
        rows: [
          ["<code>Focus()</code> <span class='badge badge-trap'>TUZAK</span>", "İmleci kutuya odaklar.", "<code>Form_Load</code> içinde çalışmaz; önce <code>CanFocus</code> kontrol et."],
          ["<code>Cut()</code> / <code>Copy()</code> / <code>Paste()</code>", "Kes / Kopyala / Yapıştır.", "<code>Paste()</code> önceki yazıyı silmez, imleç yerine ekler."],
          ["<code>Undo()</code> / <code>ClearUndo()</code>", "Son değişikliği geri alır / geçmişi siler.", "Önce <code>CanUndo == true</code> kontrolü yapılır."],
          ["<code>AppendText(\"yazi\")</code>", "Mevcut veriyi silmeden sona ekler.", "Yan yana birleştirir."],
          ["<code>Clear()</code> / <code>ResetText()</code>", "İçeriği temizler.", "<code>Text = \"\"</code> ile benzer etki."],
          ["<code>SelectAll()</code> / <code>Select(bas, len)</code>", "Tümünü / belirli aralığı seçer.", "Başka kontroldeyken önce <code>Focus()</code> çağır."],
          ["<code>SetBounds(x, y, w, h)</code>", "Tek satırda konum + boyut.", "Sıra: Left, Top, Width, Height."],
          ["<code>Update()</code>", "İçeriğin görüntüsünü yeniler.", "Anlık çizim tazeleme."],
          ["<code>Hide()</code> / <code>Show()</code>", "Gizler / gösterir.", "Bellekten silmez."],
          ["<code>Dispose()</code> <span class='badge badge-trap'>ÖLÜMCÜL</span>", "Kontrolü kalıcı siler.", "<code>Show()</code> ile bir daha geri getirilemez."]
        ]
      },
      {
        type: "code",
        title: "CanFocus, CanUndo, SelectAll ve SetBounds",
        code: `private void btnOdakla_Click(object sender, System.EventArgs e)
{
    if (textBox2.CanFocus == true)
    {
        textBox2.Focus();
        textBox2.SelectAll();
    }
    else
    {
        MessageBox.Show(this, "textBox2 kullanilamaz halde.");
    }
}

private void btnGeriAl_Click(object sender, System.EventArgs e)
{
    if (textBox1.CanUndo == true)
    {
        textBox1.Undo();
        textBox1.ClearUndo();
    }
}

private void btnKonumla_Click(object sender, System.EventArgs e)
{
    textBox1.SetBounds(0, 0, 100, 200);
}`,
        annotations: [
          { lines: [3], title: "CanFocus Kontrolü", desc: "Kontrolün Visible ve Enabled özellikleri true ise Focus() işlemi güvenle yapılabilir." },
          { lines: [5, 6], title: "Focus Sonrası SelectAll", desc: "Butona tıklandığında odak butona geçtiği için SelectAll() öncesi mutlaka Focus() çağrılmalıdır." },
          { lines: [16, 19], title: "Güvenli Undo Kalıbı", desc: "CanUndo true ise Undo() son değişikliği geri alır; ClearUndo() geri alma geçmişini sıfırlar." },
          { lines: [25], title: "SetBounds(Left, Top, Width, Height)", desc: "4 ayrı satır yazmak yerine konum ve boyut tek satırda belirlenir." }
        ]
      }
    ]
  },

  {
    id: "label-button-tooltip",
    group: "Giriş & Seçim",
    icon: "🏷️",
    shortTitle: "7. Label, Button & ToolTip",
    title: "Label, Button ve ToolTip",
    subtitle: "Sadece okunan etiketler, FlatStyle görünümleri, & ile klavye kısayolu ve tüm kontrollere ToolTip.",
    eli5Intro:
      "<strong>Label</strong> duvardaki tabela, <strong>Button</strong> kapı zilidir. <strong>ToolTip</strong> ise fare üstüne gelince beliren küçük açıklama balonudur ve sadece Button'a değil her kontrole eklenir.",
    playgroundId: "label-button",
    blocks: [
      {
        type: "table",
        title: "Label, Button ve ToolTip Özellikleri",
        columns: ["Kontrol", "Özellik / Metot", "Açıklama"],
        rows: [
          ["<code>Label</code>", "<code>Text</code>, <code>BackColor</code>, <code>ForeColor</code>", "Metin, zemin rengi ve yazı rengi."],
          ["<code>Label</code>", "<code>FlatStyle</code>", "<code>Flat</code>, <code>Popup</code>, <code>Standard</code>, <code>System</code>."],
          ["<code>Label</code>", "<code>BorderStyle</code>", "<code>Fixed3D</code>, <code>FixedSingle</code>, <code>None</code>."],
          ["<code>Label</code>", "<code>Image</code> / <code>ImageAlign</code>", "Yazıyla birlikte resim gösterme ve hizalama."],
          ["<code>Button</code>", "<code>FlatStyle</code>", "<code>Flat</code> (düz), <code>Popup</code> (hover'da kabarır), <code>Standard</code>, <code>System</code>."],
          ["<code>Button</code>", "<code>Text = \"&amp;Print\"</code>", "Alt tuşuna basınca <code>P</code> altı çizilir; <strong>Alt + P</strong> butonu tıklar."],
          ["<code>ToolTip</code>", "<code>SetToolTip(kontrol, metin)</code>", "Herhangi bir kontrole fare üzeri açıklama balonu ekler."]
        ]
      },
      {
        type: "code",
        title: "Kısayol Tuşu (&) ve ToolTip Kurulumu",
        code: `private void Form1_Load(object sender, System.EventArgs e)
{
    button1.Text = "&Print";
    button1.FlatStyle = FlatStyle.Popup;
    label1.BorderStyle = BorderStyle.Fixed3D;
    ToolTip goster = new ToolTip();
    goster.SetToolTip(this.button1, "Yazdirma islemini baslatir");
    goster.SetToolTip(this.textBox1, "Urunun Fiyati");
}`,
        annotations: [
          { lines: [3], title: "Klavye Kısayolu (&)", desc: "Önüne & konulan karakter (P) kısayol olur. Kullanıcı Alt + P bastığında button1_Click çalışır." },
          { lines: [4], title: "FlatStyle.Popup", desc: "Normalde düz görünür; fare üzerine geldiğinde 3 boyutlu kabarır." },
          { lines: [6, 8], title: "ToolTip Nesnesi", desc: "Tek bir ToolTip nesnesi oluşturularak birden fazla kontrole (button1, textBox1) açıklama bağlanabilir." }
        ]
      }
    ]
  },

  {
    id: "secim-gruplama",
    group: "Giriş & Seçim",
    icon: "☑️",
    shortTitle: "8. Check, Radio, Group & Panel",
    title: "CheckBox, RadioButton, GroupBox ve Panel",
    subtitle: "Bağımsız çoklu seçim (ayrı if), alternatif tekli seçim (else if), gruplama ve Dock.",
    eli5Intro:
      "<strong>CheckBox</strong> pizza malzemeleri gibidir (birçok tane seçilir). <strong>RadioButton</strong> hamur tipidir (aynı grupta sadece 1 tane seçilir). <strong>GroupBox</strong> farklı soruları birbirinden ayırır. <strong>Panel</strong> ise kontrolleri çerçeveleyip kenara yaslar (<code>Dock</code>).",
    playgroundId: "choice-controls",
    blocks: [
      {
        type: "table",
        title: "Karşılaştırma Tablosu",
        columns: ["Kontrol", "Seçim Kuralı", "Temel Özellikler", "if Yapısı"],
        rows: [
          ["<code>CheckBox</code>", "Çoklu seçim (bağımsız).", "<code>Checked</code>, <code>CheckAlign</code> (9 <code>ContentAlignment</code>), <code>FlatStyle</code>.", "<strong>Ayrı <code>if</code> blokları</strong> (else if kullanılmaz!)."],
          ["<code>RadioButton</code>", "Aynı grupta tek seçim.", "<code>Checked</code>, <code>Image</code>, <code>BackgroundImage</code>, <code>FlatStyle</code>.", "<strong><code>if / else if / else</code></strong>"],
          ["<code>GroupBox</code>", "Bağımsız RadioButton grupları kurar.", "İçine eklenen kontrolleri sahiplenir.", "Her grup kendi içinde değerlendirilir."],
          ["<code>Panel</code>", "Görsel kapsayıcı / çerçeve.", "<code>Dock</code>: <code>Top</code>, <code>Bottom</code>, <code>Left</code>, <code>Right</code>, <code>Fill</code>, <code>None</code>.", "—"]
        ]
      },
      {
        type: "code",
        title: "Sertifika Maaş (Ayrı if) ve GroupBox Fiyat Hesabı",
        code: `private void btnSertifikaHesapla_Click(object sender, System.EventArgs e)
{
    int katsayi = 100;
    float maas = Convert.ToSingle(textBox1.Text);
    if (checkBox1.Checked == true)
    {
        katsayi += 10;
    }
    if (checkBox2.Checked == true)
    {
        katsayi += 10;
    }
    if (checkBox3.Checked == true)
    {
        katsayi += 10;
    }
    if (checkBox4.Checked == true)
    {
        katsayi += 10;
    }
    float yeniMaas = maas * katsayi / 100;
    textBox2.Text = yeniMaas.ToString();
}

private void btnFiyat_Click(object sender, System.EventArgs e)
{
    int katsayi = 100;
    int kdvOrani = radioButton5.Checked ? 20 : 25;
    if (checkBox1.Checked)
    {
        katsayi -= 20;
    }
    float fiyat;
    if (radioButton1.Checked)
    {
        fiyat = 2000 * (kdvOrani + katsayi) / 100;
    }
    else if (radioButton2.Checked)
    {
        fiyat = 1500 * (kdvOrani + katsayi) / 100;
    }
    else if (radioButton3.Checked)
    {
        fiyat = 2500 * (kdvOrani + katsayi) / 100;
    }
    else
    {
        fiyat = 4000 * (kdvOrani + katsayi) / 100;
    }
    textBox1.Text = fiyat.ToString() + " $";
}`,
        annotations: [
          { lines: [4], title: "float Dönüşümü", desc: "Sınavda float değişken için Convert.ToSingle kullanılır. Gerçek projede float.TryParse daha güvenlidir." },
          { lines: [5, 20], title: "Neden Ayrı if?", desc: "Kişi birden fazla sertifikaya sahip olabilir. else if kullanılsaydı sadece ilk işaretli sertifika eklenirdi." },
          { lines: [28], title: "Ayrı GroupBox İçi RadioButton", desc: "radioButton5 (KDV) ayrı bir GroupBox içinde olduğu için eğitim RadioButton'larından bağımsız seçilir." },
          { lines: [34, 49], title: "if / else if / else Zinciri", desc: "Aynı gruptaki RadioButton'lardan aynı anda sadece biri seçilebildiği için else if doğru tercihtir." }
        ]
      }
    ]
  },

  {
    id: "listbox-ileri",
    group: "Liste, Combo & ListView",
    icon: "📋",
    shortTitle: "9. ListBox & CheckedListBox",
    title: "ListBox (Tam Kapsam) ve CheckedListBox",
    subtitle: "Bölüm 5 + Bölüm 6 (Slayt 1–10): silme, arama, çok sütun, SelectionMode ve WinAmp sürükle-bırak!",
    eli5Intro:
      "<code>ListBox</code> indeksleri <strong>0'dan başlayan</strong> alt alta bir listedir. <code>CheckedListBox</code> ise aynı listeye her satırın başında bir onay kutusu (checkbox) eklenmiş halidir.",
    playgroundId: "listbox-lab",
    blocks: [
      {
        type: "table",
        title: "listBox1.Items Metot ve Özellikleri",
        columns: ["Üye", "Ne Yapar?", "Kritik Not / Tuzak"],
        rows: [
          ["<code>Items.Add(veri)</code>", "Sona 1 eleman ekler.", "Sayıysa <code>ToString()</code> ile eklemek temizdir."],
          ["<code>Items.AddRange(dizi)</code>", "Dizi elemanlarının tamamını ekler.", "Parametre <code>string[]</code> gibi bir dizi olmalıdır."],
          ["<code>Items.Clear()</code>", "Tüm satırları siler.", "Geri alınamaz."],
          ["<code>Items.Count</code>", "Toplam satır sayısı (<code>int</code>).", "1'den sayar; son eleman indeksi <code>Count - 1</code>."],
          ["<code>Items.IndexOf(deger)</code>", "Aranan değerin indeksini döner.", "İlk eleman <code>0</code>; yoksa <strong><code>-1</code></strong>."],
          ["<code>Items.Insert(no, veri)</code> <span class='badge badge-trap'>TUZAK</span>", "Araya eleman ekler.", "<code>Insert(2, x)</code> → <strong>3. satıra</strong> ekler!"],
          ["<code>Items.RemoveAt(no)</code>", "Belirtilen <strong>indeksteki</strong> satırı siler.", "0-tabanlı sayı alır."],
          ["<code>Items.Remove(deger)</code>", "Belirtilen <strong>değeri</strong> arar ve ilk bulduğunu siler.", "Bulamazsa hata vermez. Hepsini silmek için <code>do-while</code> kullan."],
          ["<code>Items.Contains(deger)</code>", "Listede var mı? (<code>bool</code>).", "Varsa <code>true</code>, yoksa <code>false</code>."]
        ]
      },
      {
        type: "table",
        title: "ListBox Görünüm, Arama, Seçim ve Konum Özellikleri (Bölüm 6)",
        columns: ["Üye", "Ne İşe Yarar?", "Önemli Ayrıntı"],
        rows: [
          ["<code>MultiColumn</code>", "Satırlar dolunca yan sütuna geçer.", "Varsayılan <code>false</code>."],
          ["<code>IntegralHeight</code>", "En alttaki satırın yarım kesilmesini önler.", "Varsayılan <code>true</code>; <code>false</code> olursa son satır kesilebilir."],
          ["<code>FindStringExact(metin, bas)</code>", "Başlangıç indeksinden itibaren <strong>tam eşleşme</strong> arar.", "Bulamazsa <code>-1</code>."],
          ["<code>FindString(metin, bas)</code>", "<strong>Kısmi eşleşme</strong> (başlangıç metni) arar.", "<code>\"ADAN\"</code> yazsan da <code>\"ADANA\"</code> satırını bulur!"],
          ["<code>GetSelected(indeks)</code>", "Verilen indeks seçili mi? (<code>bool</code>).", "Seçim yapmak için değil, sorgulamak için."],
          ["<code>SetSelected(indeks, bool)</code>", "İndeksi kodla seçer veya seçimini kaldırır.", "<code>SetSelected(2, true)</code> → 3. satırı seçer."],
          ["<code>SelectedIndex</code>", "Seçili satırın indeksi (yoksa <code>-1</code>).", "Onaylı silmede <code>DialogResult.Yes</code> ile kullanılır."],
          ["<code>Sorted</code>", "Alfabetik sıralama (<code>bool</code>).", "<strong>Sayısal sıralama yapmaz!</strong> Sonradan eklenenler de sıraya girer."],
          ["<code>SelectionMode</code>", "<code>None</code>, <code>One</code> (varsayılan), <code>MultiSimple</code>, <code>MultiExtended</code>", "<code>MultiExtended</code>: Ctrl/Shift ile aralık seçer."],
          ["<code>BorderStyle</code>", "<code>Fixed3D</code>, <code>FixedSingle</code>, <code>None</code>", "Kenarlık stili."],
          ["<code>Text</code> / <code>Top</code> / <code>Left</code>", "Seçili satır metni / üst ve sol mesafe.", "Seçili yoksa <code>Text</code> boş string döner."],
          ["<code>TabIndex</code> / <code>TabStop</code>", "Tab sırası / Tab uğrasın mı?", "<code>TabStop = false</code> ise Tab atlar."],
          ["<code>TopIndex</code>", "Görünür en üstteki satırın indeksi.", "İki ListBox'ı hizalamak için eşitlenir."],
          ["<code>CheckedListBox</code>", "Her satır başında onay kutusu (checkbox).", "ListBox'ın tüm özellik ve metotları geçerlidir."]
        ]
      },
      {
        type: "code",
        title: "Tüm Eşleşmeleri Sil (do-while) & Onaylı Silme (DialogResult)",
        code: `private void btnTumunuSil_Click(object sender, System.EventArgs e)
{
    string sehir = textBox1.Text;
    int ilkSayi;
    int ikinciSayi;
    do
    {
        ilkSayi = listBox1.Items.Count;
        listBox1.Items.Remove(sehir);
        ikinciSayi = listBox1.Items.Count;
    } while (ilkSayi != ikinciSayi);
    MessageBox.Show(this, "Silinecek baska satir kalmadi");
}

private void btnOnayliSil_Click(object sender, System.EventArgs e)
{
    if (listBox1.SelectedIndex == -1)
    {
        return;
    }
    DialogResult secim = MessageBox.Show(
        this,
        "Silmek istediginizden emin misiniz?",
        "Sil",
        MessageBoxButtons.YesNo
    );
    if (secim == DialogResult.Yes)
    {
        listBox1.Items.RemoveAt(listBox1.SelectedIndex);
    }
}`,
        annotations: [
          { lines: [6, 11], title: "do-while ile Hepsini Silme", desc: "Remove(deger) sadece ilk bulduğunu siler. Silmeden önceki ve sonraki Count eşitlenene kadar döngü döner." },
          { lines: [17, 20], title: "Boş Seçim Koruması", desc: "Hiçbir satır seçili değilse SelectedIndex -1 döner; RemoveAt(-1) çökme yaratacağı için erken return yapılır." },
          { lines: [21, 26], title: "MessageBoxButtons.YesNo", desc: "Kullanıcıdan Evet/Hayır onayı alır ve sonucu DialogResult tipinde saklar." },
          { lines: [27, 30], title: "DialogResult.Yes Kontrolü", desc: "Kullanıcı Evet'e tıklarsa seçili indeksteki satır RemoveAt ile silinir." }
        ]
      },
      {
        type: "code",
        title: "WinAmp Tarzı Sürükle-Bırak (MouseDown & MouseUp)",
        code: `private string deger;

private void listBox1_MouseDown(object sender, MouseEventArgs e)
{
    if (e.Button == MouseButtons.Left)
    {
        Point pt = new Point(e.X, e.Y);
        int index = listBox1.IndexFromPoint(pt);
        if (index >= 0)
        {
            deger = listBox1.Items[index].ToString();
        }
    }
}

private void listBox1_MouseUp(object sender, MouseEventArgs e)
{
    Point pt = new Point(e.X, e.Y);
    int index = listBox1.IndexFromPoint(pt);
    if (deger != null && index >= 0)
    {
        listBox1.Items.Remove(deger);
        listBox1.Items.Insert(index, deger);
        deger = null;
    }
}`,
        annotations: [
          { lines: [1], title: "Sınıf Seviyesi Değişken", desc: "MouseDown'da yakalanan satır metnini MouseUp'ta kullanabilmek için metot dışında tanımlanır." },
          { lines: [5], title: "Sol Tık Kontrolü", desc: "Sürükleme işleminin yalnızca farenin sol tuşuyla (MouseButtons.Left) başlamasını sağlar." },
          { lines: [7, 8], title: "IndexFromPoint(pt)", desc: "Farenin tıklandığı (e.X, e.Y) koordinatındaki satırın 0-tabanlı indeksini döndürür; boşluksa -1 döner." },
          { lines: [22, 24], title: "Sil ve Yeni Yere Ekle", desc: "Eski konumundaki satır Remove ile silinip bırakılan indekse Insert ile eklenerek sıralama değiştirilir." }
        ]
      }
    ]
  },

  {
    id: "combobox",
    group: "Liste, Combo & ListView",
    icon: "🔽",
    shortTitle: "10. ComboBox Kontrolü",
    title: "ComboBox Kontrolü (Açılır Liste)",
    subtitle: "DropDownStyle (Simple, DropDown, DropDownList), FindString, MaxDropDownItems, DropDownWidth ve RightToLeft.",
    eli5Intro:
      "<code>ComboBox</code>, tek satırlık bir <code>TextBox</code> ile açılıp kapanan bir <code>ListBox</code>'ın birleşimidir. Yer tasarrufu sağlar; kullanıcı ya listeden seçer ya da <code>DropDownStyle</code> uygunsa kendi yazısını yazar.",
    playgroundId: "combobox-lab",
    blocks: [
      {
        type: "table",
        title: "ComboBox Özellik ve Metotları",
        columns: ["Üye", "Değerler / Davranış", "Kritik Not"],
        rows: [
          ["<code>Text</code>", "Seçili veya kutuda yazan metin.", "Kodla varsayılan yazı atanabilir."],
          ["<code>Items.Add()</code>", "Listeye yeni seçenek ekler.", "ListBox ile aynı mantık; String Collection Editor ile de eklenir."],
          ["<code>SelectedIndex</code>", "Seçili elemanın 0-tabanlı indeksi.", "Seçili yoksa <code>-1</code>."],
          ["<code>SelectedItem</code>", "Seçili elemanın nesne/değer karşılığı.", "Metinle birleştirirken <code>.ToString()</code> kullanılır."],
          ["<code>SelectedIndexChanged</code>", "Seçim her değiştiğinde tetiklenen olay.", "Genellikle özet/filtreleme güncellemelerinde kullanılır."],
          ["<code>FindString(yazi)</code>", "Metinle eşleşen elemanın indeksini bulur.", "Sonuç <code>comboBox1.SelectedIndex</code> içine atanır."],
          ["<code>MaxDropDownItems</code>", "Açılır listede görünen maksimum satır.", "Varsayılan <strong>8</strong>; fazlasında kaydırma çubuğu çıkar."],
          ["<code>DropDownWidth</code>", "Açılır liste kutusunun genişliği (px).", "Kutu dar olsa da liste daha geniş açılabilir."],
          ["<code>RightToLeft</code>", "<code>Yes</code>, <code>Inherit</code>, <code>No</code>", "<code>Yes</code> yapılırsa ok tuşu <strong>sola</strong> geçer."],
          ["<code>ItemHeight</code>", "Liste satır yüksekliği (px).", "Hem satır hem görünüm ferahlığını artırır."]
        ]
      },
      {
        type: "table",
        title: "DropDownStyle — 3 Çalışma Modu",
        columns: ["Değer (ComboBoxStyle)", "Açılır mı?", "Yazı Yazılır mı?", "Kullanım"],
        rows: [
          ["<code>Simple</code>", "<strong>Hayır</strong> (hep açık, oksuz)", "Evet", "Ok tuşları ve yazıyla seçim."],
          ["<code>DropDown</code> <span class='badge badge-default'>Varsayılan</span>", "Evet", "Evet", "Hem seçebilir hem yeni değer yazabilir."],
          ["<code>DropDownList</code>", "Evet", "<strong>Hayır</strong>", "Sadece listedeki seçeneklerden seçime izin verir."]
        ]
      },
      {
        type: "code",
        title: "SelectedIndexChanged, FindString ve Dizi + Modulo (i % 3) Kalıbı",
        code: `private static int i = 0;

public struct StilDeposu
{
    public static ComboBoxStyle[] x = new ComboBoxStyle[3];
}

private void Form1_Load(object sender, System.EventArgs e)
{
    StilDeposu.x[0] = ComboBoxStyle.DropDown;
    StilDeposu.x[1] = ComboBoxStyle.DropDownList;
    StilDeposu.x[2] = ComboBoxStyle.Simple;
    comboBox1.MaxDropDownItems = 5;
    comboBox1.DropDownWidth = 360;
    comboBox1.RightToLeft = RightToLeft.No;
}

private void btnStilDegistir_Click(object sender, System.EventArgs e)
{
    comboBox1.DropDownStyle = StilDeposu.x[i % 3];
    i++;
}

private void comboBox1_SelectedIndexChanged(object sender, System.EventArgs e)
{
    int secilenNo = comboBox1.SelectedIndex;
    object secilenEleman = comboBox1.SelectedItem;
    MessageBox.Show("Eleman: " + secilenEleman.ToString() + " Indeks: " + secilenNo.ToString());
}

private void btnBul_Click(object sender, System.EventArgs e)
{
    int sec = comboBox1.FindString(textBox1.Text);
    comboBox1.SelectedIndex = sec;
}`,
        annotations: [
          { lines: [1, 6], title: "struct ve static Dizi", desc: "Slayttaki teknik kalıp: 3 ComboBoxStyle değerini diziye koyup butonla sırayla dönmek için kullanılır." },
          { lines: [13, 15], title: "Görünüm Ayarları", desc: "Açılır pencere en fazla 5 satır gösterir, 360 px genişliğinde açılır ve ok sağda durur." },
          { lines: [20, 21], title: "i % 3 (Mod Alma) Döngüsü", desc: "Her tıklamada indeks 0, 1, 2, 0, 1, 2 şeklinde sonsuz döngüde ilerler." },
          { lines: [26, 28], title: "SelectedIndex & SelectedItem", desc: "SelectedIndex 0-tabanlı sırayı, SelectedItem ise o sıradaki değeri verir." },
          { lines: [33, 34], title: "FindString ile Seçim", desc: "textBox1 içindeki yazı listede aranır; bulunan indeks SelectedIndex'e verilerek aktif edilir." }
        ]
      }
    ]
  },

  {
    id: "imagelist-listview",
    group: "Liste, Combo & ListView",
    icon: "🗂️",
    shortTitle: "11. ImageList & ListView",
    title: "ImageList ve ListView (GridLines Dahil)",
    subtitle: "Windows Gezgini görünümü: LargeIcon, SmallIcon, List, Details, SubItems, CheckBoxes ve GridLines.",
    eli5Intro:
      "<strong>ImageList</strong> çalışma anında görünmeyen bir <strong>resim deposudur</strong>. <strong>ListView</strong> ise Windows'taki <em>Bilgisayarım</em> penceresi gibidir: aynı veriyi büyük simge, küçük simge, liste veya sütunlu tablo (<code>Details</code>) olarak gösterebilir!",
    playgroundId: "listview-lab",
    blocks: [
      {
        type: "table",
        title: "ImageList & ListView Özellik ve Metotları",
        columns: ["Kontrol / Üye", "Ne Yapar?", "Kritik Not / Tuzak"],
        rows: [
          ["<code>imageList1.Images</code>", "Resimleri depolar (0-tabanlı <code>ImageIndex</code>).", "Çalışma anında formda <strong>görünmez</strong>."],
          ["<code>listView1.LargeImageList</code>", "<code>View = LargeIcon</code> için resim kaynağı.", "Genellikle 48x48 / büyük ikonlu <code>imageList1</code> bağlanır."],
          ["<code>listView1.SmallImageList</code>", "<code>SmallIcon</code>, <code>List</code>, <code>Details</code> resim kaynağı.", "Genellikle 16x16 küçük ikonlu <code>imageList2</code> bağlanır."],
          ["<code>listView1.View</code>", "<code>LargeIcon</code>, <code>SmallIcon</code>, <code>List</code>, <code>Details</code>", "Sütunlu rapor tablosu için <strong><code>Details</code></strong> şart!"],
          ["<code>listView1.Columns.Add()</code>", "Tablo modunda sütun başlığı ekler.", "Properties → Columns (ColumnHeader Collection Editor) veya kodla."],
          ["<code>listView1.Items.Add(metin)</code>", "Ana (1.) sütuna yeni satır ekler.", "Eklenen satırı yakalamak için dönüş değerini tutabilirsin."],
          ["<code>listView1.Items[i].SubItems.Add()</code> <span class='badge badge-trap'>TUZAK</span>", "2., 3., 4. sütunlara veri ekler.", "Slayt <code>Items[0]</code> örneğini gösterir; çoklu eklemede son satır için <code>Items.Count - 1</code> kullan!"],
          ["<code>listView1.Clear()</code> <span class='badge badge-trap'>TUZAK</span>", "Hem satırları <strong>hem sütun başlıklarını</strong> siler!", "Sadece satırları silmek için <strong><code>listView1.Items.Clear()</code></strong> kullan."],
          ["<code>listView1.Items.RemoveAt(no)</code>", "Belirtilen indeksteki satırı siler.", "<code>RemoveAt(0)</code> ilk satırı siler."],
          ["<code>listView1.CheckBoxes</code>", "Her satırın başına checkbox ekler.", "<code>true</code> / <code>false</code>."],
          ["<code>listView1.GridLines</code> <span class='badge badge-new'>KAPSAM SONU</span>", "Details görünümünde ızgara çizgilerini gösterir.", "<code>listView1.GridLines = true;</code>"]
        ]
      },
      {
        type: "code",
        title: "5 Sütunlu ListView Satır Ekleme, CheckBoxes ve GridLines",
        code: `private void Form1_Load(object sender, System.EventArgs e)
{
    listView1.View = View.Details;
    listView1.CheckBoxes = true;
    listView1.GridLines = true;
    listView1.Columns.Add("EGITIM ADI", 110);
    listView1.Columns.Add("EGITIM KURUMU", 150);
    listView1.Columns.Add("EGITMEN ADI", 120);
    listView1.Columns.Add("KURS SURESI", 90);
    listView1.Columns.Add("BASLANGIC", 95);
}

private void button1_Click(object sender, System.EventArgs e)
{
    ListViewItem satir = new ListViewItem(comboBox1.Text);
    satir.SubItems.Add(textBox2.Text);
    satir.SubItems.Add(textBox3.Text);
    satir.SubItems.Add(textBox4.Text);
    satir.SubItems.Add(textBox5.Text);
    listView1.Items.Add(satir);
}

private void button2_Click(object sender, System.EventArgs e)
{
    if (listView1.Items.Count > 0)
    {
        listView1.Items.RemoveAt(0);
    }
}`,
        annotations: [
          { lines: [3], title: "View = View.Details", desc: "Sütun başlıklarının ve alt sütunların (SubItems) görünmesi için mutlaka Details modu seçilmelidir." },
          { lines: [4, 5], title: "CheckBoxes & GridLines", desc: "CheckBoxes satır başına onay kutusu, GridLines ise hücreleri ayıran tablo çizgilerini ekler." },
          { lines: [6, 10], title: "Columns.Add(baslik, genislik)", desc: "5 sütun başlığı ve genişlikleri kodla oluşturulur. Tasarım anında Columns penceresinden de yapılabilir." },
          { lines: [15, 20], title: "Güvenli Çoklu Satır Ekleme", desc: "Slaytta tek satır için Items[0].SubItems.Add kullanılır; ancak yeni satırların hep 0. satıra eklenmemesi için ListViewItem nesnesi üretip eklemek en temiz yoldur." },
          { lines: [25, 28], title: "RemoveAt(0) Koruması", desc: "Liste boşken RemoveAt(0) hata vereceği için önce Count > 0 kontrolü yapılır." }
        ]
      }
    ]
  },

  {
    id: "sinav-tuzaklari",
    group: "Sınav & Pratik",
    icon: "🚨",
    shortTitle: "12. 15 Sınav Tuzağı",
    title: "15 Altın Sınav Tuzağı & Karşılaştırma",
    subtitle: "Vize/finalde en sık karıştırılan tüm kavramlar yan yana.",
    eli5Intro:
      "Sınava girmeden önce bu 15 kartı hızlıca tara. Her kart, öğrencilerin en çok puan kaybettiği iki benzer kavramın kesin farkını tek cümlede özetler.",
    blocks: [
      {
        type: "vs",
        items: [
          { title: "Form1.ActiveForm vs this", aLabel: "Form1.ActiveForm", aText: "<code>Form_Load</code> içinde <strong>HATA verir</strong>; form henüz aktif değildir.", bLabel: "this", bText: "<code>Load</code>, <code>Activated</code>, <code>Click</code> dahil her yerde güvenli çalışır.", summary: "Her zaman <code>this</code> tercih et." },
          { title: "ReadOnly = true vs Enabled = false", aLabel: "ReadOnly = true", aText: "Klavyeden yazılamaz ama tıklanır, kopyalanır, kodla değer atanır.", bLabel: "Enabled = false", bText: "Tamamen kilitlenir, gri görünür, tıklanamaz ve olay çalışmaz.", summary: "Kopyalatacaksan ReadOnly; tamamen kilitleyeceksen Enabled." },
          { title: "Hide() vs Close() vs Dispose()", aLabel: "Hide() / Close()", aText: "<code>Hide()</code> RAM'de kalır; <code>Close()</code> formu kapatıp bellekten siler.", bLabel: "Dispose()", bText: "Kontrolü kalıcı yok eder; <code>Show()</code> ile bir daha geri gelmez.", summary: "Gizle ≠ Kapat ≠ Kalıcı Yok Et." },
          { title: "Show() vs ShowDialog()", aLabel: "Show()", aText: "Normal açar; arkadaki forma tıklanabilir.", bLabel: "ShowDialog()", bText: "Modal açar; kapanmadan diğer forma geçilemez.", summary: "Zorunlu onay/giriş formu = ShowDialog()." },
          { title: "Focus() Nerede Çalışmaz?", aLabel: "Form_Load içinde", aText: "<code>textBox1.Focus()</code> çalışmaz (form henüz çizilmedi).", bLabel: "SelectAll() öncesi", aIsBad: true, bText: "Odak butondayken <code>SelectAll()</code> öncesi önce <code>Focus()</code> gerekir.", summary: "Load'da Focus yok, SelectAll'dan önce var." },
          { title: "ScrollBars Şartı", aLabel: "Multiline = false", aText: "Kaydırma çubuğu ayarlasan da görünmez.", bLabel: "Multiline = true", bText: "Önce çok satırlı modu açınca çubuk aktif olur.", summary: "ScrollBars → Multiline = true şart." },
          { title: "MaxLength = 0 & Kodla Atama", aLabel: "MaxLength = 0", aText: "0 karakter değil, <strong>sınırsız</strong> demektir.", bLabel: "Kodla atama", bText: "<code>MaxLength = 6</code> iken kodla uzun metin atanabilir.", summary: "MaxLength sadece klavyeyi kısıtlar." },
          { title: "MinimizeBox + MaximizeBox", aLabel: "Sadece biri false", aText: "Düğme görünür ama pasif (soluk) olur.", bLabel: "İkisi birden false", bText: "İki düğme de tamamen kaybolur; sadece X kalır.", summary: "İkisi false = ikisi gizli." },
          { title: "float Dönüşümü", aLabel: "Convert.ToDouble()", aText: "<code>float</code> değişkene atarken derleme hatası verir.", bLabel: "Convert.ToSingle()", bText: "C#'ta <code>float</code> için doğru metot <code>ToSingle</code>'dır.", summary: "int→ToInt32, float→ToSingle, double→ToDouble." },
          { title: "CheckBox vs RadioButton if Yapısı", aLabel: "CheckBox", aText: "Bağımsız çoklu seçim → <strong>ayrı <code>if</code></strong> blokları.", bLabel: "RadioButton", bText: "Tekli alternatif seçim → <strong><code>if / else if / else</code></strong>.", summary: "CheckBox'a else if yazarsan sadece ilkini sayar!" },
          { title: "ListBox: Insert(2, x) ve Count", aLabel: "Items.Count", aText: "1'den sayar; 4 satır varsa <code>4</code> döner.", bLabel: "Items.Insert(2, x)", bText: "0-tabanlıdır; 2. indeks <strong>3. satırdır</strong>.", summary: "İndeksler 0'dan başlar, Count 1'den!" },
          { title: "Remove() vs RemoveAt()", aLabel: "Items.Remove(deger)", aText: "Metin değerini arar, sadece <strong>ilk bulduğunu</strong> siler.", bLabel: "Items.RemoveAt(no)", bText: "0-tabanlı indeks numarasındaki satırı siler.", summary: "Tüm eşleşmeleri silmek için do-while + Count." },
          { title: "FindString vs FindStringExact", aLabel: "FindString(\"ADAN\", 4)", aText: "Kısmi eşleşme yapar; \"ADANA\" satırını da bulur.", bLabel: "FindStringExact(\"ADAN\", 4)", bText: "Sadece <strong>birebir aynı</strong> metni bulur (yoksa -1).", summary: "Kısmi arama = FindString; tam arama = FindStringExact." },
          { title: "ComboBox DropDown vs DropDownList", aLabel: "DropDown", aText: "Açılır ve kullanıcı yeni metin yazabilir (varsayılan).", bLabel: "DropDownList", bText: "Açılır ama klavyeden yeni metin yazılamaz.", summary: "Sadece liste seçimi için DropDownList." },
          { title: "ListView.Clear() vs Items.Clear()", aLabel: "listView1.Clear()", aText: "Hem satırları <strong>hem sütun başlıklarını</strong> siler!", bLabel: "listView1.Items.Clear()", bText: "Sütun başlıklarını korur, sadece satırları siler.", summary: "Tablo yapısını korumak için Items.Clear()." }
        ]
      }
    ]
  }
];
