window.COURSE_PRACTICE = {
  cheatSheet: {
    categories: ["Tümü", "Form & MDI", "Yardımcılar", "TextBox", "Temel & Seçim", "ListBox", "ComboBox", "ListView"],
    cards: [
      {
        title: "Form Özellikleri & Metotları",
        category: "Form & MDI",
        items: [
          ["this.Text", "Başlık yazısı (ActiveForm Load'da patlar)", "this.Text = \"Ana Form\";"],
          ["AcceptButton / CancelButton", "Enter ve Esc kısayol butonları", "this.AcceptButton = button2;"],
          ["AllowDrop / AutoScroll", "Sürükle-bırak izni / otomatik kaydırma", "this.AutoScroll = true;"],
          ["ShowInTaskbar / TopMost", "Görev çubuğu / hep en üstte kal", "this.TopMost = true;"],
          ["MaximizeBox / MinimizeBox", "İkisi birden false → ikisi de gizlenir", "this.MaximizeBox = false;"],
          ["ControlBox", "3 tuşun tamamını (_, □, X) gizler", "this.ControlBox = false;"],
          ["Opacity", "Saydamlık (0 ile 1 arası)", "this.Opacity = 0.8;"],
          ["StartPosition", "CenterScreen, Manual, CenterParent...", "this.StartPosition = FormStartPosition.CenterScreen;"],
          ["WindowState", "Normal, Maximized, Minimized", "this.WindowState = FormWindowState.Maximized;"],
          ["FormBorderStyle", "Sizable, Fixed3D/Single/Dialog, ToolWindow, None", "this.FormBorderStyle = FormBorderStyle.None;"],
          ["ActiveControl / KeyPreview", "Odaktaki kontrol / önce Form duyar", "this.KeyPreview = true;"],
          ["Controls.Add(yeni)", "Kodla kontrol ekler", "this.Controls.Add(new Button());"],
          ["Show() / ShowDialog()", "Normal / modal pencere açma", "yeni.ShowDialog();"],
          ["Hide() / Close()", "RAM'de gizler / kapatıp siler", "this.Hide();"],
          ["IsMdiContainer / MdiParent", "Ana ve yavru MDI formu bağlar", "yeni.MdiParent = this;"]
        ]
      },
      {
        title: "LinkLabel, HelpProvider, ErrorProvider",
        category: "Yardımcılar",
        items: [
          ["LinkColor / VisitedLinkColor", "Normal ve tıklanmış link rengi", "linkLabel1.LinkColor = Color.Aqua;"],
          ["Links.Add(bas, adet, url)", "Belirli harf aralığını link yapar", "linkLabel1.Links.Add(0, 8, \"http://prestigeturk.com\");"],
          ["LinkClicked + Process.Start", "Linki varsayılan tarayıcıda açar", "System.Diagnostics.Process.Start(e.Link.LinkData.ToString());"],
          ["helpProvider1.SetHelpString", "F1 tuşunda çıkan yardım balonu", "helpProvider1.SetHelpString(textBox1, \"Fiyat\");"],
          ["errorProvider1.SetError", "Sağda yanıp sönen kırmızı uyarı (!)", "errorProvider1.SetError(textBox1, \"Bos gecilemez\");"]
        ]
      },
      {
        title: "TextBox Dönüşüm & Özellikleri",
        category: "TextBox",
        items: [
          ["Sayı → TextBox", "Sayısal veriyi metne çevirir", "textBox1.Text = sonuc.ToString();"],
          ["Convert.ToInt32 / TryParse", "Tam sayı dönüşümü (TryParse güvenli)", "int.TryParse(txtSayi.Text, out sayi);"],
          ["Convert.ToSingle", "float için doğru dönüşüm (ToDouble hata!)", "float f = Convert.ToSingle(textBox1.Text);"],
          ["Convert.ToDouble / ToDateTime", "double ve tarih dönüşümleri", "DateTime t = Convert.ToDateTime(textBox1.Text);"],
          ["CharacterCasing", "Normal, Upper, Lower (Caps Lock etkisiz)", "textBox1.CharacterCasing = CharacterCasing.Upper;"],
          ["PasswordChar", "char tipinde tek tırnak maskeleme", "textBox1.PasswordChar = '*';"],
          ["TextAlign", "Left, Center, Right yatay hizalama", "textBox1.TextAlign = HorizontalAlignment.Center;"],
          ["ReadOnly vs Enabled", "ReadOnly kopyalanır / Enabled=false kilitli", "textBox1.ReadOnly = true;"],
          ["Multiline + ScrollBars", "Çubuk için Multiline=true şart", "textBox1.ScrollBars = ScrollBars.Vertical;"],
          ["MaxLength", "0 = sınırsız (sadece klavye kısıtı)", "textBox1.MaxLength = 0;"],
          ["Location / Size / Font", "Point, Size ve Font kurulumu", "textBox1.Font = new Font(\"Arial\", 20);"],
          ["TextLength / CanFocus / Focused", "Uzunluk ve odak sorgulama", "if (textBox2.CanFocus) textBox2.Focus();"],
          ["SelectedText / Start / Length", "Seçim metni ve aralığı", "textBox1.SelectionStart = 0;"]
        ]
      },
      {
        title: "TextBox Metotları",
        category: "TextBox",
        items: [
          ["Focus()", "İmleci taşır (Form_Load'da çalışmaz)", "textBox2.Focus();"],
          ["Cut() / Copy() / Paste()", "Panoya kes / kopyala / silmeden yapıştır", "textBox1.Copy();"],
          ["CanUndo / Undo() / ClearUndo()", "Güvenli geri alma akışı", "if (textBox1.CanUndo) textBox1.Undo();"],
          ["AppendText(metin)", "Silmeden sona ekler", "textBox1.AppendText(\" C#\");"],
          ["Clear() / ResetText()", "Kutuyu boşaltır", "textBox1.Clear();"],
          ["SelectAll() / Select(bas, len)", "Tümünü veya aralığı seçer", "textBox1.SelectAll();"],
          ["SetBounds(x, y, w, h)", "Left, Top, Width, Height tek satır", "textBox1.SetBounds(0, 0, 100, 200);"],
          ["Update() / Hide() / Show()", "Yenileme ve gizleme (RAM'de kalır)", "textBox1.Hide();"],
          ["Dispose()", "Kalıcı siler (Show ile dönmez!)", "textBox1.Dispose();"]
        ]
      },
      {
        title: "Label, Button, ToolTip & Seçim",
        category: "Temel & Seçim",
        items: [
          ["Label", "FlatStyle, BorderStyle, Back/ForeColor, Image", "label1.BorderStyle = BorderStyle.Fixed3D;"],
          ["Button.FlatStyle", "Flat, Popup, Standard, System", "button1.FlatStyle = FlatStyle.Popup;"],
          ["Button & Kısayol", "&Print → Alt + P butonu tıklar", "button1.Text = \"&Print\";"],
          ["ToolTip", "Tüm kontrollere açıklama balonu", "goster.SetToolTip(this.button1, \"Yazdir\");"],
          ["CheckBox", "Çoklu seçim: ayrı if blokları kullan", "if (checkBox1.Checked) katsayi += 10;"],
          ["CheckAlign", "9 ContentAlignment konumu", "checkBox1.CheckAlign = ContentAlignment.MiddleRight;"],
          ["RadioButton", "Tekli seçim: if / else if / else", "if (radioButton1.Checked) fiyat = 2000;"],
          ["GroupBox", "Bağımsız RadioButton grupları", "groupBox1.Text = \"KDV Orani\";"],
          ["Panel.Dock", "Top, Bottom, Left, Right, Fill, None", "panel1.Dock = DockStyle.Bottom;"]
        ]
      },
      {
        title: "ListBox & CheckedListBox",
        category: "ListBox",
        items: [
          ["Items.Add / AddRange", "Tek eleman / dizi ekleme", "listBox1.Items.AddRange(dizi);"],
          ["Items.Insert(no, deger)", "0-tabanlı araya ekler (2 = 3. satır)", "listBox1.Items.Insert(2, \"SALMAN\");"],
          ["Items.RemoveAt(no)", "İndekse göre satır siler", "listBox1.Items.RemoveAt(2);"],
          ["Items.Remove(deger)", "İlk eşleşeni siler (tümü: do-while)", "listBox1.Items.Remove(\"ADANA\");"],
          ["Items.Clear() / Count", "Hepsini sil / toplam satır (1'den)", "int n = listBox1.Items.Count;"],
          ["Items.Contains / IndexOf", "Var mı (bool) / indeks (yoksa -1)", "int i = listBox1.Items.IndexOf(bul);"],
          ["FindString / FindStringExact", "Kısmi / tam arama (başlangıç indeksli)", "listBox1.FindString(\"ADAN\", 4);"],
          ["GetSelected / SetSelected", "Seçili mi sorgula / kodla seç", "listBox1.SetSelected(2, true);"],
          ["SelectedIndex + YesNo", "Onaylı silme (DialogResult.Yes)", "if (secim == DialogResult.Yes) listBox1.Items.RemoveAt(i);"],
          ["MultiColumn / IntegralHeight", "Çok sütun / alt satır kesme ayarı", "listBox1.MultiColumn = true;"],
          ["Sorted / SelectionMode", "Alfabetik / None, One, MultiSimple, MultiExtended", "listBox1.SelectionMode = SelectionMode.MultiExtended;"],
          ["TopIndex / BorderStyle", "Üstteki görünür satır / çerçeve", "listBox1.TopIndex = 0;"],
          ["IndexFromPoint(pt)", "MouseDown/Up sürükle-bırak satır bulma", "int i = listBox1.IndexFromPoint(new Point(e.X, e.Y));"],
          ["CheckedListBox", "Her satır başında checkbox olan ListBox", "checkedListBox1.Items.Add(\"ANKARA\");"]
        ]
      },
      {
        title: "ComboBox",
        category: "ComboBox",
        items: [
          ["Text / Items.Add", "Görünen yazı ve seçenek ekleme", "comboBox1.Items.Add(\"KADIKOY\");"],
          ["SelectedIndex / SelectedItem", "0-tabanlı sıra / seçili değer", "int i = comboBox1.SelectedIndex;"],
          ["SelectedIndexChanged", "Seçim değiştiğinde çalışan olay", "object el = comboBox1.SelectedItem;"],
          ["FindString(yazi)", "Yazıyı bulup indeksini seçer", "comboBox1.SelectedIndex = comboBox1.FindString(textBox1.Text);"],
          ["DropDownStyle", "Simple, DropDown, DropDownList", "comboBox1.DropDownStyle = ComboBoxStyle.DropDownList;"],
          ["MaxDropDownItems", "Açılınca maks satır (varsayılan 8)", "comboBox1.MaxDropDownItems = 5;"],
          ["DropDownWidth", "Açılır listenin genişliği (px)", "comboBox1.DropDownWidth = 500;"],
          ["RightToLeft", "Yes → ok sola geçer (Yes, Inherit, No)", "comboBox1.RightToLeft = RightToLeft.Yes;"],
          ["ItemHeight", "Satır yüksekliği (px)", "comboBox1.ItemHeight = 25;"]
        ]
      },
      {
        title: "ImageList & ListView (GridLines Dahil)",
        category: "ListView",
        items: [
          ["imageList1.Images", "Çalışma anında görünmez resim deposu", "ImageIndex = 0"],
          ["LargeImageList / SmallImageList", "LargeIcon / küçük görünümler için ikonlar", "listView1.SmallImageList = imageList2;"],
          ["View", "LargeIcon, SmallIcon, List, Details", "listView1.View = View.Details;"],
          ["Columns.Add(ad, genislik)", "Details görünümünde sütun başlığı", "listView1.Columns.Add(\"EGITIM\", 120);"],
          ["Items.Add + SubItems.Add", "1. sütun + yan sütun verileri", "listView1.Items[0].SubItems.Add(textBox2.Text);"],
          ["Clear() vs Items.Clear()", "Clear sütunları da siler; Items.Clear korur", "listView1.Items.Clear();"],
          ["Items.RemoveAt(no)", "İndekse göre satır siler", "listView1.Items.RemoveAt(0);"],
          ["CheckBoxes", "Her satır başında onay kutusu", "listView1.CheckBoxes = true;"],
          ["GridLines", "Details tablosunda ızgara çizgileri", "listView1.GridLines = true;"]
        ]
      }
    ],
    traps: [
      "Form1.ActiveForm Form_Load içinde hata verir → her zaman this kullan.",
      "ReadOnly=true tıklanır ve kopyalanır; Enabled=false tamamen kilitler.",
      "Hide() RAM'de saklar; Close() formu kapatır; Dispose() kontrolü kalıcı siler.",
      "ShowDialog() modal açar; kapanmadan diğer forma tıklanamaz.",
      "Focus() Form_Load içinde çalışmaz; SelectAll() öncesi Focus() gerekir.",
      "ScrollBars görünmesi için Multiline=true zorunludur.",
      "MaxLength=0 karakter sınırını kaldırır; kodla atamayı engellemez.",
      "MinimizeBox ve MaximizeBox ikisi birden false ise ikisi de gizlenir.",
      "float dönüşümü Convert.ToSingle() ile yapılır (ToDouble hata verir).",
      "CheckBox için ayrı if; RadioButton için if / else if / else kullanılır.",
      "ListBox Insert(2, x) 3. satıra ekler (0-tabanlı indeks).",
      "ListBox Remove(x) sadece ilk eşleşeni siler; tümü için do-while gerekir.",
      "FindString kısmi eşleşme yapar; FindStringExact tam eşleşme arar.",
      "ComboBox DropDownList modunda klavyeden yazı girilemez.",
      "listView1.Clear() sütunları da siler; sadece satırlar için Items.Clear()."
    ]
  },

  quiz: [
    {
      topic: "Form & MDI",
      q: "Form1_Load olayında formun başlığını değiştirmek için hangi kod hatasız çalışır?",
      options: ["Form1.ActiveForm.Text = \"Deneme\";", "this.Text = \"Deneme\";", "Form1.Text = \"Deneme\";", "ActiveControl.Text = \"Deneme\";"],
      answerIndex: 1,
      explanation: "Form_Load sırasında form henüz aktif sayılmadığı için ActiveForm hata verir; this her yerde güvenlidir.",
      relatedSectionId: "genel-bakis"
    },
    {
      topic: "Form & MDI",
      q: "Bir formda hem MaximizeBox = false hem MinimizeBox = false yapılırsa ne olur?",
      options: ["Sadece Kapat (X) gizlenir.", "İki tuş da pasif olarak görünür.", "İki tuş da tamamen gizlenir, sadece X kalır.", "Derleme hatası oluşur."],
      answerIndex: 2,
      explanation: "İkisinden biri false olursa soluklaşır; ikisi birden false olunca tamamen kaybolur.",
      relatedSectionId: "form-ozellikleri"
    },
    {
      topic: "Form & MDI",
      q: "İmleç TextBox içinde olsa bile tuş vuruşunu önce Form'un yakalaması için hangi özellik true yapılır?",
      options: ["this.TopMost = true;", "this.AllowDrop = true;", "this.KeyPreview = true;", "this.AutoScroll = true;"],
      answerIndex: 2,
      explanation: "KeyPreview = true yapıldığında klavye olaylarından ilk olarak Form haberdar olur.",
      relatedSectionId: "form-ozellikleri"
    },
    {
      topic: "Form & MDI",
      q: "Hangi FormBorderStyle seçeneğinde başlık çubuğu ve düğmeler tamamen kaybolur, form taşınamaz?",
      options: ["FixedDialog", "FixedToolWindow", "SizableToolWindow", "None"],
      answerIndex: 3,
      explanation: "FormBorderStyle.None başlıksız, çerçevesiz, taşınamaz ve boyutlandırılamaz pencere üretir.",
      relatedSectionId: "form-ozellikleri"
    },
    {
      topic: "Form & MDI",
      q: "Form2'yi kapatmadan arkadaki Form1 ile işlem yapılamamasını sağlayan metot hangisidir?",
      options: ["yeni.Show();", "yeni.ShowDialog();", "yeni.Hide();", "yeni.MdiParent = this;"],
      answerIndex: 1,
      explanation: "ShowDialog() formu modal olarak açar.",
      relatedSectionId: "form-metotlari-mdi"
    },
    {
      topic: "Form & MDI",
      q: "MDI ana form ve yavru form bağlantısı hangi iki satırla kurulur?",
      options: ["IsMdiContainer = true ve yeni.MdiParent = this;", "AllowDrop = true ve yeni.Owner = this;", "TopMost = true ve yeni.Parent = this;", "Dock = DockStyle.Fill ve yeni.ShowDialog();"],
      answerIndex: 0,
      explanation: "Ana form IsMdiContainer = true; yavru form yeni.MdiParent = this; olarak ayarlanır.",
      relatedSectionId: "form-metotlari-mdi"
    },
    {
      topic: "Yardımcılar",
      q: "LinkLabel'da tıklanan URL'yi varsayılan tarayıcıda açmak için LinkClicked içinde ne yazılır?",
      options: ["linkLabel1.Links.Open();", "System.Diagnostics.Process.Start(e.Link.LinkData.ToString());", "MessageBox.Show(linkLabel1.Text);", "helpProvider1.SetHelpString(linkLabel1, \"\");"],
      answerIndex: 1,
      explanation: "LinkData içinde tutulan adres Process.Start ile tarayıcıda açılır.",
      relatedSectionId: "yardimci-kontroller"
    },
    {
      topic: "TextBox",
      q: "TextBox'taki metni float tipinde bir değişkene aktarırken hangisi doğrudur?",
      options: ["Convert.ToFloat(textBox1.Text)", "Convert.ToDouble(textBox1.Text)", "Convert.ToSingle(textBox1.Text)", "Convert.ToInt32(textBox1.Text)"],
      answerIndex: 2,
      explanation: "C#'ta float veri tipinin Convert karşılığı ToSingle()'dır.",
      relatedSectionId: "textbox-ozellikleri"
    },
    {
      topic: "TextBox",
      q: "textBox1.ReadOnly = true ile textBox1.Enabled = false arasındaki fark nedir?",
      options: ["İkisi de aynı işi yapar.", "ReadOnly iken tıklanıp kopyalanır; Enabled=false tamamen kilitler.", "ReadOnly kutuyu gizler.", "Enabled=false klavyeden yazıya izin verir."],
      answerIndex: 1,
      explanation: "ReadOnly sadece klavye girişini engeller; Enabled=false tüm etkileşimi kapatır.",
      relatedSectionId: "textbox-ozellikleri"
    },
    {
      topic: "TextBox",
      q: "TextBox'ta ScrollBars özelliğinin çalışması için hangi özelliğin true olması şarttır?",
      options: ["AutoSize", "ReadOnly", "Multiline", "TabStop"],
      answerIndex: 2,
      explanation: "Tek satırlı TextBox'ta kaydırma çubuğu görünmez; Multiline = true olmalıdır.",
      relatedSectionId: "textbox-ozellikleri"
    },
    {
      topic: "TextBox",
      q: "textBox1.MaxLength = 0; ne anlama gelir?",
      options: ["Hiç karakter girilemez.", "Karakter sınırı kaldırılır (sınırsız).", "Sadece rakam girilir.", "Metin temizlenir."],
      answerIndex: 1,
      explanation: "0 değeri maksimum karakter kısıtlamasını kaldırır.",
      relatedSectionId: "textbox-ozellikleri"
    },
    {
      topic: "TextBox",
      q: "Bir kontrolü kalıcı olarak silen ve Show() ile geri getirilemeyen metot hangisidir?",
      options: ["Hide()", "Clear()", "ResetText()", "Dispose()"],
      answerIndex: 3,
      explanation: "Dispose() nesneyi kalıcı olarak yok eder.",
      relatedSectionId: "textbox-metotlari"
    },
    {
      topic: "Temel & Seçim",
      q: "button1.Text = \"&Print\"; yapıldığında ne olur?",
      options: ["Düğmede sadece &Print görünür.", "Alt + P tuşları butonu tıklar.", "Esc tuşu butonu tıklar.", "ToolTip açılır."],
      answerIndex: 1,
      explanation: "& işaretinin sağındaki P harfi Alt kısayolu olur.",
      relatedSectionId: "label-button-tooltip"
    },
    {
      topic: "Temel & Seçim",
      q: "Birbirinden bağımsız 4 CheckBox'tan seçili olanların her biri için maaşa %10 eklerken ne kullanılır?",
      options: ["Tek bir if / else if / else", "4 ayrı if bloğu", "switch-case", "while döngüsü"],
      answerIndex: 1,
      explanation: "CheckBox'lar bağımsızdır; else if kullanılırsa yalnızca ilk işaretli olan işlenir.",
      relatedSectionId: "secim-gruplama"
    },
    {
      topic: "ListBox",
      q: "Aşağıdaki kod çalıştığında \"SALMAN\" kaçıncı satıra eklenir?",
      code: `listBox1.Items.Add("OSMAN");
listBox1.Items.Add("ZEKI");
listBox1.Items.Add("METIN");
listBox1.Items.Insert(2, "SALMAN");`,
      options: ["1. satıra", "2. satıra", "3. satıra", "4. satıra"],
      answerIndex: 2,
      explanation: "0-tabanlı indekslerde 2 numaralı indeks 3. satıra karşılık gelir.",
      relatedSectionId: "listbox-ileri"
    },
    {
      topic: "ListBox",
      q: "ListBox'ta aynı metinden birden fazla varsa listBox1.Items.Remove(\"ADANA\"); ne yapar?",
      options: ["Tüm ADANA satırlarını siler.", "Sadece ilk bulduğu ADANA satırını siler.", "Son ADANA satırını siler.", "Hata verir."],
      answerIndex: 1,
      explanation: "Remove sadece ilk eşleşeni siler. Hepsini silmek için Count karşılaştırmalı do-while döngüsü gerekir.",
      relatedSectionId: "listbox-ileri"
    },
    {
      topic: "ListBox",
      q: "ListBox'ta \"ADAN\" aratıldığında \"ADANA\" satırını bulabilen metot hangisidir?",
      options: ["FindStringExact(\"ADAN\", 4)", "FindString(\"ADAN\", 4)", "Items.IndexOf(\"ADAN\")", "Items.Contains(\"ADAN\")"],
      answerIndex: 1,
      explanation: "FindString kısmi eşleşme (başlangıç metni) ararken FindStringExact tam eşleşme ister.",
      relatedSectionId: "listbox-ileri"
    },
    {
      topic: "ListBox",
      q: "Ctrl ve Shift tuşlarıyla çoklu aralık seçimi sağlayan ListBox.SelectionMode değeri hangisidir?",
      options: ["SelectionMode.None", "SelectionMode.One", "SelectionMode.MultiSimple", "SelectionMode.MultiExtended"],
      answerIndex: 3,
      explanation: "MultiExtended Ctrl ve Shift ile çoklu/aralık seçimini açar.",
      relatedSectionId: "listbox-ileri"
    },
    {
      topic: "ComboBox",
      q: "Kullanıcının açılır listeden seçim yapabilmesini ama klavyeden yazı yazamamasını sağlayan DropDownStyle hangisidir?",
      options: ["ComboBoxStyle.Simple", "ComboBoxStyle.DropDown", "ComboBoxStyle.DropDownList", "ComboBoxStyle.None"],
      answerIndex: 2,
      explanation: "DropDownList açılır fakat kullanıcı girişine kapalıdır.",
      relatedSectionId: "combobox"
    },
    {
      topic: "ComboBox",
      q: "ComboBox'ta açılır ok tuşunu sağdan sola almak ve varsayılan görünen satır sayısını bilmek açısından hangisi doğrudur?",
      options: ["RightToLeft = Yes, varsayılan MaxDropDownItems = 8", "RightToLeft = No, varsayılan MaxDropDownItems = 5", "TextAlign = Right, varsayılan MaxDropDownItems = 10", "Alignment = Left, varsayılan MaxDropDownItems = 12"],
      answerIndex: 0,
      explanation: "RightToLeft = RightToLeft.Yes oku sola alır; MaxDropDownItems varsayılan olarak 8'dir.",
      relatedSectionId: "combobox"
    },
    {
      topic: "ListView",
      q: "ListView'da sütun başlıklarının ve SubItems verilerinin tablo gibi görünmesi için View özelliği ne olmalıdır?",
      options: ["View.LargeIcon", "View.SmallIcon", "View.List", "View.Details"],
      answerIndex: 3,
      explanation: "Sütunlu rapor görünümü yalnızca View.Details modunda çalışır.",
      relatedSectionId: "imagelist-listview"
    },
    {
      topic: "ListView",
      q: "ListView'da satırlar arasındaki ızgara çizgilerini görünür yapmak ve sütunları silmeden satırları temizlemek için hangisi kullanılır?",
      options: ["GridLines = true ve listView1.Clear()", "GridLines = true ve listView1.Items.Clear()", "ShowLines = true ve listView1.Items.Clear()", "BorderStyle = Fixed3D ve listView1.Clear()"],
      answerIndex: 1,
      explanation: "GridLines = true ızgara çizgilerini açar; Items.Clear() sütun başlıklarını koruyarak satırları temizler.",
      relatedSectionId: "imagelist-listview"
    }
  ],

  codeChallenges: [
    {
      id: "c1",
      type: "blank",
      topic: "Form & MDI",
      prompt: "Form2'yi Form1'in (MDI Ana Form) içinde yavru form olarak bağlayan özelliği tamamla.",
      template: `Form2 yeni = new Form2();\nyeni.____ = this;\nyeni.Show();`,
      acceptedAnswers: ["MdiParent"],
      hint: "Yavru formun babasını belirten özellik: Mdi...",
      solution: "yeni.MdiParent = this;",
      explanation: "IsMdiContainer = true olan ana forma yavru formu bağlamak için MdiParent kullanılır."
    },
    {
      id: "c2",
      type: "blank",
      topic: "Form & MDI",
      prompt: "Form2 kapanmadan Form1'e tıklanamaması için hangi metodu çağırırız?",
      template: `Form2 onay = new Form2();\nonay.____();`,
      acceptedAnswers: ["ShowDialog"],
      hint: "Modal açılış metodu: Show...",
      solution: "onay.ShowDialog();",
      explanation: "ShowDialog() formu modal olarak açar."
    },
    {
      id: "c3",
      type: "blank",
      topic: "TextBox",
      prompt: "Slayt kuralına göre textBox1 içindeki değeri float değişkene çeviren metodu yaz.",
      template: `float maas = Convert.____(textBox1.Text);`,
      acceptedAnswers: ["ToSingle"],
      hint: "C#'ta float'ın Convert adı Single'dır.",
      solution: "float maas = Convert.ToSingle(textBox1.Text);",
      explanation: "ToDouble() float değişkene doğrudan atanamaz; ToSingle() kullanılmalıdır."
    },
    {
      id: "c4",
      type: "blank",
      topic: "TextBox",
      prompt: "Dikey kaydırma çubuğu eklemeden önce açılması şart olan özelliği yaz.",
      template: `textBox1.____ = true;\ntextBox1.ScrollBars = ScrollBars.Vertical;`,
      acceptedAnswers: ["Multiline"],
      hint: "Çok satırlı mod: Multi...",
      solution: "textBox1.Multiline = true;",
      explanation: "ScrollBars yalnızca Multiline = true iken görünür."
    },
    {
      id: "c5",
      type: "blank",
      topic: "Form & MDI",
      prompt: "Tuş vuruşlarının önce Form tarafından yakalanmasını sağlayan özelliği yaz.",
      template: `this.____ = true;`,
      acceptedAnswers: ["KeyPreview"],
      hint: "Tuş önizleme anlamına gelen İngilizce özellik.",
      solution: "this.KeyPreview = true;",
      explanation: "KeyPreview = true olmadan Form_KeyDown imleç TextBox'tayken tetiklenmez."
    },
    {
      id: "c6",
      type: "blank",
      topic: "ListBox",
      prompt: "ListBox'ta 3. satıra \"DELPHI\" eklemek için doğru indeksli metodu tamamla.",
      template: `listBox1.Items.____(2, "DELPHI");`,
      acceptedAnswers: ["Insert"],
      hint: "Araya ekleme metodu.",
      solution: "listBox1.Items.Insert(2, \"DELPHI\");",
      explanation: "Insert(2, ...) 0-tabanlı indeksle 3. satıra eleman yerleştirir."
    },
    {
      id: "c7",
      type: "blank",
      topic: "ListBox",
      prompt: "Silme onay penceresinde kullanıcının Evet'e basıp basmadığını kontrol eden sabiti yaz.",
      template: `if (secim == DialogResult.____)\n{\n    listBox1.Items.RemoveAt(listBox1.SelectedIndex);\n}`,
      acceptedAnswers: ["Yes"],
      hint: "MessageBoxButtons.YesNo ile dönen olumlu sonuç.",
      solution: "if (secim == DialogResult.Yes)",
      explanation: "Evet seçildiğinde DialogResult.Yes döner."
    },
    {
      id: "c8",
      type: "blank",
      topic: "ComboBox",
      prompt: "ComboBox'ın açılmasını ama klavyeden yazı yazılamamasını sağlayan stili tamamla.",
      template: `comboBox1.DropDownStyle = ComboBoxStyle.____;`,
      acceptedAnswers: ["DropDownList"],
      hint: "DropDown kelimesinin sonuna List ekle.",
      solution: "comboBox1.DropDownStyle = ComboBoxStyle.DropDownList;",
      explanation: "DropDownList kullanıcıyı sadece listedeki seçeneklerle sınırlar."
    },
    {
      id: "c9",
      type: "blank",
      topic: "ListView",
      prompt: "ListView'da hücre ızgara çizgilerini görünür yapan özelliği tamamla.",
      template: `listView1.View = View.Details;\nlistView1.____ = true;`,
      acceptedAnswers: ["GridLines"],
      hint: "Bölüm 6 slaytının bitiş özelliği!",
      solution: "listView1.GridLines = true;",
      explanation: "GridLines = true Details görünümünde satır ve sütun çizgilerini açar."
    },
    {
      id: "c10",
      type: "write",
      topic: "Yardımcılar",
      prompt: "textBox1 boş olduğunda errorProvider1 ile \"Ad alani bos birakilamaz\" uyarısını gösteren tek satırlık C# kodunu yaz.",
      starter: "",
      checks: ["errorprovider1.seterror", "textbox1", "\""],
      hint: "errorProvider1.SetError(kontrol, mesaj);",
      solution: "errorProvider1.SetError(textBox1, \"Ad alani bos birakilamaz\");",
      explanation: "SetError ilk parametrede kontrolü, ikinci parametrede uyarı metnini alır."
    },
    {
      id: "c11",
      type: "write",
      topic: "ComboBox",
      prompt: "comboBox1 içinde textBox1.Text değerini arayıp bulunan elemanı aktif seçili yapan 1 veya 2 satırlık kodu yaz.",
      starter: "",
      checks: ["combobox1.findstring", "textbox1.text", "selectedindex"],
      hint: "Önce FindString ile indeks bul, sonra SelectedIndex'e ata.",
      solution: "int sec = comboBox1.FindString(textBox1.Text);\ncomboBox1.SelectedIndex = sec;",
      explanation: "FindString metnin indeksini döndürür; SelectedIndex'e atanınca o öğe seçili olur."
    },
    {
      id: "c12",
      type: "write",
      topic: "ListView",
      prompt: "listView1 sütun başlıklarını SİLMEDEN yalnızca tüm satırları temizleyen tek satırlık kodu yaz.",
      starter: "",
      checks: ["listview1.items.clear()"],
      hint: "listView1.Clear() sütunları da siler; Items üzerinden çağır!",
      solution: "listView1.Items.Clear();",
      explanation: "Items.Clear() sadece satırları siler, Columns koleksiyonunu korur."
    }
  ],

  bugHunter: [
    {
      id: "b1",
      title: "Load Olayında ActiveForm Hatası",
      scenario: "Form açılırken pencere başlığını değiştirmek istiyoruz ama program çöküyor. Hatalı satıra tıkla!",
      code: `private void Form1_Load(object sender, System.EventArgs e)
{
    this.MaximizeBox = false;
    Form1.ActiveForm.Text = "Prestige";
    this.Opacity = 0.9;
}`,
      bugLine: 4,
      explanation: "Form1_Load sırasında form henüz aktif olmadığı için Form1.ActiveForm null döner ve hata verir. Yerine this.Text kullanılmalıdır.",
      fixCode: `this.Text = "Prestige";`
    },
    {
      id: "b2",
      title: "float Dönüşüm Tuzağı",
      scenario: "Kullanıcının girdiği maaşı float değişkene aktarırken derleme hatası alıyoruz. Hatalı satırı bul!",
      code: `private void btnHesapla_Click(object sender, System.EventArgs e)
{
    int katsayi = 100;
    float maas = Convert.ToDouble(textBox1.Text);
    textBox2.Text = (maas * katsayi / 100).ToString();
}`,
      bugLine: 4,
      explanation: "Convert.ToDouble() double döndürür; float değişkene doğrudan atanamaz. Convert.ToSingle() veya float.TryParse kullanılmalıdır.",
      fixCode: `float maas = Convert.ToSingle(textBox1.Text);`
    },
    {
      id: "b3",
      title: "Çıkmayan Kaydırma Çubuğu",
      scenario: "Uzun metinler için dikey kaydırma çubuğu ekledik ama çalışırken görünmüyor. Hatalı satırı bul!",
      code: `private void Form1_Load(object sender, System.EventArgs e)
{
    textBox1.Multiline = false;
    textBox1.ScrollBars = ScrollBars.Vertical;
    textBox1.MaxLength = 0;
}`,
      bugLine: 3,
      explanation: "ScrollBars özelliği yalnızca Multiline = true olduğunda çalışır.",
      fixCode: `textBox1.Multiline = true;`
    },
    {
      id: "b4",
      title: "Eksik Hesaplanan Sertifika Zammı",
      scenario: "Hem MCP hem MCSE seçili ama maaşa sadece %10 zam yapılıyor! Hatalı satırı bul!",
      code: `private void button1_Click(object sender, System.EventArgs e)
{
    int a = 100;
    if (checkBox1.Checked == true) a += 10;
    else if (checkBox2.Checked == true) a += 10;
    textBox2.Text = (1000 * a / 100).ToString();
}`,
      bugLine: 5,
      explanation: "CheckBox'lar birbirinden bağımsızdır. else if kullanıldığı için ilk kutu işaretliyse ikinci kutu hiç kontrol edilmez.",
      fixCode: `if (checkBox2.Checked == true) a += 10;`
    },
    {
      id: "b5",
      title: "Show() ile Dönmeyen TextBox",
      scenario: "Gizle butonuna basıldıktan sonra Göster butonu çalışmıyor. Hatalı satırı bul!",
      code: `private void btnGizle_Click(object sender, System.EventArgs e)
{
    textBox1.Dispose();
}
private void btnGoster_Click(object sender, System.EventArgs e)
{
    textBox1.Show();
}`,
      bugLine: 3,
      explanation: "Dispose() kontrolü kalıcı olarak yok eder; bir daha Show() ile geri getirilemez. Gizlemek için Hide() kullanılmalıdır.",
      fixCode: `textBox1.Hide();`
    },
    {
      id: "b6",
      title: "ListBox Seçim Yokken Çökme",
      scenario: "Kullanıcı listeden hiçbir şey seçmeden Sil butonuna basınca uygulama ArgumentOutOfRangeException veriyor. Sorunlu satıra tıkla!",
      code: `private void btnSil_Click(object sender, System.EventArgs e)
{
    int secili = listBox1.SelectedIndex;
    listBox1.Items.RemoveAt(secili);
    this.Text = listBox1.Items.Count.ToString();
}`,
      bugLine: 4,
      explanation: "Seçili öğe yokken SelectedIndex -1 döner; kontrol yapmadan RemoveAt(-1) çağırmak programı çökertir.",
      fixCode: `if (secili >= 0) { listBox1.Items.RemoveAt(secili); }`
    },
    {
      id: "b7",
      title: "Sütunları Uçuran Temizleme",
      scenario: "Tablodaki satırları temizlemek istedik ama tüm sütun başlıkları da silindi! Hatalı satıra tıkla!",
      code: `private void btnTemizle_Click(object sender, System.EventArgs e)
{
    listView1.View = View.Details;
    listView1.Clear();
    listView1.GridLines = true;
}`,
      bugLine: 4,
      explanation: "listView1.Clear() hem satırları hem de sütun başlıklarını (Columns) siler. Sadece satırlar için Items.Clear() kullanılır.",
      fixCode: `listView1.Items.Clear();`
    },
    {
      id: "b8",
      title: "Yanlış Satır İndeksi (SubItems)",
      scenario: "İkinci, üçüncü kez yeni kurs eklerken tüm alt sütun bilgileri hep ilk satırın yanına birikiyor! Hatalı satırı bul!",
      code: `private void btnEkle_Click(object sender, System.EventArgs e)
{
    listView1.Items.Add(comboBox1.Text);
    listView1.Items[0].SubItems.Add(textBox2.Text);
    this.Text = listView1.Items.Count.ToString();
}`,
      bugLine: 4,
      explanation: "Items[0] her zaman ilk satıra gider. Yeni eklenen satıra eklemek için son satır indeksi (Items.Count - 1) veya ListViewItem nesnesi kullanılmalıdır.",
      fixCode: `listView1.Items[listView1.Items.Count - 1].SubItems.Add(textBox2.Text);`
    }
  ]
};
