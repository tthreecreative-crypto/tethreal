(()=>{
const PF={ig:['Instagram','IG','#d62976'],tt:['TikTok','TT','#111111'],yt:['YouTube','YT','#e62117'],fb:['Facebook','FB','#1877f2'],x:['X','X','#3a3a3a'],th:['Threads','TH','#5b5b5b']};
const ST=[['ide','Ide','#7c8db5'],['script','Scripting','#e8a317'],['take','Take Konten','#d62976'],['edit','Editing','#8b5cf6'],['jadwal','Terjadwal','#2E4BFF'],['pub','Dipublikasikan','#16a34a']];
const PIL=['Edukasi','Hiburan','Promo','Behind the scene','Testimoni'];
const FMTS=[['reels','Reels'],['poster','Poster'],['carousel','Carousel']];const fmtL=k=>(FMTS.find(f=>f[0]===k)||['',''])[1];
const VIEWS=['dashboard','kalender','konten','kanban','analytics'];
const stOf=k=>ST.find(s=>s[0]===k)||ST[0];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=new Date();const T=iso(today);
const addD=n=>{const d=new Date(today);d.setDate(d.getDate()+n);return iso(d)};
const MONTHS=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const DAYS=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
const fmtD=s=>{const d=new Date(s+'T00:00');return isNaN(d)?'-':d.getDate()+' '+MONTHS[d.getMonth()].slice(0,3)};
const okPf=k=>PF[k]?k:'ig';
function pfPair(p){const a=[...new Set((Array.isArray(p.pfs)?p.pfs:[]).filter(k=>PF[k]))];const L=a.length?a:[okPf(p.pf)];return {pf:L[0],pfs:L}}
const accKey=a=>String(a||'').trim().replace(/^@/,'').toLowerCase();
const pfsOf=p=>p&&Array.isArray(p.pfs)&&p.pfs.length?p.pfs:[p.pf];const hasPf=(p,k)=>pfsOf(p).includes(k);
const pfBadge=k=>{k=okPf(k);return `<span class="pf" style="background:${PF[k][2]}" title="${PF[k][0]}">${PF[k][1]}</span>`};
const $=id=>document.getElementById(id);
/* ---------- Bahasa / Language ---------- */
const LANG_KEY='planner-lang';
let LANG=(()=>{try{return localStorage.getItem(LANG_KEY)==='en'?'en':'id'}catch(e){return 'id'}})();
const MONTHS_ID=[...MONTHS],DAYS_ID=[...DAYS];
const MONTHS_EN=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS_EN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const LOC=()=>LANG==='en'?'en-US':'id-ID';
const EN={'Telepon':'Call','Panggilan':'Call','Emoji dan stiker':'Emoji and stickers','Tutorial edit 60 detik':'60-second editing tutorial',"Cuti bersama Iduladha":"Eid al-Adha collective leave","Cuti bersama Idulfitri":"Eid al-Fitr collective leave","Cuti bersama Natal":"Christmas collective leave","Cuti bersama Tahun Baru Imlek":"Lunar New Year collective leave","Cuti bersama Wafat Yesus Kristus":"Good Friday collective leave","Cuti bersama Waisak":"Vesak collective leave","HUT Kemerdekaan RI ke-82":"Indonesia's 82nd Independence Day","Hari Buruh Internasional":"International Labour Day","Hari Guru Nasional":"National Teachers’ Day","Hari Ibu":"Mother’s Day (Indonesia)","Hari Kartini":"Kartini Day","Hari Kebangkitan Nasional":"National Awakening Day","Hari Lahir Pancasila":"Pancasila Day","Hari Pahlawan":"Heroes’ Day","Hari Paskah":"Easter Sunday","Hari Pekerja Migran Internasional":"International Migrants Day","Hari Pendidikan Nasional":"National Education Day","Hari Perempuan Internasional":"International Women’s Day","Hari Raya Natal":"Christmas Day","Hari Raya Waisak 2571 BE":"Vesak Day 2571 BE","Hari Suci Nyepi (Tahun Baru Saka 1949)":"Nyepi, Day of Silence (Saka New Year 1949)","Hari Sumpah Pemuda":"Youth Pledge Day","Hari Valentine":"Valentine’s Day","Iduladha 1448 H":"Eid al-Adha 1448 AH","Idulfitri 1448 H (hari kedua)":"Eid al-Fitr 1448 AH (day 2)","Idulfitri 1448 H (hari pertama)":"Eid al-Fitr 1448 AH (day 1)","Isra Mikraj Nabi Muhammad SAW":"Isra Mi’raj of the Prophet Muhammad","Isra Mikraj Nabi Muhammad SAW 1449 H":"Isra Mi’raj of the Prophet Muhammad 1449 AH","Kenaikan Yesus Kristus":"Ascension Day","Malam Tahun Baru":"New Year’s Eve","Maulid Nabi Muhammad SAW":"Prophet Muhammad’s Birthday","Perkiraan awal Ramadan 1448 H":"Expected start of Ramadan 1448 AH","Tahun Baru 2027 Masehi":"New Year’s Day 2027","Tahun Baru Imlek 2578 Kongzili":"Lunar New Year 2578","Tahun Baru Islam 1449 H":"Islamic New Year 1449 AH","Wafat Yesus Kristus":"Good Friday","Musim libur panjang di Taiwan dan Hong Kong.":"Long holiday season in Taiwan and Hong Kong.","Peringatan PBB untuk pekerja migran. Momen pas untuk konten apresiasi PMI dan cerita sukses.":"A UN day for migrant workers. A good moment for content that honours migrant workers and shares success stories.","Perkiraan. Tanggal resmi ditetapkan Kementerian Agama.":"Estimate. The official date is set by the Ministry of Religious Affairs.","Tanggal pasti mengikuti keputusan Kementerian Agama.":"The exact date follows the Ministry of Religious Affairs decision.","Filter bulan":"Filter by month","Filter tahun":"Filter by year","Catatan":"Notes","Kategori lowongan":"Vacancy category","Cari lowongan":"Search vacancies","Status lowongan":"Vacancy status","Cari posisi, negara, atau perusahaan":"Search position, country or employer","Tayang":"Live","Terjadwal":"Scheduled","Minggu ini":"This week","Hari pertama di kantor baru":"First day at the new office","Polling: konten apa minggu depan?":"Poll: what should we post next week?","Tren audio minggu ini":"This week’s audio trend","Testimoni klien bulan ini":"This month’s client testimonial","5 pelajaran dari kampanye Q4":"5 lessons from the Q4 campaign","Recap event akhir tahun":"Year-end event recap","5 tips hook di 3 detik pertama":"5 hook tips for the first 3 seconds","Day in my life: tim kreatif":"Day in my life: the creative team","Q&A bareng tim":"Q&A with the team","Vlog cerita minggu ini":"This week’s story vlog",'(bisa pilih lebih dari satu)':'(you can pick more than one)','Ditugaskan ke':'Assigned to','Belum ditugaskan':'Not assigned','Video mentah (raw)':'Raw video','Video hasil edit':'Edited video','Link Google Drive / Dropbox':'Google Drive / Dropbox link','Buka':'Open','Lowongan aktif':'Active Vacancies','Upload PDF lowongan, datanya terisi sendiri dan dikelompokkan per negara.':'Upload vacancy PDFs; the details fill in automatically and are grouped by country.','Upload PDF':'Upload PDF','Belum ada jadwal. Klik "Buat konten".':'Nothing scheduled yet. Click "Create content".','Buat konten':'Create content','Beranda':'Home','Jadwal':'Schedule','Insight & report':'Insights & reports','Tim & chat':'Team & chat','Daftar konten':'Content list','Hari ini':'Today','Buka jadwal':'Open schedule','Bulan ini':'This month','Konten bulan ini':'Content this month','Insight':'Insights','Salin caption':'Copy caption','Sudah posting':'Posted','Terlambat':'Late','Dipublikasikan':'Published','Terjadwal':'Scheduled',
// landing
'Fitur':'Features','Cara kerja':'How it works','Masuk':'Sign in','Bukan sekedar konten, tapi':'Not just content, but a','cerita.':'story.',
'Ruang kerja pribadi untuk merencanakan, menjadwalkan, dan merapikan setiap cerita sebelum tayang di Instagram, TikTok, sampai YouTube.':'A private workspace to plan, schedule, and polish every story before it goes live on Instagram, TikTok, and YouTube.',
'Buat akun':'Create account','Sudah punya akun':'I have an account','Contoh tampilan planner':'Planner preview','Minggu ini':'This week','Tayang hari ini':'Going live today',
'Carousel 5 tips hook':'Carousel: 5 hook tips','Behind the scene shooting':'Behind the scenes shoot','Vlog cerita minggu ini':'This week\u2019s story vlog',
'Tersinkron ke Google Calendar':'Synced to Google Calendar','Semua cerita, satu tempat.':'Every story, one place.',
'Dari ide pertama sampai tombol posting, semuanya tercatat rapi.':'From the first idea to the post button, everything stays organised.',
'Kalender konten':'Content calendar','Lihat jadwal sebulan penuh dan klik tanggal untuk langsung menjadwalkan.':'See the whole month and click a date to schedule right away.',
'Kanban produksi':'Production kanban','Ide, scripting, take, editing, sampai terbit. Tinggal geser kartunya.':'Idea, scripting, shooting, editing, published. Just drag the card.',
'Pengingat hari ini':'Today\u2019s reminders','Konten yang harus tayang muncul paling atas, lengkap dengan tombol salin caption.':'Posts due today show up first, with a copy-caption button.',
'Jadwal masuk ke Google Calendar, data tersimpan rapi di Google Drive.':'Schedules go to Google Calendar, data is kept safe in Google Drive.',
'Cara kerjanya':'How it works','Daftar dengan nama, email, dan password.':'Sign up with your name, email, and password.','Tunggu persetujuan':'Wait for approval',
'Setiap akun baru dicek dulu oleh admin, jadi tidak sembarang orang bisa masuk.':'Every new account is reviewed by an admin, so not just anyone can get in.',
'Mulai bercerita':'Start telling stories','Susun ide, jadwalkan, dan tandai yang sudah tayang.':'Organise ideas, schedule them, and mark what\u2019s live.',
'Siap menyusun cerita berikutnya?':'Ready to plan your next story?','Masuk ke planner atau buat akun baru.':'Sign in to the planner or create a new account.',
'Kebijakan Privasi':'Privacy Policy','← Kembali ke beranda':'← Back to home','Buka planner':'Open planner','Lanjut ke planner kamu.':'Continue to your planner.',
// auth
'Bukan sekedar konten, tapi cerita.':'Not just content, but a story.','Daftar':'Sign up','Lupa password?':'Forgot password?','Nama':'Name',
'Password (min. 8 karakter)':'Password (min. 8 characters)','Akun baru perlu disetujui admin sebelum bisa dipakai.':'New accounts need admin approval before they can be used.',
'Password baru (min. 8 karakter)':'New password (min. 8 characters)','Simpan password baru':'Save new password','Menunggu persetujuan':'Waiting for approval',
'Akun Anda sudah terdaftar. Admin perlu menyetujuinya dulu sebelum Anda bisa masuk.':'Your account is registered. An admin needs to approve it before you can sign in.',
'Cek lagi':'Check again','Keluar':'Sign out','Akses ditolak':'Access denied','Admin tidak menyetujui akun ini. Hubungi pemilik planner jika ini keliru.':'The admin did not approve this account. Contact the planner owner if this is a mistake.',
'Email atau password salah.':'Wrong email or password.','Email belum dikonfirmasi. Cek kotak masuk email Anda.':'Email not confirmed yet. Check your inbox.',
'Email ini sudah terdaftar. Silakan masuk.':'This email is already registered. Please sign in.','Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.':'Too many attempts. Wait a moment and try again.',
'Password terlalu lemah, minimal 8 karakter.':'Password is too weak, at least 8 characters.','Memeriksa…':'Checking…','Membuat akun…':'Creating account…',
'Akun dibuat. Buka email Anda untuk konfirmasi, lalu masuk.':'Account created. Open your email to confirm, then sign in.','Isi email Anda dulu, lalu klik "Lupa password?"':'Enter your email first, then click "Forgot password?"',
'Link reset password sudah dikirim ke email Anda.':'A password reset link has been sent to your email.','Password diperbarui.':'Password updated.','Masukkan password baru Anda.':'Enter your new password.',
// sidebar & header
'Pilih akun':'Choose account','Tambah akun':'Add account','Menu utama':'Main menu',"Bisa juga tempel (Ctrl+V / Cmd+V) atau seret file ke kotak ini.":"You can also paste (Ctrl+V / Cmd+V) or drag files into this box.","Upload, seret, atau tempel (Ctrl+V / Cmd+V) screenshot Insights":"Upload, drag, or paste (Ctrl+V / Cmd+V) Insights screenshots","Angka dibaca otomatis dari screenshot. Bisa banyak sekaligus: pilih beberapa file, atau tempel satu per satu.":"Numbers are read from the screenshots automatically. Add as many as you like: pick several files, or paste them one by one.","Balas chat":"Chat reply","Template balas chat":"Chat reply templates","Paid Promote":"Paid Promote","Ketuk akun loker untuk melihat report yang sudah dibuat.":"Tap a job-board account to see the reports made for it.","1. Akun loker & biaya":"1. Job-board account & cost","mis. Loker Hospitality Bali":"e.g. Bali Hospitality Jobs","Receipt terkait":"Linked receipt","Biaya":"Cost","2. Postingan":"2. Posts","+ Tambah postingan":"+ Add post","Tempel (Ctrl+V / Cmd+V), seret, atau upload screenshot insight dari admin akun loker ke kotak postingan. Views, reach, likes, komentar, share, dan save terbaca otomatis (kotak kuning).":"Paste (Ctrl+V / Cmd+V), drag, or upload the insight screenshot from the job-board admin into a post box. Views, reach, likes, comments, shares and saves are read automatically (yellow boxes).","mis. Reels dapat views 3x lebih banyak dari feed.":"e.g. Reels got 3x more views than feed posts.","3. Preview":"3. Preview","Advertising: receipt, Report Ads & Paid Promote":"Advertising: receipts, Ads Report & Paid Promote",'Ingat saya':'Remember me','Isi views banyak konten sekaligus':'Fill in views for many posts at once','Tempel (Ctrl+V / Cmd+V), seret, atau pilih screenshot Insights → Content (daftar konten). Views tiap konten dicocokkan otomatis dengan konten di planner berdasarkan tanggal & judul.':'Paste (Ctrl+V / Cmd+V), drag, or choose a screenshot of Insights → Content (the post list). Each post’s views are matched to posts in the planner by date & title.',"Ruang kerja tim untuk merencanakan, menjadwalkan, dan melaporkan setiap cerita, dari konten organik sampai iklan, di Instagram, TikTok, sampai YouTube.":"A shared workspace for planning, scheduling and reporting every story, from organic posts to ads, on Instagram, TikTok and YouTube.","Dari ide pertama, produksi, approval klien, iklan, sampai report bulanan, semuanya tercatat rapi.":"From the first idea through production, client approval, ads and monthly reports, everything stays organised.","Workspace, chat & grup":"Workspace, chat & groups","Satu planner untuk seluruh tim, ditambah chat tim, chat pribadi, dan grup dengan @tag. Perubahan langsung terlihat di layar semua anggota.":"One planner for the whole team, plus team chat, private chat and groups with @mentions. Changes show up on everyone’s screen instantly.","Receipt iklan otomatis":"Automatic ad receipts","Tempel bukti transfer, tanggal, jam, nominal, dan rekening penerima terbaca sendiri. Simpan penerima & akun loker, lalu unduh receipt PDF berlogo.":"Paste a transfer proof and the date, time, amount and recipient account are read for you. Save recipients & job-board accounts, then download a branded PDF receipt.","Report Meta Ads & TikTok Ads dari screenshot Ads Manager: biaya, hasil, biaya per hasil, CTR, lengkap dengan total top up dari receipt.":"Meta Ads & TikTok Ads reports from Ads Manager screenshots: spend, results, cost per result and CTR, plus total top-ups from your receipts.","Backup ke Google Drive":"Google Drive backup","Semua data workspace tersimpan juga sebagai satu master file di Google Drive, lengkap dengan arsip bulanan.":"All workspace data is also kept as one master file in Google Drive, with monthly archives.","Chat, grup & link approval":"Chat, groups & approval links","Chat tim, pribadi & grup":"Team, private & group chat","Advertising: receipt iklan & Report Ads":"Advertising: ad receipts & Ads Report","Master file berisi semua data workspace ini (konten, report, Live, ide, template, akun, receipt & Report Ads, dan riwayat chat tim), disimpan di folder ":"The master file holds all of this workspace’s data (posts, reports, Live, ideas, templates, accounts, receipts & Ads Reports and team chat history), saved in the ",'Akun loker':'Job-board account','Penerima tersimpan':'Saved recipient','Simpan sebagai penerima':'Save as recipient','Hapus dari daftar':'Remove from list','Kalender':'Calendar','Konten':'Content','Pengguna':'Users','Lainnya':'Other',
'Data & Integrasi':'Data & Integrations','Beranda':'Home','Pengaturan':'Settings','Memuat data…':'Loading data…','Halo':'Hi','+ Konten Baru':'+ New Post',
'Tersimpan di server':'Saved to server','Menyimpan…':'Saving…','Gagal menyimpan ke server · tersimpan di perangkat ini':'Could not save to server · saved on this device',
'Server tidak terjangkau · memakai data di perangkat ini':'Server unreachable · using data on this device','Akun Saya':'My Account',
// dashboard
'Total konten':'Total posts','Dipublikasikan':'Published','Terjadwal':'Scheduled','Terlambat':'Overdue','Atur target':'Set goals','Konten per platform':'Posts per platform',
'Akan datang':'Upcoming','Belum ada jadwal. Klik "Buat konten".':'Nothing scheduled yet. Click "Create content".','Belum ada target. Klik "Atur target".':'No goals yet. Click "Set goals".',
'Ini data contoh. Hapus kapan saja di menu Analytics & Data.':'This is sample data. Delete it anytime in Data & Integrations.','Sudah posting':'Posted','Salin caption':'Copy caption',
'Followers':'Followers','Views bulan ini':'Views this month','Konten terbit bulan ini':'Posts published this month',
// statuses & pillars
'Ide':'Idea','Take Konten':'Shooting','Edukasi':'Education','Hiburan':'Entertainment','Testimoni':'Testimonial','Behind the scene':'Behind the scenes',
// calendar & list
'Bulan sebelumnya':'Previous month','Bulan berikutnya':'Next month','Klik tanggal untuk menjadwalkan':'Click a date to schedule','Sinkronkan ke Google Calendar':'Sync to Google Calendar',
'Sinkron otomatis':'Auto sync','Acara abu-abu berasal dari Google Calendar Anda.':'Grey events come from your Google Calendar.','Cari judul atau caption…':'Search title or caption…',
'Tanggal':'Date','Judul':'Title','Pilar':'Pillar','Tidak ada konten.':'No posts.','Seret kartu antar kolom untuk mengubah status.':'Drag cards between columns to change status.',
'Min':'Sun','Sen':'Mon','Sel':'Tue','Rab':'Wed','Kam':'Thu','Jum':'Fri','Sab':'Sat',
// data & integrations
'Konten per status':'Posts by status','Konten per pilar':'Posts by pillar','Integrasi Google':'Google integration','Hubungkan Google':'Connect Google','Putuskan':'Disconnect',
'Jadwal masuk ke Google Calendar, master file disimpan di Google Drive. Sekali sambung, tetap tersambung.':'Schedules go to Google Calendar, the master file is saved in Google Drive. Connect once, stay connected.',
'Belum diatur':'Not set up','Terhubung':'Connected','Terhubung · menyiapkan akses…':'Connected · preparing access…','Belum terhubung':'Not connected',
'Simpan ke Drive':'Save to Drive','Pulihkan dari Drive':'Restore from Drive','Simpan otomatis ke Drive setiap ada perubahan':'Auto-save to Drive on every change','Belum pernah disimpan ke Drive.':'Never saved to Drive yet.',
'Data & backup':'Data & backup','Ekspor atau impor seluruh data workspace sebagai file .json (bisa dipindahkan ke akun lain), atau salin/tempel teks backup.':'Export or import all workspace data as a .json file (can be moved to another account), or copy/paste backup text.',
'Ekspor workspace (.json)':'Export workspace (.json)','Impor ke workspace ini':'Import into this workspace','Impor sebagai workspace baru':'Import as new workspace',
'Salin backup':'Copy backup','Hapus semua konten akun ini':'Delete all posts in this account','Tempel backup di sini…':'Paste backup here…','Pulihkan dari backup':'Restore from backup',
'Google berhasil terhubung. Sambungan ini tetap aktif sampai Anda memutuskannya.':'Google connected. It stays connected until you disconnect it.',
'Google belum terhubung. Klik "Hubungkan Google".':'Google is not connected. Click "Connect Google".','Akses Google dicabut atau kedaluwarsa. Klik "Hubungkan Google" lagi.':'Google access was revoked or expired. Click "Connect Google" again.',
'Server Google tidak terjangkau. Coba lagi sebentar.':'Google server unreachable. Try again shortly.','Google sedang tidak merespons. Coba lagi sebentar.':'Google is not responding. Try again shortly.',
'Data di Google tidak ditemukan.':'Data not found in Google.','Google gagal merespons.':'Google failed to respond.','Penyambungan Google dibatalkan.':'Google connection cancelled.',
'Link penyambungan kedaluwarsa. Klik "Hubungkan Google" lagi.':'The connection link expired. Click "Connect Google" again.','Google menolak penyambungan. Coba lagi.':'Google refused the connection. Try again.',
'Sambungan Google diputus.':'Google disconnected.','Membuka halaman Google…':'Opening Google…','Menyimpan ke Drive…':'Saving to Drive…','Mencari master file di Drive…':'Looking for the master file in Drive…',
'Master file tersimpan di Google Drive':'Master file saved to Google Drive','Master file belum ada di Drive. Klik "Simpan ke Drive" dulu.':'No master file in Drive yet. Click "Save to Drive" first.',
'Data dipulihkan dari Google Drive':'Data restored from Google Drive','Isi file tidak dikenali sebagai master file planner.':'The file is not a planner master file.',
'Server Google belum dipasang (Edge Function "google-auth"). Lihat panduan.':'Google server is not installed (Edge Function "google-auth"). See the guide.',
'Backup tersalin':'Backup copied','Backup tidak valid':'Invalid backup','Data dipulihkan':'Data restored','Backup ada di kotak di bawah, salin dengan Ctrl+C':'The backup is in the box below, copy it with Ctrl+C',
'Klik lagi untuk menghapus':'Click again to delete','Semua konten akun ini dihapus':'All posts in this account were deleted','Penghapusan dibatalkan':'Deletion cancelled',
// users (admin)
'Aksi':'Action','Status':'Status','Memuat…':'Loading…','Gagal memuat pengguna.':'Could not load users.','Tidak ada yang menunggu':'Nobody waiting','Menunggu':'Pending',
'Disetujui':'Approved','Ditolak':'Rejected','Anda':'You','Setujui':'Approve','Tolak':'Reject','Cabut akses':'Revoke access','Akun disetujui':'Account approved','Akses dicabut':'Access revoked','Gagal mengubah status':'Could not change status',
// post dialog
'Konten baru':'New post','Edit konten':'Edit post','Tanggal tayang':'Publish date','Jam':'Time','Pilar konten':'Content pillar','Caption / script':'Caption / script',
'Hapus':'Delete','Batal':'Cancel','Simpan':'Save','Konten diperbarui':'Post updated','Konten dihapus · Ctrl+Z untuk batal':'Post deleted · Ctrl+Z to undo','Mantap! Ditandai sudah terbit':'Nice! Marked as published',
'Caption tersalin.':'Caption copied.','Caption tersalin, tinggal tempel di aplikasi':'Caption copied, just paste it in the app','Caption masih kosong. Buka konten untuk menulis.':'Caption is empty. Open the post to write one.',
'Tekan Ctrl+C untuk menyalin.':'Press Ctrl+C to copy.','Salin caption dari kotak ini':'Copy the caption from this box','Tanpa judul':'Untitled','Dijadwalkan':'Scheduled',
'Isi angka saat ini dan target untuk akun ini. Kosongkan nama untuk menghapus.':'Enter the current number and target for this account. Clear the name to remove it.',
'+ Tambah target':'+ Add goal','Target disimpan':'Goals saved','Nama target':'Goal name','Saat ini':'Current','Angka saat ini':'Current number','Target':'Target',
'Tambah akun / brand':'Add account / brand','Nama akun':'Account name','mis. @namakamu':'e.g. @yourname','Tambah':'Add','Nama akun sudah ada':'Account name already exists',
// live report
'Minggu':'Week','Bulan':'Month','Tahun':'Year','Semua':'All','Tempel dari Sheets':'Paste from Sheets','Unduh PDF':'Download PDF','+ Sesi Live':'+ Live Session',
'Sebelumnya':'Previous','Berikutnya':'Next','Hari ini':'Today','Rincian':'Breakdown','Detail sesi':'Session details','Klik baris untuk edit atau hapus':'Click a row to edit or delete',
'Durasi':'Duration','Komentar':'Comments','Sesi':'Sessions','Sesi live':'Live sessions','Durasi live':'Live duration','Follower baru':'New followers','Hari':'Day',
'Semua waktu':'All time','Belum ada data':'No data yet','Belum ada data.':'No data yet.','Belum ada sesi di periode ini.':'No sessions in this period.',
'Belum ada sesi live di periode ini. Klik "+ Sesi Live" atau "Tempel dari Sheets".':'No live sessions in this period. Click "+ Live Session" or "Paste from Sheets".',
'Rata-rata per sesi:':'Average per session:','komentar ·':'comments ·','Total':'Total','Sesi live baru':'New live session','Edit sesi live':'Edit live session',
'Jam mulai':'Start time','Menit':'Minutes','Detik':'Seconds','Tempel dari Google Sheets':'Paste from Google Sheets','Impor':'Import','Data dari Sheets':'Data from Sheets',
'Blok baris di spreadsheet (kolom No sampai Follower Growth), salin (Cmd+C), lalu tempel di sini. Sesi dengan tanggal dan jam yang sama akan diperbarui, bukan dobel.':'Select the rows in your spreadsheet (columns No to Follower Growth), copy (Cmd+C), then paste here. Sessions with the same date and time are updated, not duplicated.',
'Belum ada baris yang terbaca. Pastikan ada kolom Durasi dan angka View, Likes, Komentar, Follower.':'No rows recognised yet. Make sure there is a Duration column and View, Likes, Comments, Follower numbers.',
'Sesi live ditambahkan':'Live session added','Sesi diperbarui':'Session updated','Sesi dihapus':'Session deleted','Hapus sesi live ini?':'Delete this live session?',
'Tidak ada data di periode ini':'No data in this period','Tidak ada data yang terbaca':'No data recognised','LAPORAN TIKTOK LIVE':'TIKTOK LIVE REPORT','No':'No',
// settings
'Profil':'Profile','Nama tampilan':'Display name','Simpan nama':'Save name','Ganti email':'Change email','Email sekarang':'Current email','Email sekarang:':'Current email:','Email baru':'New email',
'Kirim link konfirmasi':'Send confirmation link','Ganti password':'Change password','Password sekarang':'Current password','Password baru':'New password','Ulangi password baru':'Repeat new password',
'Simpan password':'Save password','Bahasa':'Language','Pilih bahasa tampilan website.':'Choose the website language.','Nama disimpan':'Name saved','Gagal menyimpan nama.':'Could not save the name.',
'Email baru sama dengan email sekarang.':'The new email is the same as the current one.','Mengirim…':'Sending…',
'Link konfirmasi sudah dikirim. Buka email baru (dan email lama, jika diminta) lalu klik link-nya. Email berubah setelah dikonfirmasi.':'Confirmation link sent. Open the new email (and the old one, if asked) and click the link. Your email changes after it is confirmed.',
'Password baru tidak sama.':'The new passwords do not match.','Password sekarang salah.':'Current password is wrong.','Password berhasil diganti.':'Password changed.',
'Email ini sudah dipakai akun lain.':'This email is already used by another account.','Akun':'Account','Keamanan':'Security','Google terhubung':'Google connected','Scripting':'Scripting','Editing':'Editing','Ganti bahasa':'Change language','Performa Konten':'Content Performance','Bulan':'Month','90 hari':'90 days','Rekap postingan':'Post recap','Tempel link postingan, lalu tarik screenshot insight ke kotak tiap konten (atau klik kotaknya lalu Cmd+V / Ctrl+V). Angka terbaca otomatis.':'Paste the post link, then drag an insights screenshot onto each post (or click it and press Cmd+V / Ctrl+V). The numbers are read automatically.','Hari terbaik':'Best day','Jam terbaik':'Best time','Pilar terbaik':'Best pillar','Format terbaik':'Best format','Konten teratas':'Top posts','Momen terdekat':'Upcoming moments','Tampilkan momen':'Show moments','+ Momen':'+ Moment','Buat konten':'Create post','Simpan ke Bank Ide':'Save to Idea Bank','Tutup':'Close','Momen baru':'New moment','Nama momen':'Moment name','Catatan (opsional)':'Note (optional)','Contoh: batas pendaftaran job order Jepang':'e.g. Japan job order application deadline','Link approval':'Approval link','Buat link approval':'Create approval link','Kirim link ke atasan atau klien. Mereka bisa melihat konten, lalu klik Setuju atau Minta revisi tanpa perlu login.':'Send the link to your manager or client. They can view the posts and click Approve or Request revision without signing in.','Judul (opsional)':'Title (optional)','Berlaku':'Valid for','7 hari':'7 days','14 hari':'14 days','30 hari':'30 days','Sertakan konten yang sudah terbit':'Include published posts','Buat link':'Create link','Kirim lewat WhatsApp':'Send via WhatsApp','Link aktif':'Active links','Link postingan':'Post link','https://www.instagram.com/p/…':'https://www.instagram.com/p/…','Sumber libur 2027: SKB 3 Menteri, 15 Sep 2026.':'2027 holidays source: Indonesian joint ministerial decree, 15 Sep 2026.','Ketuk kartu untuk mengubah status atau jadwalnya.':'Tap a card to change its status or schedule.','Ketuk kotak untuk mengubah jadwalnya.':'Tap a tile to change its schedule.','Kalender & kanban':'Calendar & kanban','Jadwal sebulan penuh dan papan produksi dari ide sampai terbit. Tinggal geser kartunya.':'A full month at a glance and a production board from idea to published. Just drag the cards.','Jadwal sebulan penuh dan papan produksi dari ide, scripting, editing sampai terbit. Tinggal geser kartunya.':'A full month at a glance and a production board from idea, scripting and editing to published. Just drag the cards.','Workspace tim':'Team workspace','Satu planner untuk seluruh tim. Perubahan langsung terlihat di layar semua anggota.':'One planner for the whole team. Changes show up on everyone\u2019s screen instantly.','Video & carousel':'Videos & carousels','Upload file konten langsung ke Google Drive. Tim tinggal buka atau unduh.':'Upload content files straight to Google Drive. The team can open or download them.','Report otomatis':'Automatic reports','Upload screenshot Insights, angkanya terbaca sendiri, lalu unduh report PDF Instagram, TikTok, dan Live.':'Upload Insights screenshots, the numbers are read for you, then download Instagram, TikTok, and Live PDF reports.','Bank ide & template':'Idea bank & templates','Simpan referensi, jadikan konten dengan satu klik, dan pakai template caption & hashtag.':'Save references, turn them into posts in one click, and reuse caption & hashtag templates.','Google Calendar':'Google Calendar','Jadwal tayang masuk ke Google Calendar masing-masing anggota, lengkap dengan pengingat hari ini.':'Publish dates go to each member\u2019s Google Calendar, plus today\u2019s reminders.','Lanjut ke planner kamu.':'Continue to your planner.','Report TikTok':'TikTok Report','Report Story':'Story Report','Report Bulanan':'Monthly Report','Report bulanan gabungan':'Combined monthly report','Report bulanan tersimpan':'Saved monthly reports','Instagram: insight otomatis':'Instagram: automatic insights','Cover Reels':'Reels cover','+ Report bulanan baru':'+ New monthly report','Bulan':'Month','Nama report':'Report name','Judul':'Title','Isi report':'Report contents','Pilih bagian yang mau dimasukkan. Report Instagram dan TikTok dipilih otomatis berdasarkan periode, atau pilih sendiri dari daftar.':'Choose the sections to include. Instagram and TikTok reports are picked automatically by period, or pick one yourself.','Preview':'Preview','Ke beranda':'Go to home','Buka menu':'Open menu','Report Instagram':'Instagram Report','+ Report baru':'+ New report','Report tersimpan per akun yang dipilih di sidebar.':'Reports are saved per account selected in the sidebar.','1. Akun & periode':'1. Account & period','Username Instagram':'Instagram username','Dari':'From','Sampai':'To','Bahasa report':'Report language','Warna':'Color','Logo':'Logo','Upload logo':'Upload logo','Hapus logo':'Remove logo','2. Screenshot Insights':'2. Insights screenshots','Isi angka banyak konten sekaligus':'Fill numbers for many posts at once','Pilih file CSV dari Meta Business Suite (Insights → Content → Export data): views, reach, likes, komentar, share, save, dan follows masuk ke tiap konten lewat link postingan, atau tanggal + caption kalau link belum diisi. Bisa juga screenshot daftar konten (views saja).':'Choose a CSV from Meta Business Suite (Insights → Content → Export data): views, reach, likes, comments, shares, saves and follows go to each post by its link, or by date + caption when the link is empty. A screenshot of the content list also works (views only).','2. Screenshot / CSV Insights':'2. Insights screenshots / CSV','Upload, seret, atau tempel (Ctrl+V / Cmd+V) screenshot Insights, atau file CSV':'Upload, drag, or paste (Ctrl+V / Cmd+V) Insights screenshots, or CSV files','Angka dibaca otomatis. Bisa banyak sekaligus. CSV dari Meta Business Suite (Insights → Export data): pilih semua file CSV sekaligus, angka dijumlah sesuai periode report.':'Numbers are read automatically. Several at once is fine. CSV from Meta Business Suite (Insights → Export data): select all the CSV files together, totals follow the report period.','Upload screenshot Insights Instagram':'Upload Instagram Insights screenshots','Angka dibaca otomatis dari screenshot. Bisa pilih beberapa sekaligus.':'Numbers are read from the screenshots automatically. You can pick several at once.','3. Cek angka':'3. Check the numbers','Kotak kuning diisi otomatis dari screenshot. Cek lagi sebelum diunduh, karena pembacaan otomatis bisa keliru.':'Yellow boxes were filled from the screenshots. Double-check them before downloading, as automatic reading can be wrong.','4. Preview':'4. Preview','Simpan report':'Save report','Posisi di report':'Position in report','Hapus screenshot':'Remove screenshot','Upload screenshot dari Insights → Followers, Views, dan Profile activity. Kalau Google terhubung, screenshot ikut tersimpan di Drive.':'Upload screenshots from Insights → Followers, Views, and Profile activity. If Google is connected, screenshots are also saved to Drive.','Preview Feed':'Feed Preview','Bank Ide':'Idea Bank','Template':'Templates','Sertakan ide':'Include ideas','Seret satu kotak ke kotak lain untuk menukar jadwalnya.':'Drag one tile onto another to swap their schedules.','Konten yang sudah terbit tidak bisa ditukar':'Published posts cannot be swapped','Jadwal kedua konten ditukar':'Schedules swapped','Simpan ide / referensi':'Save an idea / reference','Tempel link TikTok / IG / YouTube (opsional)':'Paste a TikTok / IG / YouTube link (optional)','Judul ide':'Idea title','Catatan: kenapa menarik, mau dibuat seperti apa…':'Notes: why it works, how we would make it…','Simpan ide':'Save idea','Batal edit':'Cancel edit','Cari ide…':'Search ideas…','Cari ide':'Search ideas','Belum dipakai':'Unused','Sudah dipakai':'Used','Jadikan konten':'Turn into post','Edit':'Edit','Link tidak valid':'Invalid link','Ide disimpan':'Idea saved','Ide diperbarui':'Idea updated','Ide dihapus':'Idea deleted','Hapus ide ini?':'Delete this idea?','Ide dijadikan konten':'Idea turned into a post','Template baru':'New template','Nama template':'Template name','Jenis':'Type','Isi':'Content','Gunakan {judul} dan {tanggal} untuk diisi otomatis dari konten.':'Use {judul} (title) and {tanggal} (date) to fill them in from the post automatically.','Simpan template':'Save template','Daftar template':'Template list','Salin':'Copy','Template disimpan':'Template saved','Template diperbarui':'Template updated','Template dihapus':'Template deleted','Hapus template ini?':'Delete this template?','Template tersalin':'Template copied','Template dipakai':'Template applied','Contoh template ditambahkan':'Example templates added','Pakai template':'Use a template','Platform':'Platform','File konten (video / carousel)':'Content files (video / carousel)','Upload file':'Upload files','Geser ke atas':'Move up','Geser ke bawah':'Move down','Upload video':'Upload video','Buka':'Open','Unduh':'Download','Hapus file':'Remove file','File terlampir':'Attached files','File disimpan di Google Drive milik yang meng-upload. Semua anggota tim bisa membuka dan mengunduhnya.':'Files are stored in the uploader\u2019s Google Drive. Every team member can open and download them.','Untuk carousel, pilih semua gambar sekaligus lalu atur urutannya dengan ↑ ↓. File disimpan di Google Drive milik yang meng-upload, dan semua anggota tim bisa membuka serta mengunduhnya.':'For a carousel, select all images at once, then reorder them with ↑ ↓. Files are stored in the uploader\u2019s Google Drive, and every team member can open and download them.','Hubungkan Google dulu di menu Data & Integrasi':'Connect Google first in Data & Integrations','File ter-upload ke Google Drive kamu':'File uploaded to your Google Drive','File ter-upload, tapi belum bisa dibagikan otomatis. Bagikan manual dari Google Drive.':'File uploaded, but it could not be shared automatically. Share it manually from Google Drive.','Hapus file ini dari konten?':'Remove this file from the post?','File dihapus dari konten':'File removed from post','Tunggu upload selesai dulu':'Wait for the upload to finish','Tim & Workspace':'Team & Workspace','Pilih workspace':'Choose workspace','Nama workspace':'Workspace name','+ Workspace baru':'+ New workspace','Keluar dari workspace':'Leave workspace','Anggota tim':'Team members','Anggota':'Member','Pemilik':'Owner','Peran':'Role','Keluarkan':'Remove','Batalkan':'Cancel','Undangan terkirim':'Invitation sent','Belum daftar':'Not registered yet','Menunggu persetujuan admin':'Waiting for admin approval','(Anda)':'(You)','Undang anggota':'Invite a member','Email anggota':'Member email','Undang':'Invite','Salin pesan undangan':'Copy invitation message','Aktivitas tim':'Team activity','Belum ada aktivitas.':'No activity yet.','Gagal memuat anggota.':'Could not load members.','Semua anggota bisa melihat dan mengubah semua konten, kalender, dan Report Live di workspace ini.':'Every member can view and edit all posts, the calendar, and Live Reports in this workspace.','Berhasil ditambahkan. Dia akan melihat workspace ini saat login.':'Added. They will see this workspace when they sign in.','Orang ini sudah jadi anggota.':'This person is already a member.','Undangan disimpan. Minta dia mendaftar di tethreal.site dengan email ini, lalu setujui akunnya di menu Pengguna.':'Invitation saved. Ask them to sign up at tethreal.site with this email, then approve their account in Users.','Gagal mengundang. Coba lagi.':'Could not invite. Try again.','Pesan undangan tersalin':'Invitation message copied','Nama workspace disimpan':'Workspace name saved','Gagal mengganti nama':'Could not rename','Anggota dikeluarkan':'Member removed','Gagal mengeluarkan anggota':'Could not remove member','Undangan dibatalkan':'Invitation cancelled','Gagal membatalkan undangan':'Could not cancel invitation','Workspace dibuat':'Workspace created','Gagal membuat workspace':'Could not create workspace','Gagal keluar dari workspace':'Could not leave workspace','Gagal memindahkan data ke workspace':'Could not move data to the workspace','Keluarkan anggota ini dari workspace?':'Remove this member from the workspace?','Keluar dari workspace ini? Kamu tidak bisa melihat datanya lagi kecuali diundang ulang.':'Leave this workspace? You won\u2019t see its data unless you are invited again.','Alamat email tidak valid. Cek lagi ejaannya.':'Invalid email address. Check the spelling.','Batas kirim email tercapai. Tunggu sekitar 1 jam lalu coba lagi.':'Email sending limit reached. Wait about 1 hour and try again.','Hapus workspace':'Delete workspace','Semua format':'All formats','Pasang aplikasi di HP':'Install the app on your phone','Pasang aplikasi':'Install app','Poster Canva':'Canva Posters','Poster dari template Canva':'Posters from Canva templates','Siapkan template di Canva, isi datanya di sini (posisi, syarat, fasilitas, kontak, foto), lalu unduh hasilnya sebagai PNG.':'Set up a template in Canva, fill in the details here (positions, requirements, benefits, contact, photo), then download the result as a PNG.','1. Pilih template':'1. Choose a template','2. Isi data ·':'2. Fill in ·','Nama desain':'Design name','(untuk nama file dan di Canva)':'(used for the file name and in Canva)','mis. Hospitality Greece – Des 2026':'e.g. Hospitality Greece – Dec 2026','Buat poster':'Make poster','3. Hasil':'3. Result','Nama akun / brand':'Account / brand names','Nama yang muncul di pilihan akun di sidebar (di bawah workspace). Mengganti nama tidak menghapus konten, Report Live, report, maupun link approval di dalamnya. Berlaku untuk semua anggota workspace.':'The names in the account picker in the sidebar (under the workspace). Renaming keeps all posts, Live sessions, reports and approval links. Applies to everyone in the workspace.','Akun media sosial':'Social media accounts','Daftar akun yang muncul di pilihan "Akun" saat membuat konten dan di Report Instagram / TikTok. Berlaku untuk semua anggota workspace ini.':'Accounts listed under "Account" when creating posts and in Instagram / TikTok reports. Shared with everyone in this workspace.','Tambah akun':'Add account','(bisa pilih lebih dari satu)':'(you can pick more than one)','Pilih minimal satu platform':'Choose at least one platform','Bisa pilih lebih dari satu':'You can pick more than one','Cari judul, caption, atau akun…':'Search title, caption, or account…','Belum diisi':'Not set','mis. @eliterecruitment.id':'e.g. @eliterecruitment.id','Akun yang memposting':'Posting account','Akun yang memposting (ketik baru atau pilih yang pernah dipakai)':'Posting account (type a new one or pick a previous one)','Kirim email':'Send email','Kirim report ini lewat email':'Email this report','Report persis seperti preview di bawah dikirim sebagai lampiran PDF. Daftar email tersimpan untuk semua anggota workspace.':'The report exactly as previewed below is sent as a PDF attachment. The email list is saved for everyone in the workspace.','Tambah':'Add','Pesan (opsional)':'Message (optional)','mis. Berikut report bulan ini, terima kasih.':'e.g. Here is this month\u2019s report, thank you.','Kirim report':'Send report','Kirim otomatis setiap bulan ke email ini, tiap tanggal':'Also send automatically every month to these emails, on day','nama@kantor.com':'name@company.com','Chat Tim':'Team Chat','Master file berisi semua data workspace ini (konten, report, Live, ide, template, akun, dan riwayat chat tim), disimpan di folder ':'The master file holds all of this workspace’s data (posts, reports, Live, ideas, templates, accounts and team chat history), saved in the ',' di Google Drive. Setiap bulan otomatis dibuat salinan di subfolder ':' folder in Google Drive. Every month a copy is kept automatically in the ','Tutup':'Close','Ganti nama chat':'Rename chat','Bunyi notifikasi saat te.threal terbuka':'Play a sound when te.threal is open','Lupa password?':'Forgot your password?','Masukkan email akun kamu. Kami kirim link untuk membuat password baru.':'Enter your account email and we will send you a link to create a new password.','Kirim link reset':'Send reset link','Cek email kamu':'Check your email','Tidak ada di kotak masuk? Cek folder Spam atau Promosi. Link berlaku 1 jam, dan hanya link terbaru yang bisa dipakai.':'Not in your inbox? Check Spam or Promotions. The link works for 1 hour, and only the newest link can be used.','Kirim ulang':'Resend','Pakai email lain':'Use another email','← Kembali ke halaman masuk':'← Back to sign in','Buat password baru':'Create a new password','Ulangi password baru':'Repeat the new password','Batal, kembali ke halaman masuk':'Cancel and go back to sign in','Memuat te.threal…':'Loading te.threal…','Pesan baru ↓':'New messages ↓','Tulis pesan… (ketik @ untuk tag)':'Write a message… (type @ to tag)','Lihat paket':'See plans','Chat tim & link approval':'Team chat & approval links','Report & integrasi Google':'Reports & Google integration','2 akun / brand, 3 anggota tim':'2 accounts / brands, 3 team members','Report Instagram, TikTok & Live':'Instagram, TikTok & Live reports','Performa konten':'Content performance','Google Drive & Calendar':'Google Drive & Calendar','Pengingat insight & bantuan prioritas':'Insight reminders & priority support','Bulanan':'Monthly','Tahunan':'Yearly','Hemat 17%':'Save 17%','Mata uang':'Currency','Mulai gratis, upgrade kapan saja saat tim kamu butuh lebih. Bayar bulanan, atau tahunan supaya hemat 2 bulan.':'Start free and upgrade whenever your team needs more. Pay monthly, or yearly to get 2 months free.','Disetujui':'Approved','Harga':'Pricing','Dari ide pertama, produksi, approval klien, sampai report bulanan, semuanya tercatat rapi.':'From the first idea through production, client approval and monthly reports, everything stays organised.','Workspace & chat tim':'Workspace & team chat','Satu planner untuk seluruh tim, ditambah chat tim dan chat pribadi. Perubahan langsung terlihat di layar semua anggota.':'One planner for the whole team, plus team and private chat. Changes show up on everyone’s screen instantly.','Notifikasi & pengingat':'Notifications & reminders','Pengingat jadwal posting, approval klien, pesan baru, dan insight yang belum diisi, langsung ke HP.':'Reminders for posting times, client approvals, new messages and missing insights, straight to your phone.','Upload screenshot Insights, angkanya terbaca sendiri. Unduh report PDF Instagram, TikTok, dan TikTok Live.':'Upload Insights screenshots and the numbers are read for you. Download Instagram, TikTok and TikTok Live PDF reports.','Report bulanan + email':'Monthly report + email','Gabungkan semua akun jadi satu report bulanan, lalu kirim PDF-nya ke atasan atau klien lewat email.':'Combine every account into one monthly report and email the PDF to your manager or client.','Link approval klien':'Client approval links','Kirim satu link, klien tinggal klik Setuju atau Minta revisi tanpa perlu login.':'Send one link and clients click Approve or Request revision, no sign-in needed.','Poster Canva otomatis':'Automatic Canva posters','Siapkan template di Canva, isi posisi dan syarat dari web, poster jadi dalam bentuk PNG.':'Set up a Canva template, fill in positions and requirements here, and get a PNG poster.','Google Drive & Calendar':'Google Drive & Calendar','Video dan carousel tersimpan rapi di Google Drive, jadwal tayang masuk ke Google Calendar tiap anggota.':'Videos and carousels stay organised in Google Drive, and publish dates land in each member’s Google Calendar.','Aplikasi di HP':'Phone app','Pasang te.threal di iPhone dan Android seperti aplikasi biasa, lengkap dengan bank ide, template, dan preview feed.':'Install te.threal on iPhone and Android like a regular app, with the idea bank, templates and feed preview.','Pilih paket yang pas.':'Pick the right plan.','Mulai gratis, upgrade kapan saja saat tim kamu butuh lebih. Harga dalam USD, ditagih bulanan.':'Start free and upgrade whenever your team needs more. Prices in USD, billed monthly.','selamanya':'forever','/ bulan':'/ month','Untuk mulai mencoba dan merencanakan sendiri.':'For trying things out and planning on your own.','Untuk tim kecil yang butuh kolaborasi dan report.':'For small teams that need collaboration and reports.','Semua fitur te.threal, tanpa batas.':'Every te.threal feature, no limits.','Mulai gratis':'Start free','Pilih Standard':'Choose Standard','Pilih Pro':'Choose Pro','Paling lengkap':'Everything included','1 workspace, 1 akun / brand':'1 workspace, 1 account / brand','Maksimal 2 anggota tim':'Up to 2 team members','Bank ide, template & preview feed':'Idea bank, templates & feed preview','Notifikasi di dalam web':'In-app notifications','Chat tim & report otomatis':'Team chat & automatic reports','Report bulanan & poster Canva':'Monthly reports & Canva posters','Semua fitur Free':'Everything in Free','3 akun / brand, 5 anggota tim':'3 accounts / brands, 5 team members','Chat tim & chat pribadi':'Team & private chat','Push notifikasi ke HP':'Push notifications to your phone','Google Drive & Google Calendar':'Google Drive & Google Calendar','Report Instagram & TikTok':'Instagram & TikTok reports','Semua fitur Standard':'Everything in Standard','Akun, anggota & workspace tanpa batas':'Unlimited accounts, members & workspaces','Report TikTok Live':'TikTok Live reports','Report bulanan PDF + kirim email':'Monthly PDF report + email','Kirim report otomatis tiap bulan':'Automatic monthly report emails','Pengingat insight mingguan':'Weekly insight reminders','Bantuan prioritas':'Priority support','Kamu perlu masuk atau membuat akun dulu sebelum memilih paket.':'You need to sign in or create an account before choosing a plan.','Langganan':'Subscription','Paket kamu':'Your plan','Setelah memilih paket berbayar, tim te.threal akan menghubungi email kamu untuk pembayaran. Paket aktif setelah pembayaran dikonfirmasi.':'After you choose a paid plan, the te.threal team will email you about payment. The plan turns on once payment is confirmed.','Paket':'Plan','Caption yang akan diposting, lengkap dengan hashtag…':'The caption to post, including hashtags…','Script':'Script','Naskah / alur video: hook, scene, voice over, teks di layar…':'Video script / flow: hook, scenes, voice-over, on-screen text…','+ Chat pribadi':'+ Private chat','Cari orang lewat email lengkapnya':'Find someone by their full email','Cari':'Search','Foto profil':'Profile photo','Muncul di chat dan daftar anggota tim. JPG/PNG, otomatis dipotong persegi.':'Shown in chat and the team member list. JPG/PNG, cropped to a square automatically.','Ganti foto':'Change photo','Hapus foto':'Remove photo','Chat tim':'Team chat','Notifikasi':'Notifications','Tandai semua dibaca':'Mark all as read','Aktifkan di perangkat ini':'Turn on for this device','Kirim tes':'Send test','Matikan di perangkat ini':'Turn off for this device','Tulis pesan… (Enter untuk kirim, Shift+Enter baris baru)':'Write a message… (Enter to send, Shift+Enter for a new line)','Tulis pesan':'Write a message','Kirim':'Send','+ Grup':'+ Group','+ Pribadi':'+ Private','Nama grup':'Group name','mis. Tim Konten Elite':'e.g. Elite Content Team','Tambah anggota lewat email':'Add members by email','Buat grup':'Create group','Batal':'Cancel','Info grup':'Group info','Tutup info grup':'Close group info','Ganti nama':'Rename','Keluar dari grup':'Leave group',"Receipt Iklan":"Ad Receipts","Report Ads":"Ads Report","Advertising":"Advertising","+ Receipt baru":"+ New receipt","Tempel (Ctrl+V / Cmd+V) screenshot bukti transfer di halaman ini untuk langsung membuat receipt baru.":"Paste (Ctrl+V / Cmd+V) a transfer screenshot on this page to start a new receipt right away.","1. Bukti transfer":"1. Proof of transfer","Upload, seret, atau tempel bukti transfer":"Upload, drag, or paste the proof of transfer","Klik untuk pilih gambar, seret ke sini, atau tekan Ctrl+V / Cmd+V. Tanggal, jam, nominal, dan rekening penerima dibaca otomatis.":"Click to choose an image, drag it here, or press Ctrl+V / Cmd+V. The date, time, amount and recipient account are read automatically.","2. Detail pembayaran":"2. Payment details","Kotak kuning diisi otomatis dari bukti transfer. Cek lagi sebelum diunduh.":"Yellow boxes were filled from the proof of transfer. Double-check them before downloading.","Akun iklan":"Ad account","Keperluan":"Purpose","Top up saldo iklan":"Ad balance top-up","Pembayaran tagihan iklan":"Ad bill payment","Lainnya":"Other","Tanggal transfer":"Transfer date","Jam transfer":"Transfer time","Nominal":"Amount","Mata uang":"Currency","Nama penerima":"Recipient name","Bank penerima":"Recipient bank","No. rekening penerima":"Recipient account no.","No. referensi":"Reference no.","No. receipt":"Receipt no.","Bahasa receipt":"Receipt language","Keterangan (opsional)":"Note (optional)","mis. Top up kampanye Loker Jepang November":"e.g. Top-up for the November Japan jobs campaign","3. Logo & kop":"3. Logo & letterhead","Berlaku untuk semua receipt dan Report Ads di workspace ini.":"Applies to every receipt and Ads Report in this workspace.","Nama perusahaan":"Company name","mis. PT Elite Recruitment":"e.g. PT Elite Recruitment","Alamat / kontak (opsional)":"Address / contact (optional)","Nama penanda tangan (opsional)":"Signatory name (optional)","Simpan receipt":"Save receipt","Report Meta Ads & TikTok Ads dari screenshot Ads Manager.":"Meta Ads & TikTok Ads reports from Ads Manager screenshots.","Nama kampanye (opsional)":"Campaign name (optional)","Tujuan iklan":"Ad objective","Leads / prospek":"Leads","Pesan (WhatsApp / DM)":"Messages (WhatsApp / DM)","Awareness / jangkauan":"Awareness / reach","Penjualan / konversi":"Sales / conversions","Install aplikasi":"App installs","Nama hasil":"Result name","mis. Leads, Pesan, Pendaftar":"e.g. Leads, Messages, Sign-ups","2. Screenshot Ads Manager":"2. Ads Manager screenshots","2. Data Ads Manager":"2. Ads Manager data","Upload CSV atau screenshot Ads Manager":"Upload an Ads Manager CSV or screenshots","Paling akurat: export CSV dari Meta Ads Manager (tab Kampanye → Ekspor → CSV). Semua kampanye, biaya, hasil, jangkauan, impresi, dan klik terbaca otomatis. Screenshot juga bisa, angkanya dibaca otomatis.":"Most accurate: export a CSV from Meta Ads Manager (Campaigns tab → Export → CSV). Every campaign, spend, result, reach, impression and click is read automatically. Screenshots also work; their numbers are read automatically.","Upload, seret, atau tempel screenshot":"Upload, drag, or paste screenshots","Screenshot tabel kampanye atau ringkasan di Meta Ads Manager / TikTok Ads Manager. Angka dibaca otomatis.":"Screenshots of the campaign table or overview in Meta Ads Manager / TikTok Ads Manager. Numbers are read automatically.","Kotak kuning diisi otomatis dari screenshot. CTR, CPC, CPM, biaya per hasil, dan frekuensi dihitung sendiri kalau dikosongkan.":"Yellow boxes were filled from the screenshots. CTR, CPC, CPM, cost per result and frequency are calculated if left empty.","Catatan / insight (opsional)":"Notes / insight (optional)","mis. Biaya per lead turun 18% setelah ganti materi video.":"e.g. Cost per lead fell 18% after switching the video creative.","Receipt iklan & Report Ads":"Ad receipts & Ads Report"
};
const RX=[
[/^Halo, (.+)$/,m=>'Hi, '+(m[1]==='Akun Saya'?'My Account':m[1])],
[/^Rata-rata per sesi: (.+) views · (.+) likes · (.+) komentar · (.+) · \+(.+) follower$/,m=>`Average per session: ${m[1]} views · ${m[2]} likes · ${m[3]} comments · ${m[4]} · +${m[5]} followers`],
[/^Hari ini: (\d+) konten harus tayang( ·)?$/,m=>`Today: ${m[1]} post${m[1]==='1'?'':'s'} due${m[2]||''}`],
[/^(\d+) terlambat$/,m=>m[1]+' overdue'],[/^Terlambat sejak (.+)$/,m=>'Overdue since '+m[1]],
[/^Jam (\d\d:\d\d) · (.+)$/,m=>`At ${m[1]} · ${EN[m[2]]||m[2]}`],[/^\+(\d+) lagi$/,m=>`+${m[1]} more`],
[/^Menyinkronkan (\d+)\/(\d+)…$/,m=>`Syncing ${m[1]}/${m[2]}…`],[/^(\d+) konten tersinkron ke Google Calendar\.$/,m=>`${m[1]} posts synced to Google Calendar.`],
[/^Minggu ke-(\d+) (.+)$/,m=>`Week ${m[1]} of ${m[2]}`],[/^Tahun (\d{4})$/,m=>'Year '+m[1]],
[/^(\d+) sesi terbaca · (.+) sampai (.+)$/,m=>`${m[1]} sessions found · ${m[2]} to ${m[3]}`],
[/^(\d+) sesi ditambahkan(?:, (\d+) diperbarui)?$/,m=>`${m[1]} sessions added${m[2]?`, ${m[2]} updated`:''}`],[/^(\d+) sesi$/,m=>m[1]+' sessions'],
[/^Rincian per (hari|minggu|bulan)$/,m=>'Breakdown by '+({hari:'day',minggu:'week',bulan:'month'})[m[1]]],
[/^Terakhir disimpan ke Drive: (.+)$/,m=>'Last saved to Drive: '+m[1]],[/^(\d+) akun menunggu persetujuan$/,m=>`${m[1]} account${m[1]==='1'?'':'s'} waiting for approval`],
[/^Akun (.+) sudah terdaftar\. Admin perlu menyetujuinya dulu sebelum Anda bisa masuk\.$/,m=>`The account ${m[1]} is registered. An admin needs to approve it before you can sign in.`],
[/^Dijadwalkan (.+)$/,m=>'Scheduled '+m[1]],[/^Akun (.+) ditambahkan$/,m=>`Account ${m[1]} added`],[/^Status: (.+)$/,m=>'Status: '+(EN[m[1]]||m[1])],
[/^Dibuat (?!oleh$)(.+)$/,m=>'Generated '+m[1]],[/^Google menolak akses: (.+)$/,m=>'Google denied access: '+(m[1]==='cek API & izin di Google Cloud.'?'check the APIs & permissions in Google Cloud.':m[1])],
[/^Google gagal merespons: (.+)$/,m=>'Google failed to respond: '+m[1]],[/^Gagal: (.+)$/,m=>'Failed: '+m[1]],
[/^(Report Live .+) - (.+)$/,m=>m[0]]
];
function tr(t){if(LANG!=='en'||t==null)return t;const k=String(t).trim();if(!k)return t;let r=EN[k];
 if(r===undefined){for(const [re,f] of RX){const m=k.match(re);if(m){r=f(m);break}}}
 return r===undefined?t:String(t).replace(k,()=>r)}
const I18N_ATTRS=['placeholder','aria-label','title','data-l'];
const I18O=new WeakMap();
function trText(n){const p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)||(p.closest&&p.closest('[data-nt]')))return;
 let o=I18O.get(n);const cur=n.nodeValue;if(!o||(cur!==o.t&&cur!==o.o)){o={o:cur,t:null};I18O.set(n,o)}
 const want=LANG==='en'?tr(o.o):o.o;o.t=want;if(cur!==want)n.nodeValue=want}
function trAttr(el,a){if(!el.hasAttribute(a)||el.closest('[data-nt]'))return;let m=I18O.get(el);if(!m){m={};I18O.set(el,m)}
 const cur=el.getAttribute(a);let o=m[a];if(!o||(cur!==o.t&&cur!==o.o)){o=m[a]={o:cur,t:null}}
 const want=LANG==='en'?tr(o.o):o.o;o.t=want;if(cur!==want)el.setAttribute(a,want)}
function trTree(root){if(!root)return;if(root.nodeType===3){trText(root);return}if(root.nodeType!==1)return;
 I18N_ATTRS.forEach(a=>trAttr(root,a));const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){if(n.nodeType===3)trText(n);else I18N_ATTRS.forEach(a=>trAttr(n,a))}}
const i18nObs=new MutationObserver(ms=>{if(LANG!=='en')return;ms.forEach(m=>{if(m.type==='childList')m.addedNodes.forEach(trTree);else if(m.type==='characterData')trText(m.target);else trAttr(m.target,m.attributeName)});i18nObs.takeRecords()});
i18nObs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:I18N_ATTRS});
{const c=window.confirm.bind(window);window.confirm=m=>c(tr(m))}
const durU=()=>LANG==='en'?['h','m','s']:['j','m','d'];
function setLang(l,opts){LANG=l==='en'?'en':'id';setTimeout(()=>{try{thmDraw()}catch(e){}},0);try{localStorage.setItem(LANG_KEY,LANG)}catch(e){}
 MONTHS.splice(0,12,...(LANG==='en'?MONTHS_EN:MONTHS_ID));DAYS.splice(0,7,...(LANG==='en'?DAYS_EN:DAYS_ID));
 document.documentElement.lang=LANG;document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('on',b.dataset.lang===LANG);b.setAttribute('aria-pressed',b.dataset.lang===LANG)});
 document.querySelectorAll('.langT').forEach(b=>b.textContent=LANG==='en'?'ID':'EN');
 if(typeof refreshLangViews==='function')refreshLangViews();trTree(document.body);i18nObs.takeRecords();
 if(opts&&opts.remote&&sb&&me)sb.auth.updateUser({data:{lang:LANG}}).catch(()=>{})}
let noGate=false;

const seed=b=>{const t=[['Gimana cara tidur? ya tinggal merem','tt','script',1,'Hiburan'],['5 kesalahan saat bikin hook','ig','jadwal',0,'Edukasi'],['Behind the scene bikin konten','ig','take',2,'Behind the scene'],['Rekomendasi tools gratis','fb','jadwal',3,'Edukasi'],['Review jujur produk favorit','yt','edit',5,'Testimoni'],['Thread: cara riset konten 15 menit','th','ide',6,'Edukasi'],['Carousel tips caption','ig','pub',-2,'Edukasi'],['Sketsa lucu kerja dari rumah','tt','pub',-4,'Hiburan'],['Q&A mingguan','yt','pub',-6,'Edukasi'],['Poll: konten apa minggu depan?','x','pub',-1,'Hiburan'],['Day in my life','tt','jadwal',8,'Behind the scene'],['Contoh konten edukasi','ig','script',10,'Edukasi']];
 return t.map((r,i)=>({id:b+i,title:r[0],pf:r[1],st:r[2],date:addD(r[3]),time:['09:00','12:00','19:00','20:30'][i%4],pil:r[4],cap:''}))};
const sampleState=()=>({order:['Akun Saya'],brands:{'Akun Saya':seed('s')},goals:{'Akun Saya':[{name:'Followers',pf:'ig',cur:1200,target:5000},{name:'Views bulan ini',pf:'tt',cur:48000,target:100000},{name:'Konten terbit bulan ini',pf:'ig',cur:4,target:20}]},sample:true,updated:0});
const norm=d=>{const ig=d.integ&&typeof d.integ==='object'?d.integ:{};const o={order:[],brands:{},goals:{},sample:!!d.sample,updated:+d.updated||0,integ:{autoDrive:!!ig.autoDrive,autoCal:!!ig.autoCal,driveId:ig.driveId?String(ig.driveId):undefined,driveIds:ig.driveIds&&typeof ig.driveIds==='object'?Object.fromEntries(Object.entries(ig.driveIds).filter(([k,v])=>typeof v==='string')):{},driveSnap:ig.driveSnap&&typeof ig.driveSnap==='object'?Object.fromEntries(Object.entries(ig.driveSnap).filter(([k,v])=>typeof v==='string')):{},archFolder:ig.archFolder?String(ig.archFolder):undefined,upFolder:ig.upFolder?String(ig.upFolder):undefined,driveSaved:+ig.driveSaved||0,cal:ig.cal&&typeof ig.cal==='object'?Object.fromEntries(Object.entries(ig.cal).filter(([k,v])=>Array.isArray(v)&&v[0]).map(([k,v])=>[String(k),[String(v[0]),String(v[1]||'')]])):{}}};
 const ord=Array.isArray(d.order)?d.order:Object.keys(d.brands||{});
 ord.forEach(n=>{n=String(n).slice(0,40);if(!n||o.brands[n])return;o.order.push(n);
  o.brands[n]=(Array.isArray(d.brands?.[n])?d.brands[n]:[]).filter(p=>p&&typeof p==='object').map(p=>({id:String(p.id||'p'+Math.random().toString(36).slice(2)),title:String(p.title||'Tanpa judul').slice(0,120),...pfPair(p),st:stOf(p.st)[0],date:/^\d{4}-\d\d-\d\d$/.test(p.date)?p.date:T,time:/^\d\d:\d\d$/.test(p.time)?p.time:'19:00',pil:String(p.pil||'Edukasi').slice(0,40),cap:String(p.cap||'').slice(0,5000),scr:String(p.scr||'').slice(0,10000),acc:String(p.acc||'').trim().slice(0,60),fmt:['reels','poster','carousel'].includes(p.fmt)?p.fmt:'',ev:p.ev?String(p.ev):undefined,evSig:p.evSig?String(p.evSig):undefined,files:Array.isArray(p.files)?p.files.filter(f=>f&&f.id).slice(0,30).map(f=>({id:String(f.id).slice(0,120),name:String(f.name||'file').slice(0,200),size:+f.size||0,mime:String(f.mime||'').slice(0,100),link:/^https:\/\/drive\.google\.com\//.test(f.link)?String(f.link).slice(0,300):'',by:String(f.by||'').slice(0,80),byId:String(f.byId||'').slice(0,60),at:String(f.at||'').slice(0,40)})):[],cover:p.cover&&p.cover.id?{id:String(p.cover.id).slice(0,120),name:String(p.cover.name||'cover').slice(0,200),size:+p.cover.size||0,mime:String(p.cover.mime||'').slice(0,100),link:/^https:\/\/drive\.google\.com\//.test(p.cover.link)?String(p.cover.link).slice(0,300):'',by:String(p.cover.by||'').slice(0,80),byId:String(p.cover.byId||'').slice(0,60),at:String(p.cover.at||'').slice(0,40)}:undefined,url:/^https?:\/\/\S+$/i.test(p.url||'')?String(p.url).slice(0,400):'',vraw:/^https?:\/\/\S+$/i.test(p.vraw||'')?String(p.vraw).slice(0,500):undefined,vedit:/^https?:\/\/\S+$/i.test(p.vedit||'')?String(p.vedit).slice(0,500):undefined,asgs:(()=>{const x=Array.isArray(p.asgs)?p.asgs:(p.asg?[p.asg]:[]);const v=x.filter(u=>typeof u==='string'&&/^[0-9a-f-]{8,40}$/i.test(u)).slice(0,20);return v.length?v:undefined})(),asgNames:Array.isArray(p.asgNames)?p.asgNames.slice(0,20).map(s=>String(s||'').slice(0,80)):(p.asgName?[String(p.asgName).slice(0,80)]:undefined),asgAt:p.asgAt?String(p.asgAt).slice(0,40):undefined,perf:p.perf&&typeof p.perf==='object'?Object.fromEntries(['views','reach','likes','comments','shares','saves','follows'].filter(k=>p.perf[k]!=null&&isFinite(+p.perf[k])).map(k=>[k,Math.abs(+p.perf[k])])):undefined,perfAt:p.perfAt?String(p.perfAt).slice(0,40):undefined,perfShot:p.perfShot?String(p.perfShot).slice(0,120):undefined,appr:p.appr&&(p.appr.s==='ok'||p.appr.s==='rev')?{s:p.appr.s,note:String(p.appr.note||'').slice(0,1000),by:String(p.appr.by||'').slice(0,60),at:String(p.appr.at||'').slice(0,40)}:undefined}));
  o.goals[n]=(Array.isArray(d.goals?.[n])?d.goals[n]:[]).map(g=>({name:String(g.name||'').slice(0,40),pf:okPf(g.pf),cur:+g.cur||0,target:+g.target||0})).filter(g=>g.name)});
 if(!o.order.length){o.order=['Akun Saya'];o.brands['Akun Saya']=[];o.goals['Akun Saya']=[]}
 o.live={};const LV=d.live&&typeof d.live==='object'?d.live:{};o.order.forEach(n=>{o.live[n]=(Array.isArray(LV[n])?LV[n]:[]).filter(r=>r&&typeof r==='object'&&/^\d{4}-\d\d-\d\d$/.test(r.date)).map(r=>({id:String(r.id||'l'+Math.random().toString(36).slice(2)),date:r.date,time:/^\d\d:\d\d$/.test(r.time)?r.time:'00:00',dur:Math.max(0,+r.dur||0),view:Math.max(0,+r.view||0),likes:Math.max(0,+r.likes||0),com:Math.max(0,+r.com||0),fol:+r.fol||0}))});
 const okU=u=>/^https?:\/\/[^\s]+$/i.test(String(u||''))?String(u).slice(0,500):'';
 o.ideas=(Array.isArray(d.ideas)?d.ideas:[]).filter(i=>i&&typeof i==='object'&&i.id).map(i=>({id:String(i.id).slice(0,80),title:String(i.title||'Tanpa judul').slice(0,120),url:okU(i.url),note:String(i.note||'').slice(0,2000),pf:okPf(i.pf),pil:String(i.pil||'Edukasi').slice(0,40),by:String(i.by||'').slice(0,80),byId:String(i.byId||'').slice(0,60),at:String(i.at||'').slice(0,40),used:String(i.used||'').slice(0,80)}));
 o.accs=(()=>{const seen=new Set();return (Array.isArray(d.accs)?d.accs:[]).map(a=>String(a||'').trim().slice(0,60)).filter(a=>{const k=accKey(a);if(!k||seen.has(k))return false;seen.add(k);return true}).slice(0,100)})();o.cvd=(Array.isArray(d.cvd)?d.cvd:[]).filter(x=>x&&/^[A-Za-z0-9_-]{4,80}$/.test(x.id)).slice(0,50).map(x=>({id:String(x.id),title:String(x.title||'').slice(0,120)}));o.tpls=(Array.isArray(d.tpls)?d.tpls:[]).filter(t=>t&&typeof t==='object'&&t.id).map(t=>({id:String(t.id).slice(0,80),name:String(t.name||'Template').slice(0,60),type:t.type==='hashtag'?'hashtag':t.type==='reply'?'reply':'caption',text:String(t.text||'').slice(0,3000),by:String(t.by||'').slice(0,80),at:String(t.at||'').slice(0,40)}));
 const IGK=['followers','netFollowers','follows','unfollows','peakFol','peakFolDate','views','viewsPrev','interactions','pctFol','pctNon','folPct','peakViews','peakViewsDate','poster','carousel','reel','viewers','vStories','vPosts','vReels','vLive','profileVisits','linkTaps','reached','videos','likes','comments','shares','profileViews','women','men','age1317','age1824','age2534','age3544','age4554','age5564','age65','ctry','active','newViewers','traffic','age55','sCount','sDays','sPerDay','sAvg','sReplies','sShares','sLikes','sProfile','sFollows','sLinks','sStickers','sNav','sTop','sTopDate','sTime','sDaily'];const DT=/^\d{4}-\d\d-\d\d$/;
 o.igr=(Array.isArray(d.igr)?d.igr:[]).filter(r=>r&&typeof r==='object'&&r.id&&DT.test(r.start)&&DT.test(r.end)).map(r=>{const m={},a={};IGK.forEach(k=>{const v=r.m&&r.m[k];if(k==='ctry'||k==='active'||k==='traffic'||k==='sTime'||k==='sDaily'){if(typeof v==='string'&&v.trim())m[k]=v.trim().slice(0,k==='sDaily'?2000:160)}else if(/Date$/.test(k)){if(DT.test(v))m[k]=v}else if(v!==''&&v!=null&&isFinite(+v))m[k]=+v;if(r.auto&&r.auto[k])a[k]=1});
  return {id:String(r.id).slice(0,80),pf:r.pf==='tt'||r.pf==='st'?r.pf:'ig',brand:String(r.brand||'').slice(0,40),handle:String(r.handle||'').replace(/^@/,'').slice(0,60),start:r.start,end:r.end,lang:r.lang==='id'?'id':'en',m,auto:a,shots:(Array.isArray(r.shots)?r.shots:[]).filter(x=>x&&x.id&&!/^local-/.test(x.id)).slice(0,12).map(x=>({id:String(x.id).slice(0,120),slot:['followers','views','type','profile','content','engage','other'].includes(x.slot)?x.slot:'other',name:String(x.name||'').slice(0,200)})),by:String(r.by||'').slice(0,80),at:String(r.at||'').slice(0,40)}});
 const K=d.kit&&typeof d.kit==='object'?d.kit:{};o.kit={color:/^#[0-9a-f]{6}$/i.test(K.color)?K.color:'#b3231f',logo:/^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(K.logo||'')&&K.logo.length<250000?K.logo:''};
 const AS=(v,n)=>String(v==null?'':v).slice(0,n);const ANUM=v=>v!==''&&v!=null&&isFinite(+v)&&+v>=0?+v:undefined;const APATH=/^[0-9a-f-]{36}\/[A-Za-z0-9_\-\/.]{1,120}$/;
 o.adr=(Array.isArray(d.adr)?d.adr:[]).filter(r=>r&&typeof r==='object'&&r.id).slice(0,2000).map(r=>({id:AS(r.id,80),acc:AS(r.acc,60).replace(/^@/,''),pf:['meta','tiktok','google','other'].includes(r.pf)?r.pf:'meta',purpose:r.purpose==='bill'?'bill':'topup',no:AS(r.no,40),date:/^\d{4}-\d\d-\d\d$/.test(r.date)?r.date:'',time:/^\d\d:\d\d$/.test(r.time)?r.time:'',amount:ANUM(r.amount),cur:r.cur==='USD'?'USD':'IDR',
  name:AS(r.name,80),bank:AS(r.bank,60),rek:AS(r.rek,40),ref:AS(r.ref,60),note:AS(r.note,300),proof:APATH.test(r.proof||'')?r.proof:'',lang:r.lang==='en'?'en':'id',by:AS(r.by,80),at:AS(r.at,40),auto:r.auto&&typeof r.auto==='object'?Object.fromEntries(Object.keys(r.auto).filter(k=>/^[a-z]{2,8}$/.test(k)).map(k=>[k,1])):{}}));
 const ADK=['spend','results','cpr','reach','impr','clicks','ctr','cpc','cpm','freq','vviews','lpv','clicksAll'];
 o.adrep=(Array.isArray(d.adrep)?d.adrep:[]).filter(r=>r&&typeof r==='object'&&r.id&&/^\d{4}-\d\d-\d\d$/.test(r.start)&&/^\d{4}-\d\d-\d\d$/.test(r.end)).slice(0,1000).map(r=>{const m={},a={};ADK.forEach(k=>{const v=ANUM(r.m&&r.m[k]);if(v!==undefined)m[k]=v;if(r.auto&&r.auto[k])a[k]=1});
  return {id:AS(r.id,80),acc:AS(r.acc,60).replace(/^@/,''),pf:r.pf==='tiktok'?'tiktok':'meta',start:r.start,end:r.end,title:AS(r.title,120),obj:AS(r.obj,40),resl:AS(r.resl,40),cur:r.cur==='USD'?'USD':'IDR',m,auto:a,shots:(Array.isArray(r.shots)?r.shots:[]).filter(x=>APATH.test(x)).slice(0,8),note:AS(r.note,1500),lang:r.lang==='en'?'en':'id',by:AS(r.by,80),at:AS(r.at,40),camps:(Array.isArray(r.camps)?r.camps:[]).filter(c=>c&&typeof c==='object').slice(0,300).map(c=>{const o={n:AS(c.n,160),st:AS(c.st,30),on:!!c.on};['res','reach','impr','spend','clk','clkAll','lpv'].forEach(k=>{const v=ANUM(c[k]);if(v!==undefined)o[k]=v});if(/^\d{4}-\d\d-\d\d$/.test(c.end||''))o.end=c.end;return o}),csv:!!r.csv,inv:(()=>{const v=r.inv;if(!v||typeof v!=='object')return null;const o={};['bill','fund','vat','vatRate','open','bal'].forEach(k=>{const x=ANUM(v[k]);if(x!==undefined)o[k]=x});o.tx=(Array.isArray(v.tx)?v.tx:[]).filter(t=>t&&/^\d{4}-\d\d-\d\d$/.test(t.d)).slice(0,400).map(t=>({d:t.d,a:ANUM(t.a)||0,t:t.t==='f'?'f':'c'}));o.ok=!!v.ok;o.auto=v.auto&&typeof v.auto==='object'?Object.fromEntries(Object.keys(v.auto).filter(k=>['bill','fund','vat','vatRate','open'].includes(k)).map(k=>[k,1])):{};return Object.keys(o).length>3||o.tx.length?o:null})()}});
 {const D=/^\d{4}-\d\d-\d\d$/;const SK=['cover','ig','tt','st','ads','live','perf','content'];const ids=v=>Array.isArray(v)?v.map(x=>AS(x,80)).filter(Boolean).slice(0,30):'auto';o.mbr=(Array.isArray(d.mbr)?d.mbr:[]).filter(r=>r&&typeof r==='object'&&r.id&&D.test(r.start)&&D.test(r.end)).slice(0,600).map(r=>({id:AS(r.id,80),brand:AS(r.brand,40),name:AS(r.name,60),title:AS(r.title,60),start:r.start,end:r.end,lang:r.lang==='en'?'en':'id',secs:Object.fromEntries(SK.map(k=>[k,!r.secs||r.secs[k]!==false])),ig:ids(r.ig),tt:ids(r.tt),st:ids(r.st),ads:ids(r.ads),acc:AS(r.acc,60),by:AS(r.by,60),at:AS(r.at,40)}))}
 {const PPK=['views','reach','likes','comments','shares','saves'];o.adpp=(Array.isArray(d.adpp)?d.adpp:[]).filter(r=>r&&typeof r==='object'&&r.id).slice(0,1000).map(r=>({id:AS(r.id,80),acc:AS(r.acc,60).replace(/^@/,''),title:AS(r.title,120),cost:ANUM(r.cost),cur:r.cur==='USD'?'USD':'IDR',rc:AS(r.rc,80),lang:r.lang==='en'?'en':'id',note:AS(r.note,1500),by:AS(r.by,80),at:AS(r.at,40),
  posts:(Array.isArray(r.posts)?r.posts:[]).filter(q=>q&&typeof q==='object').slice(0,20).map(q=>{const m={},a={};PPK.forEach(k=>{const v=ANUM(q.m&&q.m[k]);if(v!==undefined)m[k]=v;if(q.auto&&q.auto[k])a[k]=1});
   return {id:AS(q.id||uid('pq'),80),type:['feed','reels','carousel','story'].includes(q.type)?q.type:'feed',date:/^\d{4}-\d\d-\d\d$/.test(q.date)?q.date:'',link:/^https?:\/\/\S{3,300}$/.test(q.link||'')?q.link:'',m,auto:a,shots:(Array.isArray(q.shots)?q.shots:[]).filter(x=>APATH.test(x)).slice(0,6)}})}))}
 o.adacc=(()=>{const seen=new Set();return (Array.isArray(d.adacc)?d.adacc:[]).map(a=>AS(a,60).trim().replace(/^@/,'')).filter(a=>{const k=a.toLowerCase();if(!a||seen.has(k))return false;seen.add(k);return true}).slice(0,300)})();
 o.adpay=(Array.isArray(d.adpay)?d.adpay:[]).filter(x=>x&&typeof x==='object'&&x.id&&(x.name||x.rek)).slice(0,300).map(x=>({id:AS(x.id,80),name:AS(x.name,80),bank:AS(x.bank,60),rek:AS(x.rek,40),acc:AS(x.acc,60).replace(/^@/,''),pf:['meta','tiktok','google','other'].includes(x.pf)?x.pf:'',used:AS(x.used,40)}));
 {const K=d.adkit&&typeof d.adkit==='object'?d.adkit:{};o.adkit={color:/^#[0-9a-f]{6}$/i.test(K.color)?K.color:'#1445ce',logo:/^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(K.logo||'')&&K.logo.length<250000?K.logo:'',company:AS(K.company,80),addr:AS(K.addr,160),sign:AS(K.sign,60)}}
 o.moments=(Array.isArray(d.moments)?d.moments:[]).filter(m=>m&&m.id&&/^\d{4}-\d\d-\d\d$/.test(m.date)).map(m=>({id:String(m.id).slice(0,80),date:m.date,name:String(m.name||'Momen').slice(0,80),note:String(m.note||'').slice(0,300),by:String(m.by||'').slice(0,80)}));
 return o};
let S=null,brand=null;
const posts=()=>S.brands[brand];
let filt=new Set(Object.keys(PF));
const vis=()=>posts().filter(p=>pfsOf(p).some(k=>filt.has(k)));

/* ---------- Supabase: auth, approval, data ---------- */
const CFG=window.PLANNER_CONFIG||{};
/* Link dari email (reset password / konfirmasi): baca dulu sebelum supabase-js membersihkan URL */
const URLP=(()=>{const h=new URLSearchParams(location.hash.replace(/^#/,'')),q=new URLSearchParams(location.search);const g=k=>h.get(k)||q.get(k);return {type:g('type'),err:g('error_code')||g('error'),errDesc:g('error_description')}})();
let RECOVERY=URLP.type==='recovery';try{if(RECOVERY)sessionStorage.setItem('tt-recovery','1');else if(sessionStorage.getItem('tt-recovery')==='1')RECOVERY=true}catch(e){}
const bootDone=()=>document.body.classList.add('ready');setTimeout(bootDone,10000);
const sb=(window.supabase&&CFG.SUPABASE_URL&&!/xxxx/.test(CFG.SUPABASE_URL))?window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY):null;
let me=null,profile=null,saving=false,dirty=false,tmr=null,pendingRemote=null;
const emptyState=()=>({order:['Akun Saya'],brands:{'Akun Saya':[]},goals:{'Akun Saya':[]},ideas:[],tpls:[],sample:false,updated:0,integ:{}});
S=emptyState();brand=S.order[0];
const cacheKey=()=>'planner-cache-'+(me?me.id:'none');
const setSync=t=>{$('sync').textContent=t};
const anyOpen=()=>[...document.querySelectorAll('dialog')].some(d=>d.open);
function applyRemote(d){if(anyOpen()){pendingRemote=d;return}S=norm(d);if(!S.brands[brand])brand=S.order[0];fillBrands();render()}
function save(skipDrive){S.updated=Date.now();if(!skipDrive)scheduleDrive();try{localStorage.setItem(cacheKey(),JSON.stringify(S))}catch(e){}
 if(!sb||!me)return;clearTimeout(tmr);setSync('Menyimpan…');tmr=setTimeout(flush,800)}
async function flush(){if(saving){dirty=true;return}saving=true;tmr=null;
 let err=null;if(WS&&!wsBusy)err=await pushItems();const r=await savePersonal();
 setSync(err||(r&&r.error)?'Gagal menyimpan ke server · tersimpan di perangkat ini':'Tersimpan di server');
 saving=false;if(dirty){dirty=false;flush()}}
async function loadData(){if(WS&&(tmr||dirty)){clearTimeout(tmr);tmr=null;await flush()}WS=null;synced=new Map();const {data,error}=await sb.from('planner').select('data').eq('user_id',me.id).maybeSingle();
 const personal=(data&&data.data)||{};legacy=personal.legacy||null;S=norm(personal);if(!S.integ)S.integ={};
 if(error){setSync('Server tidak terjangkau · memakai data di perangkat ini');brand=S.order[0];fillBrands();render();return}
 await wsInit(personal)}

const lmsg=(t,kind)=>{const m=$('lmsg');m.textContent=t||'';m.className='lmsg'+(kind?' '+kind:'')};
const showForm=w=>{$('fIn').hidden=w!=='in';$('fUp').hidden=w!=='up';$('fReset').hidden=w!=='reset';$('fForgot').hidden=w!=='forgot';$('tabIn').classList.toggle('on',w==='in');$('tabUp').classList.toggle('on',w==='up');$('authBox').querySelector('.tabs').hidden=w==='reset'||w==='forgot';lmsg('')};
$('tabIn').onclick=()=>{history.replaceState(null,'','#masuk');showForm('in')};$('tabUp').onclick=()=>{history.replaceState(null,'','#daftar');showForm('up')};
/* Ingat saya: kalau tidak dicentang, sesi berakhir saat tab/aplikasi ditutup */
function rememberSet(on,email){try{localStorage.setItem('tt-remember',on?'1':'0');if(on&&email)localStorage.setItem('tt-email',email);else localStorage.removeItem('tt-email');sessionStorage.setItem('tt-sess','1')}catch(e){}}
try{const em=localStorage.getItem('tt-email');if(em&&!$('inEmail').value)$('inEmail').value=em;if(localStorage.getItem('tt-remember')==='0')$('inRemember').checked=false}catch(e){}
/* Intip password (ikon mata) di semua kolom password */
const EYE='<svg class="on" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg><svg class="off" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/></svg>';
function pwHideAll(){document.querySelectorAll('.pwf input').forEach(i=>{i.type='password'});document.querySelectorAll('.pweye').forEach(b=>{b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',LANG==='en'?'Show password':'Lihat password')})}
document.querySelectorAll('input[type="password"]').forEach(inp=>{const w=document.createElement('span');w.className='pwf';inp.parentNode.insertBefore(w,inp);w.appendChild(inp);
 const b=document.createElement('button');b.type='button';b.className='pweye';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',LANG==='en'?'Show password':'Lihat password');b.setAttribute('data-nt','');b.innerHTML=EYE;w.appendChild(b);
 b.addEventListener('mousedown',e=>e.preventDefault());b.addEventListener('click',()=>{const show=inp.type==='password';const st=inp.selectionStart,en2=inp.selectionEnd;inp.type=show?'text':'password';b.setAttribute('aria-pressed',String(show));b.setAttribute('aria-label',show?(LANG==='en'?'Hide password':'Sembunyikan password'):(LANG==='en'?'Show password':'Lihat password'));inp.focus();try{inp.setSelectionRange(st,en2)}catch(e){}});
 inp.form&&inp.form.addEventListener('submit',()=>{inp.type='password';b.setAttribute('aria-pressed','false')},true)});
const authErr=e=>{const m=String(e&&e.message||'');return /different from the old|same_password/i.test(m)?(LANG==='en'?'The new password must be different from your old one.':'Password baru harus berbeda dari password lama.'):/session|jwt|expired|missing/i.test(m)?(LANG==='en'?'This reset link has expired. Ask for a new one from the sign-in page.':'Link reset sudah kedaluwarsa. Minta link baru dari halaman masuk.'):/weak|pwned/i.test(m)?(LANG==='en'?'That password is too easy to guess. Use a mix of letters, numbers and symbols.':'Password terlalu mudah ditebak. Pakai campuran huruf, angka, dan simbol.'):/invalid login/i.test(m)?'Email atau password salah.':/address.*invalid|email_address_invalid/i.test(m)?'Alamat email tidak valid. Cek lagi ejaannya.':/email rate limit/i.test(m)?'Batas kirim email tercapai. Tunggu sekitar 1 jam lalu coba lagi.':/not confirmed/i.test(m)?'Email belum dikonfirmasi. Cek kotak masuk email Anda.':/already registered|already exists/i.test(m)?'Email ini sudah terdaftar. Silakan masuk.':/rate|too many/i.test(m)?'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.':/password/i.test(m)?'Password terlalu lemah, minimal 8 karakter.':'Gagal: '+m};
$('fIn').onsubmit=async e=>{e.preventDefault();if(!sb){lmsg('config.js belum diisi. Lihat README.md.','err');return}pwHideAll();
 const rem=$('inRemember').checked,em=$('inEmail').value.trim();rememberSet(rem,em);
 $('inBtn').disabled=true;lmsg('Memeriksa…');const {error}=await sb.auth.signInWithPassword({email:em,password:$('inPass').value});
 $('inBtn').disabled=false;if(error)lmsg(authErr(error),'err')};
$('fUp').onsubmit=async e=>{e.preventDefault();if(!sb){lmsg('config.js belum diisi. Lihat README.md.','err');return}
 $('upBtn').disabled=true;lmsg('Membuat akun…');
 const {data,error}=await sb.auth.signUp({email:$('upEmail').value.trim(),password:$('upPass').value,options:{data:{name:$('upName').value.trim()},emailRedirectTo:location.origin}});
 $('upBtn').disabled=false;if(error){lmsg(authErr(error),'err');return}
 if(!data.session){showForm('in');lmsg('Akun dibuat. Buka email Anda untuk konfirmasi, lalu masuk.','ok')}};
function openForgot(){showForm('forgot');$('fgAsk').hidden=false;$('fgSent').hidden=true;$('fgEmail').value=$('inEmail').value.trim();setTimeout(()=>$('fgEmail').focus(),50)}
$('forgot').onclick=()=>{if(location.hash!=='#lupa')location.hash='lupa';else openForgot()};
let fgTimer=null;
function fgCooldown(sec){const b=$('fgResend'),en=LANG==='en';clearInterval(fgTimer);let t=sec;const upd=()=>{b.disabled=t>0;b.textContent=t>0?(en?`Resend in ${t}s`:`Kirim ulang dalam ${t} detik`):(en?'Resend':'Kirim ulang')};upd();fgTimer=setInterval(()=>{t--;upd();if(t<=0)clearInterval(fgTimer)},1000)}
async function fgSend(){const en=LANG==='en';const em=$('fgEmail').value.trim().toLowerCase();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){lmsg(en?'Type a valid email address.':'Ketik alamat email yang valid.','err');$('fgEmail').focus();return}if(!sb)return;
 const b=$('fgBtn');b.disabled=true;lmsg(en?'Sending…':'Mengirim…');
 const {error}=await sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin});b.disabled=false;
 if(error){lmsg(authErr(error),'err');return}
 lmsg('');$('fgAsk').hidden=true;$('fgSent').hidden=false;$('fgTo').textContent=en?`If ${em} has a te.threal account, a reset link is on its way.`:`Kalau ${em} terdaftar di te.threal, link reset sedang dikirim ke sana.`;fgCooldown(60)}
$('fForgot').onsubmit=e=>{e.preventDefault();fgSend()};
$('fgResend').onclick=()=>fgSend();
$('fgOther').onclick=()=>{$('fgSent').hidden=true;$('fgAsk').hidden=false;$('fgEmail').select();lmsg('')};
$('fgBack').onclick=()=>{location.hash='masuk'};
function showRecovery(){showLogin();showForm('reset');$('landing').hidden=true;$('site').hidden=false;$('authBox').hidden=false;$('waitBox').hidden=true;
 sb.auth.getSession().then(({data:{session}})=>{$('resetFor').textContent=session&&session.user?(LANG==='en'?'For ':'Untuk ')+session.user.email:'';if(!session)lmsg(LANG==='en'?'This reset link has expired. Ask for a new one below.':'Link reset sudah kedaluwarsa atau sudah dipakai. Minta link baru dari halaman masuk.','err')});
 lmsg(LANG==='en'?'Enter your new password.':'Masukkan password baru Anda.');bootDone();setTimeout(()=>$('newPass').focus(),50)}
const endRecovery=()=>{RECOVERY=false;try{sessionStorage.removeItem('tt-recovery')}catch(e){}};
$('fReset').onsubmit=async e=>{e.preventDefault();const en=LANG==='en';const p1=$('newPass').value,p2=$('newPass2').value;
 if(p1!==p2){lmsg(en?'The two passwords do not match.':'Kedua password tidak sama. Ketik ulang.','err');$('newPass2').focus();return}
 const b=$('resetBtn');b.disabled=true;lmsg(en?'Saving…':'Menyimpan…');
 const {error}=await sb.auth.updateUser({password:p1});b.disabled=false;if(error){lmsg(authErr(error),'err');return}
 endRecovery();$('fReset').reset();lmsg(en?'Password updated. Signing you in…':'Password diperbarui. Masuk ke planner…','ok');history.replaceState(null,'',location.pathname+'#dashboard');showForm('in');gate()};
$('resetCancel').onclick=async()=>{endRecovery();$('fReset').reset();try{await sb.auth.signOut()}catch(e){}history.replaceState(null,'',location.pathname+'#masuk');showForm('in');lmsg('')};
const signOut=async()=>{try{ntStop();dmStop();PLAN_EFF=null;PLAN_BEST=null}catch(e){}if(wsChan){try{sb.removeChannel(wsChan)}catch(e){}wsChan=null}WS=null;WSL=[];synced=new Map();try{if(me)localStorage.removeItem('planner-gtok-'+me.id)}catch(e){}gTok=null;gExp=0;gLinked=false;gEv={};if(sb)await sb.auth.signOut();me=null;profile=null;S=emptyState();location.hash='beranda';gate()};
$('logout').onclick=signOut;$('waitOut').onclick=signOut;$('waitCheck').onclick=()=>gate();

/* Decides what the visitor sees: login, waiting room, or the planner. */
let gated=false;
async function gate(){if(!sb){showLogin();bootDone();lmsg('config.js belum diisi. Lihat README.md.','err');return}
 if(RECOVERY){showRecovery();return}
 if(!gate.remChecked){gate.remChecked=true;try{if(localStorage.getItem('tt-remember')==='0'&&!sessionStorage.getItem('tt-sess')){await sb.auth.signOut({scope:'local'})}}catch(e){}}
 const {data:{session}}=await sb.auth.getSession();me=session?session.user:null;if(me&&me.user_metadata&&/^(id|en)$/.test(me.user_metadata.lang||'')&&me.user_metadata.lang!==LANG)setLang(me.user_metadata.lang);
 if(!me){showLogin();bootDone();if(URLP.err){history.replaceState(null,'',location.pathname+'#masuk');showPublic();lmsg(/otp_expired|expired/i.test(URLP.err+' '+(URLP.errDesc||''))?(LANG==='en'?'That email link has expired or was already used. Ask for a new one.':'Link dari email sudah kedaluwarsa atau sudah dipakai. Minta link baru, lalu buka link terbaru.'):(URLP.errDesc||URLP.err),'err');URLP.err=null}return}
 const {data:p}=await sb.from('profiles').select('*').eq('id',me.id).maybeSingle();profile=p;
 if(!p||p.status!=='approved'){$('authBox').hidden=true;$('waitBox').hidden=false;$('waitT').textContent=p&&p.status==='rejected'?'Akses ditolak':'Menunggu persetujuan';
  $('waitP').textContent=p&&p.status==='rejected'?'Admin tidak menyetujui akun ini. Hubungi pemilik planner jika ini keliru.':'Akun '+me.email+' sudah terdaftar. Admin perlu menyetujuinya dulu sebelum Anda bisa masuk.';
  document.body.classList.remove('inapp');$('landing').hidden=true;$('site').hidden=false;lmsg('');bootDone();return}
 $('navAdmin').hidden=!p.is_admin;gated=true;setMember(true);await loadData();{const hh=location.hash.slice(1);if(!VIEWS.includes(hh)&&!HOME_H.includes(hh))location.hash='dashboard';else route();}bootDone();initGoogle();try{const wp=localStorage.getItem('tethreal-want-plan');if(wp){localStorage.removeItem('tethreal-want-plan');PLAN_PICK=wp;location.hash='langganan'}}catch(e){}try{ntStart();dmStart();renderHello()}catch(e){}try{mtRender()}catch(e){}}
/* Public pages: landing (#beranda) and the login card (#masuk / #daftar). */
function showPublic(){const h=location.hash.slice(1);const auth=h==='masuk'||h==='daftar'||h==='lupa'||!$('waitBox').hidden||!$('fReset').hidden||RECOVERY;
 $('landing').hidden=auth;$('site').hidden=!auth;if(auth&&$('waitBox').hidden&&$('fReset').hidden){if(h==='lupa'){if($('fForgot').hidden)openForgot()}else showForm(h==='daftar'?'up':'in')}scrollHome(h)}
function showLogin(){gated=false;setMember(false);setTimeout(()=>{try{mtRender()}catch(e){}},0);document.body.classList.remove('inapp');$('authBox').hidden=false;$('waitBox').hidden=true;showPublic()}
if(sb)sb.auth.onAuthStateChange((ev,ses)=>{if(ev==='SIGNED_IN'&&gated&&me&&ses&&ses.user&&ses.user.id===me.id)return;if(ev==='PASSWORD_RECOVERY'){RECOVERY=true;try{sessionStorage.setItem('tt-recovery','1')}catch(e){}showRecovery();return}if(RECOVERY&&ev==='SIGNED_IN')return;if((ev==='SIGNED_IN'&&!noGate)||ev==='SIGNED_OUT')setTimeout(gate,0)});

/* Admin: approve or reject accounts */
let ADM={list:[],f:'all'};
async function loadUsers(){if(!profile||!profile.is_admin)return;$('admMsg').textContent='Memuat…';
 const {data,error}=await sb.rpc('admin_users');
 if(error){$('admMsg').textContent='Gagal memuat pengguna.';return}ADM.list=data||[];renderUsers()}
function renderUsers(){const en=LANG==='en',data=ADM.list;const pend=data.filter(u=>u.status==='pending').length;$('admMsg').textContent=pend?(en?`${pend} account(s) waiting for approval`:pend+' akun menunggu persetujuan'):(en?'No one is waiting':'Tidak ada yang menunggu');
 const lab={pending:[en?'Pending':'Menunggu','#e8a317'],approved:[en?'Approved':'Disetujui','#16a34a'],rejected:[en?'Rejected':'Ditolak','#e70b4b']};
 const cnt=k=>k==='all'?data.length:data.filter(u=>u.status===k).length;
 $('admFilter').innerHTML=[['all',en?'All':'Semua'],['pending',lab.pending[0]],['approved',lab.approved[0]],['rejected',lab.rejected[0]]].map(([k,l])=>`<button type="button" class="chip${ADM.f===k?' on':''}" data-af="${k}" aria-pressed="${ADM.f===k}">${l} · ${cnt(k)}</button>`).join('');
 const L=data.filter(u=>ADM.f==='all'||u.status===ADM.f);
 const dt=t=>new Date(t).toLocaleDateString(LOC(),{day:'numeric',month:'short',year:'numeric'});
 $('admBody').innerHTML=L.length?L.map(u=>{const l=lab[u.status]||lab.pending;const self=u.id===me.id;const cyc=u.plan_cycle==='yearly'?(en?'yearly':'tahunan'):(en?'monthly':'bulanan');
  return `<tr><td data-l="Nama"><span style="display:inline-flex;align-items:center;gap:8px">${avHTML(u.name||u.email,u.avatar_url,28)}<span style="display:grid"><strong>${esc(u.name||'-')}${u.is_admin?' <span class="tag">Admin</span>':''}</strong><small class="note" style="overflow-wrap:anywhere">${esc(u.email)}</small></span></span></td><td data-l="Daftar" style="white-space:nowrap">${esc(dt(u.created_at))}</td><td data-l="Status"><span class="st" style="background:${l[1]}22;color:${l[1]}">${l[0]}</span></td>
  <td data-l="Disetujui" style="white-space:nowrap">${u.status==='approved'?(u.approved_at?`${esc(dt(u.approved_at))}${u.approved_by_name?`<br><small class="note">${en?'by':'oleh'} ${esc(u.approved_by_name)}</small>`:''}`:'<span class="note">–</span>'):'<span class="note">–</span>'}</td>
  <td data-l="Paket">${planCell(u)}</td>
  <td data-l="Aksi">${self?`<span class="note">${en?'You':'Anda'}</span>`:`<div class="dact" style="justify-content:flex-start">${u.status!=='approved'?`<button class="btn sm" data-set="approved" data-uid="${esc(u.id)}">${en?'Approve':'Setujui'}</button>`:''}${u.status!=='rejected'?`<button class="btn ghost sm" data-set="rejected" data-uid="${esc(u.id)}">${u.status==='approved'?(en?'Revoke access':'Cabut akses'):(en?'Reject':'Tolak')}</button>`:''}${u.is_admin?'':`<button class="btn ghost sm dng" data-udel="${esc(u.id)}">${en?'Delete account':'Hapus akun'}</button>`}</div>`}</td></tr>`}).join('')
  :`<tr><td class="note" colspan="6">${en?'No users in this filter.':'Tidak ada pengguna di filter ini.'}</td></tr>`}
$('admFilter').onclick=e=>{const b=e.target.closest('[data-af]');if(!b)return;ADM.f=b.dataset.af;renderUsers()};
$('admBody').onclick=async e=>{const en=LANG==='en';const d=e.target.closest('[data-udel]');
 if(d){const u=ADM.list.find(x=>x.id===d.dataset.udel);if(!u)return;d.disabled=true;
  let imp={transfer:[],remove:[]};try{const r=await sb.rpc('admin_user_impact',{p_user:u.id});if(r.data)imp=r.data}catch(x){}
  const lines=[en?`Delete the account of ${u.name||u.email} (${u.email}) permanently?`:`Hapus akun ${u.name||u.email} (${u.email}) secara permanen?`,'',
   en?'• They can no longer sign in, and their profile, private chats and notifications are deleted.':'• Orang ini tidak bisa login lagi. Profil, chat pribadi, dan notifikasinya ikut terhapus.',
   en?'• Their team chat messages stay, without a name link.':'• Pesan mereka di chat tim tetap ada.'];
  if(imp.transfer.length)lines.push(en?`• Workspaces handed to another member: ${imp.transfer.join(', ')}`:`• Workspace yang dipindah ke anggota lain: ${imp.transfer.join(', ')}`);
  if(imp.remove.length)lines.push(en?`• Workspaces DELETED with all their data (no other members): ${imp.remove.join(', ')}`:`• Workspace yang IKUT TERHAPUS beserta semua datanya (tidak ada anggota lain): ${imp.remove.join(', ')}`);
  lines.push('',en?'This cannot be undone. Type the email to confirm:':'Ini tidak bisa dibatalkan. Ketik email-nya untuk konfirmasi:');
  const typed=prompt(lines.join('\n'));if(typed===null||typed.trim().toLowerCase()!==String(u.email).toLowerCase()){d.disabled=false;if(typed!==null)toast(en?'The email does not match. Nothing was deleted.':'Email tidak cocok. Tidak ada yang dihapus.');return}
  const {data,error}=await sb.rpc('admin_delete_user',{p_user:u.id});if(error){d.disabled=false;toast(en?'Could not delete the account':'Gagal menghapus akun');return}
  toast((en?'Account deleted':'Akun dihapus')+(data&&data.transferred?(en?` · ${data.transferred} workspace(s) handed over`:` · ${data.transferred} workspace dipindah`):'')+(data&&data.removed?(en?` · ${data.removed} workspace(s) deleted`:` · ${data.removed} workspace dihapus`):''));loadUsers();return}
 const b=e.target.closest('[data-set]');if(!b)return;b.disabled=true;
 const {error}=await sb.from('profiles').update({status:b.dataset.set}).eq('id',b.dataset.uid);toast(error?(en?'Could not change the status':'Gagal mengubah status'):b.dataset.set==='approved'?(en?'Account approved':'Akun disetujui'):(en?'Access revoked':'Akses dicabut'));loadUsers()};
/* ---------- app ---------- */
function fillBrands(){$('brandSel').innerHTML=S.order.map(b=>`<option value="${esc(b)}"${b===brand?' selected':''}>${esc(b)}</option>`).join('')}
fillBrands();
$('brandSel').onchange=e=>{brand=e.target.value;try{localStorage.setItem(cacheKey()+'-brand',brand)}catch(x){}render()};
pfDrop();
$('pfFilter').onclick=e=>{const box=$('pfFilter');if(e.target.closest('.pfd-t')){const o=!box.classList.contains('open');box.classList.toggle('open',o);box.querySelector('.pfd-t').setAttribute('aria-expanded',String(o));return}
 const all=e.target.closest('[data-pfall]');if(all){const on=all.dataset.pfall==='1';Object.keys(PF).forEach(k=>on?filt.add(k):filt.delete(k));pfDrop(true);render();return}
 const b=e.target.closest('[data-pf]');if(!b)return;const k=b.dataset.pf;filt.has(k)?filt.delete(k):filt.add(k);b.classList.add('just');setTimeout(()=>b.classList.remove('just'),450);pfDrop(true);render()};
document.addEventListener('click',e=>{const box=$('pfFilter');if(box&&box.classList.contains('open')&&e.target.isConnected&&!box.contains(e.target)){box.classList.remove('open');const t=box.querySelector('.pfd-t');if(t)t.setAttribute('aria-expanded','false')}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const box=$('pfFilter');if(box&&box.classList.contains('open')){box.classList.remove('open');box.querySelector('.pfd-t').focus()}}});
const pfOpts=Object.keys(PF).map(k=>`<option value="${k}">${PF[k][0]}</option>`).join('');
$('fPfs').innerHTML=Object.keys(PF).map(k=>`<label class="pfc" style="--c:${PF[k][2]}"><input type="checkbox" value="${k}"><span>${PF[k][0]}</span></label>`).join('');const pfBadges=p=>`<span class="pfs">${pfsOf(p).map(pfBadge).join('')}</span>`;const getPfs=()=>[...document.querySelectorAll('#fPfs input:checked')].map(i=>i.value);const setPfs=L=>document.querySelectorAll('#fPfs input').forEach(i=>{i.checked=L.includes(i.value)});
$('fSt').innerHTML=ST.map(s=>`<option value="${s[0]}">${s[1]}</option>`).join('');
$('todayLbl').textContent=DAYS[today.getDay()]+', '+today.getDate()+' '+MONTHS[today.getMonth()]+' '+today.getFullYear();
let view='dashboard',cm=new Date(today.getFullYear(),today.getMonth(),1);
document.querySelectorAll('.side [data-v]').forEach(b=>b.onclick=()=>{location.hash=b.dataset.v});
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),2200)};
const stPill=k=>{const s=stOf(k);return `<span class="st" style="background:${s[2]}22;color:${s[2]}">${s[1]}</span>`};
const bars=(el,rows)=>{const m=Math.max(1,...rows.map(r=>r[1]));$(el).innerHTML=rows.length?rows.map(r=>`<div><span>${esc(r[0])}</span><i style="width:${r[1]/m*100}%;background:${r[2]};min-width:4px"></i><b>${r[1]}</b></div>`).join(''):'<div class="empty">Belum ada data.</div>'};

function render(){try{pfDrop(true)}catch(e){}
 $('hello').textContent='Halo, '+(((profile&&profile.name)||'').trim().split(/\s+/)[0]||brand);if(typeof renderHello==='function')renderHello();if(view==='live')renderLive();if(view==='feed')renderFeed();if(view==='idebank')renderIdeas();if(view==='template')renderTpls();if(/^(ig|tt|st)report$/.test(view)){if(IGR&&IGR.brand!==brand&&!igDirty)IGR=null;if(!IGR)$('igEd').hidden=true;igList();renderIGPreview()}if(view==='bulanan'){renderMB();if(WS&&AR.ws!==WS.id&&!AR.busy&&!$('mbMail').hidden)arLoad()}renderMoUp();if(view==='performa')renderPerf();if(view==='analytics'&&typeof igaRender==='function')igaRender();if((view==='performa'||view==='analytics'||view==='feed'||view==='dashboard')&&typeof igaLoad==='function')igaLoad();try{if(view==='poster'&&CV.ws&&WS&&CV.ws!==WS.id)renderPoster()}catch(e){}
 const P=vis();
 const pub=P.filter(p=>p.st==='pub').length,jad=P.filter(p=>p.st==='jadwal').length,late=P.filter(p=>p.date<T&&p.st!=='pub');
 const MO=T.slice(0,7),PM=P.filter(p=>(p.date||'').slice(0,7)===MO);
 $('dMonT').textContent=MONTHS[today.getMonth()];
 $('kpis').innerHTML=[['Konten bulan ini',PM.length],['Dipublikasikan',PM.filter(p=>p.st==='pub').length],['Terjadwal',PM.filter(p=>p.st==='jadwal').length],['Terlambat',late.length]].map((k,i)=>`<div class="kpi"><small>${k[0]}</small><b style="${i===3&&k[1]?'color:var(--red)':''}">${k[1]}</b></div>`).join('')+(S.sample?'<p class="note" style="grid-column:1/-1;margin:0">Ini data contoh. Hapus kapan saja di menu Analytics & Data.</p>':'');
 // hari ini
 const tod=P.filter(p=>p.date===T&&p.st!=='pub').sort((a,b)=>(a.time||'').localeCompare(b.time||'')),todDone=P.filter(p=>p.date===T&&p.st==='pub');
 $('todayBox').hidden=true;
 const E=LANG==='en',nowM=new Date().getHours()*60+new Date().getMinutes(),rel=t=>{const m=/^(\d\d):(\d\d)/.exec(t||'');if(!m)return '';const d=(+m[1])*60+(+m[2])-nowM;return d<=0?(E?'Time to post':'Waktunya posting'):d<60?(E?'in '+d+' min':d+' menit lagi'):(E?'in '+Math.round(d/60)+' h':Math.round(d/60)+' jam lagi')};
 const acts=p=>`<div class="ac"><button class="btn ghost sm" data-copy="${esc(p.id)}">Salin caption</button><button class="btn sm" data-done="${esc(p.id)}">Sudah posting</button></div>`;
 const rows=[...late.slice(0,5).map(p=>`<div class="drow"><div class="tm"><span class="ic" style="background:color-mix(in srgb,var(--red) 14%,transparent);color:var(--red)"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="9"/></svg></span></div><div class="tx clk" data-id="${esc(p.id)}"><strong>${esc(p.title)}</strong><small>${E?'Late since':'Terlambat sejak'} ${fmtD(p.date)} · ${esc(stOf(p.st)[1])}</small></div>${acts(p)}</div>`),
  ...tod.map(p=>{const r=rel(p.time);return `<div class="drow"><div class="tm"><b>${esc(p.time||'')}</b><small style="color:${p.st==='jadwal'?'var(--blue)':'var(--warn)'}">${p.st==='jadwal'?esc(r):(E?'Not ready':'Belum siap')}</small></div><div class="tx clk" data-id="${esc(p.id)}"><strong>${esc(p.title)}</strong><small>${me&&asgOf(p).includes(me.id)?`<span class="dasg">${E?'Your task':'Tugasmu'}</span> `:''}${esc(stOf(p.st)[1])}</small></div>${acts(p)}</div>`}),
  ...todDone.map(p=>`<div class="drow done"><div class="tm"><b>${esc(p.time||'')}</b><small style="color:var(--ok)">${E?'Live':'Tayang'}</small></div><div class="tx clk" data-id="${esc(p.id)}"><strong>${esc(p.title)}</strong><small>${E?'Published':'Sudah dipublikasikan'}</small></div></div>`)];
 const mine=me?S.order.flatMap(b=>(S.brands[b]||[]).filter(p=>asgOf(p).includes(me.id)&&p.st!=='pub'&&!(b===brand&&(p.date===T||late.includes(p)))).map(p=>({p,b}))).sort((x,y)=>(x.p.date+x.p.time).localeCompare(y.p.date+y.p.time)):[];
 if(mine.length)rows.unshift(...mine.slice(0,6).map(({p,b})=>`<div class="drow"><div class="tm"><span class="ic" style="background:color-mix(in srgb,var(--blue) 14%,transparent);color:var(--blue)"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/></svg></span></div><div class="tx clk" data-asgref="${esc(b+'|'+p.id)}"><strong>${esc(p.title)}</strong><small><span class="dasg">${E?'Your task':'Tugasmu'}</span> ${fmtD(p.date)} · ${esc(stOf(p.st)[1])}${b!==brand?' · '+esc(b):''}</small></div></div>`));
 const nW=late.length,nT=tod.length;
 $('dToday').innerHTML=`<div class="dth"><h3>Hari ini</h3><a href="#kalender" class="lnk">Buka jadwal</a></div>`+(rows.length?rows.join(''):`<div class="dempty2"><span class="ic" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></span><b>${E?'All clear for today':'Semua aman hari ini'}</b><span>${P.length?(E?'Nothing has to go live today. Plan the next post while you have time.':'Tidak ada yang harus tayang hari ini. Pakai waktunya untuk menyiapkan konten berikutnya.'):(E?'You have no content yet. Create the first one and it will show up here.':'Belum ada konten. Buat yang pertama, nanti jadwalnya muncul di sini.')}</span><button type="button" class="btn" data-dnew>${E?'Create content':'Buat konten'}</button></div>`);
 $('todayLbl').textContent=view==='dashboard'?(nW||nT?(nW?nW+(E?' late post'+(nW>1?'s':''):' konten terlambat')+(nT?(E?' and ':' dan '):''):'')+(nT?nT+(E?(nT>1?' posts':' post')+' going live today':' konten lagi tayang hari ini'):'')+'.':(E?'All clear today.':'Semua aman hari ini.')):DAYS[today.getDay()]+', '+today.getDate()+' '+MONTHS[today.getMonth()]+' '+today.getFullYear();
 // goals
 const G=S.goals[brand]||[];
 $('goals').innerHTML=G.length?G.map(g=>{const p=g.target>0?Math.min(100,Math.round(g.cur/g.target*100)):0,c=p>=100?'var(--ok)':p>=60?'var(--warn)':'var(--red)';return `<div class="kpi" style="background:var(--bg2)"><div style="display:flex;gap:8px;align-items:center">${pfBadge(g.pf)}<strong>${esc(g.name)}</strong></div><b>${p}%</b><div class="meter"><i style="width:${p}%;background:${c}"></i></div><small>${g.cur.toLocaleString(LOC())} / ${g.target.toLocaleString(LOC())}</small></div>`}).join(''):'<div class="empty">'+(LANG==='en'?'Set monthly targets (e.g. 12 Reels) to see progress here.':'Atur target bulanan (misalnya 12 Reels) supaya progresnya kelihatan di sini.')+'</div>';$('dGoal').classList.toggle('nogoal',!G.length);
 $('dRow2').style.display=P.length?'':'none';
 bars('bars1',Object.keys(PF).filter(k=>filt.has(k)).map(k=>[PF[k][0],P.filter(p=>hasPf(p,k)).length,PF[k][2]]));
 const up=P.filter(p=>p.date>=T&&p.st!=='pub').sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,6);
 $('upcoming').innerHTML=up.length?up.map(p=>`<div class="up" data-id="${esc(p.id)}">${pfBadges(p)}<div class="t"><strong>${esc(p.title)}</strong><small>${fmtD(p.date)} · ${p.time}</small></div>${stPill(p.st)}</div>`).join(''):'<div class="empty">Belum ada jadwal. Klik "Buat konten".</div>';
 // calendar
 $('mLbl').textContent=MONTHS[cm.getMonth()]+' '+cm.getFullYear();
 const start=new Date(cm);start.setDate(1-cm.getDay());let h=DAYS.map(d=>`<div class="dh">${d}</div>`).join('');
 for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);const s=iso(d);const items=P.filter(p=>p.date===s).sort((a,b)=>a.time.localeCompare(b.time));
  h+=`<div class="day${d.getMonth()!==cm.getMonth()?' out':''}${s===T?' today':''}" data-date="${s}"><span>${d.getDate()}</span>${moChips(s)}${items.slice(0,3).map(p=>`<div class="pill" data-id="${esc(p.id)}" title="${esc([p.title,p.acc,fmtL(p.fmt)].filter(Boolean).join(' · '))}" style="background:${PF[p.pf][2]}${p.st==='pub'?';opacity:.55':''}">${p.time} ${esc(p.title)}</div>`).join('')}${items.length>3?`<small class="note">+${items.length-3} lagi</small>`:''}${(gEv[s]||[]).slice(0,2).map(g=>`<div class="pill" title="Google Calendar: ${esc(g.title)}" style="background:#9aa3b2">${esc(g.t)} ${esc(g.title)}</div>`).join('')}</div>`}
 $('cal').innerHTML=h;
 // list
 const q=$('q').value.trim().toLowerCase();
 const qa=$('qAcc')?$('qAcc').value:'',qf=$('qFmt')?$('qFmt').value:'';fillQAcc();fillQDate(P);const qy=$('qYear')?$('qYear').value:'',qm=$('qMon')?$('qMon').value:'';
 const L=P.filter(p=>(!q||(p.title+' '+p.cap+' '+(p.scr||'')+' '+(p.acc||'')).toLowerCase().includes(q))&&(!qa||accKey(p.acc)===qa)&&(!qf||(qf==='none'?!p.fmt:p.fmt===qf))&&(!qy||String(p.date).slice(0,4)===qy)&&(!qm||String(p.date).slice(5,7)===qm)).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time));
 $('tbody').innerHTML=L.length?L.map(p=>`<tr class="click" data-id="${esc(p.id)}"><td data-l="Tanggal" style="white-space:nowrap">${fmtD(p.date)} · ${p.time}</td><td data-l="Judul"><strong>${esc(p.title)}</strong>${p.files&&p.files.length?`<small class="att" title="File terlampir">${p.files.length>1&&p.files.every(isImg)?'▦':'▶'} ${p.files.length}</small>`:''}${apBadge(p)}</td><td data-l="Akun" data-nt>${p.acc?esc(p.acc):'<span class="note">–</span>'}</td><td data-l="Platform">${pfBadges(p)}</td><td data-l="Format">${p.fmt?`<span class="fmt">${fmtL(p.fmt)}</span>`:'<span class="note">–</span>'}</td><td data-l="Pilar">${esc(p.pil)}</td><td data-l="Status">${stPill(p.st)}</td></tr>`).join(''):'<tr><td colspan="7" class="empty">Tidak ada konten.</td></tr>';
 // kanban
 $('kan').innerHTML=ST.map(s=>{const it=P.filter(p=>p.st===s[0]).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));return `<div class="col" data-st="${s[0]}"><h4><span style="color:${s[2]}">${s[1]}</span><span class="note">${it.length}</span></h4>${it.map(p=>`<div class="kc" draggable="true" data-id="${esc(p.id)}"><div style="display:flex;gap:8px;align-items:center">${pfBadges(p)}<small>${fmtD(p.date)} · ${p.time}</small></div><strong>${esc(p.title)}${p.files&&p.files.length?`<small class="att" title="File terlampir">${p.files.length>1&&p.files.every(isImg)?'▦':'▶'} ${p.files.length}</small>`:''}${apBadge(p)}</strong><small>${[p.acc?`<span data-nt>${esc(p.acc)}</span>`:'',p.fmt?fmtL(p.fmt):'',esc(LANG==='en'?(EN[p.pil]||p.pil):p.pil)].filter(Boolean).join(' · ')}</small></div>`).join('')}</div>`}).join('');
 // analytics
 bars('bars2',ST.map(s=>[s[1],P.filter(p=>p.st===s[0]).length,s[2]]));
 const pils=[...new Set(P.map(p=>p.pil))];bars('bars3',pils.map((x,i)=>[x,P.filter(p=>p.pil===x).length,['#1445ce','#e70b4b','#7c8db5','#e8a317','#16a34a'][i%5]]));
}
$('q').oninput=render;
function fillQAcc(){const el=$('qAcc');if(!el)return;const cur=el.value,A=allAccs();const html=`<option value="">${LANG==='en'?'All accounts':'Semua akun'}</option>`+A.map(a=>`<option value="${esc(accKey(a))}">${esc(a)}</option>`).join('');if(el.dataset.h!==html){el.innerHTML=html;el.dataset.h=html;el.value=A.some(a=>accKey(a)===cur)?cur:''}el.hidden=!A.length}
function fillQDate(P){const y=$('qYear'),mo=$('qMon');if(!y||!mo)return;const en=LANG==='en';
 const Ys=[...new Set(P.map(p=>String(p.date||'').slice(0,4)).filter(x=>/^\d{4}$/.test(x)))].sort().reverse();const cy=y.value;
 const hy=`<option value="">${en?'All years':'Semua tahun'}</option>`+Ys.map(v=>`<option value="${v}">${v}</option>`).join('');if(y.dataset.h!==hy){y.innerHTML=hy;y.dataset.h=hy;y.value=Ys.includes(cy)?cy:''}
 const MN=en?['January','February','March','April','May','June','July','August','September','October','November','December']:['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];const cm=mo.value;
 const hm=`<option value="">${en?'All months':'Semua bulan'}</option>`+MN.map((n,i)=>`<option value="${String(i+1).padStart(2,'0')}">${n}</option>`).join('');if(mo.dataset.h!==hm){mo.innerHTML=hm;mo.dataset.h=hm;mo.value=cm}}
$('qAcc').onchange=render;$('qFmt').onchange=render;$('qYear').onchange=render;$('qMon').onchange=render;
$('prevM').onclick=()=>{cm.setMonth(cm.getMonth()-1);render()};$('nextM').onclick=()=>{cm.setMonth(cm.getMonth()+1);render()};

/* ---------- dialogs ---------- */
const openD=d=>{try{d.showModal()}catch(e){d.setAttribute('open','')}};
const closeD=d=>{try{d.close()}catch(e){d.removeAttribute('open')}if(lateRender&&!anyOpen()){lateRender=false;fillBrands();render()}if(pendingRemote&&!anyOpen()){const r=pendingRemote;pendingRemote=null;applyRemote(r)}};
let editId=null;const dlg=$('dlg');
function openDlg(p,date){editId=p?p.id:null;ideaFrom=null;fillTplSelect();$('dlgT').textContent=p?'Edit konten':'Konten baru';$('delBtn').hidden=!p;$('capMsg').textContent='';
 $('fTitle').value=p?p.title:'';setPfs(p?pfsOf(p):[filt.has('ig')||!filt.size?'ig':Object.keys(PF).find(k=>filt.has(k))]);$('fSt').value=p?p.st:(date?'jadwal':'ide');$('fDate').value=p?p.date:(date||T);$('fTime').value=p?p.time:'19:00';$('fPil').value=p?p.pil:'Edukasi';{const v=p?(p.acc||''):lastAcc();$('fAcc').innerHTML=accOpts(v);$('fAcc').value=v?allAccs().concat(v).find(a=>accKey(a)===accKey(v)):'';$('fAcc').dataset.prev=$('fAcc').value}$('fFmt').value=p?(p.fmt||''):'reels';fmtTouched=!!(p&&p.fmt);$('fCap').value=p?p.cap:'';$('fScr').value=p?(p.scr||''):'';$('capMsg').textContent='';dFiles=p&&p.files?p.files.map(x=>({...x})):[];dCover=p&&p.cover?{...p.cover}:null;$('fUrl').value=p&&p.url||'';asgFill(p);$('fVraw').value=p&&p.vraw||'';$('fVedit').value=p&&p.vedit||'';vidLinks();renderApprBox(p);newUploads=[];dlgSubmitted=false;$('fProg').innerHTML='';renderFiles();openD(dlg)}
let fmtTouched=false;

/* Penugasan konten (hanya pemilik workspace) + link video */
let WSMEM={ws:null,list:[]};
async function wsMem(force){if(!WS||!sb)return [];if(!force&&WSMEM.ws===WS.id)return WSMEM.list;const {data}=await sb.rpc('ws_members',{p_ws:WS.id});WSMEM={ws:WS.id,list:(data||[]).filter(m=>!m.status||m.status==='approved')};return WSMEM.list}
const asgCan=()=>!!(WS&&WS.role==='owner');
const asgName=id=>{const m=WSMEM.list.find(x=>x.user_id===id);return m?(m.name||m.email||''):''};
const asgOf=p=>p?(Array.isArray(p.asgs)?p.asgs:(p.asg?[p.asg]:[])):[];
const asgSel=()=>[...$('fAsg').querySelectorAll('[aria-pressed="true"]')].map(b=>b.dataset.uid);
async function asgFill(p){const box=$('fAsg'),w=$('fAsgW'),n=$('fAsgN');const E=LANG==='en';if(!WS){w.hidden=true;return}
 const cur=asgOf(p);const can=asgCan();w.hidden=!can&&!cur.length;
 const render=()=>{const sel=new Set(box.children.length?asgSel():cur);const list=WSMEM.list.slice();cur.forEach((u,i)=>{if(!list.some(m=>m.user_id===u))list.push({user_id:u,name:(p.asgNames||[])[i]||p.asgName||'?'})});
  const show=can?list:list.filter(m=>sel.has(m.user_id));
  box.innerHTML=show.length?show.map(m=>`<button type="button" class="chip" data-uid="${esc(m.user_id)}" aria-pressed="${sel.has(m.user_id)}"${can?'':' disabled'}>${avHTML(m.name||m.email||'?',m.avatar_url,22)}${esc((m.name||m.email||'').slice(0,40))}${me&&m.user_id===me.id?(E?' (you)':' (kamu)'):''}</button>`).join(''):`<span class="note">${E?'Loading members…':'Memuat anggota…'}</span>`;
  n.textContent=can?(E?'Everyone you pick gets a notification and sees it on their Home page.':'Semua yang dipilih dapat notifikasi dan melihatnya di Beranda.'):(me&&cur.includes(me.id)?(E?'Assigned to you by the workspace owner.':'Ditugaskan ke kamu oleh pemilik workspace.'):(E?'Only the workspace owner can change this.':'Hanya pemilik workspace yang bisa mengubah.'))};
 box.innerHTML='';render();await wsMem();if(dlg.open)render()}
$('fAsg').addEventListener('click',e=>{const b=e.target.closest('[data-uid]');if(!b||b.disabled)return;b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))});
async function asgNotify(p,uid){if(!WS||!uid||(me&&uid===me.id))return;try{await sb.rpc('assign_notify',{p_ws:WS.id,p_user:uid,p_ref:brand+'|'+p.id,p_title:p.title,p_when:(LANG==='en'?'Due ':'Tayang ')+fmtD(p.date)+' · '+(p.time||'')})}catch(e){console.warn(e)}}
function vidLinks(){[['fVraw','fVrawO'],['fVedit','fVeditO']].forEach(([i,o])=>{let u=$(i).value.trim();if(u&&!/^https?:\/\//i.test(u))u='https://'+u;const a=$(o);a.hidden=!/^https?:\/\/\S+\.\S+/.test(u);if(!a.hidden)a.href=u})}
$('fVraw').addEventListener('input',vidLinks);$('fVedit').addEventListener('input',vidLinks);
$('fSt').addEventListener('change',()=>{const w=$('fAsgW');if($('fSt').value==='pub'&&!asgSel().length)w.hidden=true;else if(asgCan())w.hidden=false});
function openAssigned(ref){const [b,id]=String(ref||'').split('|');const bk=b&&S.brands[b]?b:S.order.find(x=>(S.brands[x]||[]).some(p=>p.id===id));if(!bk)return false;if(bk!==brand){brand=bk;try{$('brandSel').value=bk;$('brandSel').dispatchEvent(new Event('change'))}catch(e){}}const p=(S.brands[bk]||[]).find(x=>x.id===id);if(!p)return false;setTimeout(()=>openDlg(p),80);return true}

/* Filter platform: dropdown dengan ikon (warna biru te.threal) */
function pfIcon(k,s=18){const PF_IC={ig:'<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/>',tt:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',yt:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>',fb:'<path d="M7 11v9H4v-9zM7 11l4-8a2.5 2.5 0 0 1 3 2.6L13.5 9H19a2 2 0 0 1 2 2.3l-1.2 6.6A2.5 2.5 0 0 1 17.3 20H7"/>',x:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9 10h6M9 14h4"/>',th:'<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.9 7.9"/>'};return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PF_IC[k]||''}</svg>`}
function pfDrop(keepOpen){const box=$('pfFilter');if(!box)return;const E=LANG==='en';const ks=Object.keys(PF);const sel=ks.filter(k=>filt.has(k));const open=keepOpen&&box.classList.contains('open');
 if(keepOpen&&box.dataset.lang===LANG&&box.querySelector('.pfd-m')){box.querySelectorAll('.pfd-i').forEach(b=>b.setAttribute('aria-pressed',String(filt.has(b.dataset.pf))));box.querySelector('.pfd-ics').innerHTML=(sel.length?sel:ks).slice(0,3).map(k=>`<span class="pfd-ic">${pfIcon(k,15)}</span>`).join('');box.querySelector('.pfd-l').textContent=sel.length===ks.length?(E?'All platforms':'Semua platform'):sel.length?sel.length+' platform':(E?'None':'Tidak ada');return}
 box.dataset.lang=LANG;
 box.className='pfdd'+(open?' open':'');
 box.innerHTML=`<button type="button" class="pfd-t" aria-haspopup="true" aria-expanded="${open}" aria-label="${E?'Platform filter':'Filter platform'}"><span class="pfd-ics">${(sel.length?sel:ks).slice(0,3).map(k=>`<span class="pfd-ic">${pfIcon(k,15)}</span>`).join('')}</span><span class="pfd-l">${sel.length===ks.length?(E?'All platforms':'Semua platform'):sel.length?sel.length+' platform':(E?'None':'Tidak ada')}</span><svg class="pfd-cv" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
 <div class="pfd-m" role="group" aria-label="Platform">${ks.map(k=>`<button type="button" class="pfd-i" data-pf="${k}" aria-pressed="${filt.has(k)}"><span class="pfd-ic">${pfIcon(k)}</span><span>${PF[k][0]}</span><span class="pfd-ck" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></span></button>`).join('')}
 <div class="pfd-f"><button type="button" data-pfall="1">${E?'Select all':'Pilih semua'}</button><button type="button" data-pfall="0">${E?'Clear':'Kosongkan'}</button></div></div>`}
const allAccs=()=>{const m=new Map();(S.accs||[]).forEach(a=>{const k=accKey(a);if(k&&!m.has(k))m.set(k,a)});S.order.forEach(b=>(S.brands[b]||[]).forEach(p=>{if(p.acc){const k=accKey(p.acc);if(!m.has(k))m.set(k,p.acc)}}));return [...m.values()]};
function addAcc(n){n=String(n||'').trim().slice(0,60);if(!accKey(n))return null;const ex=allAccs().find(a=>accKey(a)===accKey(n));if(ex){if(!(S.accs||[]).some(a=>accKey(a)===accKey(n))){S.accs=[...(S.accs||[]),ex];save()}return ex}S.accs=[...(S.accs||[]),n];save();return n}
const askAcc=()=>{const n=prompt(LANG==='en'?'New account name (e.g. @eliterecruitment.id)':'Nama akun baru (mis. @eliterecruitment.id)');return n&&n.trim()?addAcc(n):null};
const accOpts=(cur,{none=true,all=false,raw=false}={})=>{const A=allAccs();if(cur&&!A.some(a=>accKey(a)===accKey(cur)))A.push(cur);const en=LANG==='en';return (all?`<option value="">${en?'All accounts':'Semua akun'}</option>`:none?`<option value="">${en?'— Choose account —':'— Pilih akun —'}</option>`:'')+A.map(a=>`<option value="${esc(raw?a:a)}"${cur&&accKey(a)===accKey(cur)?' selected':''}>${esc(a)}</option>`).join('')+`<option value="__new">${en?'+ Add new account…':'+ Tambah akun baru…'}</option>`};
function fillAccList(){}
function lastAcc(){const L=posts().filter(p=>p.acc).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time));return L[0]?L[0].acc:''}
function autoFmt(){if(fmtTouched||!dFiles.length)return;const img=dFiles.filter(isImg).length;$('fFmt').value=dFiles.some(f=>/^video/.test(f.mime||''))?'reels':img>1?'carousel':'poster'}
$('fFmt').onchange=()=>{fmtTouched=true;renderCover()};
/* Cover Reels: dipakai sebagai gambar di Feed Preview */
function renderCover(){const bx=$('fCoverBox');if(!bx)return;const on=$('fFmt').value==='reels';bx.hidden=!on;if(!on)return;const en=LANG==='en';const el=$('fCover');
 el.innerHTML=dCover?`<div class="cvr"><img src="${esc(thumb(dCover).replace('sz=w200','sz=w400'))}" alt="" referrerpolicy="no-referrer"><div><strong data-nt>${esc(dCover.name)}</strong><small class="note">${en?'Shown as this Reel\'s tile in Feed Preview.':'Tampil sebagai gambar Reels ini di Feed Preview.'}</small><div class="cvr-b"><button type="button" class="btn ghost sm" id="fCovRm" style="color:var(--red)">${en?'Remove':'Hapus'}</button></div></div></div>`
  :`<p class="note" style="margin:6px 0 0">${en?'No cover yet. Without a cover, Feed Preview shows the video thumbnail or the title.':'Belum ada cover. Tanpa cover, Feed Preview memakai thumbnail video atau judul konten.'}</p>`;
 $('fCovBtn').textContent=dCover?(en?'Change cover':'Ganti cover'):(en?'Choose cover':'Pilih cover')}
const covPick=()=>{if(!planGate(1,'google'))return;if(!gLinked){toast(LANG==='en'?'Connect Google first in Data & Integrations':'Hubungkan Google dulu di menu Data & Integrasi');return}$('fCovIn').click()};
$('fCovBtn').onclick=covPick;
$('fCover').addEventListener('click',e=>{if(e.target.closest('#fCovChange'))covPick();else if(e.target.closest('#fCovRm')){const f=dCover;dCover=null;if(f&&newUploads.includes(f.id)){trashDrive(f.id);newUploads=newUploads.filter(x=>x!==f.id)}renderCover()}});
$('fCovIn').onchange=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;const en=LANG==='en';if(!/^image\//.test(file.type)){toast(en?'Choose an image (JPG/PNG)':'Pilih file gambar (JPG/PNG)');return}if(file.size>15e6){toast(en?'Image is too large (max 15 MB)':'Gambar terlalu besar (maks 15 MB)');return}
 const pid=editId;upBusy++;$('fCovBtn').disabled=true;$('fCovBtn').textContent=en?'Uploading… 0%':'Mengupload… 0%';
 try{const {f}=await uploadFile(file,p=>{$('fCovBtn').textContent=(en?'Uploading… ':'Mengupload… ')+Math.round(p*100)+'%'});
  if(dlg.open&&editId===pid){const old=dCover;if(old&&newUploads.includes(old.id)){trashDrive(old.id);newUploads=newUploads.filter(x=>x!==old.id)}dCover=f;newUploads.push(f.id);toast(en?'Cover uploaded. Click Save to keep it.':'Cover ter-upload. Klik Simpan untuk menyimpan.')}else trashDrive(f.id)}
 catch(err){toast(gErr(err))}finally{upBusy--;$('fCovBtn').disabled=false;renderCover()}};
$('fAcc').onchange=e=>{const el=e.target;if(el.value!=='__new'){el.dataset.prev=el.value;return}const n=askAcc();el.innerHTML=accOpts(n||el.dataset.prev||'');el.value=n||el.dataset.prev||'';el.dataset.prev=el.value};
$('newBtn').onclick=()=>openDlg(null);$('cancelBtn').onclick=()=>closeD(dlg);
dlg.addEventListener('close',()=>{if(lateRender&&!anyOpen()){lateRender=false;fillBrands();render()}if(pendingRemote&&!anyOpen()){const r=pendingRemote;pendingRemote=null;applyRemote(r)}});
$('frm').onsubmit=e=>{e.preventDefault();const pfl=getPfs();if(!pfl.length){toast(LANG==='en'?'Choose at least one platform':'Pilih minimal satu platform');return}const d={title:$('fTitle').value.trim(),pf:pfl[0],pfs:pfl,st:$('fSt').value,date:$('fDate').value,time:$('fTime').value||'19:00',pil:$('fPil').value,cap:$('fCap').value,scr:$('fScr').value,acc:$('fAcc').value.trim().slice(0,60),fmt:$('fFmt').value,files:dFiles.map(x=>({...x})),cover:$('fFmt').value==='reels'&&dCover?{...dCover}:undefined};{const fx=id=>{let u=$(id).value.trim();if(u&&!/^https?:\/\//i.test(u))u='https://'+u;return u.slice(0,500)};d.vraw=fx('fVraw');d.vedit=fx('fVedit');if(asgCan()){const au=asgSel();d.asgs=au;d.asgNames=au.map(u=>asgName(u)||'')}}{let u=$('fUrl').value.trim();if(u&&!/^https?:\/\//i.test(u))u='https://'+u;if(u&&!/^https?:\/\/[^\s]+\.[^\s]+/i.test(u)){toast(LANG==='en'?'Invalid post link':'Link postingan tidak valid');return}d.url=u.slice(0,400)}
 if(!d.title||!d.date)return;if(upBusy>0){toast('Tunggu upload selesai dulu');return}dlgSubmitted=true;newUploads=[];
 const ex=editId&&posts().find(p=>p.id===editId);const prevAsg=asgOf(ex);
 let tgt=ex;if(ex){Object.assign(ex,d);toast('Konten diperbarui')}else{tgt={id:'p'+Date.now(),...d};posts().push(tgt);toast('Dijadwalkan '+fmtD(d.date)+' · '+d.time)}if(asgCan()){delete tgt.asg;delete tgt.asgName;const add=(d.asgs||[]).filter(u=>!prevAsg.includes(u));if(add.length&&d.st!=='pub'){tgt.asgAt=new Date().toISOString();add.forEach(u=>asgNotify(tgt,u))}if(!(d.asgs||[]).length){delete tgt.asgs;delete tgt.asgNames;delete tgt.asgAt}}
 d.pfs.forEach(k=>{if(!filt.has(k)){filt.add(k);const c=document.querySelector(`[data-pf="${k}"]`);if(c){c.classList.add('on');c.setAttribute('aria-pressed','true')}}});
 afterChange(tgt);if(ideaFrom&&!ex){const I=ideas().find(x=>x.id===ideaFrom);if(I){I.used=tgt.id;save()}toast('Ide dijadikan konten')}ideaFrom=null;closeD(dlg);render()};
let lastDel=null;
$('delBtn').onclick=()=>{const arr=posts();const i=arr.findIndex(p=>p.id===editId);if(i<0)return;lastDel=[brand,arr.splice(i,1)[0]];afterDelete(lastDel[1]);lastDel[1].ev=undefined;lastDel[1].evSig=undefined;save();closeD(dlg);render();toast('Konten dihapus · Ctrl+Z untuk batal')};
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='z'&&lastDel&&!anyOpen()&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&S.brands[lastDel[0]]){S.brands[lastDel[0]].push(lastDel[1]);lastDel=null;save();render();toast('Penghapusan dibatalkan')}});
$('app').addEventListener('click',async e=>{
 const cp=e.target.closest('[data-copy]');if(cp){const p=posts().find(x=>x.id===cp.dataset.copy);if(!p)return;if(!p.cap){toast('Caption masih kosong. Buka konten untuk menulis.');openDlg(p);return}try{await navigator.clipboard.writeText(p.cap);toast('Caption tersalin, tinggal tempel di aplikasi')}catch(x){openDlg(p);toast('Salin caption dari kotak ini')}return}
 const dn=e.target.closest('[data-done]');if(dn){const p=posts().find(x=>x.id===dn.dataset.done);if(p){p.st='pub';afterChange(p);render();toast('Mantap! Ditandai sudah terbit')}return}
 if(e.target.closest('dialog'))return;
 if(e.target.closest('[data-dnew]')){e.preventDefault();openDlg(null);return}
 {const ar=e.target.closest('[data-asgref]');if(ar){e.stopPropagation();openAssigned(ar.dataset.asgref);return}}
 const it=e.target.closest('[data-id]');if(it){e.stopPropagation();const p=posts().find(x=>x.id===it.dataset.id);if(p)openDlg(p);return}
 const day=e.target.closest('.day');if(day)openDlg(null,day.dataset.date)});
/* goals */
const gdlg=$('gdlg');
const gRow=g=>`<div class="grow"><input placeholder="Nama target" value="${esc(g.name)}" aria-label="Nama target"><select aria-label="Platform">${Object.keys(PF).map(k=>`<option value="${k}"${k===g.pf?' selected':''}>${PF[k][1]}</option>`).join('')}</select><input type="number" min="0" placeholder="Saat ini" value="${g.cur||''}" aria-label="Angka saat ini"><input type="number" min="0" placeholder="Target" value="${g.target||''}" aria-label="Target"></div>`;
$('goalBtn').onclick=()=>{const G=S.goals[brand]||[];$('grows').innerHTML=(G.length?G:[{name:'',pf:'ig',cur:0,target:0}]).map(gRow).join('');openD(gdlg)};
$('gadd').onclick=()=>$('grows').insertAdjacentHTML('beforeend',gRow({name:'',pf:'ig',cur:0,target:0}));
$('gcancel').onclick=()=>closeD(gdlg);
$('gfrm').onsubmit=e=>{e.preventDefault();S.goals[brand]=[...$('grows').children].map(r=>{const f=r.querySelectorAll('input,select');return {name:f[0].value.trim().slice(0,40),pf:f[1].value,cur:+f[2].value||0,target:+f[3].value||0}}).filter(g=>g.name);save();closeD(gdlg);render();toast('Target disimpan')};
/* brands */
const bdlg=$('bdlg');
$('addBrand').onclick=()=>{const lim=myRank()===2?Infinity:myRank()===1?2:1;if(S.order.length>=lim){upsell(myRank()+1,LANG==='en'?`More than ${lim} account${lim>1?'s':''}`:`Lebih dari ${lim} akun / brand`);return}$('bName').value='';openD(bdlg)};$('bcancel').onclick=()=>closeD(bdlg);
$('bfrm').onsubmit=e=>{e.preventDefault();const n=$('bName').value.trim().slice(0,40);if(!n)return;if(S.brands[n]){toast('Nama akun sudah ada');return}
 S.order.push(n);S.brands[n]=[];S.goals[n]=[];brand=n;fillBrands();save();closeD(bdlg);render();toast('Akun '+n+' ditambahkan')};
/* data */
$('cpCap').onclick=async()=>{const en=LANG==='en',v=$('fCap').value,b=$('cpCap'),lb=b.querySelector('span');if(!v.trim()){$('capMsg').textContent=en?'The caption is still empty.':'Caption masih kosong.';$('fCap').focus();return}
 let ok=false;try{await navigator.clipboard.writeText(v);ok=true}catch(e){try{$('fCap').select();ok=document.execCommand('copy')}catch(x){}}
 $('capMsg').textContent=ok?'':(en?'Press Ctrl+C / Cmd+C to copy.':'Tekan Ctrl+C / Cmd+C untuk menyalin.');if(ok){b.classList.add('done');lb.textContent=en?'Copied ✓':'Tersalin ✓';toast(en?'Caption copied':'Caption tersalin');clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('done');lb.textContent=en?'Copy caption':'Salin caption'},1800)}};
$('copyBk').onclick=async()=>{const t=JSON.stringify(S);try{await navigator.clipboard.writeText(t);toast('Backup tersalin')}catch(e){$('bkIn').value=t;$('bkIn').select();toast('Backup ada di kotak di bawah, salin dengan Ctrl+C')}};
const WS_EXTRA_KEYS=['live','ideas','tpls','igr','kit','moments','accs','cvd','adr','adrep','adkit','adpay','adacc','adpp','mbr'];
async function wsApplyImport(raw,asNew){
 const en=LANG==='en';
 const d=raw&&raw.data&&raw.data.brands?raw.data:raw;
 if(!d||typeof d!=='object'||!d.brands)throw new Error('bad');
 if(asNew){
  if(!sb||!me){toast(en?'Sign in first to create a workspace':'Masuk dulu untuk membuat workspace');return false}
  const defNm=(raw.workspace&&raw.workspace.name)||'Workspace Impor';
  const nm=prompt(en?'New workspace name':'Nama workspace baru',defNm);
  if(!nm||!nm.trim())return false;
  const {data:id,error}=await sb.rpc('create_workspace',{p_name:nm.trim().slice(0,60)});
  if(error){
   if(/workspace limit/.test(error.message||''))upsell(2,en?'More than one workspace':'Lebih dari 1 workspace');
   else toast(en?'Could not create workspace':'Gagal membuat workspace');
   return false;
  }
  await listWS();await wsLoad(id);
 }else{
  const srcName=raw.workspace&&raw.workspace.name?`"${raw.workspace.name}"`:(en?'this file':'file ini');
  const curName=WS?`"${WS.name}"`:(en?'current workspace':'workspace ini');
  if(!confirm(en?`Replace all data in ${curName} with ${srcName}? Existing data in ${curName} will be overwritten.`:`Ganti semua data di ${curName} dengan isi ${srcName}? Data yang ada sekarang di ${curName} akan tertimpa.`))return false;
 }
 const keep=S.integ,old=S;S=norm(d);S.integ=keep;
 WS_EXTRA_KEYS.forEach(k=>{if(!(k in d))S[k]=old[k]});
 brand=S.order[0];
 if(raw.workspace&&raw.workspace.chat_name&&sb&&WS){
  try{await sb.rpc('rename_team_chat',{p_ws:WS.id,p_name:String(raw.workspace.chat_name).slice(0,40)});WS.chat_name=String(raw.workspace.chat_name).slice(0,40)}catch(e){}
 }
 fillBrands();save(true);
 if(sb&&WS)await flush();
 if(sb&&WS&&(Array.isArray(raw.vacancy_sources)||Array.isArray(raw.vacancies))){
  try{
   const srcMap=new Map();
   for(const s of (raw.vacancy_sources||[])){
    if(!s||!s.doc_id)continue;
    const {data:ns}=await sb.from('vacancy_sources').insert({workspace_id:WS.id,doc_id:s.doc_id,url:s.url||'',category:s.category||'hospitality',kind:s.kind||'doc'}).select('id').single();
    if(ns&&s.id)srcMap.set(s.id,ns.id);
   }
   for(const v of (raw.vacancies||[])){
    if(!v||!v.employer)continue;
    await sb.from('vacancies').insert({workspace_id:WS.id,source_id:v.source_id?(srcMap.get(v.source_id)||null):null,source_key:v.source_key||null,category:v.category==='manufacture'?'manufacture':'hospitality',employer:String(v.employer).slice(0,160),country:v.country||null,city:v.city||null,sector:v.sector||'Lainnya',website:v.website||null,positions:Array.isArray(v.positions)?v.positions:[],salary:v.salary||null,contract:v.contract||null,fee:v.fee||null,fee_idr:v.fee_idr||null,hours:v.hours||null,requirements:Array.isArray(v.requirements)?v.requirements:[],benefits:Array.isArray(v.benefits)?v.benefits:[],payments:Array.isArray(v.payments)?v.payments:[],docs:Array.isArray(v.docs)?v.docs:[],notes:v.notes||null,active:v.active!==false,updated_at:new Date().toISOString()});
   }
   if(typeof VAC!=='undefined')VAC.ws=null;
  }catch(e){console.warn(e)}
 }
 render();if(view==='tim')renderTeam();
 toast(en?'Workspace imported':'Workspace berhasil diimpor');
 return true;
}
$('loadBk').onclick=async()=>{try{const raw=JSON.parse($('bkIn').value);if(await wsApplyImport(raw,false))$('bkIn').value=''}catch(e){toast(LANG==='en'?'Invalid backup':'Backup tidak valid')}};
$('expWs').onclick=async()=>{
 const b=$('expWs');b.disabled=true;
 try{
  const base=JSON.parse(await masterJSON());
  if(sb&&WS){
   try{
    const [{data:vs},{data:vacs}]=await Promise.all([sb.from('vacancy_sources').select('*').eq('workspace_id',WS.id),sb.from('vacancies').select('*').eq('workspace_id',WS.id)]);
    if(vs&&vs.length)base.vacancy_sources=vs;
    if(vacs&&vacs.length)base.vacancies=vacs;
   }catch(e){}
  }
  const blob=new Blob([JSON.stringify(base,null,1)],{type:'application/json'});
  const a=document.createElement('a');
  const nm=(WS?WS.name:'Planner').replace(/[\\/:*?"<>|]/g,'').trim().slice(0,50)||'Workspace';
  a.href=URL.createObjectURL(blob);a.download=`te.threal - ${nm} - ${T}.json`;
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
  toast(LANG==='en'?'Workspace exported':'Workspace diekspor');
 }catch(e){toast(LANG==='en'?'Export failed':'Gagal mengekspor')}
 b.disabled=false;
};
let impAsNew=false;
$('impWsHere').onclick=()=>{impAsNew=false;$('impWsFile').value='';$('impWsFile').click()};
$('impWsNew').onclick=()=>{impAsNew=true;$('impWsFile').value='';$('impWsFile').click()};
$('impWsFile').onchange=async e=>{
 const f=e.target.files&&e.target.files[0];if(!f)return;
 try{const raw=JSON.parse(await f.text());await wsApplyImport(raw,impAsNew)}
 catch(err){toast(LANG==='en'?'Invalid workspace file':'File workspace tidak valid')}
 e.target.value='';
};
let clearArm=0;
$('clearSample').onclick=()=>{const b=$('clearSample');if(Date.now()-clearArm>4000){clearArm=Date.now();b.textContent='Klik lagi untuk menghapus '+posts().length+' konten';setTimeout(()=>{b.textContent='Hapus semua konten akun ini'},4000);return}
 lastDel=null;S.brands[brand]=[];S.sample=false;clearArm=0;b.textContent='Hapus semua konten akun ini';save();render();toast('Semua konten akun ini dihapus')};
/* drag kanban */
const kan=$('kan');let dragId=null;
kan.addEventListener('dragstart',e=>{const c=e.target.closest('.kc');if(c){dragId=c.dataset.id;e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',dragId)}catch(x){}}});
kan.addEventListener('dragover',e=>{const c=e.target.closest('.col');if(c&&dragId){e.preventDefault();kan.querySelectorAll('.col').forEach(x=>x.classList.toggle('drop',x===c))}});
kan.addEventListener('drop',e=>{const c=e.target.closest('.col');if(c&&dragId){e.preventDefault();const p=posts().find(x=>x.id===dragId);if(p&&p.st!==c.dataset.st){p.st=c.dataset.st;afterChange(p);toast('Status: '+stOf(p.st)[1])}dragId=null;render()}});
kan.addEventListener('dragend',()=>{dragId=null;kan.querySelectorAll('.col').forEach(x=>x.classList.remove('drop'))});

/* ---------- Google Calendar & Drive (via Supabase Edge Function "google-auth": tetap tersambung) ---------- */
const TZ=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Jakarta'}catch(e){return 'Asia/Jakarta'}})();
const FN=(CFG.SUPABASE_URL||'').replace(/\/$/,'')+'/functions/v1/google-auth';
let gTok=null,gExp=0,gPending=null,gReady=false,gLinked=false,gMsg='';
const INT=()=>{S.integ=S.integ||{};return S.integ};
const gOk=()=>gTok&&Date.now()<gExp-60000;
const tokKey=()=>'planner-gtok-'+(me?me.id:'none');
const saveTok=()=>{try{localStorage.setItem(tokKey(),JSON.stringify({t:gTok,e:gExp}))}catch(e){}};
const loadTok=()=>{try{const o=JSON.parse(localStorage.getItem(tokKey())||'null');if(o&&o.t&&o.e>Date.now()+60000){gTok=o.t;gExp=o.e}}catch(e){}};
const dropTok=()=>{gTok=null;gExp=0;try{localStorage.removeItem(tokKey())}catch(e){}};
async function fnCall(action,extra){if(!sb)throw {error:'not_ready'};const {data:{session}}=await sb.auth.getSession();if(!session)throw {error:'unauthorized'};
 let r;try{r=await fetch(FN,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token,apikey:CFG.SUPABASE_ANON_KEY},body:JSON.stringify({action,...(extra||{})})})}catch(e){throw {error:'server_unreachable'}}
 const j=await r.json().catch(()=>({}));if(!r.ok)throw {error:j.error||'http',status:r.status};return j}
async function initGoogle(){gReady=!!sb;loadTok();
 const q=new URLSearchParams(location.search).get('google');
 if(q){gMsg={ok:'Google berhasil terhubung. Sambungan ini tetap aktif sampai Anda memutuskannya.',batal:'Penyambungan Google dibatalkan.',kedaluwarsa:'Link penyambungan kedaluwarsa. Klik "Hubungkan Google" lagi.',gagal:'Google menolak penyambungan. Coba lagi.'}[q]||'';try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}if(q==='ok')toast('Google terhubung')}
 renderG();
 try{const s=await fnCall('status');gLinked=!!s.linked;INT().gLinked=gLinked;if(gLinked){await getToken();loadGEvents()}else dropTok()}
 catch(e){if(e.error==='server_unreachable'||e.status===404)gMsg='Server Google belum dipasang (Edge Function "google-auth"). Lihat panduan.'}
 renderG()}
/* Access tokens last 1 hour; the server swaps the stored refresh token for a new one, no popup needed. */
function getToken(){if(gOk())return Promise.resolve(gTok);if(gPending)return gPending;
 gPending=fnCall('token').then(j=>{gTok=j.access_token;gExp=Date.now()+(+j.expires_in||3600)*1000;saveTok();gLinked=true;if(!tidied){tidied=true;setTimeout(tidyDrive,4000)}return gTok})
  .catch(e=>{if(e.error==='not_linked'||e.error==='revoked'){gLinked=false;INT().gLinked=false;dropTok();gMsg=e.error==='revoked'?'Akses Google dicabut atau kedaluwarsa. Klik "Hubungkan Google" lagi.':''}throw e})
  .finally(()=>{gPending=null;renderG()});return gPending}
async function gfetch(url,opt={}){let t=await getToken();let r=await fetch(url,{...opt,headers:{...(opt.headers||{}),Authorization:'Bearer '+t}});
 if(r.status===401){dropTok();t=await getToken();r=await fetch(url,{...opt,headers:{...(opt.headers||{}),Authorization:'Bearer '+t}})}
 if(!r.ok){let m='';try{m=(await r.json()).error.message}catch(e){}throw {error:'http',status:r.status,message:m}}
 return r.status===204?null:r}
const gErr=e=>e&&e.error==='not_linked'?'Google belum terhubung. Klik "Hubungkan Google".':e&&e.error==='revoked'?'Akses Google dicabut atau kedaluwarsa. Klik "Hubungkan Google" lagi.':e&&e.error==='server_unreachable'?'Server Google tidak terjangkau. Coba lagi sebentar.':e&&e.error==='google_unavailable'?'Google sedang tidak merespons. Coba lagi sebentar.':e&&e.status===403?'Google menolak akses: '+(e.message||'cek API & izin di Google Cloud.'):e&&e.status===404?'Data di Google tidak ditemukan.':'Google gagal merespons'+(e&&e.message?': '+e.message:'.');
function renderG(msg){if(msg)gMsg=msg;const ok=gLinked&&gOk();
 $('gStatus').innerHTML=`<div class="today"><span class="pf" style="background:#4285f4">G</span><div class="t"><strong>Google Calendar & Drive</strong><small class="note" style="display:block">Jadwal masuk ke Google Calendar, master file disimpan di Google Drive. Sekali sambung, tetap tersambung.</small><small style="display:block;font-weight:700;color:${gLinked?'var(--ok)':'var(--mute)'}">${!gReady?'Belum diatur':gLinked?(ok?'Terhubung':'Terhubung · menyiapkan akses…'):'Belum terhubung'}</small>${gMsg?`<small class="note" style="display:block">${esc(gMsg)}</small>`:''}</div></div>`;
 $('gConnect').hidden=gLinked;$('gConnect').disabled=!gReady;$('gDisconnect').hidden=!gLinked;
 $('drvSave').disabled=!gLinked;$('drvLoad').disabled=!gLinked;$('drvAuto').disabled=!gLinked;$('drvAuto').checked=!!INT().autoDrive;
 $('calSyncAll').disabled=!gLinked;$('calAuto').disabled=!gLinked;$('calAuto').checked=!!INT().autoCal;
 $('drvInfo').textContent=INT().driveSaved?'Terakhir disimpan ke Drive: '+new Date(INT().driveSaved).toLocaleString(LOC()):'Belum pernah disimpan ke Drive.'}
$('gConnect').onclick=async()=>{if(!planGate(1,'google'))return;const b=$('gConnect');b.disabled=true;gMsg='Membuka halaman Google…';renderG();
 try{const j=await fnCall('start',{origin:location.origin});location.href=j.url}catch(e){b.disabled=false;renderG(e.status===404||e.error==='server_unreachable'?'Server Google belum dipasang (Edge Function "google-auth"). Lihat panduan.':gErr(e))}};
$('gDisconnect').onclick=async()=>{try{await fnCall('disconnect')}catch(e){}dropTok();gLinked=false;INT().gLinked=false;save(true);gEv={};renderG('Sambungan Google diputus.');render()};

/* Drive master file (scope drive.file: hanya file yang dibuat planner ini yang bisa dilihat) */
const DRV='https://www.googleapis.com/drive/v3/files',UPL='https://www.googleapis.com/upload/drive/v3/files';
/* Master file per workspace di folder Drive "te.threal" + arsip bulanan di subfolder "Arsip" */
const wsKeyD=()=>WS?WS.id:'personal';
const masterName=(suffix)=>`te.threal – ${(WS?WS.name:'Planner').replace(/[\\/:*?"<>|]/g,'').slice(0,60)}${suffix||''}.json`;
async function masterJSON(){let chat=[];
 if(sb&&WS){try{for(let from=0;from<10000;from+=1000){const {data}=await sb.from('chat_messages').select('id,user_name,body,created_at,mentions').eq('workspace_id',WS.id).order('id').range(from,from+999);chat=chat.concat(data||[]);if(!data||data.length<1000)break}}catch(e){}}
 return JSON.stringify({app:'te.threal',version:2,savedAt:new Date().toISOString(),workspace:WS?{id:WS.id,name:WS.name,chat_name:WS.chat_name||''}:null,
  data:{order:S.order,brands:S.brands,goals:S.goals,live:S.live,ideas:S.ideas,tpls:S.tpls,igr:S.igr,kit:S.kit,moments:S.moments,accs:S.accs||[],cvd:S.cvd||[],adr:S.adr||[],adrep:S.adrep||[],adkit:S.adkit,adpay:S.adpay||[],adacc:S.adacc||[],adpp:S.adpp||[],mbr:S.mbr||[]},chat},null,1)}
async function ensureArchive(){const ic=INT();const root=await ensureFolder();
 if(ic.archFolder){try{const r=await gfetch(DRV+'/'+encodeURIComponent(ic.archFolder)+'?fields=id,trashed');const j=await r.json();if(!j.trashed)return ic.archFolder}catch(e){if(e.status!==404)throw e}}
 const q=encodeURIComponent(`mimeType='application/vnd.google-apps.folder' and trashed=false and name='Arsip' and '${root}' in parents`);
 let id=null;try{const r=await gfetch(`${DRV}?q=${q}&fields=files(id)&pageSize=1`);id=((await r.json()).files||[])[0]?.id||null}catch(e){}
 if(!id){const r=await gfetch(DRV+'?fields=id',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'Arsip',mimeType:'application/vnd.google-apps.folder',parents:[root]})});id=(await r.json()).id}
 ic.archFolder=id;save(true);return id}
let drvBusy=false;
async function driveSave(manual){if(drvBusy||!gLinked)return;drvBusy=true;const ic=INT();const k=wsKeyD();ic.driveIds=ic.driveIds||{};ic.driveSnap=ic.driveSnap||{};$('drvInfo').textContent='Menyimpan ke Drive…';
 try{const body=await masterJSON();let id=ic.driveIds[k]||null,done=false;
  if(!id){try{const q=encodeURIComponent(`name='${masterName().replace(/'/g,"\\'")}' and trashed=false`);const r=await gfetch(`${DRV}?q=${q}&orderBy=modifiedTime desc&fields=files(id)&pageSize=1`);id=((await r.json()).files||[])[0]?.id||null}catch(e){}}
  if(id){try{await gfetch(UPL+'/'+encodeURIComponent(id)+'?uploadType=media',{method:'PATCH',headers:{'Content-Type':'application/json'},body});done=true;
    try{await gfetch(DRV+'/'+encodeURIComponent(id),{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:masterName()})})}catch(e){}}catch(e){if(e.status!==404)throw e}}
  if(!done){let fold=null;try{fold=await ensureFolder()}catch(e){}const bd='ttboundary'+Date.now();const mp=`--${bd}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({name:masterName(),mimeType:'application/json',parents:fold?[fold]:undefined,description:'Master file te.threal (otomatis). Bisa dipulihkan dari menu Data & Integrasi.'})}\r\n--${bd}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${bd}--`;
   const r=await gfetch(UPL+'?uploadType=multipart&fields=id',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+bd},body:mp});id=(await r.json()).id}
  ic.driveIds[k]=id;ic.driveSaved=Date.now();
  // Arsip: satu salinan per bulan, tidak pernah ditimpa
  const mk=new Date().toISOString().slice(0,7);if(ic.driveSnap[k]!==mk){try{const arch=await ensureArchive();await gfetch(DRV+'/'+encodeURIComponent(id)+'/copy?fields=id',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:masterName(' – arsip '+mk),parents:[arch]})});ic.driveSnap[k]=mk}catch(e){}}
  save(true);if(manual)toast(LANG==='en'?'Master file saved to Google Drive':'Master file tersimpan di Google Drive')}
 catch(e){drvBusy=false;$('drvInfo').textContent=gErr(e);return}drvBusy=false;renderG()}
async function driveLoad(){const ic=INT();const k=wsKeyD();$('drvInfo').textContent='Mencari master file di Drive…';
 try{let id=(ic.driveIds||{})[k];if(!id){const q=encodeURIComponent(`(name='${masterName().replace(/'/g,"\\'")}' or name='te-threal-planner-master.json') and trashed=false`);const r=await gfetch(`${DRV}?q=${q}&orderBy=modifiedTime desc&fields=files(id,name,modifiedTime)&pageSize=5`);const f=(await r.json()).files||[];id=f[0]&&f[0].id}
  if(!id){$('drvInfo').textContent='Master file workspace ini belum ada di Drive. Klik "Simpan ke Drive" dulu.';return}
  const r=await gfetch(DRV+'/'+encodeURIComponent(id)+'?alt=media');const j=await r.json();const d=j&&j.data?j.data:j;
  if(!d||!d.brands){$('drvInfo').textContent='Isi file tidak dikenali sebagai master file te.threal.';return}
  if(j.workspace&&WS&&j.workspace.id!==WS.id&&!confirm(LANG==='en'?`This file belongs to workspace "${j.workspace.name}". Restore it into "${WS.name}"?`:`File ini milik workspace "${j.workspace.name}". Tetap pulihkan ke "${WS.name}"?`)){renderG();return}
  if(!confirm(LANG==='en'?'Replace this workspace’s data with the Drive copy? Changes made after it was saved will be lost.':'Ganti data workspace ini dengan salinan dari Drive? Perubahan setelah tanggal simpan file itu akan hilang.')){renderG();return}
  const keep=S.integ,old=S;S=norm(d);S.integ=keep;['live','ideas','tpls','igr','kit','moments','accs','cvd','adr','adrep','adkit','adpay','adacc','adpp','mbr'].forEach(k2=>{if(!(k2 in d))S[k2]=old[k2]});S.integ.driveIds=S.integ.driveIds||{};S.integ.driveIds[k]=id;brand=S.order[0];fillBrands();save(true);render();toast('Data dipulihkan dari Google Drive')}
 catch(e){$('drvInfo').textContent=gErr(e);return}renderG()}
let drvTmr=null;
function scheduleDrive(){if(!S||!S.integ||!S.integ.autoDrive||!gLinked||myRank()<1)return;clearTimeout(drvTmr);drvTmr=setTimeout(()=>driveSave(false),30000)}
$('drvSave').onclick=()=>{if(planGate(1,'google'))driveSave(true)};$('drvLoad').onclick=driveLoad;
$('drvAuto').onchange=e=>{INT().autoDrive=e.target.checked;save(true);if(e.target.checked)driveSave(true)};

/* Google Calendar */
const CAL='https://www.googleapis.com/calendar/v3/calendars/primary/events';
const sig=p=>[p.title,pfsOf(p).join('+'),p.date,p.time,p.st,p.cap,p.scr||''].join('|');
const locPlus=(date,time,mins)=>{const d=new Date(date+'T'+time+':00');d.setMinutes(d.getMinutes()+mins);return iso(d)+'T'+pad(d.getHours())+':'+pad(d.getMinutes())+':00'};
const evBody=p=>({summary:`[${pfsOf(p).map(k=>PF[k][1]).join('/')}] ${p.title}${p.st==='pub'?' (terbit)':''}`,description:`Status: ${stOf(p.st)[1]}\nAkun: ${p.acc||brand}${p.fmt?'\nFormat: '+fmtL(p.fmt):''}\nPilar: ${p.pil}\n\n${p.cap||''}${p.scr?'\n\nScript:\n'+p.scr:''}\n\nDibuat dari te.threal`,
 start:{dateTime:p.date+'T'+p.time+':00',timeZone:TZ},end:{dateTime:locPlus(p.date,p.time,30),timeZone:TZ},extendedProperties:{private:{plannerId:p.id}}});
function CM(){const i=INT();if(!i.cal||typeof i.cal!=='object')i.cal={};return i.cal}
async function syncPost(p){if(p.st==='ide')return false;const c=CM()[p.id];if(c&&c[1]===sig(p))return true;
 if(c){try{await gfetch(CAL+'/'+encodeURIComponent(c[0]),{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(evBody(p))});CM()[p.id]=[c[0],sig(p)];return true}catch(e){if(e.status!==404&&e.status!==410)throw e}}
 const r=await gfetch(CAL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(evBody(p))});CM()[p.id]=[(await r.json()).id,sig(p)];return true}
async function unsyncPost(p){const c=p&&CM()[p.id];if(!c||!gLinked)return;try{await gfetch(CAL+'/'+encodeURIComponent(c[0]),{method:'DELETE'})}catch(e){}delete CM()[p.id]}
function afterChange(p){save();if(p&&INT().autoCal&&gLinked&&p.st!=='ide'){syncPost(p).then(ok=>{if(ok){save(true);toast('Tersinkron ke Google Calendar');loadGEvents()}}).catch(e=>toast(gErr(e)))}}
function afterDelete(p){if(p&&INT().autoCal)unsyncPost(p)}
$('calAuto').onchange=e=>{INT().autoCal=e.target.checked;save(true)};
$('calSyncAll').onclick=async()=>{if(!planGate(1,'google'))return;const b=$('calSyncAll');b.disabled=true;const list=posts().filter(p=>p.st!=='ide'&&p.date>=addD(-7));let n=0,fail=null;
 try{await getToken()}catch(e){b.disabled=false;$('calMsg').textContent=gErr(e);return}
 for(const p of list){b.textContent=`Menyinkronkan ${n+1}/${list.length}…`;try{if(await syncPost(p))n++}catch(e){fail=e;break}}
 save(true);b.textContent='Sinkronkan ke Google Calendar';b.disabled=false;$('calMsg').textContent=fail?gErr(fail):`${n} konten tersinkron ke Google Calendar.`;loadGEvents()};
let gEv={},gEvKey='';
async function loadGEvents(){if(!gLinked)return;const start=new Date(cm);start.setDate(1-cm.getDay());const end=new Date(start);end.setDate(start.getDate()+42);const key=iso(start);gEvKey=key;
 try{const r=await gfetch(`${CAL}?timeMin=${encodeURIComponent(start.toISOString())}&timeMax=${encodeURIComponent(end.toISOString())}&singleEvents=true&orderBy=startTime&maxResults=250`);
  const j=await r.json();if(gEvKey!==key)return;gEv={};
  (j.items||[]).forEach(ev=>{if(ev.extendedProperties&&ev.extendedProperties.private&&ev.extendedProperties.private.plannerId)return;const st=ev.start&&(ev.start.dateTime||ev.start.date)||'';const d=String(st).slice(0,10);if(!/^\d{4}-\d\d-\d\d$/.test(d))return;(gEv[d]=gEv[d]||[]).push({t:String(st).length>10?String(st).slice(11,16):'',title:String(ev.summary||'(acara)')})});
  $('calMsg').textContent='Acara abu-abu berasal dari Google Calendar Anda.';render()}
 catch(e){$('calMsg').textContent=gErr(e)}}

/* ---------- Report TikTok Live ---------- */
VIEWS.push('live');
const MON_IDX={jan:0,feb:1,mar:2,apr:3,may:4,mei:4,jun:5,jul:6,aug:7,agu:7,agt:7,sep:8,oct:9,okt:9,nov:10,dec:11,des:11};
const nfmt=n=>(+n||0).toLocaleString(LOC());
const durFmt=s=>{s=Math.round(+s||0);const [H,M,X]=durU();const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h?`${h}${H} ${m}${M}${x?' '+x+X:''}`:m?`${m}${M}${x?' '+x+X:''}`:`${x}${X}`};
const liveList=()=>{if(!S.live)S.live={};if(!Array.isArray(S.live[brand]))S.live[brand]=[];return S.live[brand]};
const dOf=s=>new Date(s+'T00:00');
const monOf=d=>{const x=new Date(d);const k=(x.getDay()+6)%7;x.setDate(x.getDate()-k);return x};
const fullD=s=>{const d=dOf(s);return d.getDate()+' '+MONTHS[d.getMonth()]+' '+d.getFullYear()};
let LP={mode:'week',anchor:null};

function parseDate(t){t=String(t||'').trim().toLowerCase();if(!t)return null;let m;
 if((m=t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)))return iso(new Date(+m[1],m[2]-1,+m[3]));
 if((m=t.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/))){const y=+m[3]<100?2000+ +m[3]:+m[3];return iso(new Date(y,m[2]-1,+m[1]))}
 if((m=t.match(/^(?:[a-z]+,?\s+)?(\d{1,2})\s+([a-z]+)\.?\s+(\d{4})$/))){const k=MON_IDX[m[2].slice(0,3)];if(k===undefined)return null;return iso(new Date(+m[3],k,+m[1]))}
 if((m=t.match(/^([a-z]+)\s+(\d{1,2}),?\s+(\d{4})$/))){const k=MON_IDX[m[1].slice(0,3)];if(k===undefined)return null;return iso(new Date(+m[3],k,+m[2]))}
 return null}
const parseTime=t=>{const m=String(t||'').trim().match(/^(\d{1,2})[:.](\d{2})(?:[:.]\d{2})?$/);return m&&+m[1]<24?pad(+m[1])+':'+m[2]:null};
function parseDur(t){t=String(t||'').trim().toLowerCase();if(!t)return null;let m;
 if((m=t.match(/^(\d+):(\d{2}):(\d{2})$/)))return +m[1]*3600+ +m[2]*60+ +m[3];
 m=t.match(/^(?:(\d+)\s*(?:h|j|jam|hr|hrs|hour|hours))?\s*(?:(\d+)\s*(?:m|min|mnt|menit|mins))?\s*(?:(\d+)\s*(?:s|d|dtk|detik|sec|secs))?$/);
 if(!m||(!m[1]&&!m[2]&&!m[3]))return null;return (+m[1]||0)*3600+(+m[2]||0)*60+(+m[3]||0)}
const parseNum=t=>{t=String(t||'').trim();if(!/^[\d.,\s]+$/.test(t)||!/\d/.test(t))return null;return +t.replace(/[^\d]/g,'')};

function parsePaste(txt){const out=[];let lastDate=null;
 String(txt||'').split(/\r?\n/).forEach(line=>{if(!line.trim())return;const c=line.split(line.includes('\t')?'\t':/\s{2,}|;/);
  let date=null,time=null,dur=null,di=-1;
  c.forEach((v,i)=>{if(!date){const d=parseDate(v);if(d){date=d;return}}if(!time&&parseTime(v)){time=parseTime(v);return}if(dur===null&&!parseTime(v)&&!/^[\d.,\s]+$/.test(String(v).trim())){const x=parseDur(v);if(x!==null){dur=x;di=i}}});
  if(date)lastDate=date;if(dur===null)return;
  const nums=c.slice(di+1).map(parseNum).filter(n=>n!==null);if(!nums.length)return;
  const d=date||lastDate;if(!d)return;
  out.push({date:d,time:time||'00:00',dur,view:nums[0]||0,likes:nums[1]||0,com:nums[2]||0,fol:nums[3]||0})});
 return out}

function liveRange(){const a=LP.anchor;let s,e,label,sub;
 if(LP.mode==='week'){s=monOf(a);e=new Date(s);e.setDate(s.getDate()+6);label=`Minggu ke-${Math.ceil(s.getDate()/7)} ${MONTHS[s.getMonth()]} ${s.getFullYear()}`;sub=`${s.getDate()} ${MONTHS[s.getMonth()].slice(0,3)} – ${e.getDate()} ${MONTHS[e.getMonth()].slice(0,3)} ${e.getFullYear()}`}
 else if(LP.mode==='month'){s=new Date(a.getFullYear(),a.getMonth(),1);e=new Date(a.getFullYear(),a.getMonth()+1,0);label=`${MONTHS[s.getMonth()]} ${s.getFullYear()}`;sub=`1 – ${e.getDate()} ${MONTHS[s.getMonth()]} ${s.getFullYear()}`}
 else if(LP.mode==='year'){s=new Date(a.getFullYear(),0,1);e=new Date(a.getFullYear(),11,31);label=`Tahun ${s.getFullYear()}`;sub=MONTHS[0]+' – '+MONTHS[11]+' '+s.getFullYear()}
 else{const L=liveList().map(x=>x.date).sort();s=L.length?dOf(L[0]):today;e=L.length?dOf(L[L.length-1]):today;label='Semua waktu';sub=L.length?`${fullD(iso(s))} – ${fullD(iso(e))}`:'Belum ada data'}
 return {s:iso(s),e:iso(e),label,sub}}
const sumOf=R=>R.reduce((t,r)=>{t.n++;t.dur+=r.dur;t.view+=r.view;t.likes+=r.likes;t.com+=r.com;t.fol+=r.fol;return t},{n:0,dur:0,view:0,likes:0,com:0,fol:0});
function buckets(R,rg){const map=new Map();
 const key=r=>{if(LP.mode==='week')return [r.date,`${DAYS[dOf(r.date).getDay()]}, ${fmtD(r.date)}`];
  if(LP.mode==='month'){const m=monOf(dOf(r.date));const k=iso(m);const e=new Date(m);e.setDate(m.getDate()+6);return [k,`${m.getDate()} ${MONTHS[m.getMonth()].slice(0,3)} – ${e.getDate()} ${MONTHS[e.getMonth()].slice(0,3)}`]}
  const d=dOf(r.date);const k=d.getFullYear()+'-'+pad(d.getMonth()+1);return [k,LP.mode==='year'?MONTHS[d.getMonth()]:MONTHS[d.getMonth()]+' '+d.getFullYear()]};
 R.forEach(r=>{const [k,l]=key(r);if(!map.has(k))map.set(k,{label:l,rows:[]});map.get(k).rows.push(r)});
 return [...map.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>({label:v.label,...sumOf(v.rows)}))}
const bucketName=()=>({week:'Hari',month:'Minggu',year:'Bulan',all:'Bulan'}[LP.mode]);

function liveData(){const rg=liveRange();const R=liveList().filter(r=>r.date>=rg.s&&r.date<=rg.e).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));return {rg,R,T:sumOf(R),B:buckets(R,rg)}}

function renderLive(){const sec=$('v-live');if(!sec||sec.hidden)return;
 if(!LP.anchor){const L=liveList().map(x=>x.date).sort();LP.anchor=L.length?dOf(L[L.length-1]):new Date(today)}
 document.querySelectorAll('#lvMode [data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===LP.mode));
 const {rg,R,T:t,B}=liveData();
 $('lvLabel').textContent=rg.label;$('lvSub').textContent=rg.sub;$('lvPrev').hidden=$('lvNext').hidden=LP.mode==='all';
 $('lvKpis').innerHTML=[['Sesi live',nfmt(t.n)],['Durasi live',durFmt(t.dur)],['Views',nfmt(t.view)],['Likes',nfmt(t.likes)],['Komentar',nfmt(t.com)],['Follower baru','+'+nfmt(t.fol)]].map(k=>`<div class="kpi"><small>${k[0]}</small><b style="white-space:nowrap;${k[1].length>8?'font-size:clamp(17px,1.7vw,24px);padding-top:6px':''}">${k[1]}</b></div>`).join('');
 $('lvAvg').textContent=t.n?`Rata-rata per sesi: ${nfmt(Math.round(t.view/t.n))} views · ${nfmt(Math.round(t.likes/t.n))} likes · ${nfmt(Math.round(t.com/t.n))} komentar · ${durFmt(t.dur/t.n)} · +${(t.fol/t.n).toLocaleString(LOC(),{maximumFractionDigits:1})} follower`:'Belum ada sesi live di periode ini. Klik "+ Sesi Live" atau "Tempel dari Sheets".';
 const mx=Math.max(1,...B.map(b=>b.view));
 $('lvBreakT').textContent='Rincian per '+bucketName().toLowerCase();
 $('lvBreak').innerHTML=B.length?`<thead><tr><th>${bucketName()}</th><th>Sesi</th><th>Durasi</th><th style="min-width:160px">Views</th><th>Likes</th><th>Komentar</th><th>Follower</th></tr></thead><tbody>`+B.map(b=>`<tr><td data-l="${bucketName()}"><strong>${esc(b.label)}</strong></td><td data-l="Sesi">${b.n}</td><td data-l="Durasi">${durFmt(b.dur)}</td><td data-l="Views"><div class="lvbar"><i style="width:${Math.max(2,b.view/mx*100)}%"></i><span>${nfmt(b.view)}</span></div></td><td data-l="Likes">${nfmt(b.likes)}</td><td data-l="Komentar">${nfmt(b.com)}</td><td data-l="Follower">+${nfmt(b.fol)}</td></tr>`).join('')+'</tbody>':'<tbody><tr><td class="note">Belum ada data.</td></tr></tbody>';
 $('lvBody').innerHTML=R.length?R.map(r=>`<tr data-lid="${esc(r.id)}" style="cursor:pointer"><td data-l="Tanggal">${fmtD(r.date)} ${dOf(r.date).getFullYear()}</td><td data-l="Jam">${r.time}</td><td data-l="Durasi">${durFmt(r.dur)}</td><td data-l="Views">${nfmt(r.view)}</td><td data-l="Likes">${nfmt(r.likes)}</td><td data-l="Komentar">${nfmt(r.com)}</td><td data-l="Follower">+${nfmt(r.fol)}</td></tr>`).join('')+`<tr class="lvtot"><td data-l="">Total</td><td data-l="Sesi">${t.n} sesi</td><td data-l="Durasi">${durFmt(t.dur)}</td><td data-l="Views">${nfmt(t.view)}</td><td data-l="Likes">${nfmt(t.likes)}</td><td data-l="Komentar">${nfmt(t.com)}</td><td data-l="Follower">+${nfmt(t.fol)}</td></tr>`:'<tr><td colspan="7" class="note">Belum ada sesi di periode ini.</td></tr>'}

$('lvMode').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;LP.mode=b.dataset.m;renderLive()};
const lvShift=k=>{const a=new Date(LP.anchor);if(LP.mode==='week')a.setDate(a.getDate()+7*k);else if(LP.mode==='month')a.setMonth(a.getMonth()+k,1);else a.setFullYear(a.getFullYear()+k);LP.anchor=a;renderLive()};
$('lvPrev').onclick=()=>lvShift(-1);$('lvNext').onclick=()=>lvShift(1);
$('lvToday').onclick=()=>{LP.anchor=new Date(today);renderLive()};

/* session dialog */
const ldlg=$('ldlg');let lEdit=null;
function openLive(r){lEdit=r?r.id:null;$('ldlgT').textContent=r?'Edit sesi live':'Sesi live baru';$('lDel').hidden=!r;
 $('lDate').value=r?r.date:T;$('lTime').value=r?r.time:'19:00';const d=r?r.dur:0;$('lH').value=r?Math.floor(d/3600):'';$('lM').value=r?Math.floor(d%3600/60):'';$('lS').value=r?d%60:'';
 $('lView').value=r?r.view:'';$('lLike').value=r?r.likes:'';$('lCom').value=r?r.com:'';$('lFol').value=r?r.fol:'';openD(ldlg)}
$('lvNew').onclick=()=>openLive(null);$('lCancel').onclick=()=>closeD(ldlg);
$('lvBody').onclick=e=>{const tr=e.target.closest('[data-lid]');if(!tr)return;const r=liveList().find(x=>x.id===tr.dataset.lid);if(r)openLive(r)};
$('lfrm').onsubmit=e=>{e.preventDefault();const n=id=>Math.max(0,Math.round(+$(id).value||0));
 const r={id:lEdit||'l'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),date:$('lDate').value||T,time:$('lTime').value||'00:00',dur:n('lH')*3600+n('lM')*60+n('lS'),view:n('lView'),likes:n('lLike'),com:n('lCom'),fol:n('lFol')};
 const L=liveList();const i=L.findIndex(x=>x.id===r.id);if(i>=0)L[i]=r;else L.push(r);
 LP.anchor=dOf(r.date);closeD(ldlg);save();renderLive();toast(i>=0?'Sesi diperbarui':'Sesi live ditambahkan')};
$('lDel').onclick=()=>{if(!lEdit||!confirm('Hapus sesi live ini?'))return;S.live[brand]=liveList().filter(x=>x.id!==lEdit);closeD(ldlg);save();renderLive();toast('Sesi dihapus')};

/* paste from sheets */
const pdlg=$('pdlg');
$('lvPaste').onclick=()=>{$('pIn').value='';$('pMsg').textContent='';openD(pdlg)};$('pCancel').onclick=()=>closeD(pdlg);
$('pIn').oninput=()=>{const r=parsePaste($('pIn').value);$('pMsg').textContent=r.length?`${r.length} sesi terbaca · ${fmtD(r[0].date)} sampai ${fmtD(r[r.length-1].date)}`:'Belum ada baris yang terbaca. Pastikan ada kolom Durasi dan angka View, Likes, Komentar, Follower.'};
$('pfrm').onsubmit=e=>{e.preventDefault();const rows=parsePaste($('pIn').value);if(!rows.length){toast('Tidak ada data yang terbaca');return}
 const L=liveList();let add=0,upd=0;
 rows.forEach(r=>{const i=L.findIndex(x=>x.date===r.date&&x.time===r.time);if(i>=0){L[i]={...L[i],...r};upd++}else{L.push({id:'l'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),...r});add++}});
 LP.anchor=dOf(rows[rows.length-1].date);closeD(pdlg);save();renderLive();toast(`${add} sesi ditambahkan${upd?`, ${upd} diperbarui`:''}`)};

/* PDF report */
$('lvPdf').onclick=()=>{const {rg,R,T:t,B}=liveData();if(!R.length){toast('Tidak ada data di periode ini');return}
 let el=$('liveReport');if(!el){el=document.createElement('div');el.id='liveReport';document.body.appendChild(el)}
 const logo=(document.querySelector('link[rel=icon]')||{}).href||'';const now=new Date();
 const k=[['Sesi live',nfmt(t.n)],['Durasi live',durFmt(t.dur)],['Views',nfmt(t.view)],['Likes',nfmt(t.likes)],['Komentar',nfmt(t.com)],['Follower baru','+'+nfmt(t.fol)]];
 const mx=Math.max(1,...B.map(b=>b.view));
 el.innerHTML=`<div class="rp-head">${logo?`<img src="${logo}" alt="">`:''}<div><small>LAPORAN TIKTOK LIVE</small><h1>${esc(brand)}</h1><p>${esc(rg.label)} · ${esc(rg.sub)}</p></div><div class="rp-date">Dibuat ${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}</div></div>
 <div class="rp-kpis">${k.map(x=>`<div><small>${x[0]}</small><b>${x[1]}</b></div>`).join('')}</div>
 <p class="rp-avg">Rata-rata per sesi: <b>${nfmt(Math.round(t.view/t.n))}</b> views · <b>${nfmt(Math.round(t.likes/t.n))}</b> likes · <b>${nfmt(Math.round(t.com/t.n))}</b> komentar · <b>${durFmt(t.dur/t.n)}</b> · <b>+${(t.fol/t.n).toLocaleString(LOC(),{maximumFractionDigits:1})}</b> follower</p>
 <h2>Rincian per ${bucketName().toLowerCase()}</h2>
 <table><thead><tr><th>${bucketName()}</th><th>Sesi</th><th>Durasi</th><th class="w">Views</th><th>Likes</th><th>Komentar</th><th>Follower</th></tr></thead><tbody>${B.map(b=>`<tr><td><b>${esc(b.label)}</b></td><td>${b.n}</td><td>${durFmt(b.dur)}</td><td class="w"><div class="rp-bar"><i style="width:${Math.max(2,b.view/mx*100)}%"></i><span>${nfmt(b.view)}</span></div></td><td>${nfmt(b.likes)}</td><td>${nfmt(b.com)}</td><td>+${nfmt(b.fol)}</td></tr>`).join('')}</tbody></table>
 <h2>Detail sesi</h2>
 <table><thead><tr><th>No</th><th>Tanggal</th><th>Jam</th><th>Durasi</th><th>Views</th><th>Likes</th><th>Komentar</th><th>Follower</th></tr></thead><tbody>${R.map((r,i)=>`<tr><td>${i+1}</td><td>${fullD(r.date)}</td><td>${r.time}</td><td>${durFmt(r.dur)}</td><td>${nfmt(r.view)}</td><td>${nfmt(r.likes)}</td><td>${nfmt(r.com)}</td><td>+${nfmt(r.fol)}</td></tr>`).join('')}<tr class="tot"><td colspan="3">Total</td><td>${durFmt(t.dur)}</td><td>${nfmt(t.view)}</td><td>${nfmt(t.likes)}</td><td>${nfmt(t.com)}</td><td>+${nfmt(t.fol)}</td></tr></tbody></table>
 <div class="rp-foot">te.threal planner · tethreal.site</div>`;
 const oldT=document.title;document.title=`Report Live ${brand} - ${tr(rg.label)}`.replace(/[\\/:*?"<>|@]/g,'');document.body.classList.add('printing');
 const done=()=>{document.body.classList.remove('printing');document.title=oldT;window.removeEventListener('afterprint',done)};
 window.addEventListener('afterprint',done);setTimeout(()=>{window.print();setTimeout(done,1500)},150)};

/* ---------- Beranda saat login & Pengaturan ---------- */
VIEWS.push('pengaturan');
const HOME_H=['beranda','fitur','harga','cara'];
function setMember(on){document.body.classList.toggle('member',!!on)}
function scrollHome(h){setTimeout(()=>{const el=HOME_H.includes(h)&&h!=='beranda'?$(h):null;if(el)el.scrollIntoView({behavior:'smooth'});else window.scrollTo(0,0)},0)}
function showHomeMember(h){document.body.classList.remove('inapp');$('site').hidden=true;$('landing').hidden=false;scrollHome(h)}
function refreshLangViews(){$('todayLbl').textContent=DAYS[today.getDay()]+', '+today.getDate()+' '+MONTHS[today.getMonth()]+' '+today.getFullYear();
 if(typeof drawWeek==='function')drawWeek();setTimeout(()=>{if(typeof updMView==='function')updMView()},0);if(gated){render();renderG();if(view==='pengguna'){loadUsers();try{mtAdmRender()}catch(e){}}if(view==='lowongan'){try{vacLoad()}catch(e){}}if(view==='tim')renderActivity();if(/^(ig|tt|st)report$/.test(view))renderIG();if(view==='bulanan')renderMB();if(view==='performa')renderPerf()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(b){setLang(b.dataset.lang,{remote:true});return}
 if(e.target.closest('.langT'))setLang(LANG==='en'?'id':'en',{remote:true})});
const smsg=(id,t,k)=>{const m=$(id);m.textContent=t||'';m.className='lmsg'+(k?' '+k:'')};
let lastRV='';
function renderSettings(fresh){renderBrandNames();renderPwa();renderAvatarSet();if(!me||!fresh)return;$('setName').value=(profile&&profile.name)||(me.user_metadata&&me.user_metadata.name)||'';$('setEmailCur').textContent=me.email;
 ['msgName','msgEmail','msgPass'].forEach(i=>smsg(i,''))}
function renderBrandNames(){const box=$('brList');if(!box)return;const en=LANG==='en';
 box.innerHTML=S.order.map((b,i)=>`<form class="brrow" data-bri="${i}" style="display:flex;gap:8px;align-items:center"><input value="${esc(b)}" maxlength="40" required aria-label="${en?'Account name':'Nama akun'}" style="flex:1" data-nt><button class="btn sm">${en?'Rename':'Simpan'}</button></form>`).join('')}
$('brList').addEventListener('submit',async e=>{e.preventDefault();const f=e.target.closest('[data-bri]');if(!f)return;const old=S.order[+f.dataset.bri];const n=f.querySelector('input').value.trim().slice(0,40);const en=LANG==='en';
 if(!old||!n||n===old)return;if(S.brands[n]){smsg('msgBr',en?'That name is already used.':'Nama itu sudah dipakai.','err');return}
 S.order=S.order.map(b=>b===old?n:b);S.brands[n]=S.brands[old]||[];delete S.brands[old];S.goals[n]=S.goals[old]||[];delete S.goals[old];
 if(S.live){S.live[n]=S.live[old]||[];delete S.live[old]}(S.igr||[]).forEach(r=>{if(r.brand===old)r.brand=n});
 if(brand===old){brand=n;try{localStorage.setItem(cacheKey()+'-brand',n)}catch(x){}}
 if(typeof IGR!=='undefined'&&IGR&&IGR.brand===old)IGR.brand=n;
 save();fillBrands();render();renderBrandNames();
 if(sb&&WS){try{await sb.from('approval_links').update({brand:n}).eq('workspace_id',WS.id).eq('brand',old)}catch(x){}}
 smsg('msgBr',en?`Renamed to "${n}"`:`Nama diganti jadi "${n}"`,'ok')});
$('fName').onsubmit=async e=>{e.preventDefault();const n=$('setName').value.trim();const b=e.submitter;if(b)b.disabled=true;
 const {error}=await sb.rpc('update_my_name',{new_name:n});if(b)b.disabled=false;
 if(error){smsg('msgName','Gagal menyimpan nama.','err');return}if(profile)profile.name=n;smsg('msgName','Nama disimpan','ok');render()};
$('fEmail').onsubmit=async e=>{e.preventDefault();const em=$('setEmail').value.trim();
 if(em.toLowerCase()===String(me.email).toLowerCase()){smsg('msgEmail','Email baru sama dengan email sekarang.','err');return}
 const b=e.submitter;if(b)b.disabled=true;smsg('msgEmail','Mengirim…');
 const {error}=await sb.auth.updateUser({email:em},{emailRedirectTo:location.origin});if(b)b.disabled=false;
 if(error){smsg('msgEmail',/already|registered|exists/i.test(error.message)?'Email ini sudah dipakai akun lain.':authErr(error),'err');return}
 $('setEmail').value='';smsg('msgEmail','Link konfirmasi sudah dikirim. Buka email baru (dan email lama, jika diminta) lalu klik link-nya. Email berubah setelah dikonfirmasi.','ok')};
$('fPass').onsubmit=async e=>{e.preventDefault();const cur=$('setPassCur').value,n=$('setPassNew').value,n2=$('setPassNew2').value;
 if(n!==n2){smsg('msgPass','Password baru tidak sama.','err');return}if(n.length<8){smsg('msgPass','Password terlalu lemah, minimal 8 karakter.','err');return}
 const b=e.submitter;if(b)b.disabled=true;smsg('msgPass','Memeriksa…');noGate=true;
 const r=await sb.auth.signInWithPassword({email:me.email,password:cur});
 if(r.error){noGate=false;if(b)b.disabled=false;smsg('msgPass',/invalid login/i.test(r.error.message)?'Password sekarang salah.':authErr(r.error),'err');return}
 const {error}=await sb.auth.updateUser({password:n});noGate=false;if(b)b.disabled=false;
 if(error){smsg('msgPass',authErr(error),'err');return}['setPassCur','setPassNew','setPassNew2'].forEach(i=>$(i).value='');smsg('msgPass','Password berhasil diganti.','ok')};

VIEWS.push('tim');
/* ---------- Workspace bersama ---------- */
const CID=Math.random().toString(36).slice(2)+Date.now().toString(36);
let wsBusy=false,WS=null,WSL=[],synced=new Map(),wsChan=null,legacy=null,lateRender=false,ACT=[];
const ik=(k,key)=>k+'|'+key;
const wsKey=()=>'planner-ws-'+(me?me.id:'none');
function itemsFromS(){const m=new Map();
 m.set(ik('meta','order'),{kind:'meta',key:'order',data:{order:[...S.order]}});
 if((S.cvd||[]).length)m.set(ik('meta','cvd'),{kind:'meta',key:'cvd',data:{list:S.cvd.map(x=>({...x}))}});
 if((S.accs||[]).length)m.set(ik('meta','accs'),{kind:'meta',key:'accs',data:{list:[...S.accs]}});
 S.order.forEach(b=>{(S.brands[b]||[]).forEach(p=>{const {ev,evSig,...d}=p;m.set(ik('post',p.id),{kind:'post',key:p.id,data:{...d,brand:b}})});
  ((S.live||{})[b]||[]).forEach(r=>m.set(ik('live',r.id),{kind:'live',key:r.id,data:{...r,brand:b}}));
  m.set(ik('goals',b),{kind:'goals',key:b,data:{list:(S.goals[b]||[]).map(g=>({...g}))}})});
 (S.ideas||[]).forEach(i=>m.set(ik('idea',i.id),{kind:'idea',key:i.id,data:{...i}}));
 (S.tpls||[]).forEach(t=>m.set(ik('tpl',t.id),{kind:'tpl',key:t.id,data:{...t}}));
 (S.moments||[]).forEach(x=>m.set(ik('moment',x.id),{kind:'moment',key:x.id,data:{...x}}));
 (S.igr||[]).forEach(r=>m.set(ik('igr',r.id),{kind:'igr',key:r.id,data:JSON.parse(JSON.stringify(r))}));
 (S.adr||[]).forEach(r=>m.set(ik('adr',r.id),{kind:'adr',key:r.id,data:JSON.parse(JSON.stringify(r))}));
 (S.adrep||[]).forEach(r=>m.set(ik('adrep',r.id),{kind:'adrep',key:r.id,data:JSON.parse(JSON.stringify(r))}));
 (S.adpp||[]).forEach(r=>m.set(ik('adpp',r.id),{kind:'adpp',key:r.id,data:JSON.parse(JSON.stringify(r))}));
 (S.mbr||[]).forEach(r=>m.set(ik('mbr',r.id),{kind:'mbr',key:r.id,data:JSON.parse(JSON.stringify(r))}));
 if((S.adacc||[]).length)m.set(ik('meta','adacc'),{kind:'meta',key:'adacc',data:{list:[...S.adacc]}});
 if((S.adpay||[]).length)m.set(ik('meta','adpay'),{kind:'meta',key:'adpay',data:{list:S.adpay.map(x=>({...x}))}});
 if(S.adkit&&(S.adkit.logo||S.adkit.company||S.adkit.addr||S.adkit.sign||S.adkit.color!=='#1445ce'))m.set(ik('meta','adkit'),{kind:'meta',key:'adkit',data:{...S.adkit}});
 if(S.kit&&(S.kit.logo||S.kit.color!=='#b3231f'))m.set(ik('meta','brandkit'),{kind:'meta',key:'brandkit',data:{...S.kit}});
 return m}
const canon=it=>JSON.stringify(it.data);
function resync(){synced=new Map();itemsFromS().forEach((it,k)=>synced.set(k,canon(it)))}
function ensureBrand(b){b=String(b||'').slice(0,40)||'Akun Saya';if(!S.brands[b]){if(!S.order.includes(b))S.order.push(b);S.brands[b]=[];S.goals[b]=S.goals[b]||[]}if(!S.live)S.live={};if(!S.live[b])S.live[b]=[];return b}
function stateFromRows(rows){const meta=rows.find(r=>r.kind==='meta'&&r.key==='order');const d={order:meta&&meta.data&&Array.isArray(meta.data.order)?[...meta.data.order]:[],brands:{},goals:{},live:{},integ:S.integ,ideas:[],tpls:[],igr:[],moments:[],adr:[],adrep:[],adpp:[],mbr:[]};{const ak=rows.find(r=>r.kind==='meta'&&r.key==='adkit');if(ak&&ak.data)d.adkit=ak.data;const aa=rows.find(r=>r.kind==='meta'&&r.key==='adacc');d.adacc=aa&&aa.data&&Array.isArray(aa.data.list)?aa.data.list:[];const ap=rows.find(r=>r.kind==='meta'&&r.key==='adpay');d.adpay=ap&&ap.data&&Array.isArray(ap.data.list)?ap.data.list:[]}const kitRow=rows.find(r=>r.kind==='meta'&&r.key==='brandkit');if(kitRow&&kitRow.data)d.kit=kitRow.data;const cvRow=rows.find(r=>r.kind==='meta'&&r.key==='cvd');d.cvd=cvRow&&cvRow.data&&Array.isArray(cvRow.data.list)?cvRow.data.list:[];const accRow=rows.find(r=>r.kind==='meta'&&r.key==='accs');d.accs=accRow&&accRow.data&&Array.isArray(accRow.data.list)?accRow.data.list:[];
 const add=b=>{b=String(b||'Akun Saya').slice(0,40);if(!d.order.includes(b))d.order.push(b);d.brands[b]=d.brands[b]||[];d.live[b]=d.live[b]||[];return b};
 d.order.forEach(add);
 rows.forEach(r=>{if(!r.data)return;if(r.kind==='post'){const b=add(r.data.brand);d.brands[b].push({...r.data,id:r.key})}
  else if(r.kind==='live'){const b=add(r.data.brand);d.live[b].push({...r.data,id:r.key})}
  else if(r.kind==='goals'){add(r.key);d.goals[r.key]=Array.isArray(r.data.list)?r.data.list:[]}
  else if(r.kind==='idea')d.ideas.push({...r.data,id:r.key});else if(r.kind==='tpl')d.tpls.push({...r.data,id:r.key});else if(r.kind==='igr')d.igr.push({...r.data,id:r.key});else if(r.kind==='adr')d.adr.push({...r.data,id:r.key});else if(r.kind==='adrep')d.adrep.push({...r.data,id:r.key});else if(r.kind==='adpp')d.adpp.push({...r.data,id:r.key});else if(r.kind==='mbr')d.mbr.push({...r.data,id:r.key});else if(r.kind==='moment')d.moments.push({...r.data,id:r.key})});
 const keep=S.integ;S=norm(d);S.integ=keep||S.integ}
function applyRow(r){if(!WS||r.workspace_id!==WS.id)return;if(r.client_id===CID)return;const k=ik(r.kind,r.key);const dead=r.deleted||!r.data;
 if(r.kind==='meta'&&r.key==='brandkit'){S.kit=norm({kit:dead?{}:r.data}).kit}
 else if(r.kind==='meta'&&r.key==='adacc'){S.adacc=norm({adacc:dead?[]:(r.data.list||[])}).adacc;if(typeof adRemote==='function')setTimeout(adRemote,0)}
 else if(r.kind==='meta'&&r.key==='adpay'){S.adpay=norm({adpay:dead?[]:(r.data.list||[])}).adpay;if(typeof rcPayUI==='function'&&view==='adreceipt')setTimeout(rcPayUI,0)}
 else if(r.kind==='meta'&&r.key==='adkit'){S.adkit=norm({adkit:dead?{}:r.data}).adkit;if(typeof adRemote==='function')setTimeout(adRemote,0)}
 else if(r.kind==='mbr'){S.mbr=(S.mbr||[]).filter(x=>x.id!==r.key);if(!dead){const n=norm({mbr:[{...r.data,id:r.key}]}).mbr[0];if(n)S.mbr.push(n)}if(typeof mbRemote==='function')setTimeout(mbRemote,0)}
 else if(r.kind==='adr'||r.kind==='adrep'||r.kind==='adpp'){S[r.kind]=(S[r.kind]||[]).filter(x=>x.id!==r.key);if(!dead){const n=norm({[r.kind]:[{...r.data,id:r.key}]})[r.kind][0];if(n)S[r.kind].push(n)}if(typeof adRemote==='function')setTimeout(adRemote,0)}
 else if(r.kind==='meta'&&r.key==='cvd'){S.cvd=norm({cvd:dead?[]:(r.data.list||[])}).cvd;if(view==='poster')setTimeout(()=>{try{renderCvTpls()}catch(e){}},0)}
 else if(r.kind==='meta'&&r.key==='accs'){S.accs=norm({accs:dead?[]:(r.data.list||[])}).accs;if(view==='tim')setTimeout(()=>renderAccs(),0)}
 else if(r.kind==='meta'){if(!dead&&Array.isArray(r.data.order)){const o=r.data.order.map(x=>String(x).slice(0,40)).filter(Boolean);const rest=S.order.filter(b=>!o.includes(b));S.order=[...o,...rest];S.order.forEach(ensureBrand)}}
 else if(r.kind==='post'){S.order.forEach(b=>{S.brands[b]=(S.brands[b]||[]).filter(p=>p.id!==r.key)});if(!dead){const b=ensureBrand(r.data.brand);const n=norm({order:[b],brands:{[b]:[{...r.data,id:r.key}]}});S.brands[b].push(n.brands[b][0])}}
 else if(r.kind==='live'){S.order.forEach(b=>{S.live[b]=(S.live[b]||[]).filter(x=>x.id!==r.key)});if(!dead){const b=ensureBrand(r.data.brand);const n=norm({order:[b],brands:{[b]:[]},live:{[b]:[{...r.data,id:r.key}]}});if(n.live[b][0])S.live[b].push(n.live[b][0])}}
 else if(r.kind==='goals'&&dead&&!(S.brands[r.key]||[]).length&&!((S.live||{})[r.key]||[]).length){S.order=S.order.filter(b=>b!==r.key);delete S.brands[r.key];delete S.goals[r.key];if(S.live)delete S.live[r.key];if(!S.order.length)ensureBrand('Akun Saya');const mi=itemsFromS().get(ik('meta','order'));if(mi)synced.set(ik('meta','order'),canon(mi))}
 else if(r.kind==='goals'){ensureBrand(r.key);S.goals[r.key]=dead?[]:norm({order:[r.key],brands:{[r.key]:[]},goals:{[r.key]:r.data.list||[]}}).goals[r.key]}
 else if(r.kind==='idea'||r.kind==='tpl'||r.kind==='igr'||r.kind==='moment'){const key=r.kind==='idea'?'ideas':r.kind==='tpl'?'tpls':r.kind==='igr'?'igr':'moments';S[key]=(S[key]||[]).filter(x=>x.id!==r.key);if(!dead){const n=norm({[key]:[{...r.data,id:r.key}]})[key][0];if(n)S[key].push(n)}}
 const it=itemsFromS().get(k);if(it)synced.set(k,canon(it));else synced.delete(k);
 if(!S.brands[brand])brand=S.order[0];
 if(anyOpen()){lateRender=true;return}fillBrands();render()}
async function pushItems(){const cur=itemsFromS();const ups=[];
 cur.forEach((it,k)=>{if(synced.get(k)!==canon(it))ups.push({workspace_id:WS.id,kind:it.kind,key:it.key,data:it.data,deleted:false,client_id:CID})});
 synced.forEach((v,k)=>{if(!cur.has(k)){const i=k.indexOf('|');ups.push({workspace_id:WS.id,kind:k.slice(0,i),key:k.slice(i+1),data:null,deleted:true,client_id:CID})}});
 for(let i=0;i<ups.length;i+=400){const part=ups.slice(i,i+400);let {error}=await sb.from('ws_items').upsert(part,{onConflict:'workspace_id,kind,key'});if(error&&part.length>1&&/23514|check constraint|violates/i.test((error.code||'')+' '+(error.message||''))){let bad=null;const okp=[];for(const u of part){const {error:e1}=await sb.from('ws_items').upsert([u],{onConflict:'workspace_id,kind,key'});if(e1)bad=bad||e1;else okp.push(u)}okp.forEach(u=>{const k=ik(u.kind,u.key);if(u.deleted)synced.delete(k);else synced.set(k,JSON.stringify(u.data))});if(bad)return bad;continue}if(error)return error;
  part.forEach(u=>{const k=ik(u.kind,u.key);if(u.deleted)synced.delete(k);else synced.set(k,JSON.stringify(u.data))})}
 return null}
async function fetchRows(id){let all=[];for(let from=0;;from+=1000){const {data,error}=await sb.from('ws_items').select('kind,key,data,deleted').eq('workspace_id',id).eq('deleted',false).range(from,from+999);if(error)throw error;all=all.concat(data);if(data.length<1000)break}return all}
async function listWS(){const {data,error}=await sb.from('workspace_members').select('role,workspaces(id,name,owner,chat_name)').eq('user_id',me.id);if(error)throw error;
 WSL=data.filter(m=>m.workspaces).map(m=>({id:m.workspaces.id,name:m.workspaces.name,owner:m.workspaces.owner,chat_name:m.workspaces.chat_name||'',role:m.role})).sort((a,b)=>a.name.localeCompare(b.name))}
function fillWS(){const un=typeof wsUnread==='function'?wsUnread():{};$('wsSel').innerHTML=WSL.map(w=>`<option value="${esc(w.id)}"${WS&&w.id===WS.id?' selected':''}>${esc(w.name)}${un[w.id]?` 🔴 ${un[w.id]}`:''}</option>`).join('');const any=Object.keys(un).length;const d=$('wsDot');if(d){d.hidden=!any;d.title=LANG==='en'?'New notifications in another workspace':'Ada notifikasi baru di workspace lain'}}
async function wsInit(personal){try{await sb.rpc('accept_invites')}catch(e){}
 try{await listWS()}catch(e){setSync('Server tidak terjangkau · memakai data di perangkat ini');fillBrands();render();return}
 if(!WSL.length){const nm='Workspace '+(((profile&&profile.name)||me.email.split('@')[0]).slice(0,40));
  const {data:id,error}=await sb.rpc('create_workspace',{p_name:nm});if(error){setSync('Gagal membuat workspace');fillBrands();render();return}
  S.order.forEach(b=>(S.brands[b]||[]).forEach(p=>{if(p.ev){CM()[p.id]=[p.ev,p.evSig||'']}}));
  WS={id,name:nm,owner:me.id,role:'owner'};synced=new Map();const err=await pushItems();
  if(err){setSync('Gagal memindahkan data ke workspace');return}
  legacy=personal&&personal.brands?personal:legacy;await savePersonal();WSL=[WS]}
 let id=null;try{id=localStorage.getItem(wsKey())}catch(e){}
 if(!WSL.find(w=>w.id===id))id=WSL[0].id;await wsLoad(id)}
async function wsLoad(id){if(WS&&(tmr||dirty)&&!wsBusy){clearTimeout(tmr);tmr=null;await flush()}wsBusy=true;try{await wsLoad0(id)}finally{wsBusy=false;dirty=false}}
async function wsLoad0(id){const same=!!(WS&&WS.id===id);if(typeof IGR!=='undefined'&&!same){IGR=null;igDirty=false;MB=null;if(typeof mbDirty!=='undefined')mbDirty=false}WS=WSL.find(w=>w.id===id)||WSL[0];try{localStorage.setItem(wsKey(),WS.id)}catch(e){}fillWS();setSync('Memuat data…');
 let rows;try{rows=await fetchRows(WS.id)}catch(e){setSync('Server tidak terjangkau · memakai data di perangkat ini');return}
 stateFromRows(rows);resync();brand=S.order[0];try{const b=localStorage.getItem(cacheKey()+'-brand');if(b&&S.brands[b])brand=b}catch(e){}
 if(wsChan){try{sb.removeChannel(wsChan)}catch(e){}}
 wsChan=sb.channel('ws-'+WS.id).on('postgres_changes',{event:'*',schema:'public',table:'ws_items',filter:'workspace_id=eq.'+WS.id},pl=>{if(pl.new)applyRow(pl.new)})
  .on('postgres_changes',{event:'INSERT',schema:'public',table:'ws_activity',filter:'workspace_id=eq.'+WS.id},pl=>{if(pl.new){ACT.unshift(pl.new);ACT=ACT.slice(0,80);if(view==='tim')renderActivity()}}).on('postgres_changes',{event:'INSERT',schema:'public',table:'chat_messages',filter:'workspace_id=eq.'+WS.id},pl=>{if(pl.new&&typeof chatAdd==='function')chatAdd(pl.new)}).on('postgres_changes',{event:'*',schema:'public',table:'chat_reads',filter:'workspace_id=eq.'+WS.id},pl=>{if(pl.new&&typeof trOn==='function')trOn(pl.new)}).subscribe();
 setSync('Tersimpan di server');fillBrands();render();if(view==='tim')renderTeam();if(typeof chatLoad==='function')chatLoad();if(typeof loadPlan==='function')loadPlan()}
async function savePersonal(){const d={integ:S.integ,updated:Date.now()};if(legacy)d.legacy=legacy;return sb.from('planner').upsert({user_id:me.id,data:d,updated_at:new Date().toISOString()})}
$('wsSel').onchange=async e=>{if(dirty||tmr){clearTimeout(tmr);tmr=null;await flush()}await wsLoad(e.target.value);renderBell()};

/* Tim view */
const tmsg=(id,t,k)=>{const m=$(id);if(m){m.textContent=t||'';m.className='lmsg'+(k?' '+k:'')}};
async function renderTeam(){if(!WS)return;renderAccs();const own=WS.role==='owner';$('tmName').value=WS.name;$('tmName').disabled=!own;$('tmRename').hidden=!own;$('tmLeave').hidden=own;$('tmDel').hidden=!own;
 $('tmMembers').innerHTML='<tr><td class="note">Memuat…</td></tr>';
 const [{data:mem,error},{data:inv}]=await Promise.all([sb.rpc('ws_members',{p_ws:WS.id}),sb.from('workspace_invites').select('email,created_at').eq('workspace_id',WS.id).order('created_at')]);
 if(error){$('tmMembers').innerHTML='<tr><td class="note">Gagal memuat anggota.</td></tr>';return}
 $('tmMembers').innerHTML=mem.map(m=>`<tr><td data-l="Nama"><span style="display:inline-flex;align-items:center;gap:8px" data-nt>${avHTML(m.name||m.email,m.avatar_url,28)}<strong>${esc(m.name||'-')}</strong></span>${m.user_id===me.id?' <span class="note">(Anda)</span>':''}</td><td data-l="Email" data-nt>${esc(m.email||'-')}</td><td data-l="Peran">${m.role==='owner'?'<span class="tag">Pemilik</span>':'Anggota'}${m.status&&m.status!=='approved'?' <span class="st" style="background:#e8a31722;color:#e8a317">Menunggu persetujuan admin</span>':''}</td><td data-l="Aksi">${own&&m.role!=='owner'?`<button class="btn ghost sm" data-rm="${esc(m.user_id)}">Keluarkan</button>`:''}</td></tr>`).join('')
  +(inv||[]).map(i=>`<tr><td data-l="Nama"><span class="note">Undangan terkirim</span></td><td data-l="Email" data-nt>${esc(i.email)}</td><td data-l="Peran">Belum daftar</td><td data-l="Aksi"><button class="btn ghost sm" data-cx="${esc(i.email)}">Batalkan</button></td></tr>`).join('');
 const {data:acts}=await sb.from('ws_activity').select('*').eq('workspace_id',WS.id).order('created_at',{ascending:false}).limit(80);ACT=acts||[];renderActivity()}
const STL=k=>stOf(k)[1];
function actLine(g){const en=LANG==='en',n=g.items.length,a=g.items[0],nm=esc(a.user_name||'-'),t=a.kind==='live'?(en?'live session':'sesi live'):(en?'post':'konten');
 const q=s=>{s=String(s||'');const m=s.match(/^(\d{4}-\d\d-\d\d)(?: (\d\d:\d\d))?$/);if(m)s=fmtD(m[1])+' '+m[1].slice(0,4)+(m[2]?' · '+m[2]:'');return '“'+esc(s)+'”'};
 if(n>1)return en?`<b>${nm}</b> ${({add:'added',edit:'edited',delete:'deleted',status:'moved'})[a.action]} ${n} ${t}s`:`<b>${nm}</b> ${({add:'menambahkan',edit:'mengubah',delete:'menghapus',status:'memindahkan'})[a.action]} ${n} ${t}`;
 if(a.action==='approve')return en?`<b>${nm}</b> approved ${q(a.title)}`:`<b>${nm}</b> menyetujui ${q(a.title)}`;
 if(a.action==='revise')return (en?`<b>${nm}</b> requested a revision on ${q(a.title)}`:`<b>${nm}</b> minta revisi ${q(a.title)}`)+(a.detail?`: <i>${esc(a.detail)}</i>`:'');
 if(a.action==='status')return en?`<b>${nm}</b> moved ${q(a.title)} to <b>${esc(EN[STL(a.detail)]||STL(a.detail))}</b>`:`<b>${nm}</b> memindahkan ${q(a.title)} ke <b>${esc(STL(a.detail))}</b>`;
 const v=en?{add:'added',edit:'edited',delete:'deleted'}:{add:'menambahkan',edit:'mengubah',delete:'menghapus'};return `<b>${nm}</b> ${v[a.action]||a.action} ${t} ${q(a.title)}`}
function renderActivity(){const box=$('tmAct');if(!box)return;const G=[];
 ACT.forEach(a=>{const l=G[G.length-1];if(l&&l.items[0].user_id===a.user_id&&l.items[0].action===a.action&&l.items[0].kind===a.kind&&a.action!=='status'&&a.action!=='revise'&&Math.abs(new Date(l.items[l.items.length-1].created_at)-new Date(a.created_at))<120000)l.items.push(a);else G.push({items:[a]})});
 box.innerHTML=G.length?G.slice(0,40).map(g=>{const d=new Date(g.items[0].created_at);return `<div class="act" data-nt><span>${actLine(g)}</span><small class="note">${pad(d.getHours())}:${pad(d.getMinutes())} · ${d.getDate()} ${MONTHS[d.getMonth()].slice(0,3)}</small></div>`}).join(''):'<p class="note">Belum ada aktivitas.</p>'}
$('tmMembers').onclick=async e=>{const r=e.target.closest('[data-rm]'),c=e.target.closest('[data-cx]');
 if(r){if(!confirm('Keluarkan anggota ini dari workspace?'))return;const {error}=await sb.rpc('remove_member',{p_ws:WS.id,p_user:r.dataset.rm});toast(error?'Gagal mengeluarkan anggota':'Anggota dikeluarkan');renderTeam()}
 if(c){const {error}=await sb.rpc('cancel_invite',{p_ws:WS.id,p_email:c.dataset.cx});toast(error?'Gagal membatalkan undangan':'Undangan dibatalkan');renderTeam()}};
$('tmInvite').onsubmit=async e=>{e.preventDefault();const em=$('tmEmail').value.trim();if(!em)return;const b=e.submitter;if(b)b.disabled=true;
 const {data,error}=await sb.rpc('invite_member',{p_ws:WS.id,p_email:em});if(b)b.disabled=false;
 if(error){const lm=/member limit: (\d+)/.exec(error.message||'');tmsg('tmMsg',/invalid email/.test(error.message)?'Alamat email tidak valid. Cek lagi ejaannya.':lm?(LANG==='en'?`This workspace has reached its limit of ${lm[1]} members. The workspace owner needs to upgrade the plan.`:`Workspace ini sudah mencapai batas ${lm[1]} anggota. Pemilik workspace perlu upgrade paket.`):'Gagal mengundang. Coba lagi.','err');return}
 $('tmEmail').value='';$('tmCopy').dataset.em=em;
 tmsg('tmMsg',data==='added'?'Berhasil ditambahkan. Dia akan melihat workspace ini saat login.':data==='already'?'Orang ini sudah jadi anggota.':'Undangan disimpan. Minta dia mendaftar di tethreal.site dengan email ini, lalu setujui akunnya di menu Pengguna.','ok');
 $('tmCopy').hidden=data==='already';renderTeam()};
$('tmCopy').onclick=async()=>{const t=(LANG==='en'?`Hi! You're invited to the "${WS.name}" workspace on te.threal planner. Sign up or sign in at https://tethreal.site with this email: ${$('tmCopy').dataset.em||''}`:`Halo! Kamu diundang ke workspace "${WS.name}" di te.threal planner. Daftar atau masuk di https://tethreal.site pakai email ini: ${$('tmCopy').dataset.em||''}`);
 try{await navigator.clipboard.writeText(t);toast('Pesan undangan tersalin')}catch(e){toast('Tekan Ctrl+C untuk menyalin.')}};
$('tmRename').onclick=async()=>{const n=$('tmName').value.trim().slice(0,60);if(!n)return;const {error}=await sb.from('workspaces').update({name:n}).eq('id',WS.id);
 if(error){toast('Gagal mengganti nama');return}WS.name=n;const w=WSL.find(x=>x.id===WS.id);if(w)w.name=n;fillWS();toast('Nama workspace disimpan')};
$('tmLeave').onclick=async()=>{if(!confirm('Keluar dari workspace ini? Kamu tidak bisa melihat datanya lagi kecuali diundang ulang.'))return;
 const {error}=await sb.rpc('remove_member',{p_ws:WS.id,p_user:me.id});if(error){toast('Gagal keluar dari workspace');return}
 await listWS();if(!WSL.length){await wsInit(null)}else await wsLoad(WSL[0].id);location.hash='dashboard'};
$('tmDel').onclick=async()=>{if(!WS||WS.role!=='owner')return;const en=LANG==='en';
 const t=prompt(en?`Delete the workspace "${WS.name}"? All posts, reports, ideas, templates and activity in it will be deleted for every member and cannot be restored. Files in Google Drive are not deleted.\n\nType the workspace name to confirm:`:`Hapus workspace "${WS.name}"? Semua konten, report, ide, template, dan aktivitas di dalamnya akan terhapus untuk semua anggota dan tidak bisa dikembalikan. File di Google Drive tidak ikut terhapus.\n\nKetik nama workspace untuk konfirmasi:`);
 if(t===null)return;if(t.trim()!==WS.name.trim()){toast(en?'Name does not match. Workspace not deleted.':'Nama tidak cocok. Workspace tidak dihapus.');return}
 clearTimeout(tmr);tmr=null;dirty=false;const id=WS.id;const {error}=await sb.rpc('delete_workspace',{p_ws:id});if(error){toast(en?'Could not delete workspace':'Gagal menghapus workspace');return}
 if(wsChan){try{sb.removeChannel(wsChan)}catch(e){}wsChan=null}WS=null;await listWS();if(!WSL.length){const keep=S.integ;S=emptyState();S.integ=keep;await wsInit(null)}else await wsLoad(WSL[0].id);
 toast(en?'Workspace deleted':'Workspace dihapus');renderTeam()};
function renderAccs(){const box=$('accList2');if(!box)return;const A=S.accs||[];box.innerHTML=A.length?A.map((a,i)=>`<span class="accchip" data-nt>${esc(a)}<button type="button" data-accrm="${i}" aria-label="${LANG==='en'?'Remove':'Hapus'} ${esc(a)}">×</button></span>`).join(''):`<p class="note" style="margin:0">${LANG==='en'?'No accounts yet.':'Belum ada akun.'}</p>`}
$('accForm').onsubmit=e=>{e.preventDefault();const n=$('accName').value;if(!accKey(n))return;addAcc(n);$('accName').value='';renderAccs();toast(LANG==='en'?'Account added':'Akun ditambahkan')};
$('accList2').onclick=e=>{const b=e.target.closest('[data-accrm]');if(!b)return;const a=(S.accs||[])[+b.dataset.accrm];if(!a||!confirm(LANG==='en'?`Remove ${a} from the list? Existing posts keep their account.`:`Hapus ${a} dari daftar? Konten yang sudah ada tetap menyimpan akunnya.`))return;S.accs=S.accs.filter((x,i)=>i!==+b.dataset.accrm);save();renderAccs()};
$('tmNew').onclick=async()=>{const n=prompt(LANG==='en'?'New workspace name':'Nama workspace baru');if(!n||!n.trim())return;
 const {data:id,error}=await sb.rpc('create_workspace',{p_name:n.trim().slice(0,60)});if(error){if(/workspace limit/.test(error.message||''))upsell(2,LANG==='en'?'More than one workspace':'Lebih dari 1 workspace');else toast('Gagal membuat workspace');return}
 await listWS();await wsLoad(id);toast('Workspace dibuat');renderTeam()};

/* ---------- File video di konten (Google Drive) ---------- */
let dFiles=[],dCover=null,upBusy=0,newUploads=[],dlgSubmitted=false;
const fmtSize=b=>b>=1e9?(b/1e9).toFixed(2)+' GB':b>=1e6?(b/1e6).toFixed(1)+' MB':Math.max(1,Math.round(b/1e3))+' KB';
const dlLink=f=>'https://drive.google.com/uc?export=download&id='+encodeURIComponent(f.id);
const viewLink=f=>f.link||('https://drive.google.com/file/d/'+encodeURIComponent(f.id)+'/view');
const findPost=id=>{for(const b of S.order){const p=(S.brands[b]||[]).find(x=>x.id===id);if(p)return p}return null};
const thumb=f=>'https://drive.google.com/thumbnail?id='+encodeURIComponent(f.id)+'&sz=w200';
const isImg=f=>/^image\//.test(f.mime||'');
function filesLabel(L){const n=L.length,im=L.filter(isImg).length,en=LANG==='en';
 if(im>1&&im===n)return en?`Carousel · ${n} slides`:`Carousel · ${n} slide`;return en?`${n} file${n>1?'s':''}`:`${n} file`}
function renderFiles(){const box=$('fFiles');if(!box)return;autoFmt();renderCover();const n=dFiles.length;
 box.innerHTML=(n>1?`<div class="fbar" data-nt><strong>${esc(filesLabel(dFiles))}</strong><button type="button" class="btn ghost sm" id="fAll">${LANG==='en'?'Download all':'Unduh semua'}</button></div>`:'')
 +dFiles.map((f,i)=>`<div class="file"><span class="fn">${i+1}</span><span class="th" style="background-image:url('${esc(thumb(f))}')">${isImg(f)?'▣':'▶'}</span><div class="t"><a href="${esc(viewLink(f))}" target="_blank" rel="noopener" data-nt>${esc(f.name)}</a><small class="note" data-nt>${fmtSize(f.size)} · ${esc(f.by||'-')}</small></div><span class="mv">${n>1?`<button type="button" class="chip" data-mv="${i}:-1" aria-label="Geser ke atas" title="Geser ke atas"${i===0?' disabled':''}>↑</button><button type="button" class="chip" data-mv="${i}:1" aria-label="Geser ke bawah" title="Geser ke bawah"${i===n-1?' disabled':''}>↓</button>`:''}</span><a class="btn ghost sm" href="${esc(viewLink(f))}" target="_blank" rel="noopener">Buka</a><a class="btn ghost sm" href="${esc(dlLink(f))}" target="_blank" rel="noopener">Unduh</a><button type="button" class="chip" data-rmf="${i}" aria-label="Hapus file" title="Hapus file">×</button></div>`).join('');
 $('fSave').disabled=upBusy>0}
function persistFiles(){if(editId){const post=findPost(editId);if(post){post.files=dFiles.map(x=>({...x}));save()}}renderFiles();render()}
var tidied=false;const FOLDER_NAME='te.threal',FOLDER_OLD=['te.threal planner – Uploads','te.threal planner - Uploads'];let fdrP=null;
function ensureFolder(){if(!fdrP)fdrP=ensureFolder0().finally(()=>{fdrP=null});return fdrP}
async function ensureFolder0(){const ic=INT();
 if(ic.upFolder){try{const r=await gfetch(DRV+'/'+encodeURIComponent(ic.upFolder)+'?fields=id,trashed');const j=await r.json();if(!j.trashed)return ic.upFolder}catch(e){if(e.status!==404)throw e}}
 const names=[FOLDER_NAME,...FOLDER_OLD].map(n=>`name='${n.replace(/'/g,"\\'")}'`).join(' or ');
 const q=encodeURIComponent(`mimeType='application/vnd.google-apps.folder' and trashed=false and (${names})`);
 let list=[];try{const r=await gfetch(`${DRV}?q=${q}&orderBy=createdTime&fields=files(id,name)&pageSize=100`);list=(await r.json()).files||[]}catch(e){}
 let id;
 if(list.length){id=list[0].id;if(list[0].name!==FOLDER_NAME){try{await gfetch(DRV+'/'+encodeURIComponent(id),{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:FOLDER_NAME})})}catch(e){}}
  if(list.length>1)mergeFolders(id,list.slice(1).map(f=>f.id))}
 else{const r=await gfetch(DRV+'?fields=id',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:FOLDER_NAME,mimeType:'application/vnd.google-apps.folder'})});id=(await r.json()).id}
 ic.upFolder=id;save(true);return id}
async function moveInto(fileId,folder){const r=await gfetch(DRV+'/'+encodeURIComponent(fileId)+'?fields=parents');const par=((await r.json()).parents||[]).filter(x=>x!==folder);
 await gfetch(DRV+'/'+encodeURIComponent(fileId)+'?addParents='+encodeURIComponent(folder)+(par.length?'&removeParents='+encodeURIComponent(par.join(',')):'')+'&fields=id',{method:'PATCH',headers:{'Content-Type':'application/json'},body:'{}'})}
async function mergeFolders(main,others){let moved=0;
 for(const fid of others){try{let tok='',left=false;
  do{const q=encodeURIComponent(`'${fid}' in parents and trashed=false`);const r=await gfetch(`${DRV}?q=${q}&fields=nextPageToken,files(id)&pageSize=200${tok?'&pageToken='+tok:''}`);const j=await r.json();
   for(const f of j.files||[]){try{await gfetch(DRV+'/'+encodeURIComponent(f.id)+'?addParents='+encodeURIComponent(main)+'&removeParents='+encodeURIComponent(fid)+'&fields=id',{method:'PATCH',headers:{'Content-Type':'application/json'},body:'{}'});moved++}catch(e){left=true}}
   tok=j.nextPageToken||''}while(tok);
  if(!left)await trashDrive(fid)}catch(e){}}
 if(others.length)toast(`Folder Google Drive dirapikan: ${others.length} folder digabung jadi 1 folder “${FOLDER_NAME}”`)}
async function tidyDrive(){if(!gLinked)return;try{const id=await ensureFolder();const ic=INT();if(ic.driveId){try{await moveInto(ic.driveId,id)}catch(e){}}}catch(e){}}
async function uploadFile(file,onProg){const folder=await ensureFolder();
 const init=await gfetch(UPL+'?uploadType=resumable&fields=id,name,size,mimeType,webViewLink',{method:'POST',headers:{'Content-Type':'application/json; charset=UTF-8','X-Upload-Content-Type':file.type||'application/octet-stream','X-Upload-Content-Length':String(file.size)},body:JSON.stringify({name:file.name,parents:[folder],description:'Diunggah dari te.threal planner'})});
 const loc=init&&init.headers.get('Location');if(!loc)throw {error:'http',status:0,message:'upload URL missing'};
 const meta=await new Promise((res,rej)=>{const x=new XMLHttpRequest();x.open('PUT',loc);x.upload.onprogress=e=>{if(e.lengthComputable)onProg(e.loaded/e.total)};
  x.onload=()=>{if(x.status>=200&&x.status<300){try{res(JSON.parse(x.responseText))}catch(e){rej({error:'http',status:x.status})}}else rej({error:'http',status:x.status,message:String(x.responseText||'').slice(0,160)})};
  x.onerror=()=>rej({error:'google_unavailable'});x.send(file)});
 let shared=true;try{await gfetch(DRV+'/'+encodeURIComponent(meta.id)+'/permissions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role:'reader',type:'anyone'})})}catch(e){shared=false}
 return {f:{id:meta.id,name:meta.name||file.name,size:+meta.size||file.size,mime:meta.mimeType||file.type||'',link:meta.webViewLink||'',by:(profile&&profile.name)||me.email,byId:me.id,at:new Date().toISOString()},shared}}
async function trashDrive(id){try{await gfetch(DRV+'/'+encodeURIComponent(id),{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({trashed:true})})}catch(e){}}
$('fUpBtn').onclick=()=>{if(!planGate(1,'google'))return;if(!gLinked){toast('Hubungkan Google dulu di menu Data & Integrasi');return}$('fUpIn').click()};
$('fUpIn').onchange=e=>{const l=[...e.target.files];e.target.value='';attachFiles(l)};
async function attachFiles(list){const pid=editId;
 for(const file of list){const row=document.createElement('div');row.className='prog';row.setAttribute('data-nt','');
  const lbl=()=>(LANG==='en'?'Uploading ':'Mengupload ')+file.name;row.innerHTML=`<span></span><i><b></b></i>`;row.firstChild.textContent=lbl()+' · 0%';$('fProg').appendChild(row);
  upBusy++;renderFiles();
  try{const {f,shared}=await uploadFile(file,p=>{row.firstChild.textContent=lbl()+' · '+Math.round(p*100)+'%';row.querySelector('b').style.width=Math.round(p*100)+'%'});
   const here=dlg.open&&editId===pid;
   if(pid){const post=findPost(pid);if(post){post.files=[...(post.files||[]),f];save()}if(here)dFiles=post?post.files.map(x=>({...x})):[...dFiles,f]}
   else if(here){dFiles.push(f);newUploads.push(f.id)}else{trashDrive(f.id)}
   toast(shared?'File ter-upload ke Google Drive kamu':'File ter-upload, tapi belum bisa dibagikan otomatis. Bagikan manual dari Google Drive.')}
  catch(err){toast(gErr(err))}
  finally{row.remove();upBusy--;renderFiles();render()}}};
$('fFiles').onclick=async e=>{
 if(e.target.closest('#fAll')){dFiles.forEach((f,i)=>setTimeout(()=>{const fr=document.createElement('iframe');fr.style.display='none';fr.src=dlLink(f);document.body.appendChild(fr);setTimeout(()=>fr.remove(),120000)},i*1200));toast(LANG==='en'?`Downloading ${dFiles.length} files…`:`Mengunduh ${dFiles.length} file…`);return}
 const mv=e.target.closest('[data-mv]');if(mv){const [i,d]=mv.dataset.mv.split(':').map(Number);const j=i+d;if(j<0||j>=dFiles.length)return;[dFiles[i],dFiles[j]]=[dFiles[j],dFiles[i]];persistFiles();return}
 const b=e.target.closest('[data-rmf]');if(!b)return;const i=+b.dataset.rmf;const f=dFiles[i];if(!f||!confirm('Hapus file ini dari konten?'))return;
 dFiles.splice(i,1);if(f.byId===me.id&&gLinked)trashDrive(f.id);newUploads=newUploads.filter(x=>x!==f.id);
 persistFiles();toast('File dihapus dari konten')};
dlg.addEventListener('close',()=>{if(!dlgSubmitted&&newUploads.length){newUploads.forEach(trashDrive)}newUploads=[];dlgSubmitted=false});

/* ---------- Preview Feed, Bank Ide, Template ---------- */
VIEWS.push('feed','idebank','template');
const ideas=()=>{if(!Array.isArray(S.ideas))S.ideas=[];return S.ideas};
const tpls=()=>{if(!Array.isArray(S.tpls))S.tpls=[];return S.tpls};
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const byName=()=>(profile&&profile.name)||(me&&me.email)||'';
const longD=s=>{const d=new Date(s+'T00:00');return isNaN(d)?'':d.getDate()+' '+MONTHS[d.getMonth()]+' '+d.getFullYear()};
const hostOf=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return ''}};

/* Preview feed */
let FD={pf:'ig',withIdea:false,acc:(()=>{try{return localStorage.getItem('tt-fdacc')||''}catch(e){return ''}})()},fdDrag=null;
const PILC={Edukasi:'#1445ce',Hiburan:'#e70b4b',Promo:'#e8a317','Behind the scene':'#8b5cf6',Testimoni:'#16a34a'};
function renderFeed(){const grid=$('fdGrid');if(!grid)return;
 document.querySelectorAll('#fdPf [data-fp]').forEach(b=>b.classList.toggle('on',b.dataset.fp===FD.pf));$('fdAll').checked=FD.withIdea;
 {const el=$('fdAcc');const A=allAccs();if(FD.acc&&!A.some(a=>accKey(a)===FD.acc))FD.acc='';el.innerHTML=`<option value="">${LANG==='en'?'All accounts':'Semua akun'}</option>`+A.map(a=>`<option value="${esc(accKey(a))}">${esc(a)}</option>`).join('');el.value=FD.acc||'';el.hidden=!A.length}
 const L=posts().filter(p=>hasPf(p,FD.pf)&&(FD.withIdea||p.st!=='ide')&&(!FD.acc||accKey(p.acc)===FD.acc)).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time));
 const accName=FD.acc?(allAccs().find(a=>accKey(a)===FD.acc)||''):'';
 const pub=L.filter(p=>p.st==='pub').length,en=LANG==='en';
 $('fdHead').innerHTML=`<span class="igav"><i>tr</i></span><div><strong data-nt>${esc(accName?(String(accName).startsWith('@')?accName:'@'+accName):brand)}</strong><small class="note" data-nt>${en?`${L.length} posts · ${pub} published · ${L.length-pub} upcoming`:`${L.length} postingan · ${pub} terbit · ${L.length-pub} akan datang`}</small></div>`;
 grid.innerHTML=L.length?L.map(p=>{const cv=p.fmt==='reels'&&p.cover?p.cover:null;const f=cv||(p.files||[])[0],multi=!cv&&(p.files||[]).length>1;const ig=!f&&FD.pf==='ig'?igCode(p.url):'';const bg=f?`background-image:url('${esc(cv?thumb(cv).replace('sz=w200','sz=w400'):thumb(f))}')`:`background:${PILC[p.pil]||'#5e6782'}`;
  return `<div class="igt${p.st==='pub'?'':' igup'}" draggable="true" data-fid="${esc(p.id)}" title="${esc(p.title)}"><div class="img" style="${bg}"></div>${f?'':`<div class="ph" data-nt>${esc(p.title)}</div>`}${ig?`<div class="igemb" aria-hidden="true"><iframe src="https://www.instagram.com/p/${ig}/embed/" loading="lazy" scrolling="no" tabindex="-1" title="" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`:''}${(f||p.fmt)?`<span class="ic">${p.fmt==='carousel'?'▦':p.fmt==='reels'?'▶':p.fmt==='poster'?'':f&&multi&&(p.files||[]).every(isImg)?'▦':f&&/^video/.test(f.mime)?'▶':multi?'▦':''}</span>`:''}<span class="dt">${fmtD(p.date)} · ${p.time}</span>${p.st!=='pub'?`<span class="stt">${esc(stOf(p.st)[1])}</span>`:''}${p.appr&&p.appr.s?`<span class="apt ${p.appr.s}">${p.appr.s==='ok'?'✓':'✎'}</span>`:''}</div>`}).join('')
  :`<p class="note" style="grid-column:1/-1;padding:30px;text-align:center">${en?'No posts for this platform yet.':'Belum ada konten untuk platform ini.'}</p>`;fitEmbeds()}
/* Gambar dari postingan Instagram yang sudah terbit (embed publik, tanpa API) */
const igCode=u=>{const m=String(u||'').match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reel|reels|tv)\/([A-Za-z0-9_-]{5,40})/);return m?m[1]:''};
function fitEmbeds(){document.querySelectorAll('#fdGrid .igemb iframe').forEach(fr=>{const t=fr.closest('.igt');const w=t.clientWidth,h=t.clientHeight;if(!w)return;const k=h/500,tx=-(400*k-w)/2;fr.style.transform=`translate(${tx.toFixed(1)}px,${(-54*k).toFixed(1)}px) scale(${k.toFixed(4)})`})}
if(window.ResizeObserver){const ro=new ResizeObserver(()=>fitEmbeds());const g=$('fdGrid');if(g)ro.observe(g)}
/* ---------- Instagram API resmi: insight otomatis (followers, views, likes, komentar, share, save) ---------- */
const FN_IGA=(CFG.SUPABASE_URL||'').replace(/\/$/,'')+'/functions/v1/ig-auth',FN_IGS=(CFG.SUPABASE_URL||'').replace(/\/$/,'')+'/functions/v1/ig-sync';
let IGA={ws:null,list:[],media:new Map(),rows:[],cfg:null,busy:false,at:0,loading:false};
const igaWib=t=>{const d=new Date(t);return isNaN(d)?'':new Date(d.getTime()+7*3600e3).toISOString().slice(0,10)};
async function igaLoad(force){if(!sb||!WS||IGA.loading)return;if(!force&&IGA.ws===WS.id&&Date.now()-IGA.at<90e3)return;IGA.loading=true;
 try{const [a,b]=await Promise.all([sb.rpc('ig_list',{p_ws:WS.id}),sb.from('ig_media').select('shortcode,permalink,username,posted_at,thumb,metrics,media_type,product_type,updated_at').eq('workspace_id',WS.id).order('posted_at',{ascending:false}).limit(1500)]);
  if(!a.error){IGA.ws=WS.id;IGA.list=a.data||[];IGA.rows=(b.data||[]);IGA.media=new Map(IGA.rows.filter(x=>x.shortcode).map(x=>[x.shortcode,x]));IGA.at=Date.now()}}catch(e){}
 IGA.loading=false;if(igaApply())render();else if(view==='analytics')igaRender();else if(view==='performa')renderPerf()}
/* Isi angka performa konten dari API: cocokkan lewat link postingan; kalau link kosong, cocokkan akun + tanggal terbit lalu isi link-nya */
function igaApply(){if(!IGA.rows.length||!S||!S.order)return false;let ch=false;const used=new Set();const all=[];S.order.forEach(b=>(S.brands[b]||[]).forEach(p=>{if(hasPf(p,'ig'))all.push(p)}));
 all.forEach(p=>{const c=igCode(p.url);if(c)used.add(c)});
 all.forEach(p=>{let c=igCode(p.url);
  if(!c&&p.st==='pub'){const cand=IGA.rows.filter(r=>r.shortcode&&!used.has(r.shortcode)&&igaWib(r.posted_at)===p.date&&(!p.acc||accKey('@'+r.username)===accKey(p.acc)));if(cand.length===1){c=cand[0].shortcode;used.add(c);p.url=cand[0].permalink||('https://www.instagram.com/p/'+c+'/');ch=true}}
  const r=c&&IGA.media.get(c);if(!r||!r.metrics)return;const m=r.metrics;const nx={...(p.perf||{})};['views','reach','likes','comments','shares','saves'].forEach(k=>{if(typeof m[k]==='number')nx[k]=m[k]});
  if(JSON.stringify(nx)!==JSON.stringify(p.perf||{})){p.perf=nx;p.perfAt=r.updated_at||new Date().toISOString();ch=true}});
 if(ch)save();return ch}
function igaRender(){const box=$('igaBox');if(!box)return;const en=LANG==='en';if(WS&&IGA.ws!==WS.id&&!IGA.loading){igaLoad(true)}
 if(!IGA.cfg){IGA.cfg={loading:true};fetch(FN_IGA+'?config=1').then(r=>r.json()).then(j=>{IGA.cfg=j;igaRender()}).catch(()=>{IGA.cfg={ready:false,err:true};igaRender()})}
 const ago=t=>{if(!t)return en?'never':'belum pernah';const d=new Date(t);return d.toLocaleString(en?'en-GB':'id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})};
 const L=IGA.list;
 box.innerHTML=(L.length?`<div class="igal">${L.map(a=>`<div class="igai"><span class="pf" style="background:#e1306c">IG</span><div class="t"><strong data-nt>@${esc(a.username||a.ig_user_id)}</strong><small class="note" data-nt>${a.followers!=null?`${(+a.followers).toLocaleString(en?'en-US':'id-ID')} followers · `:''}${en?'Last sync':'Sinkron terakhir'}: ${esc(ago(a.last_sync))}</small>${a.last_error?`<small class="igaerr" data-nt>${esc(a.last_error)}</small>`:''}</div><button type="button" class="btn ghost sm" data-igaun="${esc(a.id)}">${en?'Disconnect':'Putuskan'}</button></div>`).join('')}</div>`
  :`<p class="note" style="margin:0">${en?'No Instagram account connected yet. Connect a Business/Creator account so views, likes, comments, shares and saves fill in automatically every morning at 06.00 WIB.':'Belum ada akun Instagram tersambung. Sambungkan akun Business/Creator supaya views, likes, komentar, share dan save terisi otomatis tiap pagi jam 06.00 WIB.'}</p>`)
  +(IGA.cfg&&IGA.cfg.ready===false&&!IGA.cfg.loading?`<p class="note igaerr" style="margin:8px 0 0">${en?'The server is not ready yet. Missing in Supabase: ':'Server belum siap. Belum diisi di Supabase: '}${esc((IGA.cfg.missing||[]).join(', ')||'META_APP_SECRET')}</p>`:'')
  +`<div class="dact" style="justify-content:flex-start;margin-top:12px"><button class="btn sm" type="button" id="igaConnect">${en?'+ Connect Instagram account':'+ Sambungkan akun Instagram'}</button>${L.length?`<button class="btn ghost sm" type="button" id="igaSync"${IGA.busy?' disabled':''}>${IGA.busy?(en?'Syncing…':'Menyinkronkan…'):(en?'Sync now':'Sinkron sekarang')}</button>`:''}</div>`
  +(L.length?`<p class="note" style="margin:10px 0 0">${en?`Numbers update every morning at 06.00 WIB. ${IGA.rows.length} posts from the last 90 days are matched to content by post link, or by account and publish date.`:`Angka diperbarui tiap pagi jam 06.00 WIB. ${IGA.rows.length} postingan 90 hari terakhir dicocokkan ke konten lewat link postingan, atau lewat akun dan tanggal terbit.`}</p>`:'')}
async function igaConnect(){const en=LANG==='en';if(!planGate(1,'iginsight'))return;if(!sb||!WS)return;
 let cfg=IGA.cfg;try{if(!cfg||cfg.loading||!cfg.appId){cfg=await (await fetch(FN_IGA+'?config=1')).json();IGA.cfg=cfg}}catch(e){toast(en?'Could not reach the server':'Server tidak bisa dihubungi');return}
 if(!cfg.ready){toast((en?'The server is not ready yet: ':'Server belum siap: ')+((cfg.missing||[]).join(', ')||'META_APP_SECRET'));igaRender();return}
 const {data:nonce,error}=await sb.rpc('ig_state',{p_ws:WS.id});if(error||!nonce){toast(en?'Could not start the connection':'Gagal memulai penyambungan');return}
 location.href=`https://www.facebook.com/dialog/oauth?client_id=${encodeURIComponent(cfg.appId)}&config_id=${encodeURIComponent(cfg.configId)}&redirect_uri=${encodeURIComponent(cfg.redirect)}&response_type=code&prompt=login&state=${encodeURIComponent(nonce)}`}
async function igaSync(){const en=LANG==='en';if(IGA.busy||!sb||!WS)return;IGA.busy=true;igaRender();
 try{const {data:{session}}=await sb.auth.getSession();const r=await fetch(FN_IGS,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+(session&&session.access_token||''),apikey:CFG.SUPABASE_ANON_KEY},body:JSON.stringify({ws:WS.id})});const j=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(j.error||('HTTP '+r.status));const R=j.results||[];const ok=R.filter(x=>x.ok),bad=R.filter(x=>!x.ok);
  toast(bad.length?(en?`${ok.length} synced, ${bad.length} failed: ${bad[0].error}`:`${ok.length} tersinkron, ${bad.length} gagal: ${bad[0].error}`):(en?`Synced ${ok.length} account(s)`:`${ok.length} akun tersinkron`))}
 catch(e){toast((en?'Sync failed: ':'Sinkron gagal: ')+(e.message||e))}
 IGA.busy=false;await igaLoad(true);igaRender()}
$('igaBox')&&$('igaBox').parentNode.addEventListener('click',e=>{if(e.target.closest('#igaConnect'))igaConnect();else if(e.target.closest('#igaSync'))igaSync();else{const u=e.target.closest('[data-igaun]');if(u){const en=LANG==='en';if(!confirm(en?'Disconnect this Instagram account? Its synced numbers stay in your content.':'Putuskan akun Instagram ini? Angka yang sudah masuk ke konten tetap tersimpan.'))return;sb.rpc('ig_unlink',{p_id:u.dataset.igaun}).then(({error})=>{toast(error?(en?'Failed to disconnect':'Gagal memutuskan'):(en?'Instagram account disconnected':'Akun Instagram diputuskan'));igaLoad(true)})}}});
/* Kembali dari halaman login Instagram */
{const q=new URLSearchParams(location.search);const st=q.get('ig');if(st){const msg=q.get('igmsg')||'';setTimeout(()=>{const en=LANG==='en';toast(st==='ok'?(en?`Instagram ${msg} connected. Pulling the numbers…`:`Instagram ${msg} tersambung. Sedang menarik angka…`):st==='cancel'?(en?'Instagram connection cancelled':'Penyambungan Instagram dibatalkan'):((en?'Instagram connection failed: ':'Gagal menyambungkan Instagram: ')+msg));if(st==='ok')setTimeout(()=>igaLoad(true),6000)},1600);try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}}}
$('fdPf').onclick=e=>{const b=e.target.closest('[data-fp]');if(!b)return;FD.pf=b.dataset.fp;renderFeed()};
$('fdAll').onchange=e=>{FD.withIdea=e.target.checked;renderFeed()};
$('fdAcc').onchange=e=>{FD.acc=e.target.value;try{localStorage.setItem('tt-fdacc',FD.acc)}catch(x){}renderFeed()};
$('fdGrid').addEventListener('click',e=>{const t=e.target.closest('[data-fid]');if(!t)return;const p=posts().find(x=>x.id===t.dataset.fid);if(p)openDlg(p)});
$('fdGrid').addEventListener('dragstart',e=>{const t=e.target.closest('[data-fid]');if(!t)return;fdDrag=t.dataset.fid;e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',fdDrag)}catch(x){}t.classList.add('drag')});
$('fdGrid').addEventListener('dragend',e=>{document.querySelectorAll('.igt.drag,.igt.over').forEach(x=>x.classList.remove('drag','over'))});
$('fdGrid').addEventListener('dragover',e=>{const t=e.target.closest('[data-fid]');if(!t||!fdDrag)return;e.preventDefault();document.querySelectorAll('.igt.over').forEach(x=>x.classList.remove('over'));if(t.dataset.fid!==fdDrag)t.classList.add('over')});
$('fdGrid').addEventListener('drop',e=>{const t=e.target.closest('[data-fid]');if(!t||!fdDrag)return;e.preventDefault();const a=posts().find(x=>x.id===fdDrag),b=posts().find(x=>x.id===t.dataset.fid);fdDrag=null;
 if(!a||!b||a===b){renderFeed();return}if(a.st==='pub'||b.st==='pub'){toast('Konten yang sudah terbit tidak bisa ditukar');renderFeed();return}
 [a.date,b.date]=[b.date,a.date];[a.time,b.time]=[b.time,a.time];afterChange(a);afterChange(b);render();toast('Jadwal kedua konten ditukar')});

/* Bank ide */
let IF='open',ideaEdit=null,ideaFrom=null;
function fillIdeaSelects(){$('idPf').innerHTML=Object.keys(PF).map(k=>`<option value="${k}">${PF[k][0]}</option>`).join('');$('idPil').innerHTML=PIL.map(x=>`<option>${esc(x)}</option>`).join('')}
fillIdeaSelects();
function renderIdeas(){const box=$('idList');if(!box)return;document.querySelectorAll('#idFilter [data-if]').forEach(b=>b.classList.toggle('on',b.dataset.if===IF));
 const q=$('idQ').value.trim().toLowerCase();const en=LANG==='en';
 const L=ideas().filter(i=>(IF==='all'||(IF==='used')===!!i.used)&&(!q||(i.title+' '+i.note+' '+i.url).toLowerCase().includes(q))).sort((a,b)=>String(b.at).localeCompare(String(a.at)));
 box.innerHTML=L.length?L.map(i=>{const d=new Date(i.at);const host=hostOf(i.url);return `<div class="idea"><div class="ih">${pfBadge(i.pf)}<strong data-nt>${esc(i.title)}</strong>${i.used?`<span class="tag">${en?'Used':'Sudah dipakai'}</span>`:''}</div>
  ${i.url?`<a class="il" href="${esc(i.url)}" target="_blank" rel="noopener noreferrer" data-nt>↗ ${esc(host||i.url)}</a>`:''}${i.note?`<p class="in" data-nt>${esc(i.note)}</p>`:''}
  <div class="if"><small class="note" data-nt>${esc(i.pil)} · ${esc(i.by||'-')} · ${isNaN(d)?'':d.getDate()+' '+MONTHS[d.getMonth()].slice(0,3)}</small><span class="sp dact" style="margin:0"><button class="btn ghost sm" data-ied="${esc(i.id)}">Edit</button><button class="btn ghost sm" data-idel="${esc(i.id)}" style="color:var(--red)">Hapus</button>${i.used?'':`<button class="btn sm" data-imk="${esc(i.id)}">Jadikan konten</button>`}</span></div></div>`}).join('')
  :`<p class="note">${ideas().length?(en?'No ideas match.':'Tidak ada ide yang cocok.'):(en?'No ideas yet. Save your first reference above.':'Belum ada ide. Simpan referensi pertama di atas.')}</p>`}
function resetIdeaForm(){ideaEdit=null;$('idFrm').reset();$('idSave').textContent=LANG==='en'?'Save idea':'Simpan ide';$('idCancel').hidden=true}
$('idFrm').onsubmit=e=>{e.preventDefault();let url=$('idUrl').value.trim();if(url&&!/^https?:\/\//i.test(url))url='https://'+url;if(url&&!hostOf(url)){toast('Link tidak valid');return}
 const t=$('idTitle').value.trim();if(!t)return;
 const base={title:t.slice(0,120),url:url.slice(0,500),note:$('idNote').value.trim().slice(0,2000),pf:$('idPf').value,pil:$('idPil').value};
 if(ideaEdit){const I=ideas().find(x=>x.id===ideaEdit);if(I)Object.assign(I,base);toast('Ide diperbarui')}else{ideas().push({id:uid('i'),...base,by:byName(),byId:me?me.id:'',at:new Date().toISOString(),used:''});toast('Ide disimpan')}
 resetIdeaForm();save();renderIdeas()};
$('idCancel').onclick=resetIdeaForm;
$('idQ').oninput=renderIdeas;
$('idFilter').onclick=e=>{const b=e.target.closest('[data-if]');if(!b)return;IF=b.dataset.if;renderIdeas()};
$('idList').onclick=e=>{const ed=e.target.closest('[data-ied]'),dl=e.target.closest('[data-idel]'),mk=e.target.closest('[data-imk]');
 if(ed){const I=ideas().find(x=>x.id===ed.dataset.ied);if(!I)return;ideaEdit=I.id;$('idUrl').value=I.url;$('idTitle').value=I.title;$('idNote').value=I.note;$('idPf').value=I.pf;$('idPil').value=I.pil;$('idSave').textContent=LANG==='en'?'Update idea':'Perbarui ide';$('idCancel').hidden=false;$('idTitle').focus();window.scrollTo({top:0,behavior:'smooth'})}
 if(dl){if(!confirm('Hapus ide ini?'))return;S.ideas=ideas().filter(x=>x.id!==dl.dataset.idel);save();renderIdeas();toast('Ide dihapus')}
 if(mk){const I=ideas().find(x=>x.id===mk.dataset.imk);if(!I)return;openDlg(null);ideaFrom=I.id;$('fTitle').value=I.title;setPfs([I.pf]);$('fPil').value=I.pil;
  $('fScr').value=[I.note,I.url?(LANG==='en'?'Reference: ':'Referensi: ')+I.url:''].filter(Boolean).join('\n\n')}};

/* Template caption & hashtag */
let tpEdit=null;
const tagCount=t=>(String(t).match(/#[\p{L}\p{N}_]+/gu)||[]).length;
let TPF='';const TPLAB=(ty,en)=>ty==='hashtag'?'Hashtag':ty==='reply'?(en?'Chat reply':'Balas chat'):'Caption';
function renderTpls(){const box=$('tpList');if(!box)return;const en=LANG==='en';const cnt=k=>tpls().filter(t=>!k||t.type===k).length;
 const chips=tpls().length?`<div class="tpf" role="group" aria-label="${en?'Filter templates':'Filter template'}">${[['',en?'All':'Semua'],['caption','Caption'],['hashtag','Hashtag'],['reply',en?'Chat reply':'Balas chat']].map(([k,l])=>`<button type="button" class="chip${TPF===k?' on':''}" data-tpf="${k}" aria-pressed="${TPF===k}">${l} · ${cnt(k)}</button>`).join('')}</div>`:'';
 const L=tpls().filter(t=>!TPF||t.type===TPF);const seedR=!tpls().some(t=>t.type==='reply')&&tpls().length?`<button class="btn ghost sm" id="tpSeedR" style="justify-self:start">${en?'Add example chat replies':'Tambahkan contoh balasan chat'}</button>`:'';
 box.innerHTML=tpls().length?chips+seedR+(L.length?'':`<p class="note" style="margin:0">${en?'No templates of this type yet.':'Belum ada template jenis ini.'}</p>`)+L.slice().sort((a,b)=>a.type.localeCompare(b.type)||a.name.localeCompare(b.name)).map(t=>`<div class="tpl"><div class="ih"><strong data-nt>${esc(t.name)}</strong><span class="tag${t.type==='reply'?' tg-r':''}">${TPLAB(t.type,en)}</span>${t.type==='hashtag'?`<small class="note">${tagCount(t.text)} hashtag</small>`:''}</div><pre data-nt>${esc(t.text)}</pre><div class="dact" style="justify-content:flex-start;margin:0"><button class="btn ghost sm" data-tcp="${esc(t.id)}">Salin</button><button class="btn ghost sm" data-ted="${esc(t.id)}">Edit</button><button class="btn ghost sm" data-tdel="${esc(t.id)}" style="color:var(--red)">Hapus</button></div></div>`).join('')
  :`<p class="note" style="margin-top:0">${en?'No templates yet.':'Belum ada template.'}</p><button class="btn ghost sm" id="tpSeed">${en?'Add example templates':'Tambahkan contoh template'}</button>`}
function tpCountUpd(){const t=$('tpText').value;{const ty=$('tpType').value,en=LANG==='en';$('tpHint').textContent=ty==='reply'?(en?'Use {nama} for the name of the person you are replying to. It is filled in automatically when inserted into a private chat.':'Gunakan {nama} untuk nama orang yang dibalas. Terisi otomatis kalau dimasukkan di chat pribadi.'):(en?'Use {judul} (title) and {tanggal} (date) to fill them in from the post automatically.':'Gunakan {judul} dan {tanggal} untuk diisi otomatis dari konten.')}$('tpCount').textContent=$('tpType').value==='hashtag'?(LANG==='en'?`${tagCount(t)} hashtags`:`${tagCount(t)} hashtag`):(LANG==='en'?`${t.length} characters`:`${t.length} karakter`)}
function resetTplForm(){tpEdit=null;$('tpFrm').reset();$('tpFormT').textContent=LANG==='en'?'New template':'Template baru';$('tpCancel').hidden=true;tpCountUpd()}
$('tpText').oninput=tpCountUpd;$('tpType').onchange=tpCountUpd;$('tpCancel').onclick=resetTplForm;
$('tpFrm').onsubmit=e=>{e.preventDefault();const n=$('tpName').value.trim().slice(0,60),x=$('tpText').value.trim().slice(0,3000);if(!n||!x)return;const ty=['hashtag','reply'].includes($('tpType').value)?$('tpType').value:'caption';
 if(tpEdit){const T=tpls().find(t=>t.id===tpEdit);if(T)Object.assign(T,{name:n,type:ty,text:x});toast('Template diperbarui')}else{tpls().push({id:uid('t'),name:n,type:ty,text:x,by:byName(),at:new Date().toISOString()});toast('Template disimpan')}
 resetTplForm();save();renderTpls()};
$('tpList').onclick=async e=>{const cp=e.target.closest('[data-tcp]'),ed=e.target.closest('[data-ted]'),dl=e.target.closest('[data-tdel]');
 const f=e.target.closest('[data-tpf]');if(f){TPF=f.dataset.tpf;renderTpls();return}
 if(e.target.closest('#tpSeedR')){const ex=LANG==='en'?[["Job info", "Hi {nama}, thanks for reaching out 🙏\n\nFor the latest openings, check the \"Jobs\" highlight on our Instagram or tell us which position you are interested in and we will send the details.\n\n⚠️ We never ask for payment to personal accounts."], ["Requirements & documents", "Hi {nama}, here are the documents to prepare:\n1. ID card & family card\n2. Latest diploma\n3. Passport (if you have one)\n4. Photo with a white background\n\nPlease send them via our official WhatsApp: [official number]. Thank you!"], ["Received", "Hi {nama}, we have received your documents ✅\nOur team will review them and contact you within 2–3 working days. Please keep your WhatsApp number active."], ["Closing", "Thanks {nama}! If you have more questions, just message us here. Good luck 🙌"]]:[["Info lowongan", "Halo {nama}, terima kasih sudah menghubungi kami 🙏\n\nUntuk info lowongan terbaru, silakan cek highlight \"Lowongan\" di Instagram kami atau kirim posisi yang diminati, nanti kami kirimkan detailnya.\n\n⚠️ Kami tidak pernah meminta biaya ke rekening pribadi."], ["Syarat & dokumen", "Halo {nama}, berikut dokumen yang perlu disiapkan:\n1. KTP & KK\n2. Ijazah terakhir\n3. Paspor (kalau sudah ada)\n4. Pas foto latar putih\n\nKirim dokumennya lewat WhatsApp resmi kami: [nomor resmi]. Terima kasih!"], ["Sudah diterima", "Halo {nama}, berkas kamu sudah kami terima ✅\nTim kami akan mengecek dan menghubungi kamu dalam 2–3 hari kerja. Mohon pastikan nomor WhatsApp kamu aktif ya."], ["Tutup percakapan", "Terima kasih {nama}! Kalau ada pertanyaan lagi, langsung chat kami di sini ya. Semoga sukses 🙌"]];ex.forEach(([n,x])=>tpls().push({id:uid('t'),name:n,type:'reply',text:x,by:byName(),at:new Date().toISOString()}));TPF='reply';save();renderTpls();toast(LANG==='en'?'Example chat replies added':'Contoh balasan chat ditambahkan');return}
 if(e.target.closest('#tpSeed')){const ex=LANG==='en'?[
  ['Recruitment post','caption','{judul}\n\n✅ Requirements:\n- \n- \n\n📄 Documents:\n- \n\n📲 Register via our official WhatsApp: [official number]\n🏢 [Company name] · License no. [license number]\n\n⚠️ Beware of brokers. We only use official channels.'],
  ['Official closing','caption','—\n[Company name] · License no. [license number]\nOfficial WhatsApp: [official number]\nBeware of fraud: we never ask for payment to personal accounts.'],
  ['General recruitment','hashtag','#[company] #migrantworker #jobsabroad #officialrecruitment'],["Job info", "reply", "Hi {nama}, thanks for reaching out 🙏\n\nFor the latest openings, check the \"Jobs\" highlight on our Instagram or tell us which position you are interested in and we will send the details.\n\n⚠️ We never ask for payment to personal accounts."],["Requirements & documents", "reply", "Hi {nama}, here are the documents to prepare:\n1. ID card & family card\n2. Latest diploma\n3. Passport (if you have one)\n4. Photo with a white background\n\nPlease send them via our official WhatsApp: [official number]. Thank you!"],["Received", "reply", "Hi {nama}, we have received your documents ✅\nOur team will review them and contact you within 2–3 working days. Please keep your WhatsApp number active."],["Closing", "reply", "Thanks {nama}! If you have more questions, just message us here. Good luck 🙌"]]:[
  ['Posting rekrutmen','caption','{judul}\n\n✅ Syarat:\n- \n- \n\n📄 Dokumen:\n- \n\n📲 Daftar lewat WhatsApp resmi: [nomor resmi]\n🏢 [Nama perusahaan] · No. izin [nomor izin]\n\n⚠️ Waspada calo. Kami hanya melayani lewat kanal resmi.'],
  ['Penutup resmi','caption','—\n[Nama perusahaan] · No. izin [nomor izin]\nWhatsApp resmi: [nomor resmi]\nWaspada penipuan: kami tidak pernah meminta transfer ke rekening pribadi.'],
  ['Rekrutmen umum','hashtag','#[namaperusahaan] #pekerjamigran #lowongankerjaluarnegeri #rekrutmenresmi'],["Info lowongan", "reply", "Halo {nama}, terima kasih sudah menghubungi kami 🙏\n\nUntuk info lowongan terbaru, silakan cek highlight \"Lowongan\" di Instagram kami atau kirim posisi yang diminati, nanti kami kirimkan detailnya.\n\n⚠️ Kami tidak pernah meminta biaya ke rekening pribadi."],["Syarat & dokumen", "reply", "Halo {nama}, berikut dokumen yang perlu disiapkan:\n1. KTP & KK\n2. Ijazah terakhir\n3. Paspor (kalau sudah ada)\n4. Pas foto latar putih\n\nKirim dokumennya lewat WhatsApp resmi kami: [nomor resmi]. Terima kasih!"],["Sudah diterima", "reply", "Halo {nama}, berkas kamu sudah kami terima ✅\nTim kami akan mengecek dan menghubungi kamu dalam 2–3 hari kerja. Mohon pastikan nomor WhatsApp kamu aktif ya."],["Tutup percakapan", "reply", "Terima kasih {nama}! Kalau ada pertanyaan lagi, langsung chat kami di sini ya. Semoga sukses 🙌"]];
  ex.forEach(([n,ty,x])=>tpls().push({id:uid('t'),name:n,type:ty,text:x,by:byName(),at:new Date().toISOString()}));save();renderTpls();toast('Contoh template ditambahkan');return}
 if(cp){const T=tpls().find(t=>t.id===cp.dataset.tcp);if(!T)return;try{await navigator.clipboard.writeText(T.type==='reply'?T.text.replace(/\s?\{nama\}/g,''):T.text);toast('Template tersalin')}catch(x){toast('Tekan Ctrl+C untuk menyalin.')}}
 if(ed){const T=tpls().find(t=>t.id===ed.dataset.ted);if(!T)return;tpEdit=T.id;$('tpName').value=T.name;$('tpType').value=T.type;$('tpText').value=T.text;$('tpFormT').textContent=LANG==='en'?'Edit template':'Edit template';$('tpCancel').hidden=false;tpCountUpd();$('tpName').focus()}
 if(dl){if(!confirm('Hapus template ini?'))return;S.tpls=tpls().filter(t=>t.id!==dl.dataset.tdel);save();renderTpls();toast('Template dihapus')}};
function fillTplSelect(){const en=LANG==='en',C=tpls().filter(t=>t.type==='caption'),H=tpls().filter(t=>t.type==='hashtag');
 $('fTpl').innerHTML=`<option value="">${en?'Use a template…':'Pakai template…'}</option>`+(C.length?`<optgroup label="Caption">${C.map(t=>`<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')}</optgroup>`:'')+(H.length?`<optgroup label="Hashtag">${H.map(t=>`<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')}</optgroup>`:'')+(tpls().length?'':`<option value="" disabled>${en?'No templates yet (menu Template)':'Belum ada template (menu Template)'}</option>`)}
$('fTpl').onchange=e=>{const T=tpls().find(t=>t.id===e.target.value);e.target.value='';if(!T)return;const ta=$('fCap');
 const txt=T.text.replace(/\{judul\}/gi,$('fTitle').value.trim()).replace(/\{tanggal\}/gi,longD($('fDate').value));const cur=ta.value;
 if(T.type==='hashtag'||!cur.trim()){ta.value=cur.trim()?cur.replace(/\s+$/,'')+'\n\n'+txt:txt}
 else{const a=ta.selectionStart??cur.length,b=ta.selectionEnd??cur.length;ta.value=cur.slice(0,a)+txt+cur.slice(b)}
 ta.focus();toast('Template dipakai')};

/* Insights screenshot text → numbers (Instagram & TikTok) */
const IGN=/[+\-−–“"]?\d[\d.,]*\s?(?:rb|jt|[KkMm](?![a-z]))?(?![\d%])/g;
function igNum(t){if(t==null)return null;let s=String(t).trim();let neg=/^[\-−–“"]/.test(s);s=s.replace(/^[+\-−–“"]/,'');
 const m=s.match(/^(\d[\d.,]*)\s?(rb|jt|[KkMm])?$/);if(!m)return null;let core=m[1],suf=(m[2]||'').toLowerCase();
 let v;if(suf){core=core.replace(/[.,](?=\d{3}(\D|$))/g,'');v=parseFloat(core.replace(',','.'))*(suf==='k'||suf==='rb'?1e3:1e6)}
 else if(/[.,]\d{1,2}$/.test(core)&&!/[.,]\d{3}[.,]/.test(core)){v=parseFloat(core.replace(/[.,](?=\d{3}[.,])/g,'').replace(',','.'))}
 else v=parseFloat(core.replace(/[.,]/g,''));
 if(!isFinite(v))return null;return neg?-v:v}
const igNums=line=>(String(line).match(IGN)||[]).map(x=>({raw:x.trim(),v:igNum(x)})).filter(x=>x.v!==null);
function rpParse(text,pf){const RAW=String(text||'').replace(/\u00a0/g,' ').split(/\r?\n/).map(l=>l.trim()).filter(Boolean);const L=RAW.map(l=>l.replace(/\b(last\s+)?\d{1,3}\s*(days|hari)\b\s*v?/ig,' ').replace(/\s{2,}/g,' ').trim()).filter(Boolean);const R={};const low=L.map(l=>l.toLowerCase());
 const set=(k,v)=>{if(v!=null&&isFinite(v)&&R[k]===undefined)R[k]=v};
 const after=(i,re)=>{const l=L[i];const m=l.toLowerCase().match(re);const tail=m?l.slice(m.index+m[0].length):l;const n=igNums(tail).filter(x=>!/%/.test(x.raw));return n.length?n[0].v:null};
 const nextNum=(i,max=3,stop,first)=>{for(let j=i+1;j<=i+max&&j<L.length;j++){if(stop&&stop.test(low[j]))return null;const n=igNums(L[j]).filter(x=>!/%/.test(x.raw));if(n.length&&(first||!/%/.test(L[j])))return (first?n[0]:n[n.length-1]).v}return null};
 const lab=(re,key,o={})=>{for(let i=0;i<L.length;i++){if(!re.test(low[i]))continue;if(o.not&&o.not.test(low[i]))continue;const v=after(i,re);if(v!=null){set(key,o.signed?v:Math.abs(v));return}const n=nextNum(i,o.max||3,o.stop,pf==='tt');if(n!=null){set(key,o.signed?n:Math.abs(n));return}}};
 const header=HDR=>{for(let i=0;i<L.length-1;i++){const hits=HDR.map(([k,re])=>{const m=low[i].match(re);return m?[k,m.index]:null}).filter(Boolean);
  if(hits.length>=2){const n=igNums(L[i+1]).filter(x=>!/%/.test(x.raw));hits.sort((a,b)=>a[1]-b[1]);if(n.length===hits.length||(n.length>hits.length&&hits[0][1]===0)){hits.sort((a,b)=>a[1]-b[1]).forEach(([k],j)=>set(k,k==='netFollowers'?n[j].v:Math.abs(n[j].v)))}}}};
 const all=low.join(' ');let slot='other';
 if(pf==='tt'){
  /* TikTok Studio (web): label row, value row, change row */
  if(/(postingan terpopuler|top posts|postingan teratas|video teratas|latest posts|postingan terbaru|most viewed|tayangan terbanyak)/.test(all))return {fields:{},slot:'content'};
  const TTH=[['netFollowers',/(pengikut neto|pengikut bersih|net followers)/],['followers',/(jumlah pengikut|total pengikut|total followers)/],['newViewers',/(penonton baru|pemirsa baru|new viewers)/],['viewers',/(total penonton|total pemirsa|total viewers)/],['views',/(tayangan video|tayangan postingan|penayangan (?:video|postingan)|video views|post views)/],['profileViews',/(tampilan profil|penayangan profil|kunjungan profil|profile views)/],['_rw',/(perkiraan (?:reward|hadiah)|estimated rewards?)/],['likes',/\b(suka|likes)\b/],['comments',/\b(komentar|comments)\b/],['shares',/\b(bagikan|dibagikan|shares)\b/]];
  const TOK=/--|[+\-−]?\d[\d.,]*(?:\s?(?:rb|jt|[KkMm])(?![a-z]))?(?![\d%.,])/g;
  for(let i=0;i<L.length-1;i++){const lo=low[i];const hits=[];TTH.forEach(([k,re])=>{const g=new RegExp(re.source,'g');let m;while((m=g.exec(lo))){const a=m.index,b=a+m[0].length;if(!hits.some(h=>a<h.b&&b>h.a))hits.push({k,a,b})}});
   if(hits.length<2)continue;hits.sort((x,y)=>x.a-y.a);const tk=L[i+1].match(TOK)||[];if(tk.length!==hits.length)continue;
   hits.forEach((h,j)=>{if(h.k[0]==='_'||tk[j]==='--')return;const v=igNum(tk[j]);if(v!=null)set(h.k,h.k==='netFollowers'?v:Math.abs(v))});
   const dt=[...(L[i+2]||'').matchAll(/(--|[+\-−]\d[\d.,]*(?:\s?(?:rb|jt|[KkMm]))?)\s*\(/g)].map(m=>m[1]);
   if(dt.length===hits.length)hits.forEach((h,j)=>{if(h.k!=='views'||R.views==null||dt[j]==='--')return;const d=igNum(dt[j]);if(d!=null&&R.views-d>0)set('viewsPrev',R.views-d)})}
  const P=x=>{let v=parseFloat(String(x).replace(',','.'));if(!/[.,]/.test(x)&&v>100&&v<1000)v=v/10;return v};const pc=v=>String(+v.toFixed(1)).replace('.',',')+'%';
  const A={};const aset=(k,v)=>{if(v!=null&&isFinite(v)&&A[k]===undefined)A[k]=v};
  L.forEach(l=>{let m=l.match(/\b(lelaki|laki-laki|pria|male)\b\s*(\d+(?:[.,]\d+)?)\s*%/i);if(m)aset('men',P(m[2]));m=l.match(/\b(perempuan|wanita|female)\b\s*(\d+(?:[.,]\d+)?)\s*%/i);if(m)aset('women',P(m[2]));
   m=l.match(/(?:^|\s)(\d{2})\s*[-–]\s*(\d{2})\s+(\d+(?:[.,]\d+)?)\s*%/);if(m){const k={'13-17':'age1317','18-24':'age1824','25-34':'age2534','35-44':'age3544','45-54':'age4554','55-64':'age5564'}[m[1]+'-'+m[2]];if(k)aset(k,P(m[3]))}
   m=l.match(/(?:^|\s)(55|65)\s*\+\s+(\d+(?:[.,]\d+)?)\s*%/);if(m)aset(m[1]==='55'?'age55':'age65',P(m[2]))});
  const ITEM=/^\W*([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ .'-]{1,30}?)\s+(\d+(?:[.,]\d+)?)\s*%\W*$/;
  const li=low.findIndex(l=>/^\W*(lokasi|locations?|top locations|lokasi teratas)\b/.test(l));
  if(li>=0){const C=[];for(let i=li+1;i<L.length&&C.length<3;i++){const m=L[i].match(ITEM);if(m&&!/^(lelaki|perempuan|lainnya|male|female|other)/i.test(m[1])){const v=P(m[2]);if(v>0)C.push(m[1].trim()+' '+pc(v))}}if(C.length)A.ctry=C.join(' · ')}
  const si=low.findIndex(l=>/(sumber lalu lintas|traffic source)/.test(l));
  if(si>=0){const T=[];for(let i=si+1;i<L.length&&T.length<6;i++){const m=L[i].match(ITEM);if(m){const v=P(m[2]);if(v>0)T.push(m[1].trim()+' '+pc(v))}}if(T.length)R.traffic=T.join(' · ')}
  const am=all.match(/(?:pukul|at|between)\s+(\d{1,2}|o)\s*(am|pm)(?:\s*(?:hingga|sampai|and|to|-|–)\s*(\d{1,2}|o)\s*(am|pm))?/);
  if(am){const h=(x,p)=>{let n=x==='o'?0:+x;if(p==='pm'&&n<12)n+=12;if(p==='am'&&n===12)n=0;return n};const a=h(am[1],am[2]),b=am[3]!=null?h(am[3],am[4]):(a+1)%24;A.active=`${a}:00–${b}:00`}
  const fromFol=/(jumlah pengikut|pengikut neto|total followers|net followers)/.test(all);const soft=fromFol?[]:Object.keys(A);Object.assign(R,A);
  let ts=null;if(fromFol)ts='followers';else if(/(tayangan video|video views|post views|sumber lalu lintas|traffic source)/.test(all))ts='views';else if(/(total penonton|penonton baru|total viewers|new viewers|kreator yang juga|gender|usia|lokasi)/.test(all))ts='other';
  if(ts){return {fields:R,slot:ts,soft}}
  header([['views',/(post views|video views|penayangan (postingan|video)|tayangan (postingan|video))/],['profileViews',/(profile views|penayangan profil|kunjungan profil)/],['likes',/\b(likes|suka)\b/],['comments',/\b(comments|komentar)\b/],['shares',/\b(shares|dibagikan|bagikan|berbagi)\b/]]);
  header([['followers',/\b(total followers|followers|pengikut)\b(?!\s*bersih)/],['netFollowers',/(net followers|pengikut bersih|new followers|pengikut baru)/]]);
  lab(/(net followers|pengikut bersih|new followers|pengikut baru)/,'netFollowers',{signed:true,not:/%/});
  lab(/^(total followers|followers|pengikut)\b(?!\s*(bersih|baru))/,'followers',{not:/%|net|new|baru|bersih|growth/});
  for(let i=0;i<L.length;i++){const m=low[i].match(/^(\d[\d.,]*\s?[km]?)\s+(followers|pengikut)$/);if(m)set('followers',igNum(m[1]))}
  lab(/(post views|video views|penayangan (postingan|video)|tayangan (postingan|video))/,'views');
  lab(/(profile views|penayangan profil|kunjungan profil)/,'profileViews');
  lab(/^(likes|suka)\b/,'likes');lab(/^(comments|komentar)\b/,'comments');lab(/^(shares|dibagikan|bagikan|berbagi)\b/,'shares');
  lab(/(reached audience|audience reached|penonton yang dijangkau|audiens yang dijangkau|pemirsa yang dijangkau)/,'reached');
  if(/top posts|postingan teratas|video teratas|latest posts|postingan terbaru/.test(all))slot='content';
  else if(/net followers|pengikut bersih|new followers|pengikut baru/.test(all)&&!/post views|penayangan postingan/.test(all))slot='followers';
  else if(/post views|video views|penayangan (postingan|video)|reached audience|dijangkau/.test(all))slot='views';
  else if(/\blikes\b|\bcomments\b|\bshares\b|\bsuka\b|komentar|dibagikan/.test(all))slot='engage';
  else if(/followers|pengikut/.test(all))slot='followers';
  return {fields:R,slot,soft:[]}}
 {const vl=low.filter(l=>/\b(views|tayangan)\s*$/.test(l)).length;if((/\blatest\b|\bterbaru\b/.test(all)&&/\b(follows|mengikuti)\b/.test(all)&&/\b(viewers|penonton|pemirsa)\b/.test(all)&&vl>=2)||vl>=4)return {fields:{},slot:'other',soft:[],list:true}}
 const USED=new Set();
 {/* Instagram "All content" cards: label row, value row, "+41.2% vs. Oct 29" row */
  const CH=[['_nfv',/(non-?follower views|tayangan (?:dari )?bukan pengikut)/],['_fv',/(follower views|tayangan (?:dari )?pengikut)/],['netFollowers',/(net followers|pengikut bersih)/],['interactions',/\b(interactio\w*|interaksi)/],['viewers',/\b(viewers|penonton|pemirsa)\b/],['views',/\b(views|tayangan)\b/],['_x',/\b(follo\w*|non-?f\w*|intera\w*|view\w*|tayang\w*)\b/]];
  const TOK=/--|[+\-−]?\d[\d.,]*(?:\s?(?:rb|jt|[KkMm])(?![a-z]))?(?![\d%.,])/g;const C={};
  for(let i=0;i<L.length-1;i++){const lo=low[i];if(/\d/.test(lo))continue;const hits=[];CH.forEach(([k,re])=>{const g=new RegExp(re.source,'g');let m;while((m=g.exec(lo))){const a=m.index,b=a+m[0].length;if(!hits.some(h=>a<h.b&&b>h.a))hits.push({k,a,b})}});
   if(hits.length<2||!hits.some(h=>h.k==='views'||h.k==='_fv'||h.k==='viewers'))continue;hits.sort((x,y)=>x.a-y.a);const tk=L[i+1].match(TOK)||[];if(tk.length!==hits.length)continue;
   hits.forEach((h,j)=>{if(h.k==='_x'||tk[j]==='--')return;const v=igNum(tk[j]);if(v!=null&&C[h.k]===undefined)C[h.k]=h.k==='netFollowers'?v:Math.abs(v)});USED.add(i);USED.add(i+1);
   const dl=L[i+2]||'';const D=[...dl.matchAll(/([+\-−]\d+(?:[.,]\d+)?)\s*%/g)].map(m=>({v:igNum(m[1].replace('−','-')),p:(m.index+m[0].length/2)/Math.max(1,dl.length)}));
   if(D.length){USED.add(i+2);const H=hits.map(h=>({k:h.k,p:((h.a+h.b)/2)/Math.max(1,lo.length)}));D.forEach(d=>{let best=null;H.forEach(h=>{const dd=Math.abs(h.p-d.p);if(!best||dd<best.d)best={k:h.k,d:dd}});if(best&&best.d<.12&&C['%'+best.k]===undefined)C['%'+best.k]=d.v})}}
  if(C.views!=null)set('views',C.views);if(C.viewers!=null)set('viewers',C.viewers);if(C.netFollowers!=null)set('netFollowers',C.netFollowers);if(C.interactions!=null)set('interactions',C.interactions);
  if(C.views!=null&&C['%views']!=null&&C['%views']>-100){const pv=Math.round(C.views/(1+C['%views']/100));if(pv>0)set('viewsPrev',pv)}
  if(C._fv!=null&&C._nfv!=null&&C._fv+C._nfv>0){set('pctFol',Math.round(C._fv/(C._fv+C._nfv)*1000)/10);set('pctNon',Math.round(C._nfv/(C._fv+C._nfv)*1000)/10)}}
 header([['views',/\b(views|tayangan)\b/],['netFollowers',/(net followers|pengikut bersih)/],['interactions',/\b(interactio\w*|interaksi)/]]);
 L.forEach((l,i)=>{const lo=low[i];let m=lo.match(/(\d[\d.,]*)\s*(unfollows|berhenti mengikuti)/);if(m)set('unfollows',Math.abs(igNum(m[1])));
  m=lo.match(/([+]?\d[\d.,]*)\s*(follows|mengikuti)\b/);if(m&&!/unfollows|berhenti/.test(lo))set('follows',Math.abs(igNum(m[1])));
  m=lo.match(/(\d+(?:[.,]\d+)?)\s*%\s*(non-followers|non followers|bukan pengikut)/);if(m)set('pctNon',igNum(m[1]));
  m=lo.match(/(\d+(?:[.,]\d+)?)\s*%\s*(followers|pengikut)\b/);if(m&&!/non|bukan/.test(lo))set('pctFol',igNum(m[1]));
  m=lo.match(/([+\-−]?\d+(?:[.,]\d+)?)\s*%\s*(since|vs|sejak|dibanding)/);if(m&&!USED.has(i))set('folPct',igNum(m[1]))});
 for(let i=0;i<L.length-1;i++){if(!/^(followers|pengikut)$/.test(low[i]))continue;const n=igNums(L[i+1]).filter(x=>!/%/.test(x.raw)&&!/^[+\-−]/.test(x.raw));if(n.length&&n[0].v>=10){set('followers',n[0].v);const pm=(L[i+2]||'').match(/^([+\-−]?\d+(?:[.,]\d+)?)\s*%$/);if(pm)set('folPct',igNum(pm[1]))}break}
 lab(/^(followers|pengikut)\b(?!\s*bersih)/,'followers',{not:/%|net|non|growth|pertumbuhan|by follows|over time/});
 {let pct=s=>{const m=String(s||'').match(/(\d+(?:[.,]\d+)?)\s*%/);return m?parseFloat(m[1].replace(',','.')):null};
  const pctAfter=i=>{const a=pct(L[i]);if(a!=null&&/[a-z]/i.test(L[i].replace(/(\d+(?:[.,]\d+)?)\s*%/,'')))return a;const b=pct(L[i+1]);return b!=null?b:a};
  const dec=L.some(l=>/\d[.,]\d\s*%/.test(l));const pct0=pct;pct=x=>{const v=pct0(x);if(v==null)return v;const m=String(x).match(/(\d+(?:[.,]\d+)?)\s*%/);return dec&&m&&!/[.,]/.test(m[1])&&v>=10&&v<100?v/10:v};
  let gi=low.findIndex(l=>/^(gender|jenis kelamin)\b/.test(l));if(gi<0){const wi=low.findIndex(l=>/^(women|perempuan|wanita)$/.test(l));if(wi>=0&&low.slice(wi,wi+5).some(l=>/^(men|laki-laki|pria)$/.test(l)))gi=wi}
  if(gi>=0){for(let i=gi;i<Math.min(L.length,gi+8);i++){if(/^(women|perempuan|wanita)\b/.test(low[i])){const v=pctAfter(i);if(v!=null)set('women',v)}if(/^(men|laki-laki|pria)\b/.test(low[i])){const v=pctAfter(i);if(v!=null)set('men',v)}}}
  [['age1317','13','17'],['age1824','18','24'],['age2534','25','34'],['age3544','35','44'],['age4554','45','54'],['age5564','55','64'],['age65','65','+']].forEach(([k,a,b])=>{const re=b==='+'?/^65\s*\+/:new RegExp('^'+a+'\\s*[-–]\\s*'+b+'(?!\\d)');
   for(let i=0;i<L.length;i++){if(re.test(low[i])){const v=pctAfter(i);if(v!=null){set(k,v);break}}}});
  const ti=low.findIndex(l=>/^(top locations|lokasi teratas)\b/.test(l));
  if(ti>=0&&R.ctry===undefined){const C=[];for(let i=ti+1;i<L.length&&C.length<3;i++){if(/^(countries|negara|cities|kota)\b/.test(low[i]))continue;if(/^(follower active|when followers|gender|age range)/.test(low[i]))break;
    const nm=L[i].replace(/[^A-Za-zÀ-ÿ .'-]/g,'').trim();if(nm.length>=3&&nm.length<=30&&!/\d/.test(L[i])){const v=pct(L[i+1]);if(v!=null&&v>0){C.push(nm+' '+String(v).replace('.',',')+'%');i++}}}
   if(C.length)R.ctry=C.join(' · ')}
  const ai=low.findIndex(l=>/(when followers are most active|waktu pengikut paling aktif|pengikut paling aktif)/.test(l));
  if(ai>=0&&R.active===undefined){const DN=[['sun',0],['minggu',0],['mon',1],['senin',1],['tue',2],['selasa',2],['wed',3],['rabu',3],['thu',4],['kamis',4],['fri',5],['jumat',5],['sat',6],['sabtu',6]];const days=[];let hrs='';
   for(let i=ai+1;i<L.length&&i<ai+12;i++){const d=low[i].replace(/[^a-z]/g,'');const k=d.length<=10&&DN.find(x=>d.startsWith(x[0]));if(k){if(!days.includes(k[1]))days.push(k[1]);continue}const h=L[i].match(/^(\d{1,2})\s*[-–]\s*(\d{1,2})$/);if(h&&!hrs)hrs=h[1]+'-'+h[2]}
   if(days.length&&hrs)R.active=days.join(',')+'|'+hrs}}

 for(let i=0;i<L.length;i++){const m=low[i].match(/^(\d[\d.,]*\s?[km]?)\s+(followers|pengikut)$/);if(m)set('followers',igNum(m[1]))}
 lab(/(net followers|pengikut bersih)/,'netFollowers',{signed:true,not:/growth|pertumbuhan/});
 lab(/^(views|tayangan|total views)\b/,'views',{not:/content type|jenis konten|by|berdasarkan|net followers/});
 lab(/\b(interactions|interaksi)\b/,'interactions',{not:/net followers|views|content type|jenis konten|berdasarkan|\bby\b/});
 lab(/(profile visits|kunjungan profil)/,'profileVisits');
 lab(/(bio link taps|external link taps|link taps|ketukan tautan( bio| eksternal)?)/,'linkTaps');
 lab(/^(viewers|penonton|pemirsa)\b/,'viewers');
 const ST=/^(stories|cerita|posts|postingan|reels|live videos|video siaran langsung|video langsung|siaran langsung)\b/;
 const SEC=low.map(()=>'');{let cur='';low.forEach((l,i)=>{if(/(views by content type|tayangan berdasarkan jenis konten|berdasarkan jenis konten)/.test(l)&&!/interact|interaksi/.test(l))cur='v';else if(/(interactions by content type|interaksi berdasarkan)/.test(l))cur='i';else if(/^(profile activity|aktivitas profil|top content|konten teratas|followers|pengikut|gender|age range|top locations)\b/.test(l))cur='';SEC[i]=cur})}
 const hasISec=SEC.includes('i');
 [['vStories',/^(stories|cerita)\b/],['vPosts',/^(posts|postingan)\b/],['vReels',/^(reels)\b/],['vLive',/^(live videos|video siaran langsung|video langsung|siaran langsung)\b/]].forEach(([k,re])=>{
  for(let i=0;i<L.length;i++){if(!re.test(low[i]))continue;if(SEC[i]==='i'||(hasISec&&SEC[i]!=='v'))continue;let v=after(i,re);if(v==null)v=nextNum(i,2,ST);if(v!=null){set(k,Math.abs(v));break}}});
 if(/follower growth|pertumbuhan (pengikut|follower)/.test(all))slot='followers';
 else if(/(gender|age range|top locations|follower active times|jenis kelamin|rentang usia|lokasi teratas)/.test(all)&&!/views by content type/.test(all))slot='other';
 else if(/profile activity|aktivitas profil/.test(all)&&!/views by content type|tayangan berdasarkan jenis konten/.test(all))slot='profile';
 else if(/views by content type|berdasarkan jenis konten|tayangan berdasarkan|top content|konten teratas|latest views viewers|terbaru tayangan/.test(all))slot='type';
 else if(/profile activity|aktivitas profil|profile visits|kunjungan profil/.test(all))slot='profile';
 else if(/unfollows|berhenti mengikuti|\bfollows\b/.test(all))slot='followers';
 else if(/non-followers|bukan pengikut|all content|semua konten/.test(all))slot='views';
 else if(/followers|pengikut/.test(all))slot='followers';
 return {fields:R,slot}}
const igParse=t=>rpParse(t,'ig');
/* ---------- Report akun (Instagram & TikTok) ---------- */
VIEWS.push('igreport','ttreport','streport');
const igrs=()=>{if(!Array.isArray(S.igr))S.igr=[];return S.igr};
const SHOTURL={};let IGR=null,RP='ig',igDirty=false,ocrWorker=null,ocrLoading=null;
const RPF={
 ig:{name:'Instagram',fields:[['followers','Followers'],['netFollowers','Net followers'],['follows','Follows'],['unfollows','Unfollows'],['peakFol','Puncak follower (net)'],['peakFolDate','Tanggal puncak follower','date'],
   ['views','Views'],['viewsPrev','Views periode lalu'],['interactions','Interactions'],['pctFol','% followers'],['pctNon','% non-followers'],['peakViews','Puncak views'],['peakViewsDate','Tanggal puncak views','date'],
   ['poster','Poster'],['carousel','Carousel'],['reel','Reels'],['viewers','Viewers'],['vStories','Views Stories'],['vPosts','Views Posts'],['vReels','Views Reels'],['vLive','Views Live'],['profileVisits','Profile visits'],['linkTaps','Bio link taps'],['women','% wanita'],['men','% pria'],['age1317','% usia 13–17'],['age1824','% usia 18–24'],['age2534','% usia 25–34'],['age3544','% usia 35–44'],['age4554','% usia 45–54'],['age5564','% usia 55–64'],['age65','% usia 65+'],['ctry','Lokasi teratas','text'],['active','Jam paling aktif','text']],
  groups:[['Followers',['followers','netFollowers','follows','unfollows','peakFol','peakFolDate']],['Views',['views','viewsPrev','interactions','pctFol','pctNon','peakViews','peakViewsDate']],['Konten',['poster','carousel','reel','viewers','vStories','vPosts','vReels','vLive']],['Profil',['profileVisits','linkTaps']],['Audiens',['women','men','age1317','age1824','age2534','age3544','age4554','age5564','age65','ctry','active']]],
  slots:[['followers','Grafik follower','Followers chart'],['views','Grafik views','Views chart'],['type','Jenis konten & top konten','Content type & top content'],['profile','Aktivitas profil','Profile activity'],['other','Tidak dipakai','Not used']],
  hint:['Upload screenshot Insights: Overview (views, interaksi, aktivitas profil) dan Audience (followers, gender, usia, lokasi, jam aktif). Kalau Google terhubung, screenshot ikut tersimpan di Drive.','Upload Insights screenshots: Overview (views, interactions, profile activity) and Audience (followers, gender, age, locations, active times). If Google is connected, screenshots are also saved to Drive.']},
 tt:{name:'TikTok',fields:[['followers','Followers'],['netFollowers','Net followers'],['peakFol','Puncak follower (net)'],['peakFolDate','Tanggal puncak follower','date'],
   ['views','Post views'],['viewsPrev','Views periode lalu'],['reached','Reached audience'],['peakViews','Puncak views'],['peakViewsDate','Tanggal puncak views','date'],
   ['videos','Video terbit'],['likes','Likes'],['comments','Comments'],['shares','Shares'],['profileViews','Profile views'],['viewers','Total penonton'],['newViewers','Penonton baru'],['traffic','Sumber traffic','text'],
   ['women','% wanita'],['men','% pria'],['age1824','% usia 18–24'],['age2534','% usia 25–34'],['age3544','% usia 35–44'],['age4554','% usia 45–54'],['age55','% usia 55+'],['ctry','Lokasi teratas','text'],['active','Jam paling aktif','text']],
  groups:[['Followers',['followers','netFollowers','peakFol','peakFolDate']],['Views',['views','viewsPrev','reached','peakViews','peakViewsDate','traffic']],['Engagement',['videos','likes','comments','shares','profileViews']],['Audiens',['viewers','newViewers','women','men','age1824','age2534','age3544','age4554','age55','ctry','active']]],
  slots:[['followers','Grafik follower','Followers chart'],['views','Grafik views','Views chart'],['content','Postingan teratas','Top posts'],['engage','Engagement','Engagement'],['other','Tidak dipakai','Not used']],
  hint:['Upload atau tempel (Ctrl+V) screenshot TikTok Studio → Analitik: tab Ikhtisar, Pemirsa, dan Pengikut (versi web atau aplikasi). Kalau Google terhubung, screenshot ikut tersimpan di Drive.','Upload or paste (Ctrl+V) screenshots from TikTok Studio → Analytics: the Overview, Viewers and Followers tabs (web or app). If Google is connected, screenshots are also saved to Drive.']},
 st:{name:'Story',fields:[['sCount','Jumlah story'],['sDays','Hari aktif'],['sPerDay','Rata-rata story per hari aktif'],['sTime','Jam posting paling sering','text'],['views','Views'],['viewsPrev','Views periode lalu'],['reached','Jangkauan'],['sAvg','Rata-rata views per story'],['sTop','Views story terbaik'],['sTopDate','Tanggal story terbaik','date'],
   ['sReplies','Balasan'],['sShares','Dibagikan'],['sLikes','Suka'],['sNav','Navigasi'],['sProfile','Kunjungan profil'],['sFollows','Follow'],['sLinks','Klik tautan'],['sStickers','Ketukan stiker']],
  groups:[['Story',['sCount','sDays','sPerDay','sTime']],['Views',['views','viewsPrev','reached','sAvg','sTop','sTopDate']],['Interaksi',['sReplies','sShares','sLikes','sNav']],['Aksi',['sProfile','sFollows','sLinks','sStickers']]],
  slots:[['other','Tidak dipakai','Not used']],
  hint:['Upload file CSV story dari Meta Business Suite: Insights → Content → filter Stories → Export data. Semua angka dihitung otomatis (jumlah story per hari, views, jangkauan, interaksi) dan disesuaikan ke WIB.','Upload the story CSV from Meta Business Suite: Insights → Content → filter Stories → Export data. Everything is calculated automatically (stories per day, views, reach, interactions) and converted to WIB.']}};
const FLD_EN={'Jumlah story':'Stories','Hari aktif':'Active days','Rata-rata story per hari aktif':'Avg stories per active day','Jam posting paling sering':'Most common posting time','Jangkauan':'Reach','Rata-rata views per story':'Avg views per story','Views story terbaik':'Best story views','Tanggal story terbaik':'Best story date','Balasan':'Replies','Dibagikan':'Shares','Suka':'Likes','Navigasi':'Navigation','Kunjungan profil':'Profile visits','Follow':'Follows','Klik tautan':'Link clicks','Ketukan stiker':'Sticker taps','% wanita':'% women','% pria':'% men','% usia 13–17':'% age 13–17','% usia 18–24':'% age 18–24','% usia 25–34':'% age 25–34','% usia 35–44':'% age 35–44','% usia 45–54':'% age 45–54','% usia 55–64':'% age 55–64','% usia 65+':'% age 65+','Lokasi teratas':'Top locations','Jam paling aktif':'Most active times','Puncak follower (net)':'Peak followers (net)','Tanggal puncak follower':'Peak followers date','Views periode lalu':'Previous period views','Puncak views':'Peak views','Tanggal puncak views':'Peak views date','Video terbit':'Videos posted','% usia 55+':'% age 55+','Total penonton':'Total viewers','Penonton baru':'New viewers','Sumber traffic':'Traffic sources'};
const addDays=(d,n)=>{const x=new Date(d+'T00:00');x.setDate(x.getDate()+n);return iso(x)};
const newIgr=pf=>{const e=new Date(today),s=new Date(today);s.setMonth(s.getMonth()-1);const last=igrs().filter(r=>r.brand===brand&&r.pf===pf).sort((a,b)=>b.end.localeCompare(a.end))[0];
 const other=igrs().filter(r=>r.brand===brand).sort((a,b)=>b.end.localeCompare(a.end))[0];
 let st=last?addDays(last.end,1):iso(s),en=last?addDays(last.end,31):iso(e);{const y=new Date(today);y.setDate(y.getDate()-1);const yi=iso(y);if(en>yi){en=yi;if(st>en)st=addDays(en,-29)}}
 return {id:uid('r'),pf,brand,handle:last?last.handle:other?other.handle:'',start:st,end:en,lang:last?last.lang:other?other.lang:'en',m:{},auto:{},shots:[],by:byName(),at:new Date().toISOString(),_new:true}};
const kit=()=>{if(!S.kit||typeof S.kit!=='object')S.kit={color:'#b3231f',logo:''};return S.kit};
const shotSrc=s=>SHOTURL[s.id]||(s.id&&!/^local-/.test(s.id)?'https://drive.google.com/thumbnail?id='+encodeURIComponent(s.id)+'&sz=w1600':'');
const prevOf=r=>igrs().filter(x=>x.id!==r.id&&(x.pf||'ig')===(r.pf||'ig')&&x.handle&&r.handle&&x.handle.toLowerCase()===r.handle.toLowerCase()&&x.end<r.start).sort((a,b)=>b.end.localeCompare(a.end))[0];
function countPlanner(r){if(r.pf==='st')return {};let L=(S.brands[r.brand]||[]).filter(p=>hasPf(p,r.pf==='tt'?'tt':'ig')&&p.st==='pub'&&p.date>=r.start&&p.date<=r.end);if(r.handle&&L.some(p=>p.acc))L=L.filter(p=>accKey(p.acc)===accKey(r.handle));
 if(r.pf==='tt')return {videos:L.length};const c={poster:0,carousel:0,reel:0};
 L.forEach(p=>{if(p.fmt){c[p.fmt==='reels'?'reel':p.fmt]++;return}const F=p.files||[];if(F.some(f=>/^video/.test(f.mime)))c.reel++;else if(F.length>1)c.carousel++;else c.poster++});return c}

/* OCR */
function loadOCR(){if(ocrWorker)return Promise.resolve(ocrWorker);if(ocrLoading)return ocrLoading;
 ocrLoading=new Promise((res,rej)=>{const go=async()=>{try{const w=await window.Tesseract.createWorker('eng');await w.setParameters({tessedit_pageseg_mode:'6'});ocrWorker=w;res(w)}catch(e){rej(e)}};
  if(window.Tesseract)return go();const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';sc.onload=go;sc.onerror=()=>rej(new Error('load'));document.head.appendChild(sc)});
 ocrLoading.catch(()=>{ocrLoading=null});return ocrLoading}
function prepImage(file){return new Promise((res,rej)=>{const img=new Image();const u=URL.createObjectURL(file);img.onload=()=>{const k=Math.min(2.2,Math.max(1,1800/img.width));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
 const x=c.getContext('2d');x.filter='grayscale(1) contrast(1.15)';x.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);res({canvas:c})};img.onerror=e=>{URL.revokeObjectURL(u);rej(e)};img.src=u})}

/* number & date formats inside reports */
const rLoc=r=>r.lang==='id'?'id-ID':'en-US';
const rN=(r,v)=>v==null||v===''||!isFinite(+v)?'–':(+v).toLocaleString(rLoc(r),{maximumFractionDigits:1});
const rC=(r,v)=>{v=+v||0;const a=Math.abs(v);if(r.lang==='id'){return a>=1e6?(v/1e6).toLocaleString('id-ID',{maximumFractionDigits:1})+' jt':a>=1e4?(v/1e3).toLocaleString('id-ID',{maximumFractionDigits:1})+' rb':v.toLocaleString('id-ID')}
 return a>=1e4?new Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1}).format(v):v.toLocaleString('en-US')};
const rSign=(r,v)=>(v>0?'+':v<0?'−':'')+rN(r,Math.abs(v));
const rPct=(r,v)=>(+v).toLocaleString(rLoc(r),{maximumFractionDigits:1})+'%';
const MEN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],MID=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const rD=(r,s)=>{const d=new Date(s+'T00:00');if(isNaN(d))return '';return r.lang==='id'?d.getDate()+' '+MID[d.getMonth()]:MEN[d.getMonth()]+' '+d.getDate()};
const rRange=r=>{const a=new Date(r.start+'T00:00'),b=new Date(r.end+'T00:00');if(isNaN(a)||isNaN(b))return '';const y=a.getFullYear()===b.getFullYear();
 return r.lang==='id'?`${rD(r,r.start)}${y?'':' '+a.getFullYear()} – ${rD(r,r.end)} ${b.getFullYear()}`:`${rD(r,r.start)}${y?'':', '+a.getFullYear()} - ${rD(r,r.end)}, ${b.getFullYear()}`};
const rDur=(r,s)=>{s=Math.round(+s||0);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;const [H,M,X]=r.lang==='id'?['j','m','d']:['h','m','s'];return h?`${h}${H} ${m}${M}${x?' '+x+X:''}`:m?`${m}${M}${x?' '+x+X:''}`:`${x}${X}`};
const has=v=>v!==undefined&&v!==null&&v!==''&&!(typeof v==='number'&&!isFinite(v));
const rpHead=(r,title)=>{const logo=kit().logo,col=kit().color||'#b3231f';return `<div class="rp-hd"><h1>${title} <span style="color:${col}">${esc(rRange(r))}</span></h1>${logo?`<img class="rp-logo" src="${esc(logo)}" alt="">`:''}</div>`};
const rpFoot=()=>{const col=kit().color||'#b3231f';return `<div class="rp-ft" style="background:linear-gradient(90deg,${col},color-mix(in srgb,${col} 70%,#000))"></div>`};
const rpLast=(r)=>{const days=(new Date(r.end)-new Date(r.start))/864e5;return days>=25&&days<=35?(r.lang==='id'?'bulan lalu':'last month'):(r.lang==='id'?'periode sebelumnya':'the previous period')};

function activeTxt(code,lang){const m=String(code||'').match(/^([\d,]+)\|(\d{1,2})-(\d{1,2})$/);if(!m)return String(code||'');const en=lang!=='id';const N=en?['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']:['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
 const d=m[1].split(',').map(Number).filter(x=>x>=0&&x<7);const seq=d.length>2&&d.every((x,i)=>!i||x===d[i-1]+1);const ds=seq?N[d[0]]+'–'+N[d[d.length-1]]:d.map(x=>N[x]).join(', ');
 const h=x=>en?x+':00':String(x).padStart(2,'0')+'.00';return `${ds}, ${h(m[2])}–${h(m[3])}`}
function activeLang(t,lang){const EN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],ID=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];let x=String(t||'');
 if(lang==='id'){EN.forEach((d,i)=>{x=x.replace(new RegExp('\\b'+d+'s?\\b','g'),ID[i])});x=x.replace(/\b(\d{1,2}):00\b/g,(m,h)=>h.padStart(2,'0')+'.00')}else{ID.forEach((d,i)=>{x=x.replace(new RegExp('\\b'+d+'\\b','g'),EN[i])});x=x.replace(/\b(\d{2})\.00\b/g,(m,h)=>(+h)+':00')}return x}
function audLines(r){const m=r.m||{},id=r.lang==='id',out=[];const P=v=>(+v).toLocaleString(rLoc(r),{maximumFractionDigits:1})+'%';
 if(has(m.men)||has(m.women))out.push(`${id?'Audiens':'Audience'}: ${[has(m.men)?P(m.men)+(id?' pria':' men'):'',has(m.women)?P(m.women)+(id?' wanita':' women'):''].filter(Boolean).join(' · ')}`);
 const AG=[['age1317','13–17'],['age1824','18–24'],['age2534','25–34'],['age3544','35–44'],['age4554','45–54'],['age5564','55–64'],['age55','55+'],['age65','65+']].filter(([k])=>has(m[k])).sort((a,b)=>m[b[0]]-m[a[0]]);
 if(AG.length)out.push(`${id?'Usia terbanyak':'Top age range'}: ${AG[0][1]}${id?' tahun':''} (${P(m[AG[0][0]])})${AG[1]?`, ${id?'lalu':'then'} ${AG[1][1]} (${P(m[AG[1][0]])})`:''}`);
 if(has(m.ctry))out.push(`${id?'Lokasi teratas':'Top locations'}: ${esc(m.ctry)}`);if(has(m.active))out.push(`${id?'Paling aktif':'Most active'}: ${esc(activeLang(m.active,r.lang))}`);return out}
/* ---------- Grafik untuk semua report (SVG inline, ikut masuk ke PDF) ---------- */
function chTint(hex,t){let h=String(hex||'#b3231f').replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const c=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)||0);return '#'+c.map(v=>Math.round(v+(255-v)*t).toString(16).padStart(2,'0')).join('')}
const chPal=col=>[col,chTint(col,.45),'#334155',chTint(col,.72),'#94a3b8','#cbd5e1'];
const chEsc=s=>esc(String(s==null?'':s));
function chPctList(t){return String(t||'').split(/[·•;|]/).map(x=>{const m=x.trim().match(/^(.*?)\s*(\d+(?:[.,]\d+)?)\s*%$/);return m&&m[1]?{l:m[1].trim(),v:parseFloat(m[2].replace(',','.'))}:null}).filter(x=>x&&x.v>0)}
function chDonut(parts,col,fmt,center){parts=parts.filter(p=>+p.v>0);const tot=parts.reduce((a,p)=>a+(+p.v),0);if(!tot)return '';const pal=chPal(col);const R=50,C=2*Math.PI*R;let off=0;
 const arcs=parts.map((p,i)=>{const len=p.v/tot*C;const s=`<circle r="${R}" cx="70" cy="70" fill="none" stroke="${p.c||pal[i%pal.length]}" stroke-width="26" stroke-dasharray="${len.toFixed(2)} ${(C-len+.01).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 70 70)"/>`;off+=len;return s}).join('');
 return `<div class="ch-donut"><svg viewBox="0 0 140 140" width="140" height="140" aria-hidden="true">${arcs}${center?`<text x="70" y="76" text-anchor="middle" font-size="17" font-weight="800" fill="#111">${chEsc(center)}</text>`:''}</svg><div class="ch-leg">${parts.map((p,i)=>`<div><i style="background:${p.c||pal[i%pal.length]}"></i><span>${chEsc(p.l)}</span><b>${chEsc(fmt(p.v))}</b></div>`).join('')}</div></div>`}
function chCols(items,col,fmt,o={}){items=items.filter(x=>x&&x.v!=null&&isFinite(x.v));if(!items.length)return '';const W=o.w||270,H=o.h||200,pad=10,base=H-28;const mx=Math.max(...items.map(x=>Math.abs(+x.v)),1e-9);const n=items.length;const bw=Math.min(48,(W-pad*2)/n*.62);
 const bars=items.map((x,i)=>{const cx=pad+(W-pad*2)*(i+.5)/n;const h=Math.max(2,Math.abs(+x.v)/mx*(base-34));const c=x.c||(o.hlLast?(i===n-1?col:chTint(col,.55)):col);
  return `<rect x="${(cx-bw/2).toFixed(1)}" y="${(base-h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${c}"/><text x="${cx.toFixed(1)}" y="${(base-h-7).toFixed(1)}" text-anchor="middle" font-size="${n>6?11:13}" font-weight="700" fill="#111">${o.noVal?'':chEsc(fmt(x.v))}</text><text x="${cx.toFixed(1)}" y="${H-9}" text-anchor="middle" font-size="${n>6?10:12}" fill="#555">${chEsc(x.l)}</text>`}).join('');
 return `<svg class="ch-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><line x1="4" x2="${W-4}" y1="${base}" y2="${base}" stroke="#d1d5db"/>${bars}</svg>`}
function chBars(items,col,fmt){items=items.filter(x=>x&&isFinite(x.v));if(!items.length)return '';const mx=Math.max(...items.map(x=>+x.v),1e-9);
 return `<div class="ch-hbs">${items.map((x,i)=>`<div class="ch-hb"><span>${chEsc(x.l)}</span><i><b style="width:${Math.max(1.5,x.v/mx*100).toFixed(1)}%;background:${x.c||(i?chTint(col,.3):col)}"></b></i><em>${chEsc(fmt(x.v))}</em></div>`).join('')}</div>`}
const chCard=(title,body,sub)=>body?`<div class="ch-card"><h4>${chEsc(title)}</h4>${sub?`<small>${chEsc(sub)}</small>`:''}<div class="ch-in">${body}</div></div>`:'';
function chPages(head,cards,foot){cards=cards.filter(Boolean);const out=[];for(let i=0;i<cards.length;i+=8){const c=cards.slice(i,i+8);out.push(`<div class="rp-page" data-nt>${head}<div class="ch-grid n${c.length}">${c.join('')}</div>${foot}</div>`)}return out}
const chLbl=(r,x)=>{const a=new Date(x.start+'T00:00'),b=new Date(x.end+'T00:00');const d=(b-a)/864e5;const M=r.lang==='id'?MID:MEN;return d>=25&&d<=35?M[b.getMonth()]+' '+String(b.getFullYear()).slice(2):rD(r,x.end)};
function igrCharts(r){if(r.pf==='st')return stCharts(r);const m=r.m||{},id=r.lang==='id',col=kit().color||'#b3231f',tt=r.pf==='tt';const C=[];const P=v=>rPct(r,v),N=v=>rC(r,v);
 const hist=igrs().filter(x=>x.id!==r.id&&(x.pf||'ig')===(r.pf||'ig')&&x.handle&&r.handle&&accKey(x.handle)===accKey(r.handle)&&x.end<r.end).sort((a,b)=>a.end.localeCompare(b.end)).slice(-5).concat([r]);
 const prev=prevOf(r);const pv=has(m.viewsPrev)?+m.viewsPrev:prev&&has(prev.m&&prev.m.views)?+prev.m.views:null;
 const vw=hist.filter(x=>has(x.m&&x.m.views));
 if(vw.length>=3)C.push(chCard(id?'Tren views':'Views trend',chCols(vw.map(x=>({l:chLbl(r,x),v:+x.m.views})),col,N,{hlLast:1}),id?'Total views per periode report':'Total views per report period'));
 else if(has(m.views)&&pv!=null){const d=pv?(+m.views-pv)/pv*100:null;C.push(chCard(id?'Views: periode lalu vs sekarang':'Views: previous vs this period',chCols([{l:id?'Periode lalu':'Previous',v:pv,c:chTint(col,.55)},{l:id?'Periode ini':'This period',v:+m.views,c:col}],col,N),d!=null?`${d>=0?(id?'Naik':'Up'):(id?'Turun':'Down')} ${P(Math.abs(d))}`:''))}
 const fol=hist.filter(x=>has(x.m&&x.m.followers));
 if(fol.length>=2)C.push(chCard(id?'Tren followers':'Followers trend',chCols(fol.map(x=>({l:chLbl(r,x),v:+x.m.followers})),col,N,{hlLast:1}),id?'Jumlah followers di akhir tiap periode':'Followers at the end of each period'));
 else{const nf=hist.filter(x=>has(x.m&&x.m.netFollowers));if(nf.length>=2)C.push(chCard(id?'Follower bersih per periode':'Net followers per period',chCols(nf.map(x=>({l:chLbl(r,x),v:+x.m.netFollowers,c:+x.m.netFollowers<0?'#e70b4b':undefined})),col,v=>rSign(r,v),{hlLast:1})))}
 if(tt){const E=[{l:'Likes',v:+m.likes||0},{l:id?'Komentar':'Comments',v:+m.comments||0},{l:id?'Dibagikan':'Shares',v:+m.shares||0}];const er=has(m.views)&&+m.views>0?E.reduce((a,x)=>a+x.v,0)/m.views*100:null;
  if(E.some(x=>x.v))C.push(chCard('Engagement',chDonut(E,col,N,N(E.reduce((a,x)=>a+x.v,0))),er!=null?`${id?'Tingkat engagement':'Engagement rate'} ${P(er)}`:''))}
 else{const T=[{l:'Reels',v:+m.vReels||0},{l:'Posts',v:+m.vPosts||0},{l:'Stories',v:+m.vStories||0},{l:'Live',v:+m.vLive||0}];
  if(T.filter(x=>x.v).length>=2)C.push(chCard(id?'Views per jenis konten':'Views by content type',chDonut(T,col,N)));
  if(has(m.pctFol))C.push(chCard(id?'Views dari':'Views from',chDonut([{l:'Followers',v:+m.pctFol},{l:'Non-followers',v:has(m.pctNon)?+m.pctNon:Math.max(0,100-m.pctFol)}],col,P)));
  const F=[{l:'Reels',v:+m.reel||0},{l:'Carousel',v:+m.carousel||0},{l:'Poster',v:+m.poster||0}];if(F.filter(x=>x.v).length>=2)C.push(chCard(id?'Konten terbit':'Posts published',chDonut(F,col,v=>rN(r,v),rN(r,F.reduce((a,x)=>a+x.v,0)))))}
 if(tt&&has(m.viewers)&&has(m.newViewers)&&+m.viewers>=+m.newViewers)C.push(chCard(id?'Penonton':'Viewers',chDonut([{l:id?'Baru':'New',v:+m.newViewers},{l:id?'Kembali':'Returning',v:m.viewers-m.newViewers}],col,N,N(m.viewers))));
 if(has(m.men)||has(m.women)){const o=Math.round((100-(+m.men||0)-(+m.women||0))*10)/10;C.push(chCard(id?'Gender audiens':'Audience gender',chDonut([{l:id?'Pria':'Men',v:+m.men||0},{l:id?'Wanita':'Women',v:+m.women||0}].concat(o>=.5&&has(m.men)&&has(m.women)?[{l:id?'Lainnya':'Other',v:o}]:[]),col,P)))}
 const AG=[['age1317','13–17'],['age1824','18–24'],['age2534','25–34'],['age3544','35–44'],['age4554','45–54'],['age5564','55–64'],['age55','55+'],['age65','65+']].filter(([k])=>has(m[k]));
 if(AG.length>=2)C.push(chCard(id?'Usia audiens':'Audience age',chCols(AG.map(([k,l])=>({l,v:+m[k]})),col,P)));
 const loc=chPctList(m.ctry);if(loc.length)C.push(chCard(id?'Lokasi teratas':'Top locations',chBars(loc,col,P)));
 const tr=chPctList(m.traffic);if(tr.length)C.push(chCard(id?'Sumber traffic':'Traffic sources',chBars(tr,col,P),id?'Dari mana penonton menemukan video':'Where viewers found your videos'));
 if(!C.length)return [];const handle=esc(String(r.handle||'').replace(/^@/,'')||'username');
 return chPages(rpHead(r,`@${handle} ${tt?'TikTok ':''}${id?'Grafik':'Charts'}`),C,rpFoot())}
const igrPages=r=>[igrHTML(r),...igrCharts(r)];
function stHTML(r){const m=r.m||{},id=r.lang==='id',col=kit().color||'#b3231f';const prev=prevOf(r);const pv=has(m.viewsPrev)?+m.viewsPrev:prev&&has(prev.m&&prev.m.views)?+prev.m.views:null;
 const days=Math.round((new Date(r.end)-new Date(r.start))/864e5)+1;const card=(t,b)=>`<div class="rp-card"><small>${t}</small>${b}</div>`;const row=(l,v)=>`<div class="rp-row"><span>${l}</span><b>${v}</b></div>`;
 const bar=(l,v,mx)=>`<div class="rp-tb"><span>${l}</span><i><b style="width:${mx?Math.max(1,(+v||0)/mx*100):0}%;background:${col}"></b></i><em>${rC(r,v||0)}</em></div>`;
 const inter=(+m.sReplies||0)+(+m.sShares||0)+(+m.sLikes||0);const imx=Math.max(+m.sReplies||0,+m.sShares||0,+m.sLikes||0);
 const left=[];if(has(m.sDays))left.push(`<p>${id?'Aktif':'Active on'} ${rN(r,m.sDays)} ${id?'dari':'of'} ${days} ${id?'hari':'days'}</p>`);if(has(m.sPerDay))left.push(`<p>${id?'Rata-rata':'Average'} ${rN(r,m.sPerDay)} story ${id?'per hari aktif':'per active day'}</p>`);if(has(m.sTime))left.push(`<p class="rp-sm">${id?'Paling sering posting':'Most often posted'}: ${esc(m.sTime)}</p>`);
 const act=[has(m.sProfile)&&row(id?'Kunjungan profil':'Profile visits',rN(r,m.sProfile)),has(m.sLinks)&&row(id?'Klik tautan':'Link clicks',rN(r,m.sLinks)),has(m.sFollows)&&row('Follows',rN(r,m.sFollows)),has(m.sStickers)&&row(id?'Ketukan stiker':'Sticker taps',rN(r,m.sStickers))].filter(Boolean).join('');
 const right=[];if(has(m.views))right.push(`${id?'Total views story':'Total story views'}: ${rN(r,m.views)}`);
 if(has(m.views)&&pv!=null){const d=+m.views-pv;right.push(`${d>=0?(id?'Naik':'Increased'):(id?'Turun':'Decreased')} <span style="color:${d>=0?'#16a34a':'#e70b4b'}">${rSign(r,d)}</span> ${id?'dari':'from'} ${rpLast(r)} (${rC(r,pv)})`)}
 if(has(m.reached))right.push(`${id?'Jangkauan':'Reach'}: ${rN(r,m.reached)}`);
 const extra=[];if(has(m.sAvg))extra.push(`${id?'Rata-rata views per story':'Average views per story'}: ${rN(r,m.sAvg)}`);if(has(m.sTop))extra.push(`${id?'Story terbaik pada':'Best story on'} ${has(m.sTopDate)?rD(r,m.sTopDate)+' ':''}(${rC(r,m.sTop)} views)`);
 if(has(m.sNav))extra.push(`${id?'Navigasi (tap maju, mundur, keluar)':'Navigation (forward, back, exit taps)'}: ${rN(r,m.sNav)}`);if(inter)extra.push(`${id?'Interaksi':'Interactions'}: ${rN(r,inter)} (${id?'balasan, dibagikan, suka':'replies, shares, likes'})`);
 const all=has(m.views)?card(id?'Semua story':'All stories',`<div class="rp-kv"><div><small>Views</small><b>${rC(r,m.views)}</b></div><div><small>${id?'Jangkauan':'Reach'}</small><b>${has(m.reached)?rC(r,m.reached):'–'}</b></div><div><small>${id?'Interaksi':'Interactions'}</small><b>${rN(r,inter)}</b></div></div>`):'';
 const handle=esc(String(r.handle||'').replace(/^@/,'')||'username');
 return `<div class="rp-page" data-nt>${rpHead(r,`@${handle} Story`)}
 <div class="rp-body"><div class="rp-col">
  <div class="rp-top"><div class="rp-fbox"><small>Story</small><b>${rN(r,m.sCount)}</b>${has(m.sPerDay)?`<em style="color:${col}">${rN(r,m.sPerDay)}/${id?'hari':'day'}</em>`:''}</div><div class="rp-txt">${left.join('')}</div></div>
  ${act?card(id?'Aksi dari story':'Actions from stories',act):''}${imx?card(id?'Interaksi':'Interactions',bar(id?'Balasan':'Replies',m.sReplies,imx)+bar(id?'Dibagikan':'Shares',m.sShares,imx)+bar(id?'Suka':'Likes',m.sLikes,imx)):''}
 </div><div class="rp-div"></div><div class="rp-col">
  <div class="rp-txt rp-right">${right.map(x=>`<p>${x}</p>`).join('')}${extra.length?`<div class="rp-gap">${extra.map(x=>`<p>${x}</p>`).join('')}</div>`:''}</div>
  ${all?`<div class="rp-pair one">${all}</div>`:''}
 </div></div>${rpFoot()}</div>`}
function stCharts(r){const m=r.m||{},id=r.lang==='id',col=kit().color||'#b3231f',N=v=>rC(r,v);const C=[];const prev=prevOf(r);const pv=has(m.viewsPrev)?+m.viewsPrev:prev&&has(prev.m&&prev.m.views)?+prev.m.views:null;
 const D=stDaily(m);const DN=id?['Min','Sen','Sel','Rab','Kam','Jum','Sab']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
 if(has(m.views)&&pv!=null){const d=pv?(+m.views-pv)/pv*100:null;C.push(chCard(id?'Views: periode lalu vs sekarang':'Views: previous vs this period',chCols([{l:id?'Periode lalu':'Previous',v:pv,c:chTint(col,.55)},{l:id?'Periode ini':'This period',v:+m.views,c:col}],col,N),d!=null?`${d>=0?(id?'Naik':'Up'):(id?'Turun':'Down')} ${rPct(r,Math.abs(d))}`:''))}
 else if(D.length){const W=[1,2,3,4,5,6,0].map(k=>{const L=D.filter(x=>new Date(x.d+'T00:00').getDay()===k);return {l:DN[k],v:L.length?Math.round(L.reduce((a,x)=>a+x.n,0)/L.length*10)/10:0}});C.push(chCard(id?'Rata-rata story per hari':'Average stories by weekday',chCols(W,col,v=>rN(r,v))))}
 const I=[{l:id?'Balasan':'Replies',v:+m.sReplies||0},{l:id?'Dibagikan':'Shares',v:+m.sShares||0},{l:id?'Suka':'Likes',v:+m.sLikes||0}];if(I.some(x=>x.v))C.push(chCard(id?'Interaksi':'Interactions',chDonut(I,col,v=>rN(r,v),rN(r,I.reduce((a,x)=>a+x.v,0)))));
 const A=[{l:id?'Kunjungan profil':'Profile visits',v:+m.sProfile||0},{l:id?'Klik tautan':'Link clicks',v:+m.sLinks||0},{l:'Follows',v:+m.sFollows||0},{l:id?'Ketukan stiker':'Sticker taps',v:+m.sStickers||0}].filter(x=>x.v);if(A.length)C.push(chCard(id?'Aksi dari story':'Actions from stories',chBars(A,col,v=>rN(r,v))));
 if(D.length){const days=[];for(let d=r.start;d<=r.end;d=addDays(d,1))days.push(d);const map=new Map(D.map(x=>[x.d,x]));const many=days.length>12;
  const lab=(d,i)=>!many||i%Math.ceil(days.length/10)===0?String(+d.slice(8)):'';
  C.push(chCard(id?'Story per hari':'Stories per day',chCols(days.map((d,i)=>({l:lab(d,i),v:(map.get(d)||{}).n||0})),col,v=>rN(r,v),{w:560,noVal:many}),id?`Total ${rN(r,m.sCount)} story · rata-rata ${rN(r,m.sPerDay)} per hari aktif`:`${rN(r,m.sCount)} stories · ${rN(r,m.sPerDay)} per active day`));
  C.push(chCard(id?'Views story per hari':'Story views per day',chCols(days.map((d,i)=>({l:lab(d,i),v:(map.get(d)||{}).v||0})),col,N,{w:560,noVal:many}),has(m.sTopDate)?(id?`Puncak: ${rD(r,D.reduce((a,x)=>x.v>a.v?x:a,D[0]).d)}`:`Peak: ${rD(r,D.reduce((a,x)=>x.v>a.v?x:a,D[0]).d)}`):''))}
 if(!C.length)return [];const handle=esc(String(r.handle||'').replace(/^@/,'')||'username');
 return chPages(rpHead(r,`@${handle} Story ${id?'Grafik':'Charts'}`),C,rpFoot())}
function fitStack(box,W=1123,H=794){const P=[...box.children].filter(x=>x.classList.contains('rp-page'));const k=Math.min(1,(box.clientWidth||W)/W);const g=P.length>1?14:0;
 P.forEach((pg,i)=>{pg.style.transform=`scale(${k})`;pg.style.top=Math.round(i*(H*k+g))+'px';pg.style.display='flex'});box.style.height=Math.round(P.length*H*k+(P.length-1)*g)+'px';box.style.background=P.length>1?'#e5e7eb':''}
function igrHTML(r){if(r.pf==='st')return stHTML(r);const m=r.m||{},id=r.lang==='id',col=kit().color||'#b3231f',tt=r.pf==='tt';
 const shot=k=>{const s=(r.shots||[]).find(x=>x.slot===k);const src=s&&shotSrc(s);return src?`<div class="rp-shot"><img src="${esc(src)}" alt=""></div>`:''};
 const net=+m.netFollowers||0,fol=+m.followers||0;const gp=has(m.followers)&&has(m.netFollowers)&&fol-net>0?net/(fol-net)*100:(has(m.folPct)?+m.folPct:null);
 const prev=prevOf(r);const pv=has(m.viewsPrev)?+m.viewsPrev:prev&&has(prev.m&&prev.m.views)?+prev.m.views:null;
 const right=[];
 if(tt){if(has(m.videos))right.push(`${id?'Total video':'Total videos'}: ${rN(r,m.videos)}`);if(has(m.views))right.push(`${id?'Total views postingan':'Total post views'}: ${rN(r,m.views)}`)}
 else{const pc=[];const pl=(n,s,p)=>n+' '+(n===1?s:p);
  if(+m.poster)pc.push(id?m.poster+' poster':pl(+m.poster,'poster','posters'));if(+m.carousel)pc.push(id?m.carousel+' carousel':pl(+m.carousel,'carousel','carousels'));if(+m.reel)pc.push(id?m.reel+' reels':pl(+m.reel,'reel','reels'));
  const pcs=pc.length>1?pc.slice(0,-1).join(', ')+' & '+pc[pc.length-1]:pc[0]||'';if(pcs)right.push(`${id?'Total postingan':'Total posts'}: ${pcs}`);if(has(m.views))right.push(`Total views: ${rN(r,m.views)}`)}
 if(has(m.views)&&pv!=null){const d=+m.views-pv;right.push(`${d>=0?(id?'Naik':'Increased'):(id?'Turun':'Decreased')} <span style="color:${d>=0?'#16a34a':'#e70b4b'}">${rSign(r,d)}</span> ${id?'dari':'from'} ${rpLast(r)} (${rC(r,pv)})`)}
 const er=tt&&has(m.views)&&+m.views>0&&(has(m.likes)||has(m.comments)||has(m.shares))?((+m.likes||0)+(+m.comments||0)+(+m.shares||0))/+m.views*100:null;
 const extra=[];if(tt&&has(m.reached))extra.push(`${id?'Penonton yang dijangkau':'Reached audience'}: ${rN(r,m.reached)}`);if(er!=null)extra.push(`${id?'Tingkat engagement':'Engagement rate'}: ${rPct(r,er)}`);
 if(tt&&has(m.viewers))extra.push(`${id?'Total penonton':'Total viewers'}: ${rN(r,m.viewers)}${has(m.newViewers)?` (${rN(r,m.newViewers)} ${id?'baru':'new'})`:''}`);if(!tt)audLines(r).forEach(x=>extra.push(x));
 if(has(m.peakViews))extra.push(`${id?'Puncak views pada':'Peak views at'} ${has(m.peakViewsDate)?rD(r,m.peakViewsDate)+' ':''}(${rC(r,m.peakViews)} views)`);
 const bar=(lbl,v,max)=>`<div class="rp-tb"><span>${lbl}</span><i><b style="width:${max?Math.max(1,(+v||0)/max*100):0}%;background:${col}"></b></i><em>${rC(r,v)}</em></div>`;
 const tmax=Math.max(+m.vStories||0,+m.vPosts||0,+m.vReels||0,+m.vLive||0);
 const card=(title,body)=>`<div class="rp-card"><small>${title}</small>${body}</div>`;const row=(l,v)=>`<div class="rp-row"><span>${l}</span><b>${v}</b></div>`;
 let genA='',genB='',genL='';
 if(tt){genA=has(m.views)||has(m.reached)?card(id?'Ringkasan views':'Views overview',`<div class="rp-kv"><div><small>${id?'Views postingan':'Post views'}</small><b>${rC(r,m.views)}</b></div><div><small>${id?'Dijangkau':'Reached'}</small><b>${has(m.reached)?rC(r,m.reached):'–'}</b></div><div><small>${id?'Views profil':'Profile views'}</small><b>${has(m.profileViews)?rC(r,m.profileViews):'–'}</b></div></div>`):'';
  const emax=Math.max(+m.likes||0,+m.comments||0,+m.shares||0);
  genB=emax?card('Engagement',`${bar('Likes',m.likes,emax)}${bar(id?'Komentar':'Comments',m.comments,emax)}${bar(id?'Dibagikan':'Shares',m.shares,emax)}${er!=null?row(id?'Tingkat engagement':'Engagement rate',rPct(r,er)):''}`):'';
  genL=has(m.profileViews)&&!genA?card(id?'Aktivitas profil':'Profile activity',row(id?'Views profil':'Profile views',rN(r,m.profileViews))):''}
 else{genA=has(m.views)?card(id?'Semua konten':'All content',`<div class="rp-kv"><div><small>Views</small><b>${rC(r,m.views)}</b></div><div><small>${id?'Follower bersih':'Net followers'}</small><b>${has(m.netFollowers)?rSign(r,net):'–'}</b></div><div><small>${id?'Interaksi':'Interactions'}</small><b>${rN(r,m.interactions)}</b></div></div>${has(m.pctFol)?`<div class="rp-split"><i style="width:${Math.min(100,+m.pctFol)}%;background:${col}"></i></div><small>${rN(r,m.pctFol)}% followers · ${rN(r,has(m.pctNon)?m.pctNon:100-m.pctFol)}% non-followers</small>`:''}`):'';
  genB=tmax?card(id?'Views berdasarkan jenis konten':'Views by content type',`${has(m.viewers)?row('Viewers',rN(r,m.viewers)):''}${bar('Stories',m.vStories,tmax)}${bar('Posts',m.vPosts,tmax)}${bar('Reels',m.vReels,tmax)}${bar(id?'Video live':'Live videos',m.vLive,tmax)}`):'';
  genL=has(m.profileVisits)||has(m.linkTaps)?card(id?'Aktivitas profil':'Profile activity',row(id?'Kunjungan profil':'Profile visits',rN(r,m.profileVisits))+row(id?'Ketukan link bio':'Bio link taps',rN(r,m.linkTaps))):''}
 const cS=tt?shot('content'):'',eS=tt?shot('engage'):'';
 const leftB=tt?(eS||(cS?genB:'')||genL):(shot('profile')||genL);
 const pA=shot('views')||genA,pB=tt?(cS||(eS?'':genB)):(shot('type')||genB);
 const leftEng='';
 const handle=esc(String(r.handle||'').replace(/^@/,'')||'username');
 return `<div class="rp-page" data-nt>${rpHead(r,`@${handle} ${tt?'TikTok ':''}Growth`)}
 <div class="rp-body"><div class="rp-col">
  <div class="rp-top"><div class="rp-fbox"><small>Followers</small><b>${rN(r,m.followers)}</b>${gp!=null?`<em style="color:${gp>=0?'#16a34a':'#e70b4b'}">${gp>=0?'+':''}${gp.toLocaleString(rLoc(r),{maximumFractionDigits:1})}%</em> <small>${id?'sejak':'since'} ${rD(r,r.start)}</small>`:''}</div>
   <div class="rp-txt">${has(m.netFollowers)?`<p>${id?'Pertumbuhan follower bersih':'Net followers growth'}: <span style="color:${net>=0?'#16a34a':'#e70b4b'}">${rSign(r,net)}</span></p>`:''}${has(m.peakFol)?`<p>${id?'Puncak pertumbuhan follower':'Peak followers growth'}: ${rSign(r,+m.peakFol)} (${id?'bersih':'net'})${has(m.peakFolDate)?(id?' pada ':' at ')+rD(r,m.peakFolDate):''}</p>`:''}${!tt&&(has(m.follows)||has(m.unfollows))?`<p class="rp-sm">${has(m.follows)?'+'+rN(r,m.follows)+' follows':''}${has(m.follows)&&has(m.unfollows)?' · ':''}${has(m.unfollows)?'−'+rN(r,m.unfollows)+' unfollows':''}</p>`:''}</div></div>
  ${shot('followers')}${leftB}${leftEng}
 </div><div class="rp-div"></div><div class="rp-col">
  <div class="rp-txt rp-right">${right.map(x=>`<p>${x}</p>`).join('')}${extra.length?`<div class="rp-gap">${extra.map(x=>`<p>${x}</p>`).join('')}</div>`:''}</div>
  ${pA||pB?`<div class="rp-pair${pA&&pB?'':' one'}">${pA}${pB}</div>`:''}
 </div></div>${rpFoot()}</div>`}

/* editor */
const PFX=()=>RPF[RP];
function igList(){const fa=$('igAccF');if(fa){const H=[...new Set(igrs().filter(r=>r.brand===brand&&(r.pf||'ig')===RP&&r.handle).map(r=>accKey(r.handle)))];const cur=fa.value;const html=`<option value="">${LANG==='en'?'All accounts':'Semua akun'}</option>`+H.map(h=>`<option value="${esc(h)}">@${esc(h)}</option>`).join('');if(fa.dataset.h!==html){fa.innerHTML=html;fa.dataset.h=html;fa.value=H.includes(cur)?cur:''}fa.hidden=H.length<2}const fav=fa&&!fa.hidden?fa.value:'';
 const L=igrs().filter(r=>r.brand===brand&&(r.pf||'ig')===RP&&(!fav||accKey(r.handle)===fav)).sort((a,b)=>b.end.localeCompare(a.end));const en=LANG==='en';
 $('igList').innerHTML=L.length?L.map(r=>`<button class="igri${IGR&&IGR.id===r.id?' on':''}" data-igr="${esc(r.id)}"><strong data-nt>@${esc(String(r.handle||'').replace(/^@/,'')||'-')}</strong><small data-nt>${esc(rRange(r))}</small></button>`).join(''):`<p class="note" style="margin:0">${en?'No reports yet.':'Belum ada report.'}</p>`}
function renderIG(){const en=LANG==='en';$('igTitle').textContent=(en?PFX().name+' Report':'Report '+PFX().name);$('igHint').textContent=PFX().hint[en?1:0];
 if(IGR&&(IGR.pf||'ig')!==RP)IGR=null;igList();const ed=$('igEd');ed.hidden=!IGR;if(!IGR)return;const r=IGR;
 $('igHandle').innerHTML=accOpts(r.handle?'@'+r.handle:'');$('igHandle').value=r.handle?(allAccs().concat('@'+r.handle).find(a=>accKey(a)===accKey(r.handle))):'';$('igHandle').dataset.prev=$('igHandle').value;$('igStart').value=r.start;$('igEnd').value=r.end;$('igLang').value=r.lang;$('igColor').value=kit().color||'#b3231f';$('igLogoPrev').innerHTML=kit().logo?`<img src="${esc(kit().logo)}" alt="">`:'';$('igLogoRm').hidden=!kit().logo;
 $('igDel').hidden=!!r._new;renderShots();renderIGForm();renderIGPreview()}
function renderShots(){const r=IGR;const en=LANG==='en';
 $('igShots').innerHTML=(r.shots||[]).map((s,i)=>`<div class="igs"><div class="igs-img" style="background-image:url('${esc(shotSrc(s))}')"></div><div class="igs-b"><small class="note" data-nt>${esc(s.status||s.name||'')}</small><select data-slot="${i}" aria-label="Posisi di report" data-nt>${PFX().slots.map(([k,l,le])=>`<option value="${k}"${s.slot===k?' selected':''}>${esc(en?le:l)}</option>`).join('')}</select><button type="button" class="chip" data-shrm="${i}" aria-label="Hapus screenshot">×</button></div></div>`).join('')}
function renderIGForm(){const r=IGR,m=r.m||{};const prev=prevOf(r);const en=LANG==='en';const lbl=Object.fromEntries(PFX().fields.map(x=>[x[0],x]));
 $('igForm').innerHTML=PFX().groups.map(([g,keys])=>`<fieldset><legend>${en&&g==='Konten'?'Content':en&&g==='Profil'?'Profile':en&&g==='Interaksi'?'Interactions':en&&g==='Aksi'?'Actions':en&&g==='Audiens'?'Audience':g}${g==='Konten'||(RP==='tt'&&g==='Engagement')?` <button type="button" class="link" id="igCount">${en?'Count from planner':'Hitung dari planner'}</button>`:''}</legend>${keys.map(k=>{const [,l,t]=lbl[k];const ph=k==='viewsPrev'&&prev&&has(prev.m.views)?(en?'Auto: ':'Otomatis: ')+(+prev.m.views).toLocaleString(LOC()):'';
  return `<label class="${r.auto&&r.auto[k]?'auto':''}${t==='text'?' wide':''}">${esc(en?FLD_EN[l]||l:l)}<input data-igk="${k}" ${t==='date'?'type="date"':t==='text'?'maxlength="160" autocomplete="off"':'inputmode="decimal" autocomplete="off"'} value="${esc(has(m[k])?(t==='date'||t==='text'?m[k]:(+m[k]).toLocaleString(LOC(),{maximumFractionDigits:2})):'')}" placeholder="${esc(ph)}"></label>`}).join('')}</fieldset>`).join('')}
function renderIGPreview(){const box=$('igPrev');if(!box||!IGR)return;box.innerHTML=igrPages(IGR).join('');fitStack(box)}
function fitPage(box){const k=Math.min(1,(box.clientWidth||1123)/1123);box.style.height=Math.round(794*k)+'px';const pg=box.firstElementChild;if(pg)pg.style.transform=`scale(${k})`}
function igSetDirty(){igDirty=true;$('igSaveMsg').textContent=LANG==='en'?'Unsaved changes':'Belum disimpan';renderIGPreview()}
function igConfirmLeave(){return !igDirty||confirm(LANG==='en'?'Discard unsaved changes to this report?':'Buang perubahan report yang belum disimpan?')}
$('igNew').onclick=()=>{if(!igConfirmLeave())return;IGR=newIgr(RP);const c=countPlanner(IGR);if(Object.values(c).some(Boolean)){IGR.m={...IGR.m,...c};IGR.auto=Object.fromEntries(Object.keys(c).map(k=>[k,1]))}igDirty=false;$('igSaveMsg').textContent='';renderIG();$('igHandle').focus()};
$('igList').onclick=e=>{const b=e.target.closest('[data-igr]');if(!b)return;if(!igConfirmLeave())return;const r=igrs().find(x=>x.id===b.dataset.igr);if(!r)return;IGR=JSON.parse(JSON.stringify(r));igDirty=false;$('igSaveMsg').textContent='';renderIG()};
['igHandle','igStart','igEnd','igLang'].forEach(id=>$(id).addEventListener('input',()=>{const r=IGR;if(!r)return;if($('igHandle').value!=='__new')r.handle=$('igHandle').value.trim().replace(/^@/,'').slice(0,60);r.start=$('igStart').value||r.start;r.end=$('igEnd').value||r.end;r.lang=$('igLang').value==='id'?'id':'en';{const c=countPlanner(r);Object.keys(c).forEach(k=>{if(r.auto&&r.auto[k]){r.m=r.m||{};r.m[k]=c[k]}})}renderIGForm();igSetDirty()}));
$('igColor').addEventListener('input',e=>{kit().color=e.target.value;igSetDirty()});
$('igColor').addEventListener('change',()=>save());
$('igForm').addEventListener('input',e=>{const i=e.target.closest('[data-igk]');if(!i||!IGR)return;const k=i.dataset.igk;const t=(PFX().fields.find(x=>x[0]===k)||[])[2];
 if(t==='text'){if(i.value.trim())IGR.m[k]=i.value.slice(0,160);else delete IGR.m[k]}else if(t==='date'){if(i.value)IGR.m[k]=i.value;else delete IGR.m[k]}else{const v=igNum(i.value.replace(/\s/g,''));if(i.value.trim()==='')delete IGR.m[k];else if(v!=null)IGR.m[k]=v}if(IGR.auto)delete IGR.auto[k];i.parentElement.classList.remove('auto');igSetDirty()});
$('igForm').addEventListener('click',e=>{if(!e.target.closest('#igCount'))return;const c=countPlanner(IGR);IGR.m={...IGR.m,...c};IGR.auto={...IGR.auto,...Object.fromEntries(Object.keys(c).map(k=>[k,1]))};renderIGForm();igSetDirty();
 const en=LANG==='en';toast(RP==='tt'?(en?`From planner: ${c.videos} TikTok videos published`:`Dari planner: ${c.videos} video TikTok terbit`):(en?`From planner: ${c.poster} poster, ${c.carousel} carousel, ${c.reel} reels published`:`Dari planner: ${c.poster} poster, ${c.carousel} carousel, ${c.reel} reels terbit`))});
$('igShots').addEventListener('change',e=>{const s=e.target.closest('[data-slot]');if(!s)return;const i=+s.dataset.slot;const v=s.value;IGR.shots.forEach((x,j)=>{if(j!==i&&x.slot===v&&v!=='other')x.slot='other'});IGR.shots[i].slot=v;renderShots();igSetDirty()});
$('igShots').addEventListener('click',e=>{const b=e.target.closest('[data-shrm]');if(!b)return;IGR.shots.splice(+b.dataset.shrm,1);renderShots();igSetDirty()});
$('igLogo').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const u=URL.createObjectURL(f);const img=new Image();img.onload=()=>{const k=Math.min(1,360/img.width,120/img.height);const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 URL.revokeObjectURL(u);kit().logo=c.toDataURL('image/png');save();renderIG();if(igDirty)igSetDirty();toast(LANG==='en'?'Logo saved for this workspace':'Logo tersimpan untuk workspace ini')};img.onerror=()=>toast(LANG==='en'?'Could not read that image':'Gambar tidak bisa dibaca');img.src=u};
$('igLogoRm').onclick=()=>{kit().logo='';save();renderIG()};
/* ---------- Import CSV Meta Business Suite ---------- */
const csvRows=t=>{t=String(t).replace(/^﻿/,'');const sep=/^sep=;/i.test(t)?';':/^sep=\t/i.test(t)?'\t':',';const R=[];let row=[],c='',q=false;
 for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"')q=true;else if(ch===sep){row.push(c);c=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;row.push(c);R.push(row.map(x=>x.trim()));row=[];c=''}else c+=ch}
 if(c||row.length){row.push(c);R.push(row.map(x=>x.trim()))}return R};
const csvText=buf=>{const u=new Uint8Array(buf);const enc=u[0]===0xFF&&u[1]===0xFE?'utf-16le':u[0]===0xFE&&u[1]===0xFF?'utf-16be':(u.length>3&&u[1]===0&&u[3]===0)?'utf-16le':(u.length>3&&u[0]===0&&u[2]===0)?'utf-16be':'utf-8';return new TextDecoder(enc).decode(u).replace(/^\uFEFF/,'')};
const csvNum=x=>{const v=parseFloat(String(x).replace(/\s/g,'').replace(/,(?=\d{3}\b)/g,'').replace(',','.'));return isFinite(v)?v:null};
function csvBlocks(t){const B=[];let cur=null;csvRows(t).forEach(r=>{if(/^sep=/i.test(r[0]||''))return;if(!r.some(x=>x)){cur=null;return}if(!cur){cur={title:r.join(' ').trim(),rows:[]};B.push(cur)}else cur.rows.push(r)});return B}
function metaCsv(t,start,end){const F={},info={dates:[],outside:0};const sumSeries=(rows,key,prevKey,peak)=>{const hd=rows[0]||[];const D=rows.slice(1).filter(r=>/^\d{4}-\d\d-\d\d/.test(r[0]||'')).map(r=>({d:r[0].slice(0,10),v:csvNum(r[1]),p:hd.length>2?csvNum(r[2]):null})).filter(x=>x.v!=null);if(!D.length)return;
  let U=D.filter(x=>(!start||x.d>=start)&&(!end||x.d<=end));if(!U.length){info.outside=1;U=D}U.forEach(x=>info.dates.push(x.d));F[key]=Math.round(U.reduce((a,x)=>a+x.v,0));
  if(prevKey&&U.some(x=>x.p!=null))F[prevKey]=Math.round(U.reduce((a,x)=>a+(x.p||0),0));if(peak){const m=U.reduce((a,x)=>x.v>a.v?x:a,U[0]);F[peak[0]]=Math.round(m.v);F[peak[1]]=m.d}};
 const top=(names,vals)=>names.map((n,i)=>({n,v:csvNum(vals[i])})).filter(x=>x.n&&x.v>0).sort((a,b)=>b.v-a.v).slice(0,4).map(x=>x.n.replace(/^(Daerah Khusus Ibukota|Kota)\s+/i,'').replace(/,.*$/,'')+' '+String(+x.v.toFixed(1)).replace('.',',')+'%').join(' · ');
 let cities='';
 csvBlocks(t).forEach(b=>{const T=b.title.toLowerCase();
  if(/tayangan|^"?views|impressions/.test(T))sumSeries(b.rows,'views','viewsPrev',['peakViews','peakViewsDate']);
  else if(/interaksi|interaction/.test(T))sumSeries(b.rows,'interactions');
  else if(/kunjungan|profile visit/.test(T))sumSeries(b.rows,'profileVisits');
  else if(/klik tautan|link (click|tap)/.test(T))sumSeries(b.rows,'linkTaps');
  else if(/pengikut|follower|follows/.test(T))sumSeries(b.rows,'follows');
  else if(/usia|age/.test(T)){const hd=b.rows[0]||[];const mi=hd.findIndex(h=>/laki|^men|male/i.test(h)),wi=hd.findIndex(h=>/perempuan|wanita|women|female/i.test(h));let M=0,W=0;const AG={'13-17':'age1317','18-24':'age1824','25-34':'age2534','35-44':'age3544','45-54':'age4554','55-64':'age5564','65+':'age65'};
   b.rows.slice(1).forEach(r=>{const k=AG[(r[0]||'').replace(/\s/g,'')];const m=mi>0?csvNum(r[mi])||0:0,w=wi>0?csvNum(r[wi])||0:0;M+=m;W+=w;if(k)F[k]=+(m+w+(F[k]||0)).toFixed(1)});if(M+W>0){F.men=+M.toFixed(1);F.women=+W.toFixed(1)}}
  else if(/negara|countr/.test(T)){const v=top(b.rows[0]||[],b.rows[1]||[]);if(v)F.ctry=v}
  else if(/kota|cit/.test(T))cities=top(b.rows[0]||[],b.rows[1]||[])});
 if(!F.ctry&&cities)F.ctry=cities;return {fields:F,info}}
/* Waktu di export Meta = waktu Pacific (Los Angeles) → ubah ke WIB */
const laWib=(y,mo,d,h,mi)=>{let t=Date.UTC(y,mo-1,d,h+8,mi);try{const hh=+new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hour:'numeric',hourCycle:'h23'}).format(new Date(t));if(hh!==h)t-=36e5}catch(x){}const w=new Date(t+7*36e5);return {date:w.toISOString().slice(0,10),hour:w.getUTCHours()}};
function storyCsv(t,start,end){const R=csvRows(t).filter(r=>r.some(x=>x));const H=(R[0]||[]).map(h=>h.toLowerCase());const col=(...re)=>H.findIndex(h=>re.some(x=>x.test(h)));
 const C={type:col(/jenis postingan/,/post type/),url:col(/^permalink/),time:col(/waktu penerbitan/,/publish time/),user:col(/nama pengguna/,/account username/),views:col(/^tayangan/,/^views/),reach:col(/^jangkauan/,/^reach/),likes:col(/^suka/,/^likes/),shares:col(/dibagikan/,/^shares/),replies:col(/^balasan/,/^replies/),nav:col(/^navigasi/,/^navigation/),prof:col(/kunjungan profil/,/profile visits/),fol:col(/^mengikuti/,/^follows/),stk:col(/stiker/,/sticker/),lnk:col(/klik tautan/,/link clicks/)};
 if(C.time<0||C.views<0)return null;const num=(r,k)=>C[k]>=0?Math.round(csvNum(r[C[k]])||0):0;
 const all=R.slice(1).filter(r=>(C.type>=0&&/cerita|story/i.test(r[C.type]||''))||/\/stories\//.test(C.url>=0?r[C.url]||'':''));if(!all.length)return {stories:0};
 const S=all.map(r=>{const m=String(r[C.time]||'').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})/);if(!m)return null;const w=laWib(+m[3],+m[1],+m[2],+m[4],+m[5]);return {...w,user:C.user>=0?r[C.user]:'',v:num(r,'views'),re:num(r,'reach'),lk:num(r,'likes'),sh:num(r,'shares'),rp:num(r,'replies'),nv:num(r,'nav'),pf:num(r,'prof'),fo:num(r,'fol'),st:num(r,'stk'),ln:num(r,'lnk')}}).filter(Boolean);
 let U=S.filter(x=>(!start||x.date>=start)&&(!end||x.date<=end));const outside=!U.length;if(outside)U=S;if(!U.length)return {stories:0};
 const sum=k=>U.reduce((a,x)=>a+x[k],0);const D=new Map();U.forEach(x=>{const o=D.get(x.date)||{n:0,v:0};o.n++;o.v+=x.v;D.set(x.date,o)});
 const hrs=new Map();U.forEach(x=>hrs.set(x.hour,(hrs.get(x.hour)||0)+1));const hb=[...hrs.entries()].sort((a,b)=>b[1]-a[1])[0][0];const top=U.reduce((a,x)=>x.v>a.v?x:a,U[0]);
 const F={sCount:U.length,sDays:D.size,sPerDay:Math.round(U.length/D.size*10)/10,views:sum('v'),reached:sum('re'),sAvg:Math.round(sum('v')/U.length),sTop:top.v,sTopDate:top.date,sTime:String(hb).padStart(2,'0')+'.00–'+String((hb+1)%24).padStart(2,'0')+'.00 WIB',
  sReplies:sum('rp'),sShares:sum('sh'),sLikes:sum('lk'),sNav:sum('nv'),sProfile:sum('pf'),sFollows:sum('fo'),sLinks:sum('ln'),sStickers:sum('st'),sDaily:[...D.entries()].sort().map(([d,o])=>d+':'+o.n+':'+o.v).join(',')};
 return {stories:U.length,fields:F,user:(U.find(x=>x.user)||{}).user||'',outside,dates:[...D.keys()].sort()}}
const stDaily=m=>String(m.sDaily||'').split(',').map(x=>{const [d,n,v]=x.split(':');return /^\d{4}-\d\d-\d\d$/.test(d)?{d,n:+n||0,v:+v||0}:null}).filter(Boolean);
async function igCsv(r,files){if(r.pf==='st')return stCsvIn(r,files);const en=LANG==='en';let n=0,out=0;const D=[];
 for(const f of files){let t='';try{t=csvText(await f.arrayBuffer())}catch(x){continue}const {fields,info}=metaCsv(t,r.start,r.end);if(info.outside)out=1;D.push(...info.dates);
  Object.entries(fields).forEach(([k,v])=>{if(!PFX().fields.some(x=>x[0]===k))return;if(!has(r.m[k])||(r.auto&&r.auto[k])){r.m[k]=v;r.auto=r.auto||{};r.auto[k]=1;n++}})}
 if(IGR===r){renderIGForm();igSetDirty()}
 const rng=D.length?` (${D.reduce((a,b)=>a<b?a:b)} – ${D.reduce((a,b)=>a>b?a:b)})`:'';
 toast(n?(en?`${n} numbers imported from CSV`:`${n} angka masuk dari CSV`)+rng+(out?(en?'. Note: CSV dates are outside this report period':'. Catatan: tanggal CSV di luar periode report ini'):''):(en?'No usable numbers in the CSV':'Tidak ada angka yang bisa dipakai di CSV'))}
async function stCsvIn(r,files){const en=LANG==='en';let n=0,info=null;
 for(const f of files){let t='';try{t=csvText(await f.arrayBuffer())}catch(x){continue}const o=storyCsv(t,r.start,r.end);if(!o||!o.stories){toast(en?`${f.name}: no stories found. Export with the Stories filter in Insights → Content.`:`${f.name}: tidak ada data story. Export dengan filter Stories di Insights → Content.`);continue}
  info=o;Object.entries(o.fields).forEach(([k,v])=>{if(k!=='sDaily'&&!PFX().fields.some(x=>x[0]===k))return;if(k==='sDaily'||!has(r.m[k])||(r.auto&&r.auto[k])){r.m[k]=v;r.auto=r.auto||{};r.auto[k]=1;n++}});
  if(!r.handle&&o.user){r.handle=o.user;const el=$('igHandle');if(el){el.innerHTML=accOpts('@'+o.user);el.value=allAccs().concat('@'+o.user).find(a=>accKey(a)===accKey(o.user))||''}}}
 if(IGR===r){renderIGForm();igSetDirty()}
 if(info)toast((en?`${info.stories} stories over ${info.dates.length} days imported`:`${info.stories} story di ${info.dates.length} hari masuk`)+` (${info.dates[0]} – ${info.dates[info.dates.length-1]})`+(info.outside?(en?'. Note: dates are outside this report period':'. Catatan: tanggalnya di luar periode report ini'):''))}
$('igFiles').onchange=async e=>{const all=[...e.target.files];e.target.value='';if(!IGR)return;const r=IGR;const en=LANG==='en';
 const csv=all.filter(f=>/\.csv$/i.test(f.name)||/csv/.test(f.type)),files=all.filter(f=>!csv.includes(f));if(csv.length)await igCsv(r,csv);if(r.pf==='st'){if(files.length)toast(en?'Story reports use the CSV export from Meta Business Suite':'Report Story pakai file CSV dari Meta Business Suite');return}
 for(const f of files){const s={id:'local-'+uid('s'),slot:'other',name:f.name,status:en?'Reading numbers…':'Membaca angka…'};SHOTURL[s.id]=URL.createObjectURL(f);r.shots.push(s);if(IGR===r)renderShots();
  try{const w=await loadOCR();const {canvas}=await prepImage(f);const {data}=await w.recognize(canvas);const {fields,slot,soft,list}=rpParse(data.text,r.pf||'ig');let n=0;
   if(fields.active)fields.active=activeTxt(fields.active,r.lang);Object.entries(fields).forEach(([k,v])=>{if(!PFX().fields.some(x=>x[0]===k)&&k!=='folPct')return;if(!has(r.m[k])||(r.auto&&r.auto[k]&&!(soft||[]).includes(k))){r.m[k]=v;r.auto=r.auto||{};r.auto[k]=1;n++}});
   if(slot!=='other'&&!r.shots.some(x=>x!==s&&x.slot===slot))s.slot=slot;const rd=Object.keys(fields).length;s.status=n?(en?`${n} numbers read`:`${n} angka terbaca`):rd?(en?'Already filled from another screenshot':'Sudah terisi dari screenshot lain'):list?(en?'Content list: upload it in Content Performance to fill views per post':'Daftar konten: upload di menu Performa Konten untuk isi views per postingan'):slot==='content'&&s.slot==='content'?(en?'Used as top posts':'Dipakai sebagai postingan teratas'):(en?'No numbers recognised':'Tidak ada angka terbaca')}
  catch(err){s.status=en?'Could not read automatically, fill in manually':'Gagal dibaca otomatis, isi manual'}
  if(gLinked){try{const {f:up}=await uploadFile(f,()=>{});SHOTURL[up.id]=SHOTURL[s.id];s.id=up.id}catch(x){}}
  if(IGR===r){renderShots();renderIGForm();igSetDirty()}}};
$('igHandle').addEventListener('change',e=>{const el=e.target;if(el.value!=='__new'){el.dataset.prev=el.value;return}const n=askAcc();el.innerHTML=accOpts(n||el.dataset.prev||'');el.value=n||el.dataset.prev||'';el.dataset.prev=el.value;if(IGR){IGR.handle=el.value.replace(/^@/,'').slice(0,60);el.dispatchEvent(new Event('input'))}});
$('igSave').onclick=()=>{if(!IGR)return;const r=IGR;const en=LANG==='en';if(!r.handle){toast(en?'Choose the account first':'Pilih akun dulu');$('igHandle').focus();return}
 if(r.start>r.end){toast(en?'The start date is after the end date':'Tanggal mulai lebih besar dari tanggal akhir');return}
 const local=r.shots.filter(s=>/^local-/.test(s.id));const clean={...r,pf:r.pf||'ig',shots:r.shots.filter(s=>!/^local-/.test(s.id)).map(({id,slot,name})=>({id,slot,name}))};delete clean._new;
 const i=igrs().findIndex(x=>x.id===r.id);if(i>=0)igrs()[i]=clean;else igrs().push(clean);delete r._new;save();igDirty=false;
 $('igSaveMsg').textContent=local.length?(en?'Saved. Screenshots are kept only on this device until Google is connected.':'Tersimpan. Screenshot hanya ada di perangkat ini sampai Google terhubung.'):(en?'Saved':'Tersimpan');renderIG()};
$('igDel').onclick=()=>{if(!IGR||!confirm(LANG==='en'?'Delete this report?':'Hapus report ini?'))return;S.igr=igrs().filter(x=>x.id!==IGR.id);IGR=null;igDirty=false;save();renderIG();toast(LANG==='en'?'Report deleted':'Report dihapus')};
async function printPages(html,title){let el=$('igPrint');if(!el){el=document.createElement('div');el.id='igPrint';document.body.appendChild(el)}el.innerHTML=html;
 await Promise.all([...el.querySelectorAll('img')].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r;setTimeout(r,6000)})));
 const st=document.createElement('style');st.textContent='@media print{@page{size:A4 landscape;margin:0}}';document.head.appendChild(st);
 const oldT=document.title;document.title=title.replace(/[\\/:*?"<>|]/g,'');document.body.classList.add('printing-ig');
 const done=()=>{document.body.classList.remove('printing-ig');document.title=oldT;st.remove();window.removeEventListener('afterprint',done)};window.addEventListener('afterprint',done);
 setTimeout(()=>{window.print();setTimeout(done,1500)},150)}
$('igPdf').onclick=()=>{if(!IGR)return;printPages(igrPages(IGR).join(''),`${PFX().name} Report @${IGR.handle} ${IGR.start} - ${IGR.end}`)};
window.addEventListener('resize',()=>{if(/^(ig|tt|st)report$/.test(view))renderIGPreview();if(view==='bulanan')renderMB()});
window.addEventListener('beforeunload',e=>{if(igDirty&&(/^(ig|tt|st)report$/.test(view))){e.preventDefault();e.returnValue=''}});

/* ---------- Report bulanan gabungan ---------- */
VIEWS.push('bulanan');
let MB=null,mbDirty=false;
function mbDefault(){const L=igrs().filter(r=>r.brand===brand).sort((a,b)=>b.end.localeCompare(a.end));const off=today.getDate()>=25?0:-1;const d=new Date(today.getFullYear(),today.getMonth()+off,1);const s=iso(d),e=iso(new Date(d.getFullYear(),d.getMonth()+1,0));
 return {id:null,brand,name:'',title:'',start:s,end:e,lang:L.length?L[0].lang:(LANG==='en'?'en':'id'),secs:{cover:true,ig:true,tt:true,st:true,ads:true,live:true,perf:true,content:true},ig:'auto',tt:'auto',st:'auto',ads:'auto',acc:''}}
const mbrs=()=>Array.isArray(S.mbr)?S.mbr:(S.mbr=[]);
const MBMON={id:['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
function mbHint(){const en=LANG==='en';const has0=!liveSum(MB.start,MB.end).t.n&&!pubIn(MB.start,MB.end).length;if(!has0)return '';
 const cnt=new Map();const add=(d,w)=>{const k=String(d||'').slice(0,7);if(/^\d{4}-\d\d$/.test(k))cnt.set(k,(cnt.get(k)||0)+w)};
 ((S.live||{})[brand]||[]).forEach(r=>add(r.date,1));(S.brands[brand]||[]).filter(p=>p.st==='pub'&&(!MB.acc||accKey(p.acc)===MB.acc)).forEach(p=>add(p.date,1));
 const ks=[...cnt.keys()].sort();if(!ks.length)return '';const k=ks[ks.length-1];const [y,m]=k.split('-').map(Number);const nm=MBMON[en?'en':'id'][m-1]+' '+y;
 return `<div class="mbhint"><span>${en?`There is no published content or live session in this period yet. The latest data is in <b>${nm}</b>.`:`Belum ada konten terbit atau sesi live di periode ini. Data terakhir ada di <b>${nm}</b>.`}</span><button type="button" class="btn sm" data-mbgo="${k}">${en?'Use '+nm:'Pakai '+nm}</button></div>`}
function mbAutoName(m){if(!m)return '';const a=new Date(m.start+'T00:00'),b=new Date(m.end+'T00:00');if(isNaN(a)||isNaN(b))return '';const M=MBMON[LANG==='en'?'en':'id'];
 const mid=new Date((+a + +b)/2);const days=(b-a)/864e5;if(days>=20&&days<=35)return M[mid.getMonth()]+' '+mid.getFullYear();
 return a.getFullYear()===b.getFullYear()?(a.getMonth()===b.getMonth()?M[a.getMonth()]+' '+a.getFullYear():M[a.getMonth()]+' – '+M[b.getMonth()]+' '+b.getFullYear()):M[a.getMonth()]+' '+a.getFullYear()+' – '+M[b.getMonth()]+' '+b.getFullYear()}
const mbName=m=>(m&&m.name)||mbAutoName(m);
function mbSetDirty(){mbDirty=true;const el=$('mbMsg');if(el)el.textContent=LANG==='en'?'Unsaved changes':'Belum disimpan'}
function mbSaved(){const en=LANG==='en';const el=$('mbSaved');if(!el)return;const L=mbrs().filter(r=>r.brand===brand).sort((a,b)=>b.start.localeCompare(a.start)||String(b.at).localeCompare(String(a.at)));
 el.innerHTML=L.length?L.map(r=>`<button type="button" class="igri${MB&&MB.id===r.id?' on':''}" data-mbr="${esc(r.id)}"><strong data-nt>${esc(mbName(r))}</strong><small data-nt>${esc(rRange({lang:en?'en':'id',start:r.start,end:r.end}))}</small></button>`).join(''):`<p class="note" style="margin:0">${en?'No saved monthly reports yet. Set the month below, then click Save report.':'Belum ada report bulanan tersimpan. Atur bulannya di bawah, lalu klik Simpan report.'}</p>`;
 $('mbDel').hidden=!(MB&&MB.id&&mbrs().some(r=>r.id===MB.id))}
const mbLeave=()=>!mbDirty||confirm(LANG==='en'?'Discard unsaved changes to this monthly report?':'Buang perubahan report bulanan yang belum disimpan?');
function mbRemote(){if(view!=='bulanan')return;if(MB&&MB.id&&!mbDirty){const r=mbrs().find(x=>x.id===MB.id);if(r){MB=JSON.parse(JSON.stringify(r));renderMB();return}}mbSaved()}
const overlap=(r,s,e)=>Math.max(0,(Math.min(+new Date(r.end),+new Date(e))-Math.max(+new Date(r.start),+new Date(s)))/864e5+1);
function mbPool(pf){if(pf==='ads')return adreps().map(r=>({...r,handle:r.acc+(r.pf==='tiktok'?' (TikTok Ads)':''),_ad:1}));return igrs().filter(r=>r.brand===brand&&(r.pf||'ig')===pf&&(!MB.acc||accKey(r.handle)===MB.acc))}
function mbAuto(pf){const best=new Map();mbPool(pf).forEach(r=>{const o=overlap(r,MB.start,MB.end);if(o<=0)return;const k=accKey(r.handle)||r.id;const b=best.get(k);if(!b||o>b[1]||(o===b[1]&&r.end>b[0].end))best.set(k,[r,o])});return [...best.values()].map(x=>x[0]).sort((a,b)=>accKey(a.handle).localeCompare(accKey(b.handle)))}
function mbPicks(pf){if(!Array.isArray(MB[pf]))return mbAuto(pf);return mbPool(pf).filter(r=>MB[pf].includes(r.id)).sort((a,b)=>accKey(a.handle).localeCompare(accKey(b.handle))||a.start.localeCompare(b.start))}
function mbPick(pf){return mbPicks(pf)[0]||null}
function liveSum(s,e){const R=((S.live||{})[brand]||[]).filter(r=>r.date>=s&&r.date<=e).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 const t=R.reduce((t,r)=>{t.n++;t.dur+=r.dur;t.view+=r.view;t.likes+=r.likes;t.com+=r.com;t.fol+=r.fol;return t},{n:0,dur:0,view:0,likes:0,com:0,fol:0});return {R,t}}
function pubIn(s,e){return (S.brands[brand]||[]).filter(p=>p.st==='pub'&&p.date>=s&&p.date<=e&&(!MB||!MB.acc||accKey(p.acc)===MB.acc)).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))}
const ctx=()=>({lang:MB.lang,start:MB.start,end:MB.end});
function mbCover(){const r=ctx(),id=r.lang==='id',col=kit().color||'#b3231f';const igL=MB.secs.ig?mbPicks('ig'):[],ttL=MB.secs.tt?mbPicks('tt'):[],stL=MB.secs.st?mbPicks('st'):[],adL=MB.secs.ads?mbPicks('ads').map(x=>adreps().find(y=>y.id===x.id)).filter(Boolean):[];const {R:LR,t:lt}=liveSum(MB.start,MB.end);const P=pubIn(MB.start,MB.end);
 const card=(lbl,val,sub,c)=>`<div class="mb-k"><small>${lbl}</small><b>${val}</b>${sub?`<em style="color:${c||'#555'}">${sub}</em>`:''}</div>`;const sgn=v=>v>=0?'#16a34a':'#e70b4b';
 const K=[];const H=[];
 const acct=(rep,name)=>{if(!rep)return;const m=rep.m||{};const pr=prevOf(rep);const pv=has(m.viewsPrev)?+m.viewsPrev:pr&&has(pr.m.views)?+pr.m.views:null;
  const st=[];if(has(m.followers))st.push(['Followers',rN(r,m.followers),has(m.netFollowers)?`${rSign(r,+m.netFollowers)} ${id?'bersih':'net'}`:'',sgn(+m.netFollowers||0)]);
  if(has(m.views))st.push(['Views',rC(r,m.views),pv?`${rSign(r,+m.views-pv)} (${rPct(r,(+m.views-pv)/pv*100)})`:'',sgn(+m.views-(pv||0))]);
  if(st.length)K.push(`<div class="mb-k mb-k2"><small>${esc(name)}</small><div>${st.map(([l,v,sub,c])=>`<div><i>${l}</i><b>${v}</b><em style="color:${sub?c:'#9ca3af'}">${sub||'&nbsp;'}</em></div>`).join('')}</div></div>`);
  if(has(m.views)&&pv)H.push(id?`Views ${name} ${+m.views>=pv?'naik':'turun'} ${rPct(r,Math.abs((+m.views-pv)/pv*100))} dibanding periode sebelumnya (${rC(r,pv)} → ${rC(r,m.views)}).`:`${name} views ${+m.views>=pv?'grew':'fell'} ${rPct(r,Math.abs((+m.views-pv)/pv*100))} versus the previous period (${rC(r,pv)} → ${rC(r,m.views)}).`);
  if(has(m.netFollowers))H.push(id?`${name} ${+m.netFollowers>=0?'mendapat':'kehilangan'} ${rN(r,Math.abs(+m.netFollowers))} follower bersih.`:`${name} ${+m.netFollowers>=0?'gained':'lost'} ${rN(r,Math.abs(+m.netFollowers))} net followers.`)};
 igL.forEach(x=>acct(x,igL.length>1?'Instagram @'+x.handle:'Instagram'));ttL.forEach(x=>acct(x,ttL.length>1?'TikTok @'+x.handle:'TikTok'));
 stL.forEach(x=>{const m=x.m||{};const name='Story @'+x.handle;const pr=prevOf(x);const pv=has(m.viewsPrev)?+m.viewsPrev:pr&&has(pr.m.views)?+pr.m.views:null;const st=[];
  if(has(m.sCount))st.push([id?'Story':'Stories',rN(r,m.sCount),has(m.sPerDay)?`${rN(r,m.sPerDay)}/${id?'hari aktif':'active day'}`:'','#555']);
  if(has(m.views))st.push(['Views',rC(r,m.views),pv?`${rSign(r,+m.views-pv)} (${rPct(r,(+m.views-pv)/pv*100)})`:'',sgn(+m.views-(pv||0))]);
  if(st.length)K.push(`<div class="mb-k mb-k2"><small>${esc(name)}</small><div>${st.map(([l,v,sub,c])=>`<div><i>${l}</i><b>${v}</b><em style="color:${sub?c:'#9ca3af'}">${sub||'&nbsp;'}</em></div>`).join('')}</div></div>`);
  if(has(m.sCount))H.push(id?`${name}: ${rN(r,m.sCount)} story di ${rN(r,m.sDays)} hari aktif (rata-rata ${rN(r,m.sPerDay)} per hari), total ${rC(r,m.views)} views.`:`${name}: ${rN(r,m.sCount)} stories on ${rN(r,m.sDays)} active days (${rN(r,m.sPerDay)} per day), ${rC(r,m.views)} views in total.`)});
 adL.forEach(x=>{const c=axCalc(x),L2=r.lang,cur=x.cur;const mon=v=>v==null?'–':chMoneyC(v,cur,L2);const resl=x.resl||(id?'Hasil':'Results');const name=`${adPfName(x.pf,L2)} @${x.acc}`;
  const ic=axInvCalc(x);const hasBal=ic&&(ic.bill!=null||ic.fund!=null);const st=[[id?'Biaya':'Spend',mon(c.spend),c.results!=null?`${rN(r,c.results)} ${resl.toLowerCase()}`:''],hasBal?[id?'Saldo akhir':'Balance',mon(ic.bal),c.cpr!=null?`${mon(c.cpr)}/${id?'hasil':'result'}`:'']:[id?'Biaya/hasil':'Cost/result',mon(c.cpr),c.results!=null?`${rN(r,c.results)} ${resl.toLowerCase()}`:'']];
  K.push(`<div class="mb-k mb-k2"><small>${esc(name)}</small><div>${st.map(([l,v,sub])=>`<div><i>${esc(l)}</i><b>${v}</b><em style="color:#555">${sub?esc(sub):'&nbsp;'}</em></div>`).join('')}</div></div>`);
  if(c.spend!=null)H.push(id?`${name}: biaya ${mon(c.spend)} menghasilkan ${rN(r,c.results||0)} ${resl.toLowerCase()}${c.cpr!=null?` (${mon(c.cpr)} per hasil)`:''}${(x.camps||[]).filter(k=>k.on).length?` dari ${(x.camps||[]).filter(k=>k.on).length} kampanye`:''}.${(()=>{const ic=axInvCalc(x);return ic&&ic.bill!=null?` Tagihan ${mon(ic.bill)}${ic.vat!=null?` (termasuk PPN ${mon(ic.vat)})`:''}, dana masuk ${mon(ic.fund||0)}, saldo akhir ${mon(ic.bal)}.`:''})()}`:`${name}: ${mon(c.spend)} spent for ${rN(r,c.results||0)} ${resl.toLowerCase()}${c.cpr!=null?` (${mon(c.cpr)} each)`:''}${(x.camps||[]).filter(k=>k.on).length?` across ${(x.camps||[]).filter(k=>k.on).length} campaigns`:''}.`)});
 if(MB.secs.live&&lt.n){K.push(card('TikTok Live',`${lt.n} ${id?'sesi':'sessions'}`,`${rC(r,lt.view)} views · ${rDur(r,lt.dur)}`));const best=LR.slice().sort((a,b)=>b.view-a.view)[0];
  H.push(id?`Live terbaik: ${rD(r,best.date)} jam ${best.time} dengan ${rN(r,best.view)} views dan +${rN(r,best.fol)} follower.`:`Best live: ${rD(r,best.date)} at ${best.time} with ${rN(r,best.view)} views and +${rN(r,best.fol)} followers.`)}
 if(MB.secs.content&&P.length){K.push(card(id?'Konten terbit':'Posts published',rN(r,P.length),Object.entries(P.reduce((a,p)=>{pfsOf(p).forEach(k=>{a[PF[k][0]]=(a[PF[k][0]]||0)+1});return a},{})).map(([k,v])=>`${k} ${v}`).join(' · ')));
  const pil=Object.entries(P.reduce((a,p)=>{a[p.pil]=(a[p.pil]||0)+1;return a},{})).sort((a,b)=>b[1]-a[1])[0];if(pil)H.push(id?`Pilar paling banyak: ${pil[0]} (${pil[1]} konten).`:`Most used pillar: ${EN[pil[0]]||pil[0]} (${pil[1]} posts).`)}
 const title=MB.title||(id?'Report Bulanan':'Monthly Report');
 return `<div class="rp-page mb-cover" data-nt>${rpHead(r,esc(title))}<div class="mb-body"><div class="mb-brand"><small>${id?'Akun':'Account'}</small><h2>${esc(brand)}</h2><p>${id?'Ringkasan performa Instagram, TikTok, dan TikTok Live':'Performance summary for Instagram, TikTok, and TikTok Live'}</p></div>
 <div class="mb-ks${K.length>6?' four':''}">${K.join('')||`<p>${id?'Belum ada data untuk periode ini.':'No data for this period yet.'}</p>`}</div>
 ${H.length?`<div class="mb-h"><h3 style="color:${col}">${id?'Sorotan':'Highlights'}</h3><ul>${H.slice(0,K.length>6?3:K.length>3?5:6).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}</div>${rpFoot()}</div>`}
function mbLive(){const r=ctx(),id=r.lang==='id',col=kit().color||'#b3231f';const {R,t}=liveSum(MB.start,MB.end);if(!t.n)return '';
 const W=new Map();R.forEach(x=>{const k=iso(monOf(dOf(x.date)));if(!W.has(k))W.set(k,[]);W.get(k).push(x)});
 const sum=a=>a.reduce((t,x)=>{t.n++;t.dur+=x.dur;t.view+=x.view;t.likes+=x.likes;t.com+=x.com;t.fol+=x.fol;return t},{n:0,dur:0,view:0,likes:0,com:0,fol:0});
 const wk=[...W.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,a])=>{const e=addDays(k,6);return [`${rD(r,k)} – ${rD(r,e)}`,sum(a)]});const mx=Math.max(1,...wk.map(w=>w[1].view));
 const top=R.slice().sort((a,b)=>b.view-a.view).slice(0,6);
 const K=[[id?'Sesi live':'Live sessions',rN(r,t.n)],[id?'Durasi':'Duration',rDur(r,t.dur)],['Views',rN(r,t.view)],['Likes',rN(r,t.likes)],[id?'Komentar':'Comments',rN(r,t.com)],[id?'Follower baru':'New followers','+'+rN(r,t.fol)]];
 return `<div class="rp-page" data-nt>${rpHead(r,'TikTok Live')}<div class="mb-body"><div class="mb-ks six">${K.map(k=>`<div class="mb-k"><small>${k[0]}</small><b>${k[1]}</b></div>`).join('')}</div>
 <p class="mb-avg">${id?'Rata-rata per sesi':'Average per session'}: <b>${rN(r,Math.round(t.view/t.n))}</b> views · <b>${rN(r,Math.round(t.likes/t.n))}</b> likes · <b>${rN(r,Math.round(t.com/t.n))}</b> ${id?'komentar':'comments'} · <b>${rDur(r,t.dur/t.n)}</b></p>
 <div class="mb-two"><div><h3>${id?'Per minggu':'By week'}</h3><table class="mb-t"><thead><tr><th>${id?'Minggu':'Week'}</th><th>${id?'Sesi':'Sessions'}</th><th style="width:42%">Views</th><th>${id?'Follower':'Followers'}</th></tr></thead><tbody>${wk.map(([l,s])=>`<tr><td>${l}</td><td>${s.n}</td><td><div class="rp-bar2"><i style="width:${Math.max(2,s.view/mx*100)}%;background:${col}"></i><span>${rN(r,s.view)}</span></div></td><td>+${rN(r,s.fol)}</td></tr>`).join('')}</tbody></table></div>
 <div><h3>${id?'Sesi terbaik':'Top sessions'}</h3><table class="mb-t"><thead><tr><th>${id?'Tanggal':'Date'}</th><th>${id?'Durasi':'Duration'}</th><th>Views</th><th>Likes</th><th>${id?'Follower':'Followers'}</th></tr></thead><tbody>${top.map(x=>`<tr><td>${rD(r,x.date)} · ${x.time}</td><td>${rDur(r,x.dur)}</td><td>${rN(r,x.view)}</td><td>${rN(r,x.likes)}</td><td>+${rN(r,x.fol)}</td></tr>`).join('')}</tbody></table></div></div></div>${rpFoot()}</div>`}
function mbContent(){const r=ctx(),id=r.lang==='id',col=kit().color||'#b3231f';const P=pubIn(MB.start,MB.end).slice().sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));if(!P.length)return [];
 const cnt=f=>Object.entries(P.reduce((a,p)=>{[].concat(f(p)).forEach(k=>{if(k)a[k]=(a[k]||0)+1});return a},{})).sort((a,b)=>b[1]-a[1]);
 const byPf=cnt(p=>pfsOf(p)),byPil=cnt(p=>p.pil),byFmt=cnt(p=>p.fmt?fmtL(p.fmt):''),byAcc=cnt(p=>p.acc||'');const pil=x=>id?x:(EN[x]||x);
 const bars=(t,L,lab)=>{if(!L.length)return '';const mx=Math.max(1,...L.map(x=>x[1]));return `<h3>${t}</h3>`+L.slice(0,5).map(([k,v])=>`<div class="rp-tb"><span>${esc(lab?lab(k):k)}</span><i><b style="width:${v/mx*100}%;background:${col}"></b></i><em>${v}</em></div>`).join('')};
 const hasV=P.some(p=>p.perf&&+p.perf.views>0);const clean=t=>String(t||'').replace(/^[^A-Za-z0-9À-ÿ]+/,'');
 const tbl=(L,wide)=>`<table class="mb-t mb-tf"><colgroup><col style="width:${wide?84:68}px"><col style="width:${wide?84:56}px">${wide?'<col style="width:92px"><col style="width:170px">':''}<col>${hasV?'<col style="width:82px">':''}</colgroup><thead><tr><th>${id?'Tanggal':'Date'}</th><th>${wide?'Platform':'Pf'}</th>${wide?`<th>Format</th><th>${id?'Akun':'Account'}</th>`:''}<th>${id?'Judul':'Title'}</th>${hasV?'<th class="n">Views</th>':''}</tr></thead><tbody>${L.map(p=>`<tr><td>${rD(r,p.date)}</td><td>${pfsOf(p).map(k=>PF[k][1]).join('/')}</td>${wide?`<td>${p.fmt?fmtL(p.fmt):'–'}</td><td>${esc(p.acc||'–')}</td>`:''}<td title="${esc(p.title)}">${esc(clean(p.title))}</td>${hasV?`<td class="n">${p.perf&&+p.perf.views>0?rC(r,+p.perf.views):'–'}</td>`:''}</tr>`).join('')}</tbody></table>`;
 const N1=14,NX=19;const first=P.slice(0,N1),rest=P.slice(N1);const ttl=id?'Konten terbit':'Published content';
 const pages=[`<div class="rp-page" data-nt>${rpHead(r,ttl)}<div class="mb-body"><div class="mb-ks">${`<div class="mb-k"><small>${id?'Total terbit':'Total published'}</small><b>${rN(r,P.length)}</b></div>`+byPf.map(([k,v])=>`<div class="mb-k"><small>${PF[k][0]}</small><b>${rN(r,v)}</b></div>`).join('')}</div>
 <div class="mb-two mb-ct"><div>${bars(id?'Per pilar':'By pillar',byPil,pil)}${bars('Format',byFmt)}${byAcc.length>1?bars(id?'Per akun':'By account',byAcc):''}</div>
 <div><h3>${id?'Daftar konten':'Post list'}${rest.length?` <small class="mb-sub">1–${N1} ${id?'dari':'of'} ${P.length}</small>`:''}</h3>${tbl(first,false)}</div></div></div>${rpFoot()}</div>`];
 for(let i=0;i<rest.length;i+=NX){const L=rest.slice(i,i+NX);pages.push(`<div class="rp-page" data-nt>${rpHead(r,ttl+(id?' (lanjutan)':' (cont.)'))}<div class="mb-body"><h3 style="margin:0">${id?'Daftar konten':'Post list'} <small class="mb-sub">${N1+i+1}–${N1+i+L.length} ${id?'dari':'of'} ${P.length}</small></h3>${tbl(L,true)}</div>${rpFoot()}</div>`)}
 return pages}
function mbCharts(){const r=ctx(),id=r.lang==='id',col=kit().color||'#b3231f',N=v=>rC(r,v);const C=[];
 const reps=[...(MB.secs.ig?mbPicks('ig').map(x=>['IG',x]):[]),...(MB.secs.tt?mbPicks('tt').map(x=>['TT',x]):[])];const nm=([p,x])=>`${p} @${String(x.handle||'').replace(/^@/,'')}`;
 const V=reps.filter(([,x])=>has(x.m&&x.m.views));if(V.length>=2)C.push(chCard(id?'Views per akun':'Views by account',chBars(V.map(a=>({l:nm(a),v:+a[1].m.views,c:a[0]==='TT'?'#111':undefined})),col,N)));
 else if(V.length===1){const x=V[0][1],pr=prevOf(x),pv=has(x.m.viewsPrev)?+x.m.viewsPrev:pr&&has(pr.m.views)?+pr.m.views:null;if(pv!=null)C.push(chCard(`${id?'Views':'Views'} ${nm(V[0])}`,chCols([{l:id?'Periode lalu':'Previous',v:pv,c:chTint(col,.55)},{l:id?'Periode ini':'This period',v:+x.m.views,c:col}],col,N)))}
 const F=reps.filter(([,x])=>has(x.m&&x.m.netFollowers));if(F.length)C.push(chCard(id?'Follower bersih per akun':'Net followers by account',chBars(F.map(a=>({l:nm(a),v:Math.max(0,+a[1].m.netFollowers),c:a[0]==='TT'?'#111':undefined})),col,v=>rSign(r,v))));
 const P=MB.secs.content?pubIn(MB.start,MB.end):[];if(P.length){const by=Object.entries(P.reduce((a,p)=>{pfsOf(p).forEach(k=>{a[k]=(a[k]||0)+1});return a},{})).sort((a,b)=>b[1]-a[1]);if(by.length)C.push(chCard(id?'Konten terbit per platform':'Posts by platform',chDonut(by.map(([k,v])=>({l:PF[k][0],v,c:PF[k][2]})),col,v=>rN(r,v),rN(r,P.length))))}
 const D=MB.secs.perf?pubIn(MB.start,MB.end).filter(p=>p.perf&&+p.perf.views>0):[];if(D.length>=3){const DN=id?['Sen','Sel','Rab','Kam','Jum','Sab','Min']:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];const g=DN.map(()=>[0,0]);D.forEach(p=>{const k=(dOf(p.date).getDay()+6)%7;g[k][0]++;g[k][1]+=+p.perf.views||0});
  C.push(chCard(id?'Rata-rata views per hari posting':'Average views by posting day',chCols(g.map((x,i)=>x[0]?{l:DN[i],v:Math.round(x[1]/x[0])}:null).filter(Boolean),col,N)))}
 if(MB.secs.live){const {R}=liveSum(MB.start,MB.end);if(R.length>=2){const W=new Map();R.forEach(x=>{const k=iso(monOf(dOf(x.date)));W.set(k,(W.get(k)||0)+(+x.view||0))});C.push(chCard(id?'Views live per minggu':'Live views by week',chCols([...W.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>({l:rD(r,k),v})),col,N)))}}
 if(C.length<2)return [];return chPages(rpHead(r,esc(MB.title||(id?'Report Bulanan':'Monthly Report'))+' · '+(id?'Grafik':'Charts')),C,rpFoot())}
function mbPages(){const pages=[];if(MB.secs.cover)pages.push(mbCover());if(MB.secs.cover)pages.push(...mbCharts());
 ['ig','tt','st'].forEach(pf=>{if(!MB.secs[pf])return;mbPicks(pf).forEach(rep=>pages.push(...igrPages({...rep,lang:MB.lang})))});
 if(MB.secs.ads)mbPicks('ads').forEach(rep=>{const r0=adreps().find(x=>x.id===rep.id);if(r0)pages.push(...axHTML({...JSON.parse(JSON.stringify(r0)),lang:MB.lang,shots:[],_loc:[]}))});
 if(MB.secs.live)pages.push(mbLive());if(MB.secs.perf)pages.push(mbPerf());if(MB.secs.content)pages.push(...mbContent());return pages.filter(Boolean)}
function renderMB(){if(MB&&MB.brand&&MB.brand!==brand&&!mbDirty)MB=null;if(!MB)MB=mbDefault();if(MB.secs.st===undefined)MB.secs.st=true;if(MB.st===undefined)MB.st='auto';if(MB.secs.ads===undefined)MB.secs.ads=true;if(MB.ads===undefined)MB.ads='auto';if(!MB.brand)MB.brand=brand;const en=LANG==='en';{const mo=MB.start.slice(0,7);$('mbMonth').value=MB.start.slice(0,7)===MB.end.slice(0,7)?mo:'';const nm=$('mbName');if(document.activeElement!==nm&&nm.value!==(MB.name||''))nm.value=MB.name||'';nm.placeholder=mbAutoName(MB)||(en?'e.g. December 2026':'mis. Desember 2026')}mbSaved();{const el=$('mbAcc');const A=allAccs();const html=`<option value="">${en?'All accounts':'Semua akun'}</option>`+A.map(a=>`<option value="${esc(accKey(a))}">${esc(a)}</option>`).join('');if(el.dataset.h!==html){el.innerHTML=html;el.dataset.h=html}if(!A.some(a=>accKey(a)===MB.acc))MB.acc='';el.value=MB.acc;el.closest('label').hidden=!A.length}if($('mbTitle').value!==MB.title)$('mbTitle').value=MB.title;$('mbTitle').placeholder=MB.lang==='id'?'Report Bulanan':'Monthly Report';$('mbStart').value=MB.start;$('mbEnd').value=MB.end;$('mbLang').value=MB.lang;
 const opt=pf=>{const L=mbPool(pf).sort((a,b)=>accKey(a.handle).localeCompare(accKey(b.handle))||b.end.localeCompare(a.end));const nm=pf==='tt'?'TikTok':pf==='st'?'Story':pf==='ads'?'Ads':'Instagram';
  if(!L.length)return `<small class="note">${en?`No saved ${nm} report yet. Create one in ${nm} Report and click Save.`:`Belum ada report ${nm} tersimpan. Buat di menu Report ${nm} lalu klik Simpan.`}</small>`;
  const on=new Set(mbPicks(pf).map(r=>r.id)),auto=!Array.isArray(MB[pf]);
  return `<div class="mbreps">${L.map(r=>{const ov=overlap(r,MB.start,MB.end)>0;return `<label class="mbrep${ov?'':' off'}"><input type="checkbox" data-mbrep="${pf}" value="${esc(r.id)}"${on.has(r.id)?' checked':''}><span data-nt>@${esc(r.handle||'-')}</span><small class="note" data-nt>${esc(rRange(r))}${ov?'':(en?' · outside this period':' · di luar periode ini')}</small></label>`}).join('')}<div class="mbrepf"><small class="note">${auto?(en?'Auto: every account with a report in this period is included.':'Otomatis: semua akun yang punya report di periode ini ikut masuk.'):(en?'Chosen manually.':'Dipilih manual.')}</small>${auto?'':`<button type="button" class="btn ghost sm" data-mbauto="${pf}">${en?'Back to auto':'Kembali ke otomatis'}</button>`}</div></div>`};
 const {t}=liveSum(MB.start,MB.end),P=pubIn(MB.start,MB.end);
 const sec=(k,l,extra)=>`<label class="mbs"><input type="checkbox" data-mbs="${k}"${MB.secs[k]?' checked':''}><span>${l}</span>${extra||''}</label>`;const secR=(k,l,extra)=>`<div class="mbs"><input type="checkbox" id="mbs-${k}" data-mbs="${k}"${MB.secs[k]?' checked':''}><label for="mbs-${k}">${l}</label>${extra||''}</div>`;
 $('mbSecs').innerHTML=sec('cover',en?'Summary page':'Halaman ringkasan')+secR('ig','Instagram',opt('ig'))+secR('tt','TikTok',opt('tt'))+secR('st','Instagram Story',opt('st'))+secR('ads',en?'Ads (Meta / TikTok)':'Iklan (Meta / TikTok)',opt('ads'))+sec('live','TikTok Live',`<small class="note">${en?`${t.n} sessions in this period`:`${t.n} sesi di periode ini`}</small>`)+sec('perf',en?'Content performance':'Performa konten',`<small class="note">${en?`${pubIn(MB.start,MB.end).filter(p=>p.perf&&+p.perf.views>0).length} posts with data`:`${pubIn(MB.start,MB.end).filter(p=>p.perf&&+p.perf.views>0).length} konten ada datanya`}</small>`)+sec('content',en?'Published content':'Konten terbit',`<small class="note">${en?`${P.length} posts in this period`:`${P.length} konten di periode ini`}</small>`);
 {const hint=mbHint();if(hint)$('mbSecs').insertAdjacentHTML('afterbegin',hint)}
 const pages=mbPages();$('mbInfo').textContent=en?`${pages.length} pages`:`${pages.length} halaman`;$('mbPdf').disabled=!pages.length;
 $('mbPrev').innerHTML=pages.length?pages.map(h=>`<div class="igprev">${h}</div>`).join(''):`<p class="note">${en?'Nothing to show for this period. Save an Instagram or TikTok report, or add live sessions and published posts.':'Belum ada isi untuk periode ini. Simpan report Instagram atau TikTok, atau isi sesi live dan konten terbit dulu.'}</p>`;
 $('mbPrev').querySelectorAll('.igprev').forEach(fitPage)}
$('mbMonth').addEventListener('change',()=>{const v=$('mbMonth').value;if(!v||!MB)return;const [y,m]=v.split('-').map(Number);MB.start=iso(new Date(y,m-1,1));MB.end=iso(new Date(y,m,0));if(Array.isArray(MB.ig))MB.ig='auto';if(Array.isArray(MB.tt))MB.tt='auto';if(Array.isArray(MB.st))MB.st='auto';if(Array.isArray(MB.ads))MB.ads='auto';mbSetDirty();renderMB()});
$('mbName').addEventListener('input',()=>{if(!MB)return;MB.name=$('mbName').value.slice(0,60).trimStart();mbSetDirty();mbSaved()});
$('mbSaved').addEventListener('click',e=>{const b=e.target.closest('[data-mbr]');if(!b||(MB&&MB.id===b.dataset.mbr&&!mbDirty))return;if(!mbLeave())return;const r=mbrs().find(x=>x.id===b.dataset.mbr);if(!r)return;MB=JSON.parse(JSON.stringify(r));mbDirty=false;$('mbMsg').textContent='';renderMB()});
$('mbNew').onclick=()=>{if(!mbLeave())return;const d=mbDefault();const n=new Date(today.getFullYear(),today.getMonth(),1);d.start=iso(n);d.end=iso(new Date(n.getFullYear(),n.getMonth()+1,0));MB=d;mbDirty=false;$('mbMsg').textContent='';renderMB();$('mbMonth').focus()};
$('mbSave').onclick=()=>{if(!MB)return;const en=LANG==='en';if(MB.start>MB.end){toast(en?'The start date is after the end date':'Tanggal mulai lebih besar dari tanggal akhir');return}
 if(!MB.id)MB.id=uid('mb');MB.brand=MB.brand||brand;const rec=norm({mbr:[{...MB,name:(MB.name||'').trim(),by:MB.by||myName(),at:new Date().toISOString()}]}).mbr[0];if(!rec)return;const i=mbrs().findIndex(x=>x.id===rec.id);if(i>=0)mbrs()[i]=rec;else mbrs().push(rec);
 MB=JSON.parse(JSON.stringify(rec));save();mbDirty=false;$('mbMsg').textContent=en?'Saved':'Tersimpan';mbSaved();toast(en?`Saved as “${mbName(rec)}”`:`Tersimpan sebagai “${mbName(rec)}”`)};
$('mbDel').onclick=()=>{if(!MB||!MB.id)return;const en=LANG==='en';if(!confirm(en?`Delete the monthly report “${mbName(MB)}”?`:`Hapus report bulanan “${mbName(MB)}”?`))return;S.mbr=mbrs().filter(x=>x.id!==MB.id);save();MB=null;mbDirty=false;$('mbMsg').textContent='';renderMB();toast(en?'Monthly report deleted':'Report bulanan dihapus')};
['mbTitle','mbStart','mbEnd','mbLang'].forEach(id=>$(id).addEventListener('input',()=>{mbSetDirty();MB.title=$('mbTitle').value.slice(0,60);MB.start=$('mbStart').value||MB.start;MB.end=$('mbEnd').value||MB.end;MB.lang=$('mbLang').value==='en'?'en':'id';if(id!=='mbTitle'||true)renderMBSoon()}));
let mbT=null;const renderMBSoon=()=>{clearTimeout(mbT);mbT=setTimeout(renderMB,250)};
$('mbSecs').addEventListener('change',e=>{const c=e.target.closest('[data-mbs]'),rp=e.target.closest('[data-mbrep]');if(c||rp)mbSetDirty();if(c)MB.secs[c.dataset.mbs]=c.checked;
 if(rp){const pf=rp.dataset.mbrep;const ids=new Set(mbPicks(pf).map(r=>r.id));rp.checked?ids.add(rp.value):ids.delete(rp.value);MB[pf]=[...ids];if(rp.checked)MB.secs[pf]=true}renderMB()});
$('mbSecs').addEventListener('click',e=>{const g=e.target.closest('[data-mbgo]');if(g){$('mbMonth').value=g.dataset.mbgo;$('mbMonth').dispatchEvent(new Event('change'));return}const b=e.target.closest('[data-mbauto]');if(!b)return;mbSetDirty();MB[b.dataset.mbauto]='auto';renderMB()});
$('mbPdf').onclick=()=>{if(MB.start>MB.end){toast(LANG==='en'?'The start date is after the end date':'Tanggal mulai lebih besar dari tanggal akhir');return}const pages=mbPages();if(!pages.length)return;
 printPages(pages.join(''),`${MB.title||(MB.lang==='id'?'Report Bulanan':'Monthly Report')} ${mbName(MB)} - ${brand}`)};
/* Laporan bulanan otomatis lewat email (edge function report-mail + pg_cron) */
const FN_AR=(CFG.SUPABASE_URL||'').replace(/\/$/,'')+'/functions/v1/report-mail';
let AR={ws:null,emails:[],enabled:false,send_day:1,lang:'id',brand:'',ready:true,last_sent_at:null,last_period:null,last_status:null,busy:false,dirty:false};
async function arCall(action,extra){if(!sb||!WS)throw {error:'not_ready'};const {data:{session}}=await sb.auth.getSession();if(!session)throw {error:'unauthorized'};
 let r;try{r=await fetch(FN_AR,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token,apikey:CFG.SUPABASE_ANON_KEY},body:JSON.stringify({action,ws:WS.id,...(extra||{})})})}catch(e){throw {error:'server_unreachable'}}
 const j=await r.json().catch(()=>({}));if(!r.ok)throw {error:j.error||'http',status:r.status,detail:j.detail||''};return j}
function arErr(e){const en=LANG==='en';const m={no_resend_key:en?'The email server is not ready yet: add the RESEND_API_KEY secret in Supabase.':'Server email belum siap: tambahkan secret RESEND_API_KEY di Supabase dulu.',no_emails:en?'Add at least one email first.':'Tambahkan minimal satu email dulu.',server_unreachable:en?'Could not reach the server. Check your connection.':'Server tidak bisa dihubungi. Cek koneksi internet.',forbidden:en?'You are not a member of this workspace.':'Kamu bukan anggota workspace ini.',unauthorized:en?'Please sign in again.':'Silakan login ulang.'};
 if(e.status===404&&!m[e.error])return en?'The report-mail server function is not installed yet.':'Fungsi server "report-mail" belum terpasang.';
 return m[e.error]||((en?'Failed: ':'Gagal: ')+(e.detail||e.error||'error'))}
const arValid=v=>/^[^\s@<>()",;]+@[^\s@<>()",;]+\.[a-z]{2,}$/i.test(v);
async function arLoad(force){if(!WS)return;if(!force&&AR.ws===WS.id){renderAR();return}const ws=WS.id;AR={...AR,ws,busy:true,dirty:false};renderAR(LANG==='en'?'Loading…':'Memuat…');
 try{const j=await arCall('get');if(!WS||WS.id!==ws)return;Object.assign(AR,j,{busy:false,ws});renderAR('')}catch(e){AR.busy=false;AR.ws=null;renderAR(arErr(e))}}
function renderAR(msg){if(!$('mbMail'))return;const en=LANG==='en';
 {const el=$('arDay');if(!el.options.length)el.innerHTML=Array.from({length:28},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('');el.value=String(AR.send_day||1)}
 $('arOn').checked=!!AR.enabled;
 $('arList').innerHTML=AR.emails.map((m,i)=>`<span class="are"><span>${esc(m)}</span><button type="button" data-arrm="${i}" aria-label="${en?'Remove':'Hapus'} ${esc(m)}" title="${en?'Remove':'Hapus'}">×</button></span>`).join('');
 $('arSend').disabled=AR.busy;$('arOn').disabled=AR.busy;$('arDay').disabled=AR.busy;
 if(msg!==undefined)$('arInfo').textContent=msg;
 $('arAutoInfo').textContent=!AR.ready?(en?'Email server is not ready yet (RESEND_API_KEY secret missing in Supabase).':'Server email belum siap (secret RESEND_API_KEY belum ditambahkan di Supabase).')
  :AR.enabled&&AR.emails.length?(en?`On. Next: ${arNext()}. Sends last month's summary with a link to the full report.`:`Aktif. Berikutnya: ${arNext()}. Yang dikirim: ringkasan bulan lalu + link ke report lengkap.`)+(AR.last_status&&AR.last_status!=='ok'?(en?` Last error: ${AR.last_status}`:` Error terakhir: ${AR.last_status}`):'')
  :(en?'Off. When on, last month’s summary is emailed automatically.':'Mati. Kalau dinyalakan, ringkasan bulan lalu dikirim otomatis.')}
function arNext(){const d=+AR.send_day||1,now=new Date(),p=new Date(now.getFullYear(),now.getMonth()-1,1),prevKey=`${p.getFullYear()}-${String(p.getMonth()+1).padStart(2,'0')}`;let t;
 if(AR.last_period===prevKey)t=new Date(now.getFullYear(),now.getMonth()+1,d,8);else{t=new Date(now.getFullYear(),now.getMonth(),d,8);if(t<now){t=new Date(now.getFullYear(),now.getMonth(),now.getDate(),8);if(t<now)t.setDate(t.getDate()+1)}}
 return t.toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'})+(LANG==='en'?', 8:00 AM WIB':', 08.00 WIB')}
async function arSave(quiet){try{const j=await arCall('save',{enabled:AR.enabled,emails:AR.emails,send_day:AR.send_day,lang:AR.lang,brand:AR.brand});Object.assign(AR,j);renderAR();if(!quiet)toast(LANG==='en'?'Saved':'Tersimpan')}catch(e){renderAR(arErr(e))}}
let arSaveT=null;const arSaveSoon=()=>{clearTimeout(arSaveT);arSaveT=setTimeout(()=>arSave(true),600)};
$('mbMailBtn').onclick=()=>{const box=$('mbMail'),open=box.hidden;box.hidden=!open;$('mbMailBtn').setAttribute('aria-expanded',String(open));if(open){arLoad();setTimeout(()=>$('arEmail').focus(),50)}};
$('arForm').onsubmit=e=>{e.preventDefault();const en=LANG==='en';const v=$('arEmail').value.trim().toLowerCase();if(!v)return;
 if(!arValid(v)){toast(en?'Invalid email address':'Alamat email tidak valid');return}if(AR.emails.includes(v)){toast(en?'Email already added':'Email sudah ada di daftar');return}
 if(AR.emails.length>=10){toast(en?'Maximum 10 emails':'Maksimal 10 email');return}AR.emails=[...AR.emails,v];$('arEmail').value='';renderAR();arSaveSoon()};
$('arList').onclick=e=>{const b=e.target.closest('[data-arrm]');if(!b)return;AR.emails=AR.emails.filter((_,i)=>i!==+b.dataset.arrm);if(!AR.emails.length)AR.enabled=false;renderAR();arSaveSoon()};
$('arDay').onchange=()=>{AR.send_day=+$('arDay').value||1;renderAR();arSaveSoon()};
$('arOn').onchange=()=>{AR.enabled=$('arOn').checked;if(AR.enabled&&!AR.emails.length){AR.enabled=false;toast(LANG==='en'?'Add at least one email first':'Tambahkan minimal satu email dulu')}AR.lang=MB.lang;renderAR();arSaveSoon()};
const arPending=()=>{const v=$('arEmail').value.trim().toLowerCase();if(v&&arValid(v)&&!AR.emails.includes(v)&&AR.emails.length<10){AR.emails=[...AR.emails,v];$('arEmail').value=''}};

/* Report -> gambar -> PDF (tanpa library): HTML halaman dirender lewat SVG foreignObject ke canvas, lalu dirangkai jadi PDF JPEG. */
let pdfCss=null;
async function toDataURL(url){const r=await fetch(url,{mode:'cors'});if(!r.ok)throw 0;const b=await r.blob();return await new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(fr.result);fr.onerror=rej;fr.readAsDataURL(b)})}
async function pdfStyles(){if(pdfCss)return pdfCss;let css='';
 for(const sh of document.styleSheets){try{for(const r of sh.cssRules)css+=r.cssText+'\n'}catch(e){}}
 try{const fc=await (await fetch('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap')).text();
  const blocks=fc.split('@font-face').slice(1).filter(x=>/U\+0000-00FF/.test(x));let ff='';
  for(const b of blocks){const m=b.match(/url\((https:[^)]+)\)/);if(!m)continue;try{ff+='@font-face'+b.replace(m[1],await toDataURL(m[1]))}catch(e){}}
  css=ff+css}catch(e){}
 pdfCss=css;return css}
async function inlineImgs(root){await Promise.all([...root.querySelectorAll('img')].map(async im=>{const s=im.getAttribute('src')||'';if(!s||s.startsWith('data:'))return;try{im.setAttribute('src',await toDataURL(im.src))}catch(e){im.removeAttribute('src')}}))}
async function pageToJpeg(html,css,scale,W=1123,H=794){const tmp=document.createElement('div');tmp.innerHTML=html;await inlineImgs(tmp);
 const pg=tmp.firstElementChild;if(pg){pg.style.transform='none';pg.style.position='static'}
 const xhtml=new XMLSerializer().serializeToString(tmp);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject x="0" y="0" width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${W}px;height:${H}px;background:#fff"><style>${css.replace(/<\/style/gi,'')}</style>${xhtml}</div></foreignObject></svg>`;
 const img=new Image();img.decoding='sync';const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 await new Promise((res,rej)=>{img.onload=res;img.onerror=()=>rej({error:'render'});img.src=url});
 const cv=document.createElement('canvas');cv.width=W*scale;cv.height=H*scale;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(img,0,0,cv.width,cv.height);
 await new Promise(r=>setTimeout(r,30));
 return {w:cv.width,h:cv.height,pw:W>H?842:595,ph:W>H?595:842,b64:cv.toDataURL('image/jpeg',0.88).split(',')[1]}}
function jpegsToPdf(pages){const enc=new TextEncoder();const parts=[];let len=0;const offs=[];const push=x=>{const u=typeof x==='string'?enc.encode(x):x;parts.push(u);len+=u.length};
 const n=pages.length;const obj=(i,body)=>{offs[i]=len;push(`${i} 0 obj\n`);body();push('\nendobj\n')};
 push('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n');
 const kids=pages.map((_,i)=>`${3+i*3} 0 R`).join(' ');
 obj(1,()=>push('<< /Type /Catalog /Pages 2 0 R >>'));obj(2,()=>push(`<< /Type /Pages /Kids [${kids}] /Count ${n} >>`));
 pages.forEach((p,i)=>{const PW=p.pw||842,PH=p.ph||595;const pid=3+i*3,cid=pid+1,iid=pid+2;const bin=Uint8Array.from(atob(p.b64),c=>c.charCodeAt(0));const cs=`q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
  obj(pid,()=>push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 ${iid} 0 R >> >> /Contents ${cid} 0 R >>`));
  obj(cid,()=>{push(`<< /Length ${cs.length} >>\nstream\n`);push(cs);push('\nendstream')});
  obj(iid,()=>{push(`<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bin.length} >>\nstream\n`);push(bin);push('\nendstream')})});
 const xref=len;const total=3+n*3;let x=`xref\n0 ${total}\n0000000000 65535 f \n`;for(let i=1;i<total;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
 push(x+`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
 const out=new Uint8Array(len);let o=0;parts.forEach(u=>{out.set(u,o);o+=u.length});return out}
function u8ToB64(u){let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)}
async function buildReportPdf(pages,onProg){const css=await pdfStyles();const out=[];for(let i=0;i<pages.length;i++){onProg&&onProg(i+1,pages.length);out.push(await pageToJpeg(pages[i],css,2))}return jpegsToPdf(out)}
$('arSend').onclick=async()=>{arPending();const en=LANG==='en';if(!AR.emails.length){toast(en?'Add at least one email first':'Tambahkan minimal satu email dulu');$('arEmail').focus();return}
 if(MB.start>MB.end){toast(en?'The start date is after the end date':'Tanggal mulai lebih besar dari tanggal akhir');return}
 const pages=mbPages();if(!pages.length){toast(en?'The report is empty':'Report masih kosong');return}
 AR.busy=true;renderAR(en?'Preparing PDF…':'Menyiapkan PDF…');
 try{const pdf=await buildReportPdf(pages,(i,n)=>renderAR(en?`Preparing PDF… page ${i}/${n}`:`Menyiapkan PDF… halaman ${i}/${n}`));
  if(pdf.length>14e6)throw {error:'too_big'};
  renderAR(en?'Sending…':'Mengirim…');
  const title=MB.title||(MB.lang==='id'?'Report Bulanan':'Monthly Report');const fname=`${title} ${brand} ${MB.start} - ${MB.end}`.replace(/[\\/:*?"<>|]/g,'').slice(0,120)+'.pdf';
  const j=await arCall('send_pdf',{emails:AR.emails,title,brand,start:MB.start,end:MB.end,lang:MB.lang,note:$('arMsg').value.slice(0,600),filename:fname,pdf:u8ToB64(pdf)});
  AR.busy=false;AR.emails=j.emails||AR.emails;renderAR(en?`Sent to ${j.to.length} email(s). Check the inbox or spam folder.`:`Terkirim ke ${j.to.length} email. Cek inbox atau folder spam.`);toast(en?'Report sent':'Report terkirim')}
 catch(e){AR.busy=false;renderAR(e&&e.error==='render'?(en?'This browser could not turn the report into a PDF. Try Chrome, or use Download PDF and attach it manually.':'Browser ini belum bisa mengubah report jadi PDF. Coba pakai Chrome, atau Unduh PDF lalu lampirkan manual.'):e&&e.error==='too_big'?(en?'The PDF is too large to email. Remove some sections and try again.':'PDF terlalu besar untuk email. Kurangi bagian report lalu coba lagi.'):arErr(e))}};

/* mobile menu */
const navSet=o=>{document.body.classList.toggle('navopen',o);$('navBtn').setAttribute('aria-expanded',o?'true':'false')};
$('navBtn').onclick=()=>navSet(!document.body.classList.contains('navopen'));$('navBg').onclick=()=>navSet(false);
document.querySelector('.side').addEventListener('click',e=>{if(e.target.closest('button[data-v],a,#logout'))navSet(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('navopen'))navSet(false)});
const updMView=()=>{const b=document.querySelector('.side [data-v].on');$('mView').textContent=b?[...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim():''};
/* ---------- Kalender momen ---------- */
const MO_CAT={libur:['Libur & cuti bersama','Public holidays','#e70b4b'],hari:['Hari peringatan','Observances','#8b5cf6'],tujuan:['Negara tujuan','Destination countries','#0e9f8e'],kustom:['Momen tim','Team moments','#1445ce']};
const MO_BUILT=[['2026-12-18','Hari Pekerja Migran Internasional','hari','Peringatan PBB untuk pekerja migran. Momen pas untuk konten apresiasi PMI dan cerita sukses.'],['2026-12-22','Hari Ibu','hari'],['2026-12-25','Hari Raya Natal','libur'],['2026-12-31','Malam Tahun Baru','hari'],
 ['2027-01-01','Tahun Baru 2027 Masehi','libur'],['2027-01-05','Isra Mikraj Nabi Muhammad SAW','libur'],['2027-02-05','Cuti bersama Tahun Baru Imlek','libur'],['2027-02-06','Tahun Baru Imlek 2578 Kongzili','libur','Musim libur panjang di Taiwan dan Hong Kong.'],
 ['2027-02-08','Perkiraan awal Ramadan 1448 H','hari','Perkiraan. Tanggal resmi ditetapkan Kementerian Agama.'],['2027-02-14','Hari Valentine','hari'],['2027-03-08','Hari Suci Nyepi (Tahun Baru Saka 1949)','libur'],['2027-03-08','Hari Perempuan Internasional','hari'],
 ['2027-03-09','Cuti bersama Idulfitri','libur'],['2027-03-10','Idulfitri 1448 H (hari pertama)','libur','Tanggal pasti mengikuti keputusan Kementerian Agama.'],['2027-03-11','Idulfitri 1448 H (hari kedua)','libur'],['2027-03-12','Cuti bersama Idulfitri','libur'],['2027-03-15','Cuti bersama Idulfitri','libur'],
 ['2027-03-25','Cuti bersama Wafat Yesus Kristus','libur'],['2027-03-26','Wafat Yesus Kristus','libur'],['2027-03-28','Hari Paskah','libur'],['2027-04-21','Hari Kartini','hari'],['2027-04-29','Golden Week Jepang dimulai','tujuan','Rangkaian libur panjang di Jepang sampai 5 Mei.'],
 ['2027-05-01','Hari Buruh Internasional','libur'],['2027-05-02','Hari Pendidikan Nasional','hari'],['2027-05-06','Kenaikan Yesus Kristus','libur'],['2027-05-17','Iduladha 1448 H','libur','Tanggal pasti mengikuti keputusan Kementerian Agama.'],['2027-05-18','Cuti bersama Iduladha','libur'],['2027-05-19','Cuti bersama Waisak','libur'],
 ['2027-05-20','Hari Raya Waisak 2571 BE','libur'],['2027-05-20','Hari Kebangkitan Nasional','hari'],['2027-06-01','Hari Lahir Pancasila','libur'],['2027-06-06','Tahun Baru Islam 1449 H','libur'],['2027-08-15','Maulid Nabi Muhammad SAW','libur'],['2027-08-17','HUT Kemerdekaan RI ke-82','libur'],
 ['2027-10-28','Hari Sumpah Pemuda','hari'],['2027-11-10','Hari Pahlawan','hari'],['2027-11-25','Hari Guru Nasional','hari'],['2027-12-18','Hari Pekerja Migran Internasional','hari','Peringatan PBB untuk pekerja migran. Momen pas untuk konten apresiasi PMI dan cerita sukses.'],['2027-12-22','Hari Ibu','hari'],
 ['2027-12-24','Cuti bersama Natal','libur'],['2027-12-25','Hari Raya Natal','libur'],['2027-12-26','Isra Mikraj Nabi Muhammad SAW 1449 H','libur'],['2027-12-31','Malam Tahun Baru','hari']].map((m,i)=>({id:'b'+i,date:m[0],name:m[1],cat:m[2],note:m[3]||'',built:true}));
const moments=()=>{if(!Array.isArray(S.moments))S.moments=[];return S.moments};
let MO_ON=(()=>{try{return localStorage.getItem('planner-mo')!=='0'}catch(e){return true}})();
const moTr=(m,k='name')=>{const v=m[k]||'';return m.cat!=='kustom'&&LANG==='en'&&EN[v]||v};
const moAll=()=>[...MO_BUILT,...moments().map(m=>({...m,cat:'kustom'}))];
const moOn=s=>MO_ON?moAll().filter(m=>m.date===s):[];
const moChips=s=>moOn(s).slice(0,2).map(m=>`<div class="mo" data-mo="${esc(m.id)}" style="--c:${MO_CAT[m.cat][2]}" title="${esc(moTr(m))}" data-nt>${esc(moTr(m))}</div>`).join('');
function renderMoUp(){const box=$('moUp');if(!box)return;const L=moAll().filter(m=>m.date>=T&&m.date<=addD(45)).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,8);const en=LANG==='en';
 box.innerHTML=L.length?L.map(m=>{const d=Math.round((dOf(m.date)-dOf(T))/864e5);return `<button class="moi" data-mo="${esc(m.id)}"><span class="modot" style="background:${MO_CAT[m.cat][2]}"></span><span class="t"><strong data-nt>${esc(moTr(m))}</strong><small class="note" data-nt>${fmtD(m.date)} · ${d===0?(en?'today':'hari ini'):en?`in ${d} days`:`${d} hari lagi`}</small></span></button>`}).join(''):`<p class="note" style="margin:0">${en?'No moments in the next 45 days.':'Tidak ada momen dalam 45 hari ke depan.'}</p>`}
const modlg=$('modlg');let moCur=null;
function openMoment(id){const m=moAll().find(x=>x.id===id);if(!m)return;moCur=m;const en=LANG==='en';
 $('moT').textContent=moTr(m);$('moD').textContent=longD(m.date)+' · '+MO_CAT[m.cat][en?1:0];$('moN').textContent=moTr(m,'note')||'';$('moN').hidden=!m.note;$('moDel').hidden=!!m.built;openD(modlg)}
document.addEventListener('click',e=>{const m=e.target.closest('[data-mo]');if(!m||e.target.closest('dialog'))return;e.stopPropagation();e.preventDefault();openMoment(m.dataset.mo)},true);
$('moClose').onclick=()=>closeD(modlg);
$('moPost').onclick=()=>{const m=moCur;closeD(modlg);if(!m)return;openDlg(null,m.date);$('fTitle').value=(LANG==='en'?'Content: ':'Konten: ')+m.name;$('fSt').value='ide';$('fTitle').select()};
$('moIdea').onclick=()=>{const m=moCur;if(!m)return;ideas().push({id:uid('i'),title:(LANG==='en'?'Content for ':'Konten ')+m.name+' ('+fmtD(m.date)+')',url:'',note:m.note||'',pf:'ig',pil:'Edukasi',by:byName(),byId:me?me.id:'',at:new Date().toISOString(),used:''});save();closeD(modlg);toast(LANG==='en'?'Saved to the Idea Bank':'Disimpan ke Bank Ide')};
$('moDel').onclick=()=>{const m=moCur;if(!m||m.built||!confirm(LANG==='en'?'Delete this moment?':'Hapus momen ini?'))return;S.moments=moments().filter(x=>x.id!==m.id);save();closeD(modlg);render();toast(LANG==='en'?'Moment deleted':'Momen dihapus')};
const madlg=$('madlg');
$('moAdd').onclick=()=>{$('maDate').value=T;$('maName').value='';$('maNote').value='';openD(madlg);$('maName').focus()};$('maCancel').onclick=()=>closeD(madlg);
$('mafrm').onsubmit=e=>{e.preventDefault();const n=$('maName').value.trim().slice(0,80);const d=$('maDate').value;if(!n||!d)return;moments().push({id:uid('m'),date:d,name:n,note:$('maNote').value.trim().slice(0,300),by:byName()});save();closeD(madlg);MO_ON=true;$('moShow').checked=true;render();toast(LANG==='en'?'Moment added':'Momen ditambahkan')};
$('moShow').checked=MO_ON;$('moShow').onchange=e=>{MO_ON=e.target.checked;try{localStorage.setItem('planner-mo',MO_ON?'1':'0')}catch(x){}render()};

/* ---------- Link approval ---------- */
const apBadge=p=>p&&p.appr&&p.appr.s?`<span class="apb ${p.appr.s==='ok'?'ok':'rev'}" title="${esc((p.appr.by||'')+(p.appr.note?': '+p.appr.note:''))}">${p.appr.s==='ok'?'✓':'✎'}</span>`:'';
const apdlg=$('apdlg');
const apURL=t=>location.origin+'/approve.html#'+t;
async function apList(){const box=$('apList');if(!box||!WS)return;const en=LANG==='en';
 const {data,error}=await sb.from('approval_links').select('token,title,brand,start_date,end_date,expires_at,include_pub,created_at').eq('workspace_id',WS.id).eq('revoked',false).gt('expires_at',new Date().toISOString()).order('created_at',{ascending:false}).limit(20);
 if(error){box.innerHTML=`<p class="note">${en?'Could not load links.':'Gagal memuat link.'}</p>`;return}
 box.innerHTML=data.length?data.map(l=>`<div class="apl"><div><strong data-nt>${esc(l.title||l.brand)}</strong><small class="note" data-nt>${fmtD(l.start_date)} – ${fmtD(l.end_date)} · ${en?'until':'s/d'} ${fmtD(l.expires_at.slice(0,10))}</small></div><button type="button" class="btn ghost sm" data-apc="${esc(l.token)}">${en?'Copy':'Salin'}</button><button type="button" class="btn ghost sm" data-apr="${esc(l.token)}" style="color:var(--red)">${en?'Disable':'Nonaktifkan'}</button></div>`).join(''):`<p class="note" style="margin:0">${en?'No active links.':'Belum ada link aktif.'}</p>`}
function openAp(){$('apStart').value=T;$('apEnd').value=addD(7);$('apTitle').value='';$('apPub').checked=false;$('apDays').value='14';$('apOut').hidden=true;openD(apdlg);apList()}
document.querySelectorAll('[data-open-ap]').forEach(b=>b.onclick=openAp);$('apClose').onclick=()=>closeD(apdlg);
$('apfrm').onsubmit=async e=>{e.preventDefault();if(!WS)return;const s=$('apStart').value,en=$('apEnd').value;if(!s||!en||s>en){toast(LANG==='en'?'Check the dates':'Cek tanggalnya');return}
 const b=e.submitter;if(b)b.disabled=true;const {data:tok,error}=await sb.rpc('create_approval_link',{p_ws:WS.id,p_brand:brand,p_start:s,p_end:en,p_days:+$('apDays').value,p_title:$('apTitle').value.trim(),p_pub:$('apPub').checked});if(b)b.disabled=false;
 if(error&&/plan required/.test(error.message||'')){upsell(1,LANG==='en'?'Client approval links':'Link approval klien');return}
 if(error||!tok){toast(LANG==='en'?'Could not create the link':'Gagal membuat link');return}
 const url=apURL(tok);$('apUrl').value=url;$('apOut').hidden=false;const n=posts().filter(p=>p.date>=s&&p.date<=en&&p.st!=='ide'&&($('apPub').checked||p.st!=='pub')).length;
 $('apInfo').textContent=LANG==='en'?`${n} posts in this link`:`${n} konten di link ini`;
 const msg=(LANG==='en'?`Hi! Please review our content plan for ${fmtD(s)} – ${fmtD(en)}: `:`Halo! Mohon review rencana konten ${fmtD(s)} – ${fmtD(en)} di link ini: `)+url;$('apWa').href='https://wa.me/?text='+encodeURIComponent(msg);apList()};
$('apCopy').onclick=async()=>{try{await navigator.clipboard.writeText($('apUrl').value);toast(LANG==='en'?'Link copied':'Link tersalin')}catch(e){$('apUrl').select()}};
$('apList').onclick=async e=>{const c=e.target.closest('[data-apc]'),r=e.target.closest('[data-apr]');
 if(c){try{await navigator.clipboard.writeText(apURL(c.dataset.apc));toast(LANG==='en'?'Link copied':'Link tersalin')}catch(x){prompt('Link',apURL(c.dataset.apc))}}
 if(r){if(!confirm(LANG==='en'?'Disable this link? People who have it can no longer open it.':'Nonaktifkan link ini? Orang yang punya link tidak bisa membukanya lagi.'))return;await sb.from('approval_links').update({revoked:true}).eq('token',r.dataset.apr);apList()}};
function renderApprBox(p){const box=$('fAppr');if(!box)return;const a=p&&p.appr;const en=LANG==='en';if(!a||!a.s){box.hidden=true;box.innerHTML='';return}
 const d=new Date(a.at);box.hidden=false;box.className='appr '+(a.s==='ok'?'ok':'rev');
 box.innerHTML=`<div><strong>${a.s==='ok'?(en?'✓ Approved':'✓ Disetujui'):(en?'✎ Revision requested':'✎ Minta revisi')}</strong> <small class="note" data-nt>${esc(a.by||'')}${isNaN(d)?'':' · '+d.getDate()+' '+MONTHS[d.getMonth()].slice(0,3)+' '+pad(d.getHours())+':'+pad(d.getMinutes())}</small></div>${a.note?`<p data-nt>${esc(a.note)}</p>`:''}<button type="button" class="link" id="fApprClr">${en?'Clear status':'Hapus status'}</button>`}
document.addEventListener('click',e=>{if(!e.target.closest('#fApprClr'))return;const p=editId&&findPost(editId);if(!p)return;delete p.appr;save();renderApprBox(p);render();toast(LANG==='en'?'Approval status cleared':'Status approval dihapus')});

/* ---------- Performa per postingan ---------- */
VIEWS.push('performa');
const PFK={ig:['views','reach','likes','comments','shares','saves','follows'],tt:['views','likes','comments','shares','saves','follows']};
const pfKeys=pf=>PFK[pf]||['views','likes','comments','shares'];
const PFL={views:['Views','Views'],reach:['Jangkauan','Reach'],likes:['Likes','Likes'],comments:['Komentar','Comments'],shares:['Bagikan','Shares'],saves:['Simpan','Saves'],follows:['Follow','Follows']};
const PFST={};let PM={mode:'month',anchor:new Date(today.getFullYear(),today.getMonth(),1),pf:'all',acc:''},pfActive=null;
function postParse(text){const L=String(text||'').replace(/ /g,' ').split(/\r?\n/).map(l=>l.trim().replace(/^[^\d\s]{1,3}\s+(?=[A-Za-z]{3,})/,'')).filter(Boolean);const low=L.map(l=>l.toLowerCase());const R={};
 const set=(k,v)=>{if(v!=null&&isFinite(v)&&R[k]===undefined)R[k]=Math.abs(v)};
 const find=(re,k,not)=>{for(let i=0;i<L.length;i++){if(!re.test(low[i])||(not&&not.test(low[i])))continue;const m=low[i].match(re);const tail=L[i].slice(m.index+m[0].length);let n=igNums(tail).filter(x=>!/%/.test(x.raw));
  if(!n.length&&i+1<L.length)n=igNums(L[i+1]).filter(x=>!/%/.test(x.raw));if(n.length){set(k,n[0].v);return}}};
 find(/(accounts reached|akun yang dijangkau|\breach\b|jangkauan|^pemirsa\b|^viewers\b)/,'reach');
 find(/^(views|tayangan|plays|video views|post views|penayangan( video| postingan)?|diputar)\b/,'views',/content type|jenis konten|by|berdasarkan/);
 find(/^(likes|suka|disukai)\b/,'likes');find(/^(comments|komentar)\b/,'comments');find(/^(shares|dibagikan|bagikan|berbagi)\b/,'shares');
 find(/^(saves|disimpan|simpan|favorites|favorit)\b/,'saves');find(/^(follows|new followers|pengikut baru|mengikuti)\b/,'follows');
 if(R.follows===undefined){const pi=low.findIndex(l=>/^(profil|profile|aktivitas profil|profile activity)\b/.test(l));if(pi>=0)for(let i=pi+1;i<L.length;i++){if(/^(pengikut|followers|follows|ikuti)\b/.test(low[i])){const n=igNums(L[i].replace(/^\S+\s*/,'')).filter(x=>!/%/.test(x.raw));if(n.length){set('follows',n[0].v);break}}}}
 if(R.likes===undefined){for(const l of L){const t=l.replace(/[^\d.,KkMm+\s-]/g,' ').trim();const n=igNums(l);if(n.length>=4&&n.length<=5&&!/[a-z]{3,}/i.test(l.replace(/\d+(?:[.,]\d+)?\s?[KkMm]\b/g,''))){const v=n.map(x=>Math.abs(x.v));set('likes',v[0]);set('comments',v[1]);if(v.length===5){set('shares',v[3]);set('saves',v[4])}else{set('shares',v[2]);set('saves',v[3])}break}}}
 return R}
/* Screenshot Insights → Content (daftar banyak postingan): judul, tanggal, views */
function listParse(text){const out=[];String(text||'').split(/\r?\n/).forEach(l=>{l=l.replace(/ /g,' ').trim();
 const m=l.match(/^(.*?)\s+(\d{1,2}\/\d{1,2}|\d{1,2}\s?[dhw]|[il]d|[1-6]4|\d{1,2}\s?(?:hari|jam|mgg))\s+(\d[\d.,]*\s?(?:[KkMm]|rb|jt)?)\s*(?:views|tayangan)?$/i);if(!m)return;
 const v=igNum(m[3].replace(/\s/g,''));if(v==null||v<1)return;const title=m[1].replace(/\.{2,}|…/g,' ').replace(/^[^A-Za-z\[\d]*(?:\S{0,4}\s+){0,2}?(?=[A-Z\[])/,'').trim();
 let date=null;const dm=m[2].match(/^(\d{1,2})\/(\d{1,2})$/);const now=new Date(today);
 if(dm){let y=now.getFullYear();const d=new Date(y,+dm[2]-1,+dm[1]);if(d-now>2*864e5)d.setFullYear(y-1);date=iso(d)}
 else{const rm=m[2].replace(/^[il]d$/i,'1d').replace(/^([1-6])4$/,'$1d').match(/(\d+)\s?(d|h|w|hari|jam|mgg)/i);const n=+rm[1],u=rm[2].toLowerCase();const d=new Date(now);if(u==='d'||u==='hari')d.setDate(d.getDate()-n);else if(u==='w'||u==='mgg')d.setDate(d.getDate()-7*n);date=iso(d)}
 out.push({title,date,views:v,rel:!dm})});return out}
function listApply(rows){const en=LANG==='en';const words=t=>String(t||'').toLowerCase().replace(/[^a-z0-9à-ÿ ]/g,' ').split(/\s+/).filter(w=>w.length>=3);
 const P=posts().filter(p=>p.st==='pub'&&hasPf(p,'ig')&&(!PM.acc||accKey(p.acc)===PM.acc));let filled=0,had=0,miss=0;const used=new Set();
 rows.forEach(r=>{const near=P.filter(p=>!used.has(p.id)&&Math.abs((new Date(p.date)-new Date(r.date))/864e5)<=(r.rel?1:0));const W=words(r.title);
  const sc=near.map(p=>{const T=words(p.title+' '+(p.cap||'').slice(0,120));return {p,n:W.filter(w=>T.some(t=>t.startsWith(w)||w.startsWith(t))).length}}).sort((a,b)=>b.n-a.n);
  const best=sc[0]&&(sc[0].n>=1||(near.length===1&&!r.rel))?sc[0].p:null;if(!best){miss++;return}used.add(best.id);best.perf=best.perf||{};
  if(+best.perf.views>0){had++;return}best.perf.views=r.views;best.perfAt=new Date().toISOString();filled++});
 if(filled)save();renderPerf();toast(en?`${rows.length} posts read · ${filled} filled${had?` · ${had} already had numbers`:''}${miss?` · ${miss} not found in the planner`:''}`:`${rows.length} konten terbaca · ${filled} diisi${had?` · ${had} sudah ada angkanya`:''}${miss?` · ${miss} tidak ada di planner`:''}`)}
async function perfCsv(file){const en=LANG==='en';let t='';try{t=csvText(await file.arrayBuffer())}catch(x){toast(en?'Could not read the file':'Gagal membaca file');return}
 const R=csvRows(t).filter(r=>r.some(x=>x)&&!/^sep=/i.test(r[0]||''));const H=(R[0]||[]).map(h=>h.toLowerCase());
 const col=(...re)=>H.findIndex(h=>re.some(x=>x.test(h)));
 const C={url:col(/^permalink/,/^tautan/),time:col(/waktu penerbitan/,/publish time/),user:col(/nama pengguna/,/account username/),desc:col(/^deskripsi/,/^description/),
  views:col(/^tayangan/,/^views/),reach:col(/^jangkauan/,/^reach/),likes:col(/^suka/,/^likes/),comments:col(/^komentar$/,/^comments$/),shares:col(/dibagikan/,/^shares/),saves:col(/disimpan/,/^saves/),follows:col(/^mengikuti/,/^follows/)};
 if(C.url<0||C.views<0){toast(en?'This CSV has no per-post data. Export it from Insights → Content':'CSV ini bukan data per postingan. Export dari Insights → Content');return}
 const num=x=>{const v=csvNum(x);return v==null?undefined:Math.round(v)};
 const dates=s=>{const m=String(s||'').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})/);if(!m)return [];const d=new Date(Date.UTC(+m[3],m[1]-1,+m[2],+m[4],+m[5]));const f=x=>x.toISOString().slice(0,10);return [...new Set([f(d),f(new Date(d.getTime()+15*36e5))])]};
 const words=x=>String(x||'').toLowerCase().replace(/[^a-z0-9à-ÿ ]/g,' ').split(/\s+/).filter(w=>w.length>=4);
 const rows=R.slice(1).map(r=>({code:igCode(r[C.url]),url:r[C.url],user:C.user>=0?r[C.user]:'',ds:dates(C.time>=0?r[C.time]:''),desc:C.desc>=0?r[C.desc]:'',m:Object.fromEntries(['views','reach','likes','comments','shares','saves','follows'].filter(k=>C[k]>=0).map(k=>[k,num(r[C[k]])]).filter(x=>x[1]!==undefined))})).filter(r=>r.code);
 if(!rows.length){toast(en?'No posts found in the CSV':'Tidak ada postingan di CSV');return}
 const all=posts().filter(p=>hasPf(p,'ig'));const byCode=new Map();all.forEach(p=>{const c=igCode(p.url);if(c)byCode.set(c,p)});let filled=0,linked=0,miss=0;
 rows.forEach(r=>{let p=byCode.get(r.code);
  if(!p){const W=words(r.desc);const cand=all.filter(x=>!igCode(x.url)&&x.st==='pub'&&r.ds.includes(x.date)&&(!x.acc||!r.user||accKey(x.acc)===accKey('@'+r.user)));
   const sc=cand.map(x=>{const T=words(x.title+' '+(x.cap||''));return {x,n:W.filter(w=>T.includes(w)).length}}).sort((a,b)=>b.n-a.n);
   if(sc.length===1||(sc.length>1&&sc[0].n>sc[1].n))p=sc[0].x;if(p){p.url=r.url;byCode.set(r.code,p);linked++}}
  if(!p){miss++;return}const nx={...(p.perf||{}),...r.m};if(JSON.stringify(nx)!==JSON.stringify(p.perf||{})){p.perf=nx;p.perfAt=new Date().toISOString();filled++}});
 if(filled||linked)save();renderPerf();
 toast(en?`${rows.length} posts in CSV · ${filled} updated${linked?` · ${linked} links matched`:''}${miss?` · ${miss} not in the planner`:''}`:`${rows.length} postingan di CSV · ${filled} diperbarui${linked?` · ${linked} link dicocokkan`:''}${miss?` · ${miss} tidak ada di planner`:''}`)}
async function perfList(file){const en=LANG==='en';if(/\.csv$/i.test(file.name)||/csv/.test(file.type))return perfCsv(file);toast(en?'Reading the content list…':'Membaca daftar konten…');
 try{const w=await loadOCR();const {canvas}=await prepImage(file);const {data}=await w.recognize(canvas);const rows=listParse(data.text);if(!rows.length){toast(en?'No posts recognised in this screenshot':'Tidak ada konten yang terbaca dari screenshot ini');return}listApply(rows)}
 catch(e){toast(en?'Could not read the screenshot':'Gagal membaca screenshot')}}
const pfRange=()=>{if(PM.mode==='month'){const a=PM.anchor;const s=iso(a),e=iso(new Date(a.getFullYear(),a.getMonth()+1,0));return {s,e,label:MONTHS[a.getMonth()]+' '+a.getFullYear(),sub:fmtD(s)+' – '+fmtD(e)}}
 if(PM.mode==='90')return {s:addD(-90),e:T,label:LANG==='en'?'Last 90 days':'90 hari terakhir',sub:fmtD(addD(-90))+' – '+fmtD(T)};return {s:'0000',e:'9999',label:LANG==='en'?'All time':'Semua waktu',sub:''}};
const pfPosts=()=>{const r=pfRange();return posts().filter(p=>p.st==='pub'&&p.date>=r.s&&p.date<=r.e&&(PM.pf==='all'||hasPf(p,PM.pf))&&(!PM.acc||accKey(p.acc)===PM.acc)).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time))};
const erOf=p=>{const f=p.perf||{};const v=+f.views||0;if(!v)return null;return ((+f.likes||0)+(+f.comments||0)+(+f.shares||0)+(+f.saves||0))/v*100};
const fmtOf=p=>{if(p.fmt)return p.fmt==='reels'?'video':p.fmt==='poster'?'foto':'carousel';const F=p.files||[];return F.some(f=>/^video/.test(f.mime))?'video':F.length>1?'carousel':F.length?'foto':'none'};
const FMT_L={video:['Reels / video','Reels / video'],carousel:['Carousel','Carousel'],foto:['Poster / foto','Poster / image'],none:['Tanpa file','No file']};
const slotOf=t=>{const h=+String(t).slice(0,2);return h>=5&&h<11?0:h<15?1:h<18?2:h<22?3:4};
const SLOT_L=[['Pagi (05–10)','Morning (05–10)'],['Siang (11–14)','Midday (11–14)'],['Sore (15–17)','Afternoon (15–17)'],['Malam (18–21)','Evening (18–21)'],['Larut (22–04)','Late (22–04)']];
function pfAgg(L,keyFn,labels){const g=new Map();L.forEach(p=>{const k=keyFn(p);if(!g.has(k))g.set(k,{n:0,v:0});const o=g.get(k);o.n++;o.v+=+p.perf.views||0});
 return [...g.entries()].map(([k,o])=>({k,l:labels?labels(k):k,n:o.n,avg:o.v/o.n})).sort((a,b)=>b.avg-a.avg)}
function pfBars(id,rows){const box=$(id);if(!box)return;const mx=Math.max(1,...rows.map(r=>r.avg));const en=LANG==='en';
 box.innerHTML=rows.length?rows.map(r=>`<div><span data-nt>${esc(r.l)} <small class="note">(${r.n})</small></span><i style="width:${Math.max(2,r.avg/mx*100)}%;background:var(--blue)"></i><b data-nt>${nfmt(Math.round(r.avg))}</b></div>`).join(''):`<p class="note">${en?'No data yet.':'Belum ada data.'}</p>`}
function renderPerf(){{const el=$('pfAcc');const A=allAccs();const html=`<option value="">${LANG==='en'?'All accounts':'Semua akun'}</option>`+A.map(a=>`<option value="${esc(accKey(a))}">${esc(a)}</option>`).join('');if(el.dataset.h!==html){el.innerHTML=html;el.dataset.h=html}if(!A.some(a=>accKey(a)===PM.acc))PM.acc='';el.value=PM.acc;el.hidden=!A.length}const sec=$('v-performa');if(!sec||sec.hidden)return;const en=LANG==='en';const r=pfRange();
 document.querySelectorAll('#pfMode [data-pm]').forEach(b=>b.classList.toggle('on',b.dataset.pm===PM.mode));$('pfNav').hidden=PM.mode!=='month';$('pfLabel').textContent=r.label;$('pfSub').textContent=r.sub;
 $('pfPf').innerHTML=[['all',en?'All':'Semua'],...Object.keys(PF).map(k=>[k,PF[k][1]])].map(([k,l])=>`<button class="chip${PM.pf===k?' on':''}" data-pp="${k}">${l}</button>`).join('');
 const L=pfPosts(),D=L.filter(p=>p.perf&&+p.perf.views>0);
 const tv=D.reduce((a,p)=>a+(+p.perf.views||0),0),ers=D.map(erOf).filter(x=>x!=null),fol=D.reduce((a,p)=>a+(+p.perf.follows||0),0);
 $('pfKpis').innerHTML=[[en?'Posts published':'Konten terbit',nfmt(L.length)],[en?'With data':'Sudah ada data',`${D.length}/${L.length}`],['Total views',nfmt(tv)],[en?'Average views':'Rata-rata views',D.length?nfmt(Math.round(tv/D.length)):'–'],['Engagement rate',ers.length?(ers.reduce((a,b)=>a+b,0)/ers.length).toLocaleString(LOC(),{maximumFractionDigits:1})+'%':'–'],[en?'Follows from posts':'Follow dari konten',fol?'+'+nfmt(fol):'–']].map(k=>`<div class="kpi"><small>${k[0]}</small><b>${k[1]}</b></div>`).join('');
 $('pfCount').textContent=en?`${L.length-D.length} still without data`:`${L.length-D.length} belum ada datanya`;
 $('pfList').innerHTML=L.length?L.map(p=>{const f=(p.files||[])[0];const keys=pfKeys(p.pf);const has=p.perf&&+p.perf.views>0;const er=erOf(p);
  return `<div class="pfr${has?'':' empty'}${pfActive===p.id?' pfon':''}" data-pid="${esc(p.id)}" tabindex="0"><div class="pft"${f?` style="background-image:url('${esc(thumb(f))}')"`:''}>${pfBadges(p)}</div>
  <div class="pfm"><strong data-nt>${esc(p.title)}</strong>${apBadge(p)}<small class="note" data-nt>${fmtD(p.date)} · ${p.time} · ${esc(p.pil)}${er!=null?` · ER ${er.toLocaleString(LOC(),{maximumFractionDigits:1})}%`:''}</small>
   <div class="pfu"><input data-url value="${esc(p.url||'')}" placeholder="${en?'Paste the post link':'Tempel link postingan'}" aria-label="${en?'Post link':'Link postingan'}" inputmode="url">${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="btn ghost sm">${en?'Open':'Buka'} ↗</a>`:''}</div></div>
  <div class="pfn">${keys.map(k=>`<label><span>${PFL[k][en?1:0]}</span><input data-pk="${k}" inputmode="numeric" value="${p.perf&&p.perf[k]!=null?esc((+p.perf[k]).toLocaleString(LOC())):''}"></label>`).join('')}</div>
  <div class="pfd" data-drop title="${en?'Drop a screenshot here':'Tarik screenshot ke sini'}"><span class="pfst" data-nt>${esc(PFST[p.id]||(p.perfShot?(en?'Screenshot saved · drop again to update':'Screenshot tersimpan · tarik lagi untuk memperbarui'):(matchMedia('(pointer:coarse)').matches?(en?'Tap to pick an insights screenshot':'Ketuk untuk pilih screenshot insight'):(en?'Drop an insights screenshot here, click, or paste (Ctrl/Cmd+V)':'Tarik screenshot insight ke sini, klik, atau tempel (Ctrl/Cmd+V)'))))}</span>${p.perfShot?`<a href="https://drive.google.com/file/d/${esc(encodeURIComponent(p.perfShot))}/view" target="_blank" rel="noopener" class="link">${en?'View screenshot':'Lihat screenshot'}</a>`:''}</div></div>`}).join('')
  :`<p class="note">${en?'No published posts in this period. Posts appear here once their status is “Published”.':'Belum ada konten terbit di periode ini. Konten muncul di sini setelah statusnya "Dipublikasikan".'}</p>`;
 const dayRows=pfAgg(D,p=>(dOf(p.date).getDay()+6)%7,k=>DAYS[(k+1)%7]);pfBars('pfDay',dayRows);
 const slotRows=pfAgg(D,p=>slotOf(p.time),k=>SLOT_L[k][en?1:0]);pfBars('pfHour',slotRows);
 const pilRows=pfAgg(D,p=>p.pil,k=>en?EN[k]||k:k);pfBars('pfPil',pilRows);const fmtRows=pfAgg(D,fmtOf,k=>FMT_L[k][en?1:0]);pfBars('pfFmt',fmtRows);
 const top=D.slice().sort((a,b)=>b.perf.views-a.perf.views).slice(0,5);
 $('pfTop').innerHTML=top.length?`<table class="stack"><thead><tr><th>${en?'Post':'Konten'}</th><th>${en?'Date':'Tanggal'}</th><th>Views</th><th>Likes</th><th>ER</th></tr></thead><tbody>${top.map(p=>`<tr><td data-l="${en?'Post':'Konten'}">${pfBadges(p)} <strong data-nt>${esc(p.title)}</strong></td><td data-l="${en?'Date':'Tanggal'}">${fmtD(p.date)} · ${p.time}</td><td data-l="Views">${nfmt(p.perf.views)}</td><td data-l="Likes">${p.perf.likes!=null?nfmt(p.perf.likes):'–'}</td><td data-l="ER">${erOf(p)!=null?erOf(p).toLocaleString(LOC(),{maximumFractionDigits:1})+'%':'–'}</td></tr>`).join('')}</tbody></table>`:'';
 const pick=rows=>rows.filter(r=>r.n>=2)[0]||null;const bd=pick(dayRows),bs=pick(slotRows),bp=pick(pilRows),bf=pick(fmtRows);
 $('pfInsight').textContent=D.length<3?(en?'Fill in data for at least 3 posts to see the analysis.':'Isi data minimal 3 konten untuk melihat analisis.'):
  [bd&&(en?`Best day: ${bd.l} (avg ${nfmt(Math.round(bd.avg))} views).`:`Hari terbaik: ${bd.l} (rata-rata ${nfmt(Math.round(bd.avg))} views).`),bs&&(en?`Best time: ${bs.l}.`:`Jam terbaik: ${bs.l}.`),bp&&(en?`Most effective pillar: ${bp.l}.`:`Pilar paling efektif: ${bp.l}.`),bf&&(en?`Best format: ${bf.l}.`:`Format terbaik: ${bf.l}.`)].filter(Boolean).join(' ')||(en?'Not enough posts per group yet (need at least 2 each).':'Belum cukup konten per kelompok (minimal 2 per kelompok).')}
$('pfMode').onclick=e=>{const b=e.target.closest('[data-pm]');if(!b)return;PM.mode=b.dataset.pm;renderPerf()};
$('pfAcc').onchange=e=>{PM.acc=e.target.value;renderPerf()};
$('mbAcc').onchange=e=>{mbSetDirty();MB.acc=e.target.value;MB.ig='auto';MB.tt='auto';MB.st='auto';renderMB()};
$('igAccF').onchange=()=>igList();
$('pfPf').onclick=e=>{const b=e.target.closest('[data-pp]');if(!b)return;PM.pf=b.dataset.pp;renderPerf()};
$('pfPrev').onclick=()=>{PM.anchor=new Date(PM.anchor.getFullYear(),PM.anchor.getMonth()-1,1);renderPerf()};$('pfNext').onclick=()=>{PM.anchor=new Date(PM.anchor.getFullYear(),PM.anchor.getMonth()+1,1);renderPerf()};
let pfT=null;const pfSave=()=>{clearTimeout(pfT);pfT=setTimeout(()=>save(),600)};
$('pfList').addEventListener('change',e=>{const row=e.target.closest('[data-pid]');if(!row)return;const p=findPost(row.dataset.pid);if(!p)return;
 if(e.target.matches('[data-url]')){let u=e.target.value.trim();if(u&&!/^https?:\/\//i.test(u))u='https://'+u;if(u&&!/^https?:\/\/[^\s]+\.[^\s]+/i.test(u)){toast(LANG==='en'?'Invalid link':'Link tidak valid');return}p.url=u.slice(0,400);save();renderPerf();return}
 if(e.target.matches('[data-pk]')){const k=e.target.dataset.pk;const v=igNum(e.target.value.replace(/\s/g,''));p.perf=p.perf||{};if(e.target.value.trim()==='')delete p.perf[k];else if(v!=null)p.perf[k]=Math.abs(v);p.perfAt=new Date().toISOString();pfSave();renderPerf()}});
$('pfList').addEventListener('focusin',e=>{const row=e.target.closest('[data-pid]');if(row&&pfActive!==row.dataset.pid){pfActive=row.dataset.pid;document.querySelectorAll('.pfr.pfon').forEach(x=>x.classList.remove('pfon'));row.classList.add('pfon')}});
$('pfList').addEventListener('click',e=>{const row=e.target.closest('[data-pid]');if(!row)return;pfActive=row.dataset.pid;document.querySelectorAll('.pfr.pfon').forEach(x=>x.classList.remove('pfon'));row.classList.add('pfon');
 if(e.target.closest('[data-drop]')&&!e.target.closest('a')){const inp=$('pfFile');inp.dataset.pid=row.dataset.pid;inp.click()}});
$('pfList').addEventListener('dragover',e=>{const d=e.target.closest('[data-pid]');if(!d)return;e.preventDefault();document.querySelectorAll('.pfr.over').forEach(x=>x.classList.remove('over'));d.classList.add('over')});
$('pfList').addEventListener('dragleave',e=>{const d=e.target.closest('[data-pid]');if(d&&!d.contains(e.relatedTarget))d.classList.remove('over')});
$('pfList').addEventListener('drop',e=>{const d=e.target.closest('[data-pid]');if(!d)return;e.preventDefault();d.classList.remove('over');const f=[...(e.dataTransfer.files||[])].find(x=>/^image\//.test(x.type));if(f)perfShot(d.dataset.pid,f);else toast(LANG==='en'?'Drop an image file':'Tarik file gambar')});
$('pfFile').onchange=e=>{const f=e.target.files[0];const pid=e.target.dataset.pid;e.target.value='';if(f&&pid)perfShot(pid,f)};
document.addEventListener('paste',e=>{if(view!=='performa'||anyOpen())return;const it=[...(e.clipboardData&&e.clipboardData.items||[])].find(i=>/^image\//.test(i.type));if(!it)return;e.preventDefault();if(pfActive)perfShot(pfActive,it.getAsFile());else perfList(it.getAsFile())});
$('pfListFile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)perfList(f)};
{const z=$('pfListDrop');['dragenter','dragover'].forEach(ev=>z.addEventListener(ev,e=>{e.preventDefault();z.classList.add('over')}));['dragleave','drop'].forEach(ev=>z.addEventListener(ev,()=>z.classList.remove('over')));z.addEventListener('drop',e=>{e.preventDefault();const f=[...(e.dataTransfer.files||[])].find(x=>/^image\//.test(x.type));if(f)perfList(f)})}
async function perfShot(pid,file){const p=findPost(pid);if(!p)return;const en=LANG==='en';PFST[pid]=en?'Reading numbers…':'Membaca angka…';renderPerf();
 try{const w=await loadOCR();const {canvas}=await prepImage(file);const {data}=await w.recognize(canvas);{const rows=listParse(data.text);if(rows.length>=3){delete PFST[pid];listApply(rows);return}}const R=postParse(data.text);const keys=pfKeys(p.pf);let n=0;p.perf=p.perf||{};
  keys.forEach(k=>{if(R[k]!=null){p.perf[k]=R[k];n++}});p.perfAt=new Date().toISOString();PFST[pid]=n?(en?`${n} numbers read · check them`:`${n} angka terbaca · cek lagi`):(en?'No numbers recognised, fill in manually':'Tidak ada angka terbaca, isi manual')}
 catch(err){PFST[pid]=en?'Could not read automatically, fill in manually':'Gagal dibaca otomatis, isi manual'}
 save();renderPerf();
 if(gLinked){try{const {f}=await uploadFile(file,()=>{});p.perfShot=f.id;save();renderPerf()}catch(x){}}
 setTimeout(()=>{delete PFST[pid];if(view==='performa')renderPerf()},8000)}

function mbPerf(){const r=ctx(),id=r.lang==='id',col=kit().color||'#b3231f';const D=pubIn(MB.start,MB.end).filter(p=>p.perf&&+p.perf.views>0);if(!D.length)return '';
 const DN=id?['Sen','Sel','Rab','Kam','Jum','Sab','Min']:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];const SL=SLOT_L.map(x=>x[id?0:1]);
 const tv=D.reduce((a,p)=>a+(+p.perf.views||0),0),ers=D.map(erOf).filter(x=>x!=null),er=ers.length?ers.reduce((a,b)=>a+b,0)/ers.length:null;
 const agg=(fn,lab)=>pfAgg(D,fn,lab);const best=rows=>rows.filter(x=>x.n>=2)[0]||rows[0];
 const bd=best(agg(p=>(dOf(p.date).getDay()+6)%7,k=>DN[k])),bs=best(agg(p=>slotOf(p.time),k=>SL[k])),bp=best(agg(p=>p.pil,k=>id?k:(EN[k]||k))),bf=best(agg(fmtOf,k=>FMT_L[k][id?0:1]));
 const top=D.slice().sort((a,b)=>b.perf.views-a.perf.views).slice(0,8);
 const K=[[id?'Konten dengan data':'Posts with data',rN(r,D.length)],['Total views',rC(r,tv)],[id?'Rata-rata views':'Average views',rC(r,Math.round(tv/D.length))],['Engagement rate',er!=null?rPct(r,er):'–']];
 const ins=[bd&&[id?'Hari terbaik':'Best day',bd.l],bs&&[id?'Jam terbaik':'Best time',bs.l],bp&&[id?'Pilar terbaik':'Best pillar',bp.l],bf&&[id?'Format terbaik':'Best format',bf.l]].filter(Boolean);
 return `<div class="rp-page" data-nt>${rpHead(r,id?'Performa konten':'Content performance')}<div class="mb-body"><div class="mb-ks" style="grid-template-columns:repeat(4,1fr)">${K.map(k=>`<div class="mb-k"><small>${k[0]}</small><b>${k[1]}</b></div>`).join('')}</div>
 <div class="mb-two mb-pf"><div><h3>${id?'Konten teratas':'Top posts'}</h3><table class="mb-t mb-tf"><colgroup><col><col style="width:118px"><col style="width:86px"><col style="width:58px"></colgroup><thead><tr><th>${id?'Konten':'Post'}</th><th>${id?'Tanggal':'Date'}</th><th class="n">Views</th><th class="n">ER</th></tr></thead><tbody>${top.map(p=>`<tr><td title="${esc(p.title)}"><span class="mb-pfn">${pfsOf(p).map(k=>PF[k][1]).join('/')}</span>${esc(String(p.title||'').replace(/^[^A-Za-z0-9À-ÿ]+/,''))}</td><td>${rD(r,p.date)}${p.time?' · '+p.time:''}</td><td class="n">${rN(r,p.perf.views)}</td><td class="n">${erOf(p)!=null?rPct(r,erOf(p)):'–'}</td></tr>`).join('')}</tbody></table></div>
 <div><h3>${id?'Yang paling berhasil':'What worked best'}</h3>${ins.map(([a,b])=>`<div class="rp-row"><span>${a}</span><b style="color:${col}">${esc(b)}</b></div>`).join('')}<p class="mb-avg" style="margin-top:8px">${id?'Berdasarkan rata-rata views per konten pada periode ini.':'Based on average views per post in this period.'}</p>${(()=>{const ff=agg(fmtOf,k=>FMT_L[k][id?0:1]);const dd=agg(p=>(dOf(p.date).getDay()+6)%7,k=>DN[k]);const B=(t,L)=>L.length>1?`<h3 style="margin-top:14px">${t}</h3>${chBars(L.slice(0,5).map(x=>({l:x.l+' ('+x.n+')',v:Math.round(x.avg)})),col,v=>rC(r,v))}`:'';return B(id?'Rata-rata views per format':'Average views by format',ff)+B(id?'Rata-rata views per hari':'Average views by day',dd)})()}</div></div></div>${rpFoot()}</div>`}
/* ---------- Poster dari template Canva ---------- */
VIEWS.push('poster');
const FN_CV=(CFG.SUPABASE_URL||'').replace(/\/$/,'')+'/functions/v1/canva';
let CV={ws:null,linked:null,name:'',tpls:null,tpl:null,fields:[],busy:false,res:null,err:''};
async function cvRaw(action,extra){if(!sb||!WS)throw {error:'not_ready'};const {data:{session}}=await sb.auth.getSession();if(!session)throw {error:'unauthorized'};
 let r;try{r=await fetch(FN_CV,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token,apikey:CFG.SUPABASE_ANON_KEY},body:JSON.stringify({action,ws:WS.id,...(extra||{})})})}catch(e){throw {error:'server_unreachable'}}
 return r}
async function cvCall(action,extra){const r=await cvRaw(action,extra);const j=await r.json().catch(()=>({}));if(!r.ok)throw {error:j.error||'http',status:r.status,detail:j.detail||''};return j}
function cvErr(e){const en=LANG==='en',c=e&&e.error;
 const M={not_configured:en?'The Canva connection is not set up yet. The admin needs to add CANVA_CLIENT_ID and CANVA_CLIENT_SECRET in Supabase.':'Integrasi Canva belum disiapkan. Admin perlu mengisi CANVA_CLIENT_ID dan CANVA_CLIENT_SECRET di Supabase.',
  not_linked:en?'Canva is not connected to this workspace yet.':'Canva belum terhubung ke workspace ini.',revoked:en?'Canva access was removed. Connect Canva again.':'Akses Canva sudah dicabut. Hubungkan Canva lagi.',
  forbidden:en?'Canva refused: this Canva account needs Canva Pro, Teams or Enterprise for brand templates and autofill.':'Canva menolak: akun Canva ini perlu Canva Pro, Teams, atau Enterprise untuk Brand Template dan Autofill.',
  rate_limited:en?'Too many requests to Canva. Wait a minute and try again.':'Terlalu banyak permintaan ke Canva. Tunggu sebentar lalu coba lagi.',timeout:en?'Canva is taking too long. Try again.':'Canva terlalu lama merespons. Coba lagi.',
  image_too_big:en?'The image is too big (max about 10 MB).':'Gambarnya terlalu besar (maks. sekitar 10 MB).',server_unreachable:en?'Could not reach the server. Check your internet connection.':'Server tidak terjangkau. Cek koneksi internet.',
  expired:en?'The PNG link has expired. Click "Export PNG again".':'Link PNG sudah kedaluwarsa. Klik "Ekspor ulang PNG".'};
 return (M[c]||(en?'Canva could not finish this. ':'Canva gagal memproses. '))+(M[c]?'':(e&&e.detail?' ('+e.detail+')':''))}
const cvLabel=n=>String(n).replace(/[_-]+/g,' ').toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
const cvLong=n=>/syarat|requirement|posisi|position|fasilitas|benefit|offer|include|list|daftar|job|lowongan|detail|desc|keterangan|tugas/i.test(n);
const cvKey=()=>'cv-'+(WS?WS.id:'')+'-'+(CV.tpl?CV.tpl.id:'');
function cvSaved(){try{return JSON.parse(localStorage.getItem(cvKey())||'{}')}catch(e){return {}}}
function cvRemember(){const o={};document.querySelectorAll('#cvFields [data-cvf]').forEach(el=>{if(el.type!=='file')o[el.dataset.cvf]=el.value});try{localStorage.setItem(cvKey(),JSON.stringify(o))}catch(e){}}
async function renderPoster(force){const en=LANG==='en';if(!WS)return;
 if(CV.ws!==WS.id){CV={ws:WS.id,linked:null,name:'',tpls:null,tpl:null,fields:[],busy:false,res:null,err:''}}
 const box=$('cvConn');
 if(CV.linked===null||force){box.innerHTML=`<p class="note" style="margin:0">${en?'Checking the Canva connection…':'Mengecek sambungan Canva…'}</p>`;
  try{const s=await cvCall('status');CV.linked=!!s.linked;CV.name=s.name||'';CV.err=''}catch(e){CV.linked=false;CV.err=cvErr(e)}}
 box.innerHTML=CV.linked?`<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span class="tag" style="background:#16a34a22;color:#16a34a">✓ ${en?'Canva connected':'Canva terhubung'}</span><span class="note" data-nt>${CV.name?(en?'by ':'oleh ')+esc(CV.name):''}</span><button class="btn ghost sm" id="cvReload">${en?'Refresh templates':'Muat ulang template'}</button><button class="btn ghost sm sp" id="cvOff" style="color:var(--red)">${en?'Disconnect':'Putuskan'}</button></div>`
  :`<div style="display:grid;gap:10px"><p style="margin:0">${en?'Connect one Canva account (Pro, Teams or Enterprise) to this workspace. Everyone in the workspace can then make posters from its brand templates.':'Hubungkan satu akun Canva (Pro, Teams, atau Enterprise) ke workspace ini. Setelah itu semua anggota workspace bisa membuat poster dari Brand Template-nya.'}</p>${CV.err?`<p class="lmsg err" style="margin:0">${esc(CV.err)}</p>`:''}<button class="btn" id="cvOn" style="justify-self:start">${en?'Connect Canva':'Hubungkan Canva'}</button></div>`;
 $('cvMain').hidden=!CV.linked;if(!CV.linked)return;
 if(!CV.tpls||force){$('cvTpls').innerHTML=`<p class="note">${en?'Loading templates…':'Memuat template…'}</p>`;try{CV.tpls=(await cvCall('templates')).items||[]}catch(e){CV.tpls=null;$('cvTpls').innerHTML=`<p class="lmsg err">${esc(cvErr(e))}</p>`;if(e.error==='revoked'||e.error==='not_linked'){CV.linked=false;renderPoster()}return}}
 renderCvTpls();renderCvForm();renderCvRes();rkLoad()}
/* ---------- Link recruiter: kit poster Canva yang cuma ganti nomor & email ---------- */
let RK={ws:null,list:null,ed:null,busy:false,fields:{},codes:null,cf:''};
const RK_PH=/nomor|phone|telp|tel\b|hp\b|wa\b|whats|kontak|contact|^no\b|mobile|ponsel/i,RK_EM=/e-?mail|surel/i;
const rkLink=k=>location.origin+'/rekrut.html#'+k.token;
const rkToken=()=>{const a=new Uint8Array(24);crypto.getRandomValues(a);return btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
async function rkLoad(force){if(!sb||!WS||!$('rkBox'))return;if(RK.ws!==WS.id){RK={ws:WS.id,list:null,ed:null,busy:false,fields:{}}}
 if(RK.list===null||force){const {data,error}=await sb.from('recruiter_kits').select('*').eq('workspace_id',WS.id).order('created_at',{ascending:false});RK.list=error?[]:(data||[]);if(error)RK.err=error.message;if(WS.role==='owner'){const c=await sb.from('recruiter_codes').select('*').eq('workspace_id',WS.id).order('created_at',{ascending:false}).limit(500);RK.codes=c.error?[]:(c.data||[])}else RK.codes=null}
 rkRender()}
function rkPool(){return [...(S.cvd||[]).map(x=>({id:x.id,title:x.title||'',thumb:x.thumb||'',kind:'design'})),...(CV.tpls||[]).map(x=>({id:x.id,title:x.title||'',thumb:x.thumb||'',kind:'brand'}))]}
async function rkFields(it){const k=it.kind+':'+it.id;if(RK.fields[k])return RK.fields[k];try{const r=await cvCall('dataset',{id:it.id,kind:it.kind});RK.fields[k]=(r.fields||[]).filter(f=>f.type==='text').map(f=>f.name)}catch(e){RK.fields[k]={err:cvErr(e)}}return RK.fields[k]}
function rkShrink(src){return new Promise(res=>{if(!src)return res('');const im=new Image();im.onload=()=>{const k=Math.min(1,256/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);let u=c.toDataURL('image/png');if(u.length>300000)u=c.toDataURL('image/jpeg',.85);res(u.length<=350000?u:'')};im.onerror=()=>res('');im.src=src})}
const rkFmt=c=>String(c).replace(/^(.{4})(.+)$/,'$1-$2');
const rkCode=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',a=new Uint8Array(8);crypto.getRandomValues(a);return [...a].map(x=>A[x%A.length]).join('')};
const rkSt=c=>c.revoked?'off':c.used_at?'used':'new';
function rkCodesHTML(){const en=LANG==='en';const L=RK.list||[];
 if(RK.codes===null)return `<h3 style="margin:22px 0 6px">${en?'Access codes':'Kode akses'}</h3><p class="note">${en?'Recruiters need an access code before they can make posters. Only the workspace owner can create codes.':'Recruiter wajib memasukkan kode akses sebelum bisa membuat poster. Hanya pemilik workspace yang bisa membuat kode.'}</p>`;
 const C=RK.codes||[];const f=RK.cf;const V=C.filter(c=>!f||rkSt(c)===f);const kn=id=>{const k=L.find(x=>x.id===id);return k?k.name:(en?'(deleted link)':'(link terhapus)')};
 const cnt=k=>C.filter(c=>rkSt(c)===k).length;const dt=d=>d?new Date(d).toLocaleString(en?'en-GB':'id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';
 return `<h3 style="margin:22px 0 6px">${en?'Access codes':'Kode akses'}</h3><p class="note" style="margin-top:0">${en?'Recruiters must enter a valid code before making posters. One code = one phone & email; after it is used it can only re-make posters for that same data.':'Recruiter wajib memasukkan kode yang valid sebelum membuat poster. Satu kode = satu nomor & email; setelah dipakai, kode hanya bisa membuat ulang poster untuk data yang sama.'}</p>
 <div class="rkgen"><label>${en?'How many':'Jumlah'}<input id="rkcN" type="number" min="1" max="50" value="1"></label><label>${en?'Label (e.g. recruiter name)':'Label (mis. nama recruiter)'}<input id="rkcL" maxlength="80" placeholder="${en?'optional':'opsional'}" data-nt></label><label>${en?'Valid for':'Berlaku untuk'}<select id="rkcK" data-nt><option value="">${en?'All links':'Semua link'}</option>${L.map(k=>`<option value="${esc(k.id)}">${esc(k.name)}</option>`).join('')}</select></label><button class="btn sm" type="button" id="rkcGo">${en?'Create code':'Buat kode'}</button></div>
 ${C.length?`<div class="chips" style="margin:10px 0">${[['',en?'All':'Semua',C.length],['new',en?'Unused':'Belum dipakai',cnt('new')],['used',en?'Used':'Sudah dipakai',cnt('used')],['off',en?'Revoked':'Dicabut',cnt('off')]].map(([k,l,n])=>`<button type="button" class="chip${f===k?' on':''}" data-rkcf="${k}">${l} (${n})</button>`).join('')}<span class="sp"></span>${cnt('new')?`<button type="button" class="btn ghost sm" id="rkcCopy">${en?'Copy unused codes':'Salin kode yang belum dipakai'}</button>`:''}</div>
 <div class="scroll"><table class="rkct"><thead><tr><th>${en?'Code':'Kode'}</th><th>Label</th><th>${en?'Link':'Link'}</th><th>Status</th><th>${en?'Used by':'Dipakai oleh'}</th><th>Poster</th><th></th></tr></thead><tbody>${V.map(c=>{const st=rkSt(c);return `<tr class="${st}"><td><code>${esc(rkFmt(c.code))}</code></td><td data-nt>${esc(c.label||'–')}</td><td data-nt>${c.kit_id?esc(kn(c.kit_id)):(en?'All':'Semua')}</td><td><span class="rkb ${st}">${st==='new'?(en?'Unused':'Belum dipakai'):st==='used'?(en?'Used':'Sudah dipakai'):(en?'Revoked':'Dicabut')}</span>${c.used_at?`<br><small class="note">${dt(c.used_at)}</small>`:''}</td><td data-nt>${c.used_at?`${esc(c.used_phone||'')}${c.used_name?` (${esc(c.used_name)})`:''}<br><small class="note">${esc(c.used_email||'')}</small>`:'–'}</td><td>${c.used_count||0}${c.last_at?`<br><small class="note">${dt(c.last_at)}</small>`:''}</td><td style="white-space:nowrap"><button class="btn ghost sm" data-rkccp="${esc(c.code)}">${en?'Copy':'Salin'}</button> <button class="btn ghost sm" data-rkcrv="${esc(c.id)}">${c.revoked?(en?'Activate':'Aktifkan'):(en?'Revoke':'Cabut')}</button> <button class="btn ghost sm" data-rkcdel="${esc(c.id)}" style="color:var(--red)">×</button></td></tr>`}).join('')||`<tr><td colspan="7" class="empty">${en?'No codes.':'Tidak ada kode.'}</td></tr>`}</tbody></table></div>`:`<p class="note">${en?'No codes yet.':'Belum ada kode.'}</p>`}`}
function rkRender(){const box=$('rkBox');if(!box)return;const en=LANG==='en';const L=RK.list||[];
 if(!RK.ed){box.innerHTML=`<div class="mhead" style="align-items:center;margin-bottom:8px"><h3 style="margin:0">${en?'Recruiter links':'Link recruiter'}</h3><span class="sp"></span><button class="btn sm" type="button" id="rkNew">${en?'+ New link':'+ Link baru'}</button></div>
  <p class="note" style="margin-top:0">${en?'Pick several Canva posters that have a phone and an email field. Recruiters open the link without logging in, type their phone & email, and download every poster at once.':'Pilih beberapa poster Canva yang punya kolom nomor dan email. Recruiter cukup buka link tanpa login, isi nomor & email, lalu unduh semua posternya sekaligus.'}</p>
  ${RK.list===null?`<p class="note">${en?'Loading…':'Memuat…'}</p>`:L.length?`<div class="rklist">${L.map(k=>`<div class="rkrow${k.active?'':' off'}"><div class="rkinfo"><b data-nt>${esc(k.name||'(tanpa nama)')}</b><small class="note">${(k.items||[]).length} poster · ${k.active?(en?'active':'aktif'):(en?'off':'nonaktif')}</small><input class="rkurl" readonly value="${esc(rkLink(k))}" data-nt></div><div class="rkact"><button class="btn ghost sm" data-rkcopy="${esc(k.id)}">${en?'Copy link':'Salin link'}</button><a class="btn ghost sm" href="${esc(rkLink(k))}" target="_blank" rel="noopener">${en?'Open':'Buka'} ↗</a><button class="btn ghost sm" data-rked="${esc(k.id)}">${en?'Edit':'Ubah'}</button></div></div>`).join('')}</div>`:`<p class="note">${en?'No recruiter link yet.':'Belum ada link recruiter.'}</p>`}${rkCodesHTML()}`;return}
 const e=RK.ed,pool=rkPool();const sel=new Map((e.items||[]).map(x=>[x.id,x]));
 box.innerHTML=`<div class="mhead" style="align-items:center;margin-bottom:8px"><h3 style="margin:0">${e.id?(en?'Edit recruiter link':'Ubah link recruiter'):(en?'New recruiter link':'Link recruiter baru')}</h3><span class="sp"></span><button class="btn ghost sm" type="button" id="rkBack">${en?'Back':'Kembali'}</button></div>
 <div class="rkbrand"><input type="file" id="rkLogo" accept="image/*" hidden><div class="rklogo">${e.brand_logo?`<img src="${esc(e.brand_logo)}" alt="">`:'<span>Logo</span>'}</div><div class="lform" style="flex:1;margin:0"><label>${en?'Company name (page header)':'Nama perusahaan (header halaman recruiter)'}<input id="rkBn" maxlength="120" value="${esc(e.brand_name||'')}" placeholder="${en?'e.g. Elite International Recruitment':'mis. Elite International Recruitment'}" data-nt></label>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn ghost sm" id="rkLogoBtn">${en?'Change logo':'Ganti logo'}</button>${kit().logo?`<button type="button" class="btn ghost sm" id="rkLogoKit">${en?'Use brand logo':'Pakai logo brand'}</button>`:''}${e.brand_logo?`<button type="button" class="btn ghost sm" id="rkLogoDel">${en?'Remove':'Hapus logo'}</button>`:''}</div></div></div>
 <div class="lform"><label>${en?'Name (shown to recruiters)':'Nama (tampil di halaman recruiter)'}<input id="rkName" maxlength="120" value="${esc(e.name||'')}" placeholder="${en?'e.g. Hospitality Europe – December':'mis. Hospitality Eropa – Desember'}" data-nt></label>
 <div class="igrow"><label>${en?'Phone format example':'Contoh format nomor'}<input id="rkPh" maxlength="90" value="${esc((e.phone_example||'')+(e.name_example?` (${e.name_example})`:''))}" placeholder="+62 812-8792-3764 (Mr. Fikar)" data-nt></label><label>${en?'Email format example':'Contoh format email'}<input id="rkEm" maxlength="120" value="${esc(e.email_example||'')}" placeholder="nama@eliteintlrecruit.com" data-nt></label></div>
 <label>${en?'Note for recruiters (optional)':'Catatan untuk recruiter (opsional)'}<textarea id="rkNote" rows="2" maxlength="500" data-nt>${esc(e.note||'')}</textarea></label>
 <label class="chk" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="rkOn"${e.active!==false?' checked':''}> ${en?'Link active':'Link aktif'}</label></div>
 <h4 style="margin:14px 0 6px">${en?'Posters in this link':'Poster di link ini'} <small class="note" style="font-weight:400">(${sel.size} ${en?'selected':'dipilih'})</small></h4>
 ${pool.length?`<div class="rkpool">${pool.map(t=>{const it=sel.get(t.id);const F=RK.fields[t.kind+':'+t.id];const opts=(cur,re)=>Array.isArray(F)?`<option value="">—</option>`+F.map(n=>`<option value="${esc(n)}"${n===cur?' selected':''}>${esc(cvLabel(n))}</option>`).join(''):'';
  return `<div class="rkp${it?' on':''}"><button type="button" class="rkpick" data-rkpick="${esc(t.id)}" data-kind="${t.kind}"><span class="im"${t.thumb?` style="background-image:url('${esc(t.thumb)}')"`:''}>${t.thumb?'':'🎨'}</span><b data-nt>${esc(t.title||'(tanpa judul)')}</b></button>
   ${it?(F&&F.err?`<small class="lmsg err">${esc(F.err)}</small>`:Array.isArray(F)?`<label>${en?'Phone field':'Kolom nomor'}<select data-rkf="pf" data-id="${esc(t.id)}">${opts(it.pf)}</select></label><label>${en?'Email field':'Kolom email'}<select data-rkf="ef" data-id="${esc(t.id)}">${opts(it.ef)}</select></label><label>${en?'Recruiter name':'Nama recruiter'}<select data-rkf="nm" data-id="${esc(t.id)}"><option value="@append"${it.nm==='@append'?' selected':''}>${en?'After the phone: +62 … (Mr. Fikar)':'Di belakang nomor: +62 … (Mr. Fikar)'}</option>${F.filter(n=>n!==it.pf&&n!==it.ef).map(n=>`<option value="${esc(n)}"${n===it.nm?' selected':''}>${en?'Separate field':'Kolom sendiri'}: ${esc(cvLabel(n))}</option>`).join('')}<option value=""${!it.nm?' selected':''}>${en?'No name':'Tanpa nama'}</option></select></label>${!it.pf||!it.ef?`<small class="lmsg err">${en?'Choose both fields.':'Pilih kedua kolom.'}</small>`:''}`:`<small class="note">${en?'Reading fields…':'Membaca kolom…'}</small>`):''}</div>`}).join('')}</div>`:`<p class="note">${en?'No Canva template yet. Add a design above first.':'Belum ada template Canva. Tambahkan desain di atas dulu.'}</p>`}
 <div class="dact" style="justify-content:flex-start;margin-top:14px;gap:8px">${e.id?`<button class="btn ghost sm" type="button" id="rkDel" style="color:var(--red)">${en?'Delete':'Hapus'}</button>`:''}<span class="sp"></span><button class="btn sm" type="button" id="rkSave"${RK.busy?' disabled':''}>${en?'Save link':'Simpan link'}</button></div><p class="lmsg" id="rkMsg" role="status"></p>`}
function rkSync(){const e=RK.ed;if(!e)return;if($('rkBn'))e.brand_name=$('rkBn').value.trim();e.name=$('rkName').value.trim();e.phone_example=$('rkPh').value.trim();e.email_example=$('rkEm').value.trim();{const v=$('rkPh').value.trim(),m=v.match(/^([^(]*?)\s*\(([^)]*)\)\s*$/);e.phone_example=(m?m[1]:v).trim();e.name_example=m?m[2].trim():''}e.note=$('rkNote').value.trim();e.active=$('rkOn').checked}
$('rkBox').addEventListener('click',async ev=>{const en=LANG==='en';const t=ev.target;
 const cf=t.closest('[data-rkcf]');if(cf){RK.cf=cf.dataset.rkcf;rkRender();return}
 if(t.closest('#rkcGo')){const n=Math.max(1,Math.min(50,parseInt($('rkcN').value,10)||1));const label=$('rkcL').value.trim().slice(0,80),kit=$('rkcK').value||null;const rows=Array.from({length:n},()=>({workspace_id:WS.id,kit_id:kit,code:rkCode(),label}));
  t.closest('#rkcGo').disabled=true;const {data,error}=await sb.from('recruiter_codes').insert(rows).select();if(error){toast(error.message);t.closest('#rkcGo').disabled=false;return}
  RK.codes=[...(data||[]),...(RK.codes||[])];RK.cf='';rkRender();try{await navigator.clipboard.writeText((data||[]).map(c=>rkFmt(c.code)).join('\n'))}catch(e){}toast(en?`${n} code(s) created and copied`:`${n} kode dibuat dan disalin`);return}
 const ccp=t.closest('[data-rkccp]');if(ccp){try{await navigator.clipboard.writeText(rkFmt(ccp.dataset.rkccp));toast(en?'Code copied':'Kode disalin')}catch(e){}return}
 if(t.closest('#rkcCopy')){const L=(RK.codes||[]).filter(c=>rkSt(c)==='new').map(c=>rkFmt(c.code)+(c.label?' – '+c.label:''));try{await navigator.clipboard.writeText(L.join('\n'));toast(en?`${L.length} codes copied`:`${L.length} kode disalin`)}catch(e){}return}
 const rv=t.closest('[data-rkcrv]');if(rv){const c=(RK.codes||[]).find(x=>x.id===rv.dataset.rkcrv);if(!c)return;const {error}=await sb.from('recruiter_codes').update({revoked:!c.revoked}).eq('id',c.id);if(error){toast(error.message);return}c.revoked=!c.revoked;rkRender();return}
 const dl=t.closest('[data-rkcdel]');if(dl){if(!confirm(en?'Delete this code? Its history is removed too.':'Hapus kode ini? Riwayatnya ikut terhapus.'))return;const {error}=await sb.from('recruiter_codes').delete().eq('id',dl.dataset.rkcdel);if(error){toast(error.message);return}RK.codes=(RK.codes||[]).filter(x=>x.id!==dl.dataset.rkcdel);rkRender();return}
 if(t.closest('#rkNew')){RK.ed={brand_name:String(brand||'').slice(0,120),brand_logo:(kit().logo||'').length<=350000?(kit().logo||''):'',name:'',phone_example:'+62 812-8792-3764',name_example:'Mr. Fikar',email_example:'fikar@eliteintlrecruit.com',note:'Nomor WAJIB pakai nama, formatnya: +62 812-8792-3764 (Mr. Fikar)\nEmail biasa saja, contoh: fikar@eliteintlrecruit.com',active:true,items:[]};rkRender();return}
 if(t.closest('#rkBack')){RK.ed=null;rkRender();return}
 if(t.closest('#rkLogoKit')&&RK.ed){rkSync();RK.ed.brand_logo=await rkShrink(kit().logo);rkRender();return}
 if(t.closest('#rkLogoBtn')){$('rkLogo').click();return}
 if(t.closest('#rkLogoDel')&&RK.ed){rkSync();RK.ed.brand_logo='';rkRender();return}
 const cp=t.closest('[data-rkcopy]');if(cp){const k=(RK.list||[]).find(x=>x.id===cp.dataset.rkcopy);if(k){try{await navigator.clipboard.writeText(rkLink(k));toast(en?'Link copied':'Link disalin')}catch(e){cp.closest('.rkrow').querySelector('.rkurl').select()}}return}
 const ed=t.closest('[data-rked]');if(ed){const k=(RK.list||[]).find(x=>x.id===ed.dataset.rked);if(k){RK.ed=JSON.parse(JSON.stringify(k));rkRender();for(const it of RK.ed.items)await rkFields(it);rkRender()}return}
 const pk=t.closest('[data-rkpick]');if(pk&&RK.ed){rkSync();const id=pk.dataset.rkpick,kind=pk.dataset.kind;const e=RK.ed;const i=e.items.findIndex(x=>x.id===id);
  if(i>=0){e.items.splice(i,1);rkRender();return}if(e.items.length>=40){toast(en?'Max. 40 posters per link':'Maksimal 40 poster per link');return}
  const src=rkPool().find(x=>x.id===id)||{id,kind};const it={id,kind,title:src.title||'',thumb:src.thumb||'',pf:'',ef:'',nm:'@append'};e.items.push(it);rkRender();
  const F=await rkFields(it);if(Array.isArray(F)){it.pf=F.find(n=>RK_PH.test(n))||'';it.ef=F.find(n=>RK_EM.test(n))||'';const nf=F.find(n=>/^(nama|name|pic|recruiter)/i.test(n)&&n!==it.pf&&n!==it.ef);if(nf)it.nm=nf}if(RK.ed===e)rkRender();return}
 if(t.closest('#rkDel')&&RK.ed&&RK.ed.id){if(!confirm(en?'Delete this link? Recruiters can no longer use it.':'Hapus link ini? Recruiter tidak bisa memakainya lagi.'))return;const {error}=await sb.from('recruiter_kits').delete().eq('id',RK.ed.id);if(error){toast(error.message);return}RK.ed=null;rkLoad(true);toast(en?'Link deleted':'Link dihapus');return}
 if(t.closest('#rkSave')&&RK.ed){rkSync();const e=RK.ed,msg=$('rkMsg');msg.className='lmsg err';
  if(!e.name){msg.textContent=en?'Give the link a name.':'Beri nama link dulu.';return}if(!e.items.length){msg.textContent=en?'Choose at least one poster.':'Pilih minimal satu poster.';return}
  const bad=e.items.filter(x=>!x.pf||!x.ef);if(bad.length){msg.textContent=(en?'Set the phone & email field for: ':'Atur kolom nomor & email untuk: ')+bad.map(x=>x.title||x.id).join(', ');return}
  const row={workspace_id:WS.id,name:e.name.slice(0,120),phone_example:e.phone_example.slice(0,60),email_example:e.email_example.slice(0,120),brand_name:(e.brand_name||'').slice(0,120),brand_logo:e.brand_logo||'',name_example:(e.name_example||'').slice(0,60),note:e.note.slice(0,500),active:!!e.active,items:e.items.map(x=>({id:x.id,kind:x.kind,title:String(x.title||'').slice(0,120),thumb:String(x.thumb||'').slice(0,600),pf:x.pf,ef:x.ef,nm:x.nm===undefined?'@append':x.nm})),updated_at:new Date().toISOString()};
  RK.busy=true;$('rkSave').disabled=true;const q=e.id?sb.from('recruiter_kits').update(row).eq('id',e.id).select().single():sb.from('recruiter_kits').insert({...row,token:rkToken()}).select().single();const {data,error}=await q;RK.busy=false;
  if(error){msg.textContent=error.message;$('rkSave').disabled=false;return}RK.ed=null;await rkLoad(true);toast(e.id?(en?'Link saved':'Link disimpan'):(en?'Link created. Copy it and send it to your recruiters.':'Link dibuat. Salin lalu kirim ke recruiter.'))}});
$('rkBox').addEventListener('change',async ev=>{if(ev.target.id==='rkLogo'&&RK.ed){const f=ev.target.files[0];if(!f)return;rkSync();const u=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(f)});RK.ed.brand_logo=await rkShrink(u);rkRender();return}const s=ev.target.closest('[data-rkf]');if(!s||!RK.ed)return;rkSync();const it=RK.ed.items.find(x=>x.id===s.dataset.id);if(it){it[s.dataset.rkf]=s.value;rkRender()}});
function renderCvTpls(){const en=LANG==='en';const L=[...(S.cvd||[]).map(x=>({...x,kind:'design'})),...(CV.tpls||[]).map(x=>({...x,kind:'brand'}))];
 const items=L.map(t=>`<div class="cvtw"><button type="button" class="cvt${CV.tpl&&CV.tpl.id===t.id?' on':''}" data-cvt="${esc(t.id)}" data-kind="${t.kind}"><span class="im"${t.thumb?` style="background-image:url('${esc(t.thumb)}')"`:''}>${t.thumb?'':'🎨'}</span><b data-nt>${esc(t.title||(en?'(untitled)':'(tanpa judul)'))}</b></button>${t.kind==='design'?`<button type="button" class="cvrm" data-cvrm="${esc(t.id)}" aria-label="${en?'Remove':'Hapus'}">×</button>`:''}</div>`).join('');
 const add=`<form id="cvAdd" class="cvadd"><label>${en?'Add a Canva design (paste its link)':'Tambah desain Canva (tempel link-nya)'}<input id="cvLink" placeholder="https://www.canva.com/design/…/edit" autocomplete="off" data-nt></label><button class="btn sm">${en?'Add':'Tambah'}</button><p class="lmsg" id="cvAddMsg" role="status"></p></form>`;
 const hint=L.length?'':`<div class="note" style="display:grid;gap:6px;grid-column:1/-1"><b>${en?'No template yet.':'Belum ada template.'}</b><span>${en?'In Canva: open your poster → Bulk create → add data fields and connect them to the texts/photos. Then copy the design link from the browser address bar and paste it above.':'Di Canva: buka poster → Bulk create → buat kolom data dan sambungkan ke teks/foto. Lalu salin link desain dari address bar browser dan tempel di atas.'}</span></div>`;
 $('cvTpls').innerHTML=items+add+hint}
function renderCvForm(){const en=LANG==='en',f=$('cvForm');f.hidden=!CV.tpl;if(!CV.tpl)return;
 $('cvTplName').textContent=CV.tpl.title||'';
 if(!CV.fields.length){$('cvFields').innerHTML=`<p class="note">${en?'Loading fields…':'Memuat kolom…'}</p>`;return}
 const sv=cvSaved();
 $('cvFields').innerHTML=CV.fields.map(x=>{const id='cvf-'+x.name.replace(/\W/g,'_');const L=`<span data-nt>${esc(cvLabel(x.name))}</span>`;
  if(x.type==='image')return `<label>${L}${/foto|photo|gambar|image|img|bg|background|latar/i.test(x.name)?'':` <small class="note">(${en?'photo':'foto'})</small>`}<input type="file" accept="image/*" data-cvf="${esc(x.name)}" data-cvimg id="${id}"></label>`;
  if(x.type!=='text')return `<p class="note" data-nt>${esc(cvLabel(x.name))}: ${en?'chart fields are filled in Canva.':'kolom grafik diisi di Canva.'}</p>`;
  return cvLong(x.name)?`<label>${L} <small class="note">${en?'(one line = one point)':'(satu baris = satu poin)'}</small><textarea rows="5" data-cvf="${esc(x.name)}" id="${id}" data-nt>${esc(sv[x.name]||'')}</textarea></label>`
   :`<label>${L}<input data-cvf="${esc(x.name)}" id="${id}" value="${esc(sv[x.name]||'')}" data-nt></label>`}).join('')+`<p class="note" style="margin:0;font-size:12px">${en?'Empty fields keep the text that is already in the Canva template.':'Kolom yang dikosongkan memakai isi bawaan dari template Canva.'}</p>`}
function renderCvRes(){const en=LANG==='en',r=CV.res,box=$('cvRes');box.hidden=!r&&!CV.busy;if(!r&&!CV.busy)return;
 if(CV.busy){$('cvOut').innerHTML=`<div class="prog" data-nt><span>${en?'Canva is making the poster… this usually takes 10–40 seconds.':'Canva sedang membuat poster… biasanya 10–40 detik.'}</span><i><b class="indet"></b></i></div>`;return}
 $('cvOut').innerHTML=`<div class="cvimgs">${r.urls.map((u,i)=>`<img src="${esc(u)}" alt="${en?'Page':'Halaman'} ${i+1}" loading="lazy">`).join('')}</div>
  <div class="dact" style="justify-content:flex-start;flex-wrap:wrap;margin-top:12px"><button class="btn sm" id="cvDl">${en?'Download PNG':'Unduh PNG'}</button>${r.design.edit?`<a class="btn ghost sm" href="${esc(r.design.edit)}" target="_blank" rel="noopener">${en?'Edit in Canva':'Edit di Canva'} ↗</a>`:''}<button class="btn ghost sm" id="cvRe">${en?'Export PNG again':'Ekspor ulang PNG'}</button><button class="btn ghost sm" id="cvPost">${en?'Turn into a post':'Jadikan konten'}</button></div>
  ${r.filed==='ok'?`<p class="note" style="font-size:12px;margin:8px 0 0">📁 ${en?'Saved in the Canva folder “te.threal – Poster”.':'Tersimpan di folder Canva “te.threal – Poster”.'}</p>`:r.filed==='no_scope'?`<p class="lmsg err" style="font-size:12px;margin:8px 0 0">${en?'Could not put the design into the “te.threal – Poster” folder: turn on the folder scope (Read + Write) in the Canva app, then click Disconnect and Connect Canva again.':'Desain belum bisa dimasukkan ke folder “te.threal – Poster”: aktifkan scope folder (Read + Write) di app Canva, lalu klik Putuskan dan Hubungkan Canva lagi.'}</p>`:''}
  <p class="note" style="font-size:12px;margin-bottom:0">${en?'The design is also saved in your Canva account. If you edit it in Canva, click "Export PNG again" to get the new version. PNG links expire after 24 hours.':'Desainnya juga tersimpan di akun Canva. Kalau kamu mengeditnya di Canva, klik "Ekspor ulang PNG" untuk mengambil versi terbaru. Link PNG berlaku 24 jam.'}</p>`}
const b64File=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=rej;r.readAsDataURL(f)});
async function cvBlobs(){const out=[];for(let i=0;i<CV.res.urls.length;i++){const r=await cvRaw('fetch',{url:CV.res.urls[i]});if(!r.ok){const j=await r.json().catch(()=>({}));throw {error:j.error||'http'}}out.push(await r.blob())}return out}
const cvName=i=>{const base=(CV.res.design.title||(CV.tpl&&CV.tpl.title)||'poster').replace(/[^\w\- ]+/g,'').trim().replace(/\s+/g,'-').slice(0,60)||'poster';return base+(CV.res.urls.length>1?'-'+(i+1):'')+'.png'};
$('v-poster').addEventListener('submit',async e=>{if(!e.target.closest('#cvAdd'))return;e.preventDefault();const en=LANG==='en';const v=$('cvLink').value.trim();const sh=/^https:\/\/(www\.)?canva\.link\/[A-Za-z0-9_-]+$/.test(v)?v:'';const m=sh?[sh,'']:(v.match(/canva\.com\/design\/([A-Za-z0-9_-]{4,80})/)||v.match(/^([A-Za-z0-9_-]{8,80})$/));const msg=(t,k)=>{const el=$('cvAddMsg');el.textContent=t;el.className='lmsg'+(k?' '+k:'')};
 if(!m){msg(en?'Paste the design link from the address bar, e.g. https://www.canva.com/design/DAG…/edit':'Tempel link desain dari address bar, mis. https://www.canva.com/design/DAG…/edit','err');return}
 if(m[1]&&(S.cvd||[]).some(x=>x.id===m[1])){msg(en?'This design is already in the list.':'Desain ini sudah ada di daftar.','err');return}
 msg(en?'Checking the design…':'Mengecek desain…');
 try{const j=await cvCall('design_info',m[1]?{id:m[1]}:{url:sh});if((S.cvd||[]).some(x=>x.id===j.id)){msg(en?'This design is already in the list.':'Desain ini sudah ada di daftar.','err');return}if(!j.fields||!j.fields.length){msg(en?'This design has no data fields yet. In Canva open Bulk create and connect the texts to data fields first.':'Desain ini belum punya data field. Di Canva buka Bulk create dan sambungkan teksnya ke kolom data dulu.','err');return}
  S.cvd=[...(S.cvd||[]),{id:j.id,title:(j.title||'Canva').slice(0,120)}];save();CV.tpl={id:j.id,title:j.title,kind:'design'};CV.fields=j.fields;CV.res=null;renderCvTpls();renderCvForm();renderCvRes();msg(en?`Added: ${j.fields.length} fields found.`:`Ditambahkan: ${j.fields.length} kolom ditemukan.`,'ok');$('cvForm').scrollIntoView({behavior:'smooth',block:'start'})}
 catch(x){msg(x.error==='bad_link'?(en?'Could not open this short link. Open the design in Canva and copy the link from the address bar instead.':'Link pendek ini tidak bisa dibuka. Buka desainnya di Canva lalu salin link dari address bar.'):x.error==='not_found'||x.error==='forbidden'?(en?'Canva could not open this design. Make sure it belongs to the connected Canva account.':'Canva tidak bisa membuka desain ini. Pastikan desainnya milik akun Canva yang tersambung.'):cvErr(x),'err')}});
$('v-poster').addEventListener('click',async e=>{const en=LANG==='en',t=e.target;
 if(t.closest('#cvOn')){const b=t.closest('#cvOn');b.disabled=true;try{const j=await cvCall('start',{origin:location.origin});location.href=j.url}catch(x){b.disabled=false;CV.err=cvErr(x);renderPoster()}return}
 if(t.closest('#cvOff')){if(!confirm(en?'Disconnect Canva from this workspace? Designs already in Canva stay there.':'Putuskan Canva dari workspace ini? Desain yang sudah ada di Canva tetap tersimpan di sana.'))return;try{await cvCall('disconnect')}catch(x){}CV.linked=false;CV.tpls=null;CV.tpl=null;CV.res=null;renderPoster();return}
 if(t.closest('#cvReload')){CV.tpls=null;renderPoster();return}
 const rm=t.closest('[data-cvrm]');if(rm){const d=(S.cvd||[]).find(x=>x.id===rm.dataset.cvrm);if(!d||!confirm(en?`Remove "${d.title}" from this list? The design stays in Canva.`:`Hapus "${d.title}" dari daftar? Desainnya tetap ada di Canva.`))return;S.cvd=S.cvd.filter(x=>x.id!==d.id);save();if(CV.tpl&&CV.tpl.id===d.id){CV.tpl=null;CV.res=null;renderCvForm();renderCvRes()}renderCvTpls();return}
 const tb=t.closest('[data-cvt]');if(tb){CV.tpl=tb.dataset.kind==='design'?{...((S.cvd||[]).find(x=>x.id===tb.dataset.cvt)||{id:tb.dataset.cvt}),kind:'design'}:{...((CV.tpls||[]).find(x=>x.id===tb.dataset.cvt)||{id:tb.dataset.cvt}),kind:'brand'};CV.fields=[];CV.res=null;renderCvTpls();renderCvForm();renderCvRes();
  try{CV.fields=(await cvCall('dataset',{id:CV.tpl.id,kind:CV.tpl.kind})).fields||[]}catch(x){$('cvFields').innerHTML=`<p class="lmsg err">${esc(cvErr(x))}</p>`;return}renderCvForm();$('cvForm').scrollIntoView({behavior:'smooth',block:'start'});return}
 if(t.closest('#cvGo')){if(CV.busy||!CV.tpl)return;cvRemember();const data={};
  for(const el of document.querySelectorAll('#cvFields [data-cvf]')){const k=el.dataset.cvf;if(el.type==='file'){const f=el.files&&el.files[0];if(f){if(f.size>10*1024*1024){toast(cvErr({error:'image_too_big'}));return}data[k]={type:'image',b64:await b64File(f),name:f.name.slice(0,50)}}}else if(el.value.trim())data[k]={type:'text',text:el.value.replace(/\r/g,'')}}
  CV.busy=true;CV.res=null;$('cvGo').disabled=true;renderCvRes();$('cvRes').scrollIntoView({behavior:'smooth',block:'start'});
  try{const j=await cvCall('generate',{id:CV.tpl.id,kind:CV.tpl.kind,data,title:($('cvTitle').value.trim()||CV.tpl.title||'Poster').slice(0,120)});CV.res=j;toast(en?'Poster ready':'Poster jadi')}
  catch(x){CV.res=null;toast(cvErr(x));if(x.error==='revoked'||x.error==='not_linked'){CV.linked=false;renderPoster()}}
  finally{CV.busy=false;$('cvGo').disabled=false;renderCvRes()}return}
 if(t.closest('#cvDl')){const b=t.closest('#cvDl');b.disabled=true;try{const bl=await cvBlobs();bl.forEach((x,i)=>{const a=document.createElement('a');a.href=URL.createObjectURL(x);a.download=cvName(i);document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)})}catch(x){toast(cvErr(x))}b.disabled=false;return}
 if(t.closest('#cvRe')){const b=t.closest('#cvRe');b.disabled=true;try{const j=await cvCall('export',{design:CV.res.design.id});CV.res.urls=j.urls||[];renderCvRes();toast(en?'PNG updated from Canva':'PNG diperbarui dari Canva')}catch(x){toast(cvErr(x))}b.disabled=false;return}
 if(t.closest('#cvPost')){const b=t.closest('#cvPost');if(!gLinked){toast(en?'Connect Google first in Data & Integrations so the PNG can be attached':'Hubungkan Google dulu di Data & Integrasi supaya PNG bisa dilampirkan');}
  b.disabled=true;let files=[];if(gLinked){try{files=(await cvBlobs()).map((x,i)=>new File([x],cvName(i),{type:'image/png'}))}catch(x){toast(cvErr(x))}}b.disabled=false;
  openDlg(null);$('fTitle').value=($('cvTitle').value.trim()||CV.res.design.title||CV.tpl.title||'Poster').slice(0,90);$('fFmt').value=files.length>1?'carousel':'poster';fmtTouched=true;
  const cap=CV.fields.filter(x=>x.type==='text').map(x=>{const el=document.querySelector(`#cvFields [data-cvf="${CSS.escape(x.name)}"]`);return el&&el.value.trim()?el.value.trim():''}).filter(Boolean).join('\n\n');if(cap&&!$('fCap').value)$('fCap').value=cap;
  if(files.length)attachFiles(files);return}});
(()=>{const q=new URLSearchParams(location.search).get('canva');if(!q)return;const en=LANG==='en';
 const m={ok:en?'Canva connected':'Canva terhubung',batal:en?'Canva connection cancelled':'Penyambungan Canva dibatalkan',kedaluwarsa:en?'The Canva link expired. Try again.':'Link penyambungan Canva kedaluwarsa. Coba lagi.',gagal:en?'Canva refused the connection. Try again.':'Canva menolak penyambungan. Coba lagi.'}[q];
 try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}if(m)setTimeout(()=>toast(m),1500)})();

/* ---------- Aplikasi di HP (PWA) ---------- */
let pwaEvt=null;const isStandalone=()=>window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function renderPwa(){const p=$('pwaPanel');if(!p)return;const en=LANG==='en';if(isStandalone()){p.hidden=true;return}p.hidden=false;
 if(pwaEvt){$('pwaTxt').textContent=en?'Install te.threal as an app on this device. It opens full screen from your home screen, like a regular app.':'Pasang te.threal sebagai aplikasi di perangkat ini. Aplikasi terbuka layar penuh dari layar utama, seperti aplikasi biasa.';$('pwaBtn').hidden=false}
 else if(isIOS()){$('pwaTxt').textContent=en?'On iPhone/iPad: open tethreal.site in Safari, tap the Share button (square with an arrow), then choose “Add to Home Screen”.':'Di iPhone/iPad: buka tethreal.site di Safari, ketuk tombol Bagikan (kotak dengan panah ke atas), lalu pilih “Tambahkan ke Layar Utama”.';$('pwaBtn').hidden=true}
 else{$('pwaTxt').textContent=en?'On Android: open tethreal.site in Chrome, tap the ⋮ menu, then choose “Install app” or “Add to Home screen”.':'Di Android: buka tethreal.site di Chrome, ketuk menu ⋮, lalu pilih “Instal aplikasi” atau “Tambahkan ke layar utama”.';$('pwaBtn').hidden=true}}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pwaEvt=e;renderPwa()});
window.addEventListener('appinstalled',()=>{pwaEvt=null;renderPwa();toast(LANG==='en'?'te.threal installed':'te.threal terpasang')});
$('pwaBtn').onclick=async()=>{if(!pwaEvt)return;pwaEvt.prompt();try{await pwaEvt.userChoice}catch(e){}pwaEvt=null;renderPwa()};
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){
 window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(reg=>{
  const chk=()=>{try{reg.update()}catch(e){}};document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')chk()});setInterval(chk,30*60*1000)}).catch(()=>{})});
 // Versi baru terpasang → muat ulang sekali (kecuali sedang ada isian yang belum disimpan)
 const hadCtl=!!navigator.serviceWorker.controller;let reloaded=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!hadCtl||reloaded)return;const dirty=(typeof rcDirty!=='undefined'&&rcDirty)||(typeof axDirty!=='undefined'&&axDirty)||(typeof igDirty!=='undefined'&&igDirty)||(typeof ppDirty!=='undefined'&&ppDirty)||(typeof mbDirty!=='undefined'&&mbDirty)||(typeof IGR!=='undefined'&&IGR&&!igrs().some(x=>x.id===IGR.id))||(typeof RC!=='undefined'&&RC&&RC._new)||(typeof AX!=='undefined'&&AX&&AX._new)||(typeof PP!=='undefined'&&PP&&PP._new)||!!document.querySelector('dialog[open]')||(($('chatIn')||{}).value||'').trim();
  if(dirty){toast(LANG==='en'?'A new version is ready. Reload when you’re done.':'Versi baru siap. Muat ulang setelah selesai.');return}reloaded=true;location.reload()})}

/* ---------- Notifikasi (lonceng + push) ---------- */
const FN_PUSH=(CFG.SUPABASE_URL||'').replace(/\/$/,'')+'/functions/v1/push';
let NT={list:[],chan:null,uid:null};
/* Notifikasi ikut workspace yang sedang dibuka. Chat pribadi, grup, dan langganan (tanpa workspace) selalu tampil. */
/* Pesan chat biasa tidak masuk notifikasi (sudah ada angka di menu Chat); hanya tag (@) yang masuk. */
function ntQuiet(k){return k==='chat'||k==='group'||k==='dm'}
const ntMine=n=>!ntQuiet(n.kind)&&(!n.workspace_id||!!(WS&&n.workspace_id===WS.id));
const ntUnread=()=>NT.list.filter(n=>!n.read_at&&ntMine(n)).length;
const ntTitle=t=>LANG==='en'?String(t||'').replace(/(\d+) pesan baru/,(m,n)=>n+' new message'+(+n>1?'s':'')).replace(/pesan baru/,'new message'):String(t||'');
const ntBody=b=>{const s=String(b||'');const i=s.indexOf('[call]');if(i<0)return s;const pfx=s.slice(0,i),raw=s.slice(i);if(typeof callPreview==='function'&&callLog(raw))return pfx+callPreview(raw,false);return pfx+(LANG==='en'?'Call':'Panggilan')};
const ntAgo=t=>{const s=(Date.now()-new Date(t))/1000,en=LANG==='en';if(s<60)return en?'just now':'baru saja';if(s<3600)return Math.floor(s/60)+(en?'m ago':' mnt lalu');if(s<86400)return Math.floor(s/3600)+(en?'h ago':' jam lalu');if(s<7*86400)return Math.floor(s/86400)+(en?'d ago':' hari lalu');return new Date(t).toLocaleDateString(LOC(),{day:'numeric',month:'short'})};
function wsUnread(){const m={};NT.list.forEach(n=>{if(!n.read_at&&!ntQuiet(n.kind)&&n.workspace_id&&WS&&n.workspace_id!==WS.id&&WSL.some(w=>w.id===n.workspace_id))m[n.workspace_id]=(m[n.workspace_id]||0)+1});return m}
function renderBell(){const n=ntUnread();if(typeof fillWS==='function'&&WSL.length){const k=JSON.stringify(wsUnread());if(k!==renderBell._k){renderBell._k=k;fillWS()}}const b=$('bellN');b.hidden=!n;b.textContent=n?(n>99?'99+':String(n)):'';$('bellBtn').setAttribute('aria-label',(LANG==='en'?'Notifications':'Notifikasi')+(n?` (${n})`:''));
 if($('bellPop').hidden)return;const en=LANG==='en';
 const L=NT.list.filter(ntMine);const other=wsUnread();const oth=Object.entries(other).map(([id,c])=>({id,c,name:(WSL.find(w=>w.id===id)||{}).name||''})).filter(x=>x.name);
 const scope=WS?`<div class="bpscope">${en?'Showing':'Menampilkan'} <b>${esc(WS.name||'')}</b>${en?' + tags in your chats':' + tag di chat'}</div>`:'';
 const othH=oth.length?`<div class="bpother">${en?'New in other workspaces:':'Baru di workspace lain:'} ${oth.map(x=>`<button type="button" class="lnk" data-wsgo="${esc(x.id)}">${esc(x.name)} (${x.c})</button>`).join(' ')}</div>`:'';
 $('bellList').innerHTML=scope+othH+(L.length?L.map(x=>`<button type="button" class="bpi${x.read_at?'':' un'}" data-nid="${x.id}"><span class="bpdot"></span><span><b>${esc(ntTitle(x.title))}</b>${x.body?`<p>${esc(ntBody(x.body))}</p>`:''}<small>${ntAgo(x.created_at)}</small></span></button>`).join('')
  :`<div class="bpempty">${WS?(en?'No notifications in this workspace yet.':'Belum ada notifikasi di workspace ini.'):(en?'No notifications yet.':'Belum ada notifikasi.')}</div>`);
 $('bellAll').hidden=!n;renderPush()}
async function ntLoad(){if(!sb||!me)return;try{const {data}=await sb.from('notifications').select('*').order('created_at',{ascending:false}).limit(120);NT.list=data||[]}catch(e){}renderBell()}
function ntStart(){if(!sb||!me||NT.uid===me.id)return;NT.uid=me.id;ntLoad();
 if(NT.chan){try{sb.removeChannel(NT.chan)}catch(e){}}
 NT.chan=sb.channel('notif-'+me.id).on('postgres_changes',{event:'*',schema:'public',table:'notifications',filter:'user_id=eq.'+me.id},pl=>{
  if(pl.eventType==='DELETE'){NT.list=NT.list.filter(x=>x.id!==(pl.old&&pl.old.id))}
  else if(pl.new){const i=NT.list.findIndex(x=>x.id===pl.new.id);const old=i>=0?NT.list[i]:null;if(i>=0)NT.list[i]=pl.new;else{NT.list.unshift(pl.new);NT.list=NT.list.slice(0,120)}
   if(pl.eventType==='INSERT'&&pl.new.kind==='call'&&!pl.new.read_at&&typeof callIncoming==='function')callIncoming(pl.new);const fresh=pl.new.kind!=='call'&&(!old||(+pl.new.cnt>+(old.cnt||1)&&!pl.new.read_at));const here=view==='chat'&&(((pl.new.kind==='chat'||pl.new.kind==='mention')&&CUR.t==='team'&&WS&&pl.new.workspace_id===WS.id)||(pl.new.kind==='dm'&&CUR.t==='dm'&&pl.new.ref===CUR.id)||(GKINDS.includes(pl.new.kind)&&CUR.t==='grp'&&pl.new.ref===CUR.id));
   if(fresh&&!pl.new.read_at&&document.visibilityState==='visible'&&ntMine(pl.new)){if(!here)ntPop(pl.new);ntSound()}
   NT.list.sort((a,b)=>b.created_at.localeCompare(a.created_at));if(pl.eventType==='INSERT'&&pl.new.kind==='plan'&&typeof loadPlan==='function'){sb.from('profiles').select('*').eq('id',me.id).maybeSingle().then(r=>{if(r.data){profile=r.data;if(view==='langganan')renderSub()}loadPlan()})}}
  if(pl.new&&!pl.new.read_at&&viewingChat()&&((pl.new.kind==='chat'&&CUR.t==='team'&&WS&&pl.new.workspace_id===WS.id)||(pl.new.kind==='dm'&&CUR.t==='dm'&&pl.new.ref===CUR.id)||(GKINDS.includes(pl.new.kind)&&CUR.t==='grp'&&pl.new.ref===CUR.id)))ntRead([pl.new.id]);
  renderBell()}).subscribe();
 pushResync()}
function ntStop(){if(NT.chan){try{sb.removeChannel(NT.chan)}catch(e){}}NT={list:[],chan:null,uid:null};renderBell()}
async function ntRead(ids){const now=new Date().toISOString();NT.list.forEach(x=>{if(!x.read_at&&(!ids||ids.includes(x.id)))x.read_at=now});renderBell();try{await sb.rpc('mark_notifs_read',{p_ids:ids||null})}catch(e){}}
/* Bunyi (dibuat langsung dengan Web Audio, tanpa file) + kartu notifikasi di layar */
let SND_ON=true;try{SND_ON=localStorage.getItem('tethreal-sound')!=='0'}catch(e){}
let AC=null,sndLast=0;const acUnlock=()=>{try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}};
['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,acUnlock,{once:false,passive:true}));
function ntSound(){if(!SND_ON||Date.now()-sndLast<1200)return;sndLast=Date.now();try{acUnlock();if(!AC||AC.state!=='running')return;const t=AC.currentTime;
 [[880,0],[1318.5,.12]].forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.18,t+d+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d+.35);o.connect(g).connect(AC.destination);o.start(t+d);o.stop(t+d+.4)})}catch(e){}
 try{if(navigator.vibrate&&matchMedia('(pointer:coarse)').matches)navigator.vibrate(60)}catch(e){}}
const NTICON={call:'📞',unreplied:'⏰',chat:'💬',dm:'✉️',mention:'🏷️',group:'👥',gmention:'🏷️',gadd:'👥',approval:'✅',schedule:'📅',soon:'⏰',insight:'📊',plan:'💳',test:'🔔'};
function ntPop(n){const box=$('ntPops');if(!box)return;const en=LANG==='en';const wsn=n.workspace_id&&WS&&n.workspace_id!==WS.id?(WSL.find(w=>w.id===n.workspace_id)||{}).name:'';
 const b=document.createElement('button');b.type='button';b.className='ntp';b.dataset.nid=n.id;const ic=NTICON[n.kind]||'🔔';const t0=ntTitle(n.title);const ttl=t0.startsWith(ic)?t0.slice(ic.length).trim():t0;b.innerHTML=`<span class="ni" aria-hidden="true">${ic}</span><span><b>${esc(ttl)}</b>${n.body?`<p>${esc(ntBody(n.body))}</p>`:''}${wsn?`<small>● ${esc(wsn)}</small>`:''}</span>`;
 b.onclick=()=>{b.remove();openNotif(n.id)};box.prepend(b);while(box.children.length>3)box.lastChild.remove();
 setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.remove(),320)},6000)}
function renderSnd(){const c=$('sndOn');if(c)c.checked=SND_ON}
document.body.appendChild($('bellPop'));const BELL_SHEET=matchMedia('(max-width:1100px),(pointer:coarse)');
function placeBell(){const p=$('bellPop');if(BELL_SHEET.matches){p.style.top=p.style.right='';return}const r=$('bellBtn').getBoundingClientRect();p.style.top=Math.round(r.bottom+8)+'px';p.style.right=Math.max(12,Math.round(innerWidth-r.right))+'px'}
window.addEventListener('resize',()=>{if(!$('bellPop').hidden)placeBell()});
$('bellBtn').onclick=e=>{e.stopPropagation();const p=$('bellPop'),open=p.hidden;if(open)placeBell();p.hidden=!open;$('bellBtn').setAttribute('aria-expanded',String(open));document.body.classList.toggle('bellopen',open&&BELL_SHEET.matches);if(open){renderBell();renderSnd();ntLoad()}};
document.addEventListener('click',e=>{const p=$('bellPop');if(!p.hidden&&!e.target.closest('.bellw')&&!e.target.closest('#bellPop')&&!e.target.closest('#ntPops'))bellClose()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('bellPop').hidden){bellClose();$('bellBtn').focus()}});
$('bellAll').onclick=()=>ntRead(NT.list.filter(x=>!x.read_at&&ntMine(x)).map(x=>x.id));
$('bellList').addEventListener('click',e=>{const b=e.target.closest('[data-wsgo]');if(!b)return;e.stopPropagation();const sel=$('wsSel');if(!sel)return;sel.value=b.dataset.wsgo;sel.dispatchEvent(new Event('change'))},true);
const bellClose=()=>{$('bellPop').hidden=true;$('bellBtn').setAttribute('aria-expanded','false');document.body.classList.remove('bellopen')};$('bellX').onclick=()=>{bellClose();$('bellBtn').focus()};
$('bellList').onclick=e=>{const b=e.target.closest('[data-nid]');if(b)openNotif(+b.dataset.nid)};
$('sndOn').onchange=e=>{SND_ON=e.target.checked;try{localStorage.setItem('tethreal-sound',SND_ON?'1':'0')}catch(x){}if(SND_ON){acUnlock();sndLast=0;ntSound()}};
async function openNotif(id){const n=NT.list.find(x=>x.id===id);if(!n)return;bellClose();
 if(!n.read_at)ntRead([n.id]);if(n.workspace_id&&WS&&n.workspace_id!==WS.id&&WSL.some(w=>w.id===n.workspace_id)){if(dirty||tmr){clearTimeout(tmr);tmr=null;await flush()}await wsLoad(n.workspace_id)}
 const h=(n.link||'').replace(/^#/,'');if(n.kind==='call'&&n.ref){callOpenById(n.ref);return}if(n.kind==='dm'&&n.ref){location.hash='chat';setTimeout(()=>openDm(n.ref),60);return}if(GKINDS.includes(n.kind)&&n.ref){location.hash='chat';setTimeout(()=>openGroup(n.ref),60);return}if(n.kind==='unreplied'&&n.ref){if(n.ref.startsWith('g:')){location.hash='chat';setTimeout(()=>openGroup(n.ref.slice(2)),60);return}CUR={t:'team'};location.hash='chat';if(view==='chat')openConv({t:'team'});return}if(n.kind==='assign'&&n.ref){location.hash='dashboard';setTimeout(()=>{if(!openAssigned(n.ref))toast(LANG==='en'?'That post is no longer available':'Konten itu sudah tidak ada')},150);return}if(n.kind==='chat'||n.kind==='mention'){CUR={t:'team'};location.hash='chat';if(view==='chat')openConv({t:'team'});return}if(h&&VIEWS.includes(h))location.hash=h}

const pushOK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const u8FromB64u=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((s.length+3)%4)),c=>c.charCodeAt(0));
let pushSub=null,pushBusy=false;
async function pushCurrent(){if(!pushOK())return null;try{const reg=await navigator.serviceWorker.getRegistration();pushSub=reg?await reg.pushManager.getSubscription():null}catch(e){pushSub=null}return pushSub}
async function pushResync(){const s=await pushCurrent();if(s&&Notification.permission==='granted'){const j=s.toJSON();try{await sb.rpc('save_push_sub',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_ua:navigator.userAgent})}catch(e){}}renderPush()}
function renderPush(msg){if(!$('pushInfo'))return;const en=LANG==='en';const on=$('pushOn'),off=$('pushOff'),tst=$('pushTest');let info;
 if(!pushOK()){on.hidden=off.hidden=tst.hidden=true;info=isIOS()&&!isStandalone()?(en?'On iPhone, add te.threal to the Home Screen first (Share → Add to Home Screen), open it from there, then turn on notifications.':'Di iPhone, pasang dulu te.threal ke Layar Utama (Bagikan → Tambahkan ke Layar Utama), buka dari sana, lalu aktifkan notifikasi.'):(en?'This browser does not support push notifications.':'Browser ini belum mendukung notifikasi push.')}
 else if(Notification.permission==='denied'){on.hidden=off.hidden=tst.hidden=true;info=en?'Notifications are blocked for this site. Allow them in the browser’s site settings, then reload.':'Notifikasi diblokir untuk situs ini. Izinkan lewat pengaturan situs di browser, lalu muat ulang.'}
 else if(pushSub&&Notification.permission==='granted'){on.hidden=true;off.hidden=false;tst.hidden=false;info=en?'Push notifications are on for this device.':'Notifikasi push aktif di perangkat ini.'}
 else{on.hidden=false;off.hidden=tst.hidden=true;info=en?'Get reminders on this phone or laptop even when te.threal is closed.':'Dapatkan pengingat di HP / laptop ini walau te.threal sedang ditutup.'}
 [on,off,tst].forEach(b=>b.disabled=pushBusy);$('pushInfo').textContent=msg||info}
async function pushCall(action,extra){const {data:{session}}=await sb.auth.getSession();const r=await fetch(FN_PUSH,{method:'POST',headers:{'Content-Type':'application/json',apikey:CFG.SUPABASE_ANON_KEY,...(session?{Authorization:'Bearer '+session.access_token}:{})},body:JSON.stringify({action,...(extra||{})})});const j=await r.json().catch(()=>({}));if(!r.ok)throw {error:j.error||'http',status:r.status};return j}
$('pushOn').onclick=async()=>{const en=LANG==='en';if(!planGate(1,'push'))return;pushBusy=true;renderPush(en?'Asking for permission…':'Meminta izin…');
 try{const perm=await Notification.requestPermission();if(perm!=='granted'){pushBusy=false;renderPush();return}
  let reg=await navigator.serviceWorker.getRegistration();if(!reg)reg=await navigator.serviceWorker.register('/sw.js');await navigator.serviceWorker.ready;reg=await navigator.serviceWorker.getRegistration()||reg;
  const {pub}=await pushCall('vapid');let s=await reg.pushManager.getSubscription();if(s){try{await s.unsubscribe()}catch(e){}}
  s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8FromB64u(pub)});const j=s.toJSON();
  const {error}=await sb.rpc('save_push_sub',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_ua:navigator.userAgent});if(error)throw error;
  pushSub=s;pushBusy=false;renderPush();try{await pushCall('test',{ws:WS&&WS.id})}catch(e){}toast(en?'Notifications turned on':'Notifikasi diaktifkan')}
 catch(e){pushBusy=false;renderPush(en?'Could not turn on notifications. Try again, or use Chrome / the installed app.':'Gagal mengaktifkan notifikasi. Coba lagi, atau pakai Chrome / aplikasi yang sudah dipasang.')}};
$('pushOff').onclick=async()=>{pushBusy=true;renderPush();try{const s=await pushCurrent();if(s){const ep=s.endpoint;try{await s.unsubscribe()}catch(e){}await sb.rpc('delete_push_sub',{p_endpoint:ep})}}catch(e){}pushSub=null;pushBusy=false;renderPush();toast(LANG==='en'?'Notifications turned off on this device':'Notifikasi dimatikan di perangkat ini')};
$('pushTest').onclick=async()=>{const en=LANG==='en';pushBusy=true;renderPush(en?'Sending…':'Mengirim…');try{const j=await pushCall('test',{ws:WS&&WS.id});pushBusy=false;renderPush(en?`Test sent to ${j.devices} device(s).`:`Tes dikirim ke ${j.devices} perangkat.`)}catch(e){pushBusy=false;renderPush(en?'Could not send the test.':'Gagal mengirim tes.')}};
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{const d=e.data||{};if(d.type==='open'&&d.url){try{const u=new URL(d.url);if(u.hash)location.hash=u.hash}catch(x){}}});

/* ---------- Foto profil ---------- */
const CARDS=new Map();
const AVC=['#1445ce','#d62976','#16a34a','#8b5cf6','#e8a317','#0e7490','#e70b4b','#475569'];
function avHTML(name,url,size){const sz=size||32,nm=String(name||'?').trim();const ini=nm.split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase()||'?';
 let h=0;for(const c of nm)h=(h*31+c.charCodeAt(0))>>>0;const st=`width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.38)}px;background:${AVC[h%AVC.length]}`;
 return url&&/^https:\/\//.test(url)?`<span class="av" style="${st}"><img src="${esc(url)}" alt="" loading="lazy" onerror="this.remove()"></span>`:`<span class="av" style="${st}" aria-hidden="true">${esc(ini)}</span>`}
const myName=()=>((profile&&profile.name)||(me&&me.user_metadata&&me.user_metadata.name)||'').trim()||(LANG==='en'?'te.threal user':'Pengguna te.threal');
const cardOf=id=>id===(me&&me.id)?{name:myName(),avatar_url:profile&&profile.avatar_url}:CARDS.get(id)||null;
async function loadCards(ids){const need=[...new Set(ids)].filter(id=>id&&id!==(me&&me.id)&&!CARDS.has(id));if(!need.length||!sb)return;
 try{const {data}=await sb.rpc('user_cards',{p_ids:need});(data||[]).forEach(c=>CARDS.set(c.id,{name:c.name,avatar_url:c.avatar_url}))}catch(e){}}
function renderAvatarSet(){if(!$('avMe'))return;$('avMe').innerHTML=avHTML(myName(),profile&&profile.avatar_url,72);$('avDel').hidden=!(profile&&profile.avatar_url)}
function squareJpeg(file,size){return new Promise((res,rej)=>{const url=URL.createObjectURL(file);const im=new Image();im.onload=()=>{const s=Math.min(im.naturalWidth,im.naturalHeight);const cv=document.createElement('canvas');cv.width=cv.height=size;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,size,size);
 g.drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2,s,s,0,0,size,size);URL.revokeObjectURL(url);cv.toBlob(b=>b?res(b):rej(new Error('blob')),'image/jpeg',.86)};im.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('img'))};im.src=url})}
async function avCleanup(keep){try{const {data}=await sb.storage.from('avatars').list(me.id,{limit:50});const old=(data||[]).map(f=>`${me.id}/${f.name}`).filter(x=>x!==keep);if(old.length)await sb.storage.from('avatars').remove(old)}catch(e){}}
$('avIn').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const en=LANG==='en';
 if(!/^image\//.test(f.type)){smsg('msgAv',en?'Choose an image file.':'Pilih file gambar.','err');return}if(f.size>15e6){smsg('msgAv',en?'The image is too large (max 15 MB).':'Gambar terlalu besar (maks. 15 MB).','err');return}
 smsg('msgAv',en?'Uploading…':'Mengunggah…');
 try{const blob=await squareJpeg(f,320);const path=`${me.id}/${Date.now()}.jpg`;
  const {error:ue}=await sb.storage.from('avatars').upload(path,blob,{contentType:'image/jpeg',upsert:false,cacheControl:'31536000'});if(ue)throw ue;
  const url=sb.storage.from('avatars').getPublicUrl(path).data.publicUrl;const {error:re}=await sb.rpc('update_my_avatar',{p_url:url});if(re)throw re;
  if(profile)profile.avatar_url=url;renderAvatarSet();renderHello();smsg('msgAv',en?'Photo updated':'Foto profil diganti','ok');avCleanup(path);if(view==='chat')renderChat();if(view==='tim')renderTeam()}
 catch(err){smsg('msgAv',en?'Could not upload the photo. Try again.':'Gagal mengunggah foto. Coba lagi.','err')}};
$('avDel').onclick=async()=>{const en=LANG==='en';if(!confirm(en?'Remove your profile photo?':'Hapus foto profil?'))return;const {error}=await sb.rpc('update_my_avatar',{p_url:null});if(error){smsg('msgAv',en?'Could not remove the photo.':'Gagal menghapus foto.','err');return}
 if(profile)profile.avatar_url=null;renderAvatarSet();renderHello();avCleanup(null);smsg('msgAv',en?'Photo removed':'Foto profil dihapus','ok')};
function renderHello(){const h=$('hello');if(!h||!gated)return;let a=$('helloAv');if(!a){a=document.createElement('span');a.id='helloAv';a.setAttribute('data-nt','');a.style.cssText='display:inline-flex;vertical-align:middle;margin-right:10px';h.prepend(a)}a.innerHTML=avHTML(myName(),profile&&profile.avatar_url,36)}

/* ---------- Chat: tim + pribadi ---------- */
VIEWS.push('chat');
const teamName=()=>(WS&&WS.chat_name)||(LANG==='en'?'Team chat':'Chat tim');
let CH={ws:null,list:[],loading:false,busy:false};
let DM={threads:[],loaded:false,msgs:{},chan:null,uid:null};
let CUR={t:'team'};let TEAM_IDS=new Set();
let TR={ws:null,list:[]};
async function trLoad(){if(!sb||!WS)return;const ws=WS.id;try{const {data,error}=await sb.rpc('team_reads',{p_ws:ws});if(error)throw error;if(!WS||WS.id!==ws)return;TR={ws,list:data||[]};(data||[]).forEach(x=>{if(x.user_id!==(me&&me.id)&&!CARDS.has(x.user_id))CARDS.set(x.user_id,{name:x.name,avatar_url:x.avatar_url})});if(view==='chat'&&CUR.t==='team')keepScroll(()=>renderChat(false))}catch(e){}}
function trOn(row){if(!row||!WS||row.workspace_id!==WS.id||TR.ws!==WS.id)return;const x=TR.list.find(y=>y.user_id===row.user_id);if(x){if(+row.read_id<=+x.read_id)return;x.read_id=row.read_id}else{trLoad();return}if(view==='chat'&&CUR.t==='team')keepScroll(()=>renderChat(false))}
const GKINDS=['group','gmention','gadd'];let GR={list:[],loaded:false,msgs:{},mem:{}};
const grpUnreadTotal=()=>GR.list.reduce((a,g)=>a+(+g.unread||0),0);
const chatKey=()=>'tethreal-chatread-'+(me&&me.id)+'-'+(WS&&WS.id);
const chatLastRead=()=>{try{return +localStorage.getItem(chatKey())||0}catch(e){return 0}};
const viewingChat=()=>view==='chat'&&document.visibilityState==='visible';
function chatUnread(){const lr=chatLastRead();return CH.list.filter(m=>m.id>lr&&m.user_id!==(me&&me.id)).length}
const dmUnreadTotal=()=>DM.threads.reduce((a,t)=>a+(+t.unread||0),0);
function chatBadge(){const team=viewingChat()&&CUR.t==='team'?0:chatUnread();const n=team+dmUnreadTotal()+grpUnreadTotal();const t=n?(n>99?'99+':String(n)):'';['chatN','chatNg','chatNb'].forEach(id=>{const b=$(id);if(b){b.hidden=!n;b.textContent=t}})}
function chatMarkRead(){if(CUR.t==='team'){const max=CH.list.reduce((a,m)=>Math.max(a,m.id),0);if(max){try{localStorage.setItem(chatKey(),String(max))}catch(e){}}
  const ids=NT.list.filter(n=>((n.kind==='chat'||n.kind==='mention')||(n.kind==='unreplied'&&n.ref==='t:'+(WS&&WS.id)))&&!n.read_at&&WS&&n.workspace_id===WS.id).map(n=>n.id);if(ids.length)ntRead(ids);
  if(WS&&sb&&max){const mine=TR.list.find(x=>x.user_id===(me&&me.id));if(!mine||+mine.read_id<max){if(mine)mine.read_id=max;clearTimeout(chatMarkRead.t);const ws=WS.id;chatMarkRead.t=setTimeout(()=>sb.rpc('team_mark_read',{p_ws:ws}).then(()=>{},()=>{}),400)}}}
 else if(CUR.t==='grp'){const g=GR.list.find(x=>x.id===CUR.id);if(g&&+g.unread){g.unread=0;renderThreads()}NT.list.forEach(n=>{if((GKINDS.includes(n.kind)&&n.ref===CUR.id||n.kind==='unreplied'&&n.ref==='g:'+CUR.id)&&!n.read_at)n.read_at=new Date().toISOString()});renderBell();if(sb)sb.rpc('group_mark_read',{p_group:CUR.id}).then(()=>{},()=>{})}
 else{const t=DM.threads.find(x=>x.id===CUR.id);if(t&&+t.unread){t.unread=0;renderThreads()}NT.list.forEach(n=>{if(n.kind==='dm'&&n.ref===CUR.id&&!n.read_at)n.read_at=new Date().toISOString()});renderBell();if(sb)sb.rpc('dm_mark_read',{p_thread:CUR.id}).then(()=>{},()=>{})}
 chatBadge()}
const linkify=t=>esc(t).replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"])/g,u=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`);
// --- tim
async function chatLoad(){if(!sb||!WS)return;const ws=WS.id;CH={ws,list:[],loading:true,busy:false};trLoad();if(CUR.t==='team')renderChat();
 sb.from('workspaces').select('chat_name').eq('id',ws).maybeSingle().then(({data})=>{if(data&&WS&&WS.id===ws){WS.chat_name=data.chat_name||'';const w=WSL.find(x=>x.id===ws);if(w)w.chat_name=WS.chat_name;if(view==='chat'){renderThreads();if(CUR.t==='team')$('chTitle').textContent=teamName()}}},()=>{});
 try{const [{data,error},{data:mem}]=await Promise.all([sb.from('chat_messages').select('*').eq('workspace_id',ws).order('id',{ascending:false}).limit(150),sb.rpc('ws_members',{p_ws:ws})]);if(error)throw error;if(!WS||WS.id!==ws)return;
  TEAM_IDS=new Set((mem||[]).map(m=>m.user_id).filter(id=>id!==(me&&me.id)));(mem||[]).forEach(m=>{if(m.user_id!==(me&&me.id))CARDS.set(m.user_id,{name:(m.name||'').trim()||(LANG==='en'?'te.threal user':'Pengguna te.threal'),avatar_url:m.avatar_url||null})});CH.list=(data||[]).reverse();await loadCards(CH.list.map(m=>m.user_id))}catch(e){}
 CH.loading=false;if(CUR.t==='team')renderChat(true);renderThreads();chatBadge();if(viewingChat()&&CUR.t==='team')chatMarkRead()}
function chatAdd(m){if(!WS||m.workspace_id!==WS.id||CH.list.some(x=>x.id===m.id))return;CH.list.push(m);CH.list.sort((a,b)=>a.id-b.id);if(CH.list.length>300)CH.list=CH.list.slice(-300);
 const go=()=>{if(CUR.t==='team'&&view==='chat'){const el=$('chatList');const near=el&&el.scrollHeight-el.scrollTop-el.clientHeight<140;const top=el.scrollTop;renderChat(near||m.user_id===(me&&me.id));if(!(near||m.user_id===(me&&me.id))){el.scrollTop=top;$('chNew').hidden=false}}
  renderThreads();if(viewingChat()&&CUR.t==='team')chatMarkRead();else chatBadge()};
 if(!cardOf(m.user_id))loadCards([m.user_id]).then(go);else go()}
// --- pribadi
async function dmList(){if(!sb||!me)return;try{const {data,error}=await sb.rpc('dm_list');if(error)throw error;DM.threads=data||[];DM.loaded=true;
  DM.threads.forEach(t=>CARDS.set(t.other,{name:t.name,avatar_url:t.avatar_url}));if(CUR.t==='dm'&&view==='chat'){const el=$('chatList');const near=el&&el.scrollHeight-el.scrollTop-el.clientHeight<140;const top=el.scrollTop;renderChat(false);if(el)el.scrollTop=near?el.scrollHeight:top}if(CUR.t==='dm'&&viewingChat()){const t=DM.threads.find(x=>x.id===CUR.id);if(t&&+t.unread)chatMarkRead()}}catch(e){}renderThreads();chatBadge()}
let dmListT=null;const dmListSoon=()=>{clearTimeout(dmListT);dmListT=setTimeout(dmList,400)};
function dmStart(){if(!sb||!me||DM.uid===me.id)return;DM.uid=me.id;dmList();if(DM.chan){try{sb.removeChannel(DM.chan)}catch(e){}}
 DM.chan=sb.channel('dm-'+me.id).on('postgres_changes',{event:'INSERT',schema:'public',table:'dm_messages'},pl=>{const m=pl.new;if(!m)return;const box=DM.msgs[m.thread_id];
   if(box&&!box.list.some(x=>x.id===m.id)){box.list.push(m);box.list.sort((a,b)=>a.id-b.id)}
   if(CUR.t==='dm'&&CUR.id===m.thread_id&&view==='chat'){const el=$('chatList');const near=el&&el.scrollHeight-el.scrollTop-el.clientHeight<140;const top=el.scrollTop;renderChat(near||m.sender===me.id);if(!(near||m.sender===me.id)){el.scrollTop=top;$('chNew').hidden=false}if(document.visibilityState==='visible')chatMarkRead()}
   dmListSoon()})
  .on('postgres_changes',{event:'UPDATE',schema:'public',table:'dm_threads'},()=>dmListSoon())
  .on('postgres_changes',{event:'INSERT',schema:'public',table:'group_messages'},pl=>{if(pl.new)grpOnMsg(pl.new)})
  .on('postgres_changes',{event:'*',schema:'public',table:'chat_groups'},()=>grpListSoon())
  .on('postgres_changes',{event:'*',schema:'public',table:'chat_group_members'},pl=>grpOnMem(pl)).subscribe();grpList()}
function dmStop(){if(DM.chan){try{sb.removeChannel(DM.chan)}catch(e){}}DM={threads:[],loaded:false,msgs:{},chan:null,uid:null};GR={list:[],loaded:false,msgs:{},mem:{}};CUR={t:'team'}}
async function dmLoad(tid){const box=DM.msgs[tid]={list:[],loading:true};if(CUR.t==='dm'&&CUR.id===tid)renderChat();
 try{const {data,error}=await sb.from('dm_messages').select('*').eq('thread_id',tid).order('id',{ascending:false}).limit(200);if(error)throw error;box.list=(data||[]).reverse()}catch(e){}
 box.loading=false;if(CUR.t==='dm'&&CUR.id===tid){renderChat(true);if(viewingChat())chatMarkRead()}}
function openConv(c){CUR=c;$('grpInfo').hidden=true;$('chatP').classList.add('open');if(c.t==='dm'&&!DM.msgs[c.id])dmLoad(c.id);else if(c.t==='grp'&&!GR.msgs[c.id])grpLoad(c.id);else renderChat(true);renderThreads();if(viewingChat())chatMarkRead();
 setTimeout(()=>{if(matchMedia('(pointer:fine)').matches)$('chatIn').focus()},50)}
async function openDm(tid){if(!DM.threads.some(t=>t.id===tid))await dmList();const t=DM.threads.find(x=>x.id===tid);if(t)openConv({t:'dm',id:t.id,other:t.other})}
// --- grup
const keepScroll=fn=>{const el=$('chatList');const near=el&&el.scrollHeight-el.scrollTop-el.clientHeight<140;const top=el?el.scrollTop:0;fn();if(el)el.scrollTop=near?el.scrollHeight:top};
async function grpList(){if(!sb||!me)return;try{const {data,error}=await sb.rpc('group_list');if(error)throw error;GR.list=data||[];GR.loaded=true;
  if(CUR.t==='grp'&&!GR.list.some(g=>g.id===CUR.id)){CUR={t:'team'};$('grpInfo').hidden=true;if(view==='chat'){$('chatP').classList.remove('open');renderChat(true)}toast(LANG==='en'?'You are no longer in that group':'Kamu sudah tidak ada di grup itu')}
  else if(CUR.t==='grp'&&view==='chat'){keepScroll(()=>renderChat(false));if(!$('grpInfo').hidden)renderGrpInfo();const g=GR.list.find(x=>x.id===CUR.id);if(g&&+g.unread&&viewingChat())chatMarkRead()}}catch(e){}renderThreads();chatBadge()}
let grpListT=null;const grpListSoon=()=>{clearTimeout(grpListT);grpListT=setTimeout(grpList,400)};
async function grpMem(gid){try{const {data,error}=await sb.rpc('group_members',{p_group:gid});if(error)throw error;GR.mem[gid]=data||[];(data||[]).forEach(m=>{if(m.user_id!==(me&&me.id))CARDS.set(m.user_id,{name:m.name,avatar_url:m.avatar_url})})}catch(e){}return GR.mem[gid]||[]}
async function grpLoad(gid){const box=GR.msgs[gid]={list:[],loading:true};if(CUR.t==='grp'&&CUR.id===gid)renderChat();
 try{const [{data,error}]=await Promise.all([sb.from('group_messages').select('*').eq('group_id',gid).order('id',{ascending:false}).limit(200),grpMem(gid)]);if(error)throw error;box.list=(data||[]).reverse();await loadCards(box.list.map(m=>m.sender))}catch(e){}
 box.loading=false;if(CUR.t==='grp'&&CUR.id===gid){renderChat(true);if(viewingChat())chatMarkRead()}}
function grpOnMsg(m){const box=GR.msgs[m.group_id];if(box&&!box.list.some(x=>x.id===m.id)){box.list.push(m);box.list.sort((a,b)=>a.id-b.id)}
 const go=()=>{if(CUR.t==='grp'&&CUR.id===m.group_id&&view==='chat'){const mine=m.sender===(me&&me.id)&&!m.sys;const el=$('chatList');const near=el&&el.scrollHeight-el.scrollTop-el.clientHeight<140;const top=el.scrollTop;renderChat(near||mine);if(!(near||mine)){el.scrollTop=top;$('chNew').hidden=false}if(document.visibilityState==='visible')chatMarkRead()}};
 if(m.sys&&GR.mem[m.group_id])grpMem(m.group_id).then(()=>{go();if(!$('grpInfo').hidden&&CUR.id===m.group_id)renderGrpInfo()});else if(m.sender&&!cardOf(m.sender))loadCards([m.sender]).then(go);else go();
 grpListSoon()}
function grpOnMem(pl){const g=(pl.new&&pl.new.group_id)||(pl.old&&pl.old.group_id);
 if(pl.eventType==='UPDATE'&&pl.new&&g&&GR.mem[g]){const x=GR.mem[g].find(y=>y.user_id===pl.new.user_id);const oldRole=x&&x.role;if(x){x.read_id=pl.new.read_id;x.role=pl.new.role}if(CUR.t==='grp'&&CUR.id===g&&view==='chat')keepScroll(()=>renderChat(false));if(!x||pl.new.role!==oldRole){grpListSoon();if(!$('grpInfo').hidden)renderGrpInfo()}return}
 grpListSoon()}
async function openGroup(gid){if(!GR.list.some(g=>g.id===gid))await grpList();if(GR.list.some(g=>g.id===gid))openConv({t:'grp',id:gid})}
function grpAv(name,size){const sz=size||36,nm=String(name||'?').trim();const ini=nm.split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase()||'#';let h=7;for(const c of nm)h=(h*31+c.charCodeAt(0))>>>0;
 return `<span class="chtag gav" aria-hidden="true" style="width:${sz}px;height:${sz}px;background:${AVC[h%AVC.length]};font-size:${Math.round(sz*.36)}px">${esc(ini)}</span>`}
// --- tampilan
function renderThreads(){const el=$('chThreads');if(!el)return;const en=LANG==='en';const tu=CUR.t==='team'&&viewingChat()?0:chatUnread();const last=CH.list[CH.list.length-1];
 const lastTxt=m=>m?((m.user_id===(me&&me.id)||m.sender===(me&&me.id)?(en?'You: ':'Kamu: '):'')+(typeof callPreview==='function'?callPreview(m.body,m.user_id===(me&&me.id)||m.sender===(me&&me.id)):m.body)):'';
 let h=`<button type="button" class="cht${CUR.t==='team'?' on':''}" data-conv="team"><span class="chtag" aria-hidden="true">#</span><span class="ctx"><b>${esc(teamName())}</b><small>${esc(last?lastTxt(last):(WS?WS.name:''))}</small></span>${tu?`<span class="nbadge">${tu}</span>`:''}</button>`;
 const items=DM.threads.map(t=>({k:'dm',at:String(t.last_at||''),t})).concat(GR.list.map(g=>({k:'grp',at:String(g.last_at||''),t:g}))).sort((a,b)=>b.at.localeCompare(a.at));
 h+=items.map(({k,t})=>{if(k==='grp'){const on=CUR.t==='grp'&&CUR.id===t.id;const u=on&&viewingChat()?0:+t.unread;const who=t.last_sender?(t.last_sender===me.id?(en?'You: ':'Kamu: '):(t.last_name?t.last_name+': ':'')):'';
   return `<button type="button" class="cht${on?' on':''}" data-conv="g:${esc(t.id)}">${grpAv(t.name,36)}<span class="ctx"><b>${esc(t.name)}</b><small>${esc(t.last_body?who+callPreview(t.last_body,t.last_sender===(me&&me.id)):(en?t.members+' members':t.members+' anggota'))}</small></span>${u?`<span class="nbadge">${u}</span>`:''}</button>`}
  const u=CUR.t==='dm'&&CUR.id===t.id&&viewingChat()?0:+t.unread;return `<button type="button" class="cht${CUR.t==='dm'&&CUR.id===t.id?' on':''}" data-conv="${esc(t.id)}">${avHTML(t.name,t.avatar_url,36)}<span class="ctx"><b>${esc(t.name)}</b><small>${esc(t.last_body?((t.last_sender===me.id&&!callLog(t.last_body)?(en?'You: ':'Kamu: '):'')+callPreview(t.last_body,t.last_sender===me.id)):(en?'No messages yet':'Belum ada pesan'))}</small></span>${u?`<span class="nbadge">${u}</span>`:''}</button>`}).join('');
 if(DM.loaded&&GR.loaded&&!items.length)h+=`<p class="note" style="padding:12px 14px;margin:0">${en?'No private chats or groups yet. Tap “+ Group” or “+ Private” and add people by email.':'Belum ada chat pribadi atau grup. Klik “+ Grup” atau “+ Pribadi” lalu tambahkan orang lewat email.'}</p>`;
 el.innerHTML=h}
function renderChat(scroll){const el=$('chatList');if(!el)return;if($('chatRpl')&&typeof rplUI==='function')rplUI();const en=LANG==='en';{const lockT=CUR.t==='team'&&myRank()<1;$('chatIn').disabled=lockT;$('chatSend').disabled=lockT;$('chatIn').placeholder=lockT?(en?'Team chat in this workspace needs the Standard plan.':'Chat tim di workspace ini perlu paket Standard.'):(en?'Write a message… (type @ to tag)':'Tulis pesan… (ketik @ untuk tag)')}const myId=me&&me.id;let list,loading,head,sub,emptyTxt;
 if(CUR.t==='team'){list=CH.list.map(m=>({id:m.id,uid:m.user_id,body:m.body,rp:m.reply,at:m.created_at,name:(cardOf(m.user_id)||{}).name||m.user_name||(en?'Former member':'Mantan anggota'),ments:m.mentions||[],all:!!m.mention_all}));loading=CH.loading;
  head=`<span class="chtag" aria-hidden="true">#</span>`;$('chTitle').textContent=teamName();sub=WS?WS.name+(en?' · everyone in this workspace':' · semua anggota workspace'):'';emptyTxt=en?'No messages yet. Say hi to your team!':'Belum ada pesan. Sapa tim kamu!'}
 else if(CUR.t==='grp'){const g=GR.list.find(x=>x.id===CUR.id)||{name:'',members:0};const box=GR.msgs[CUR.id]||{list:[],loading:true};const nmem=(GR.mem[CUR.id]||[]).length||+g.members||0;
  list=box.list.map(m=>({id:m.id,uid:m.sys?null:m.sender,body:m.body,rp:m.reply,at:m.created_at,sys:m.sys,name:m.sender===myId?myName():((cardOf(m.sender)||{}).name||m.sender_name||(en?'Former member':'Mantan anggota')),ments:m.mentions||[],all:!!m.mention_all}));loading=box.loading;
  head=grpAv(g.name,36);$('chTitle').textContent=g.name||'';sub=en?`Group · ${nmem} members`:`Grup · ${nmem} anggota`;emptyTxt=en?'No messages yet. Say hi to the group!':'Belum ada pesan. Sapa anggota grup!'}
 else{const t=DM.threads.find(x=>x.id===CUR.id)||{};const box=DM.msgs[CUR.id]||{list:[],loading:true};const oc=cardOf(CUR.other)||{name:t.name,avatar_url:t.avatar_url};
  list=box.list.map(m=>({id:m.id,uid:m.sender,body:m.body,rp:m.reply,at:m.created_at,name:m.sender===myId?myName():oc.name}));loading=box.loading;
  head=avHTML(oc.name,oc.avatar_url,36);$('chTitle').textContent=oc.name||'';sub=en?'Private chat':'Chat pribadi';emptyTxt=en?`Start chatting with ${oc.name||''}. Only the two of you can see these messages.`:`Mulai ngobrol dengan ${oc.name||''}. Pesan ini hanya bisa dilihat kalian berdua.`}
 $('chAv').innerHTML=head;$('chatWs').textContent=sub;$('chRename').hidden=!((CUR.t==='team'&&WS)||CUR.t==='grp');$('chInfo').hidden=CUR.t!=='grp';$('chCall').hidden=$('chVid').hidden=!(CUR.t==='dm'||CUR.t==='grp');
 if(loading){el.innerHTML=`<p class="cempty">${en?'Loading messages…':'Memuat pesan…'}</p>`;return}
 if(!list.length){el.innerHTML=`<p class="cempty">${esc(emptyTxt)}</p>`;return}
 let day='',h='',prev=null;const hl=mentionRx();const t=CUR.t==='dm'?DM.threads.find(x=>x.id===CUR.id):null;const lastMine=[...list].reverse().find(m=>m.uid===myId&&!m.sys);
 const gOthers=(CUR.t==='grp'?(GR.mem[CUR.id]||[]):CUR.t==='team'&&WS&&TR.ws===WS.id?TR.list:[]).filter(x=>x.user_id!==myId);const gRcpt=id=>{const r=gOthers.filter(x=>+x.read_id>=id).length;return !r?(en?'Sent':'Terkirim'):r===gOthers.length?(en?'Read by everyone':'Dibaca semua'):(en?`Read by ${r} of ${gOthers.length}`:`Dibaca ${r} dari ${gOthers.length}`)};
 list.forEach((m,i)=>{const d=new Date(m.at);const dk=d.toDateString();if(dk!==day){day=dk;prev=null;const td=new Date(),yd=new Date(Date.now()-864e5);h+=`<div class="cday">${dk===td.toDateString()?(en?'Today':'Hari ini'):dk===yd.toDateString()?(en?'Yesterday':'Kemarin'):d.toLocaleDateString(LOC(),{weekday:'long',day:'numeric',month:'long'})}</div>`}
  if(m.sys){h+=`<div class="csys">${esc(m.body)}</div>`;prev=null;return}
  const mine=m.uid===myId,cont=prev&&prev.uid===m.uid&&(d-new Date(prev.at))<5*60e3;const c=cardOf(m.uid)||{};const ment=!mine&&(m.all||(m.ments||[]).includes(myId));
  const tm=d.toLocaleTimeString(LOC(),{hour:'2-digit',minute:'2-digit'});
  const clog=callLog(m.body);const big=!clog&&!m.rp&&emoOnly(m.body);h+=`<div class="cm${mine?' me':''}${cont?' cont':''}${ment?' ment':''}${big?' cbig':''}${clog?' clog':''}" data-mid="${m.id}">${avHTML(m.name,c.avatar_url,30)}<div class="cw"><span class="cn">${esc(m.name||(en?'Member':'Anggota'))}</span><div class="cb" tabindex="0" aria-haspopup="menu">${m.rp&&typeof m.rp==='object'?`<button type="button" class="crq" data-jump="${+m.rp.id||0}"><b>${esc(m.rp.uid&&m.rp.uid===myId?(en?'You':'Kamu'):String(m.rp.name||'').slice(0,60))}</b><span>${esc(String(m.rp.body||'').slice(0,160))}</span></button>`:''}${clog?callLogHTML(clog,mine):hlBody(m.body,hl)}<span class="ctm" aria-label="${tm}">${tm}</span></div><span class="crpi" aria-hidden="true">↩</span>${t&&lastMine&&m.id===lastMine.id?`<span class="crd">${+t.other_read>=m.id?(en?'Read':'Dibaca'):(en?'Sent':'Terkirim')}</span>`:''}${CUR.t!=='dm'&&gOthers.length&&lastMine&&m.id===lastMine.id?`<button type="button" class="crd crdb" data-rcpt="${m.id}" aria-haspopup="dialog">${gRcpt(m.id)}</button>`:''}</div></div>`;prev=m});
 el.innerHTML=h;if(scroll){el.scrollTop=el.scrollHeight;$('chNew').hidden=true}if(typeof callBarCheck==='function')setTimeout(()=>callBarCheck(),0)}
// --- sebut anggota (@)
function mentionPool(){const en=LANG==='en';if(CUR.t==='grp'){const L=(GR.mem[CUR.id]||[]).filter(x=>x.user_id!==(me&&me.id)&&x.name).map(x=>({id:x.user_id,name:x.name,av:x.avatar_url})).sort((a,b)=>a.name.localeCompare(b.name));return [{id:'all',name:en?'everyone':'semua',all:true}].concat(L)}
 if(CUR.t==='dm'){const t=DM.threads.find(x=>x.id===CUR.id);const c=cardOf(CUR.other)||{name:t&&t.name};return c&&c.name?[{id:CUR.other,name:c.name,av:c.avatar_url}]:[]}
 const L=[];CARDS.forEach((c,id)=>{if(TEAM_IDS.has(id)&&c.name)L.push({id,name:c.name,av:c.avatar_url})});L.sort((a,b)=>a.name.localeCompare(b.name));return [{id:'all',name:en?'everyone':'semua',all:true}].concat(L)}
function mentionRx(){const names=new Set();CARDS.forEach(c=>{if(c&&c.name)names.add(c.name)});names.add(myName());names.add('semua');names.add('everyone');
 const arr=[...names].filter(Boolean).sort((a,b)=>b.length-a.length).map(n=>esc(n).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));return arr.length?new RegExp('@('+arr.join('|')+')(?![\\w])','gi'):null}
function hlBody(body,rx){let x=linkify(body);if(rx)x=x.replace(rx,(m)=>`<span class="mt">${m}</span>`);return x}
let MP={open:false,items:[],i:0,start:0};
function mpUpdate(){const ta=$('chatIn');const pos=ta.selectionStart,txt=ta.value.slice(0,pos);const mm=/(^|\s)@([^\s@]{0,30})$/.exec(txt);
 if(!mm||ta.disabled){mpClose();return}const q=mm[2].toLowerCase();MP.start=pos-mm[2].length-1;
 MP.items=mentionPool().filter(u=>u.name.toLowerCase().split(/\s+/).some(w=>w.startsWith(q))||u.name.toLowerCase().startsWith(q)).slice(0,8);
 if(!MP.items.length){mpClose();return}MP.open=true;MP.i=Math.min(MP.i,MP.items.length-1);const en=LANG==='en';
 $('mPick').innerHTML=MP.items.map((u,k)=>`<button type="button" class="mpi${k===MP.i?' on':''}" role="option" aria-selected="${k===MP.i}" data-mpi="${k}">${u.all?'<span class="chtag" style="width:28px;height:28px;border-radius:50%;font-size:13px">@</span>':avHTML(u.name,u.av,28)}<span>${esc(u.name)}</span>${u.all?`<small>${en?'notify everyone':'beri tahu semua'}</small>`:''}</button>`).join('');$('mPick').hidden=false}
function mpClose(){MP.open=false;MP.i=0;$('mPick').hidden=true}
function mpPick(k){const u=MP.items[k];if(!u)return;const ta=$('chatIn');const pos=ta.selectionStart;const ins='@'+u.name+' ';ta.value=ta.value.slice(0,MP.start)+ins+ta.value.slice(pos);const np=MP.start+ins.length;ta.setSelectionRange(np,np);ta.focus();mpClose();chatGrow()}
$('chatIn').addEventListener('input',mpUpdate);$('chatIn').addEventListener('click',mpUpdate);
$('chatIn').addEventListener('keydown',e=>{if(!MP.open)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();e.stopImmediatePropagation();MP.i=(MP.i+(e.key==='ArrowDown'?1:-1)+MP.items.length)%MP.items.length;mpUpdate()}
 else if(e.key==='Enter'||e.key==='Tab'){e.preventDefault();e.stopImmediatePropagation();mpPick(MP.i)}else if(e.key==='Escape'){e.preventDefault();mpClose()}},true);
$('mPick').addEventListener('mousedown',e=>{const b=e.target.closest('[data-mpi]');if(b){e.preventDefault();mpPick(+b.dataset.mpi)}});
$('chatIn').addEventListener('blur',()=>setTimeout(mpClose,150));
function extractMentions(body){const ids=new Set();let all=false;const low=body.toLowerCase();
 if(/@(semua|everyone|all)(?![\w])/i.test(body))all=true;
 mentionPool().filter(u=>!u.all).sort((a,b)=>b.name.length-a.name.length).forEach(u=>{const i=low.indexOf('@'+u.name.toLowerCase());if(i>=0){const nx=low.charAt(i+u.name.length+1);if(!nx||!/[\w]/.test(nx))ids.add(u.id)}});return {ids:[...ids],all}}
$('chNewBtn').onclick=()=>{const el=$('chatList');el.scrollTo({top:el.scrollHeight,behavior:'smooth'});$('chNew').hidden=true};
$('chatList').addEventListener('scroll',()=>{const el=$('chatList');if(el.scrollHeight-el.scrollTop-el.clientHeight<60)$('chNew').hidden=true});
$('chThreads').onclick=e=>{const b=e.target.closest('[data-conv]');if(!b)return;const k=b.dataset.conv;if(k==='team')openConv({t:'team'});else if(k.startsWith('g:'))openGroup(k.slice(2));else openDm(k)};
$('chRename').onclick=()=>{if(CUR.t==='grp')grpRename();else teamRename()};
async function grpRename(){const en=LANG==='en';const g=GR.list.find(x=>x.id===CUR.id);if(!g)return;const v=prompt(en?'Group name (max 60 characters). Everyone in the group sees the new name.':'Nama grup (maks. 60 karakter). Semua anggota grup melihat nama baru ini.',g.name);if(v===null||!v.trim()||v.trim()===g.name)return;
 const {data,error}=await sb.rpc('group_rename',{p_group:g.id,p_name:v});if(error){toast(en?'Could not rename the group':'Gagal mengganti nama grup');return}g.name=data||v.trim();renderChat();renderThreads();if(!$('grpInfo').hidden)renderGrpInfo();toast(en?'Group renamed':'Nama grup diganti')}
async function teamRename(){if(!WS)return;const en=LANG==='en';const cur=WS.chat_name||'';const v=prompt(en?`Team chat name for "${WS.name}" (only changes the chat name, max 40 characters). Leave empty to reset.`:`Nama chat tim untuk "${WS.name}" (hanya mengganti nama chat, maks. 40 karakter). Kosongkan untuk kembali ke "Chat tim".`,cur);if(v===null)return;
 const {data,error}=await sb.rpc('rename_team_chat',{p_ws:WS.id,p_name:v});if(error){toast(en?'Could not rename the chat':'Gagal mengganti nama chat');return}
 WS.chat_name=data||'';const w=WSL.find(x=>x.id===WS.id);if(w)w.chat_name=WS.chat_name;renderChat();renderThreads();toast(en?'Chat renamed':'Nama chat diganti')}
$('chBack').onclick=()=>{$('chatP').classList.remove('open');renderThreads()};
$('dmNewBtn').onclick=()=>{const f=$('dmFind'),open=f.hidden;f.hidden=!open;if(open){$('grpNew').hidden=true;$('grpNewBtn').setAttribute('aria-expanded','false')}$('dmNewBtn').setAttribute('aria-expanded',String(open));if(open){$('dmRes').innerHTML='';$('dmEmail').value='';$('dmEmail').focus()}};
$('dmFind').onsubmit=async e=>{e.preventDefault();const en=LANG==='en';const em=$('dmEmail').value.trim().toLowerCase();if(!em)return;
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){$('dmRes').innerHTML=`<p class="note">${en?'Type the full email address.':'Ketik alamat email lengkap.'}</p>`;return}
 if(me&&em===String(me.email).toLowerCase()){$('dmRes').innerHTML=`<p class="note">${en?'That is your own email.':'Itu email kamu sendiri.'}</p>`;return}
 $('dmRes').innerHTML=`<p class="note">${en?'Searching…':'Mencari…'}</p>`;
 try{const {data,error}=await sb.rpc('dm_find',{p_email:em});if(error)throw error;const u=(data||[])[0];
  if(!u){$('dmRes').innerHTML=`<p class="note">${en?'No te.threal account uses that email.':'Belum ada akun te.threal dengan email itu.'}</p>`;return}
  CARDS.set(u.id,{name:u.name,avatar_url:u.avatar_url});
  $('dmRes').innerHTML=`<div class="dmcard">${avHTML(u.name,u.avatar_url,36)}<b>${esc(u.name)}</b><button type="button" class="btn sm" data-dmstart="${esc(u.id)}">${en?'Chat':'Mulai chat'}</button></div>`}
 catch(err){$('dmRes').innerHTML=`<p class="note">${en?'Search failed. Try again.':'Gagal mencari. Coba lagi.'}</p>`}};
$('dmRes').onclick=async e=>{const b=e.target.closest('[data-dmstart]');if(!b)return;b.disabled=true;
 try{const {data:tid,error}=await sb.rpc('dm_open',{p_other:b.dataset.dmstart});if(error)throw error;$('dmFind').hidden=true;$('dmNewBtn').setAttribute('aria-expanded','false');await dmList();
  if(!DM.threads.some(t=>t.id===tid)){const c=CARDS.get(b.dataset.dmstart)||{};DM.threads.unshift({id:tid,other:b.dataset.dmstart,name:c.name,avatar_url:c.avatar_url,unread:0});renderThreads()}
  openConv({t:'dm',id:tid,other:b.dataset.dmstart})}
 catch(err){b.disabled=false;toast(LANG==='en'?'Could not start the chat':'Gagal memulai chat')}};
// --- bikin grup & info grup
const GN={picked:new Map()};const emailOk=em=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em);
async function findByEmail(em){const en=LANG==='en';em=String(em||'').trim().toLowerCase();if(!em)return {err:''};if(!emailOk(em))return {err:en?'Type the full email address.':'Ketik alamat email lengkap.'};
 if(me&&em===String(me.email).toLowerCase())return {err:en?'That is your own email.':'Itu email kamu sendiri.'};
 try{const {data,error}=await sb.rpc('dm_find',{p_email:em});if(error)throw error;const u=(data||[])[0];if(!u)return {err:en?'No approved te.threal account uses that email.':'Belum ada akun te.threal (yang sudah disetujui) dengan email itu.'};CARDS.set(u.id,{name:u.name,avatar_url:u.avatar_url});return {u}}
 catch(e){return {err:en?'Search failed. Try again.':'Gagal mencari. Coba lagi.'}}}
function renderGrpPick(){const en=LANG==='en';
 const q=[];CARDS.forEach((c,id)=>{if(TEAM_IDS.has(id)&&c.name&&!GN.picked.has(id))q.push({id,...c})});q.sort((a,b)=>a.name.localeCompare(b.name));
 $('grpQuick').innerHTML=q.length?`<small class="note" style="width:100%">${en?'From this workspace:':'Dari workspace ini:'}</small>`+q.map(u=>`<button type="button" class="gchip" data-gq="${esc(u.id)}">${avHTML(u.name,u.avatar_url,22)}+ ${esc(u.name)}</button>`).join(''):'';
 $('grpPicked').innerHTML=[...GN.picked].map(([id,u])=>`<button type="button" class="gchip on" data-gx="${esc(id)}" aria-label="${en?'Remove':'Hapus'} ${esc(u.name)}">${avHTML(u.name,u.avatar_url,22)}${esc(u.name)}<span class="x" aria-hidden="true">×</span></button>`).join('');
 $('grpCreate').textContent=(en?'Create group':'Buat grup')+(GN.picked.size?` (${GN.picked.size+1})`:'')}
function grpFormReset(){GN.picked.clear();$('grpName').value='';$('grpEmail').value='';$('grpMsg').textContent='';renderGrpPick()}
$('grpNewBtn').onclick=()=>{if(!planGate(1,'chat'))return;const f=$('grpNew'),open=f.hidden;f.hidden=!open;$('grpNewBtn').setAttribute('aria-expanded',String(open));
 if(open){$('dmFind').hidden=true;$('dmNewBtn').setAttribute('aria-expanded','false');grpFormReset();if(WS&&CH.ws!==WS.id&&!CH.loading)chatLoad().then(renderGrpPick);$('grpName').focus()}};
$('grpCancel').onclick=()=>{$('grpNew').hidden=true;$('grpNewBtn').setAttribute('aria-expanded','false');grpFormReset()};
$('grpFindBtn').onclick=async()=>{const b=$('grpFindBtn');b.disabled=true;$('grpMsg').textContent=LANG==='en'?'Searching…':'Mencari…';const r=await findByEmail($('grpEmail').value);b.disabled=false;
 if(r.u){GN.picked.set(r.u.id,{name:r.u.name,avatar_url:r.u.avatar_url});$('grpEmail').value='';$('grpMsg').textContent='';renderGrpPick();$('grpEmail').focus()}else $('grpMsg').textContent=r.err};
$('grpEmail').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('grpFindBtn').click()}});
$('grpQuick').onclick=e=>{const b=e.target.closest('[data-gq]');if(!b)return;const c=CARDS.get(b.dataset.gq)||{};GN.picked.set(b.dataset.gq,{name:c.name,avatar_url:c.avatar_url});renderGrpPick()};
$('grpPicked').onclick=e=>{const b=e.target.closest('[data-gx]');if(!b)return;GN.picked.delete(b.dataset.gx);renderGrpPick()};
$('grpNew').onsubmit=async e=>{e.preventDefault();const en=LANG==='en';const name=$('grpName').value.trim();
 if(!name){$('grpMsg').textContent=en?'Give the group a name.':'Isi nama grup dulu.';$('grpName').focus();return}
 if(!GN.picked.size){$('grpMsg').textContent=en?'Add at least one member.':'Tambahkan minimal satu anggota.';$('grpEmail').focus();return}
 const b=$('grpCreate');b.disabled=true;$('grpMsg').textContent=en?'Creating…':'Membuat grup…';
 try{const {data:gid,error}=await sb.rpc('group_create',{p_name:name,p_members:[...GN.picked.keys()]});if(error)throw error;
  $('grpNew').hidden=true;$('grpNewBtn').setAttribute('aria-expanded','false');grpFormReset();await grpList();openGroup(gid);toast(en?'Group created':'Grup dibuat')}
 catch(err){$('grpMsg').textContent=/plan required/.test(String(err&&err.message))?(en?'Groups need the Standard plan.':'Grup perlu paket Standard.'):(en?'Could not create the group. Try again.':'Gagal membuat grup. Coba lagi.')}
 b.disabled=false};
function renderGrpInfo(){const en=LANG==='en';const g=GR.list.find(x=>x.id===CUR.id);if(!g||CUR.t!=='grp'){$('grpInfo').hidden=true;return}const mem=GR.mem[g.id]||[];const myId=me&&me.id;const iOwn=mem.some(x=>x.user_id===myId&&x.role==='owner');
 $('giAv').innerHTML=grpAv(g.name,48);$('giName').textContent=g.name;$('giCount').textContent=en?`${mem.length||g.members} members`:`${mem.length||g.members} anggota`;
 $('giList').innerHTML=mem.map(x=>`<div class="gimem">${avHTML(x.name,x.avatar_url,32)}<b>${esc(x.name)}${x.user_id===myId?(en?' (you)':' (kamu)'):''}</b>${x.role==='owner'?`<span class="gibadge">Admin</span>`:''}${iOwn&&x.user_id!==myId?`<button type="button" class="btn ghost sm" data-gkick="${esc(x.user_id)}">${en?'Remove':'Keluarkan'}</button>`:''}</div>`).join('')||`<p class="note">${en?'Loading…':'Memuat…'}</p>`}
$('chInfo').onclick=()=>{if(CUR.t!=='grp')return;$('grpInfo').hidden=false;$('giMsg').textContent='';$('giEmail').value='';renderGrpInfo();grpMem(CUR.id).then(renderGrpInfo);setTimeout(()=>$('giBack').focus(),30)};
$('giBack').onclick=()=>{$('grpInfo').hidden=true;$('chInfo').focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('grpInfo').hidden&&view==='chat'){$('grpInfo').hidden=true}});
$('giRename').onclick=()=>grpRename();
$('giList').onclick=async e=>{const b=e.target.closest('[data-gkick]');if(!b)return;const en=LANG==='en';const gid=CUR.id;const c=cardOf(b.dataset.gkick)||{};
 if(!confirm(en?`Remove ${c.name||'this member'} from the group?`:`Keluarkan ${c.name||'anggota ini'} dari grup?`))return;b.disabled=true;
 const {error}=await sb.rpc('group_remove',{p_group:gid,p_user:b.dataset.gkick});if(error){b.disabled=false;toast(en?'Could not remove the member':'Gagal mengeluarkan anggota');return}
 await grpMem(gid);renderGrpInfo();grpListSoon();toast(en?'Member removed':'Anggota dikeluarkan')};
$('giAdd').onsubmit=async e=>{e.preventDefault();const en=LANG==='en';const gid=CUR.id;$('giMsg').textContent=en?'Searching…':'Mencari…';const r=await findByEmail($('giEmail').value);if(!r.u){$('giMsg').textContent=r.err;return}
 if((GR.mem[gid]||[]).some(x=>x.user_id===r.u.id)){$('giMsg').textContent=en?`${r.u.name} is already in the group.`:`${r.u.name} sudah ada di grup.`;return}
 const {error}=await sb.rpc('group_add',{p_group:gid,p_user:r.u.id});if(error){$('giMsg').textContent=/full/.test(error.message)?(en?'The group is full (50 members).':'Grup sudah penuh (50 anggota).'):(en?'Could not add the member.':'Gagal menambahkan anggota.');return}
 $('giEmail').value='';$('giMsg').textContent=en?`${r.u.name} added`:`${r.u.name} ditambahkan`;await grpMem(gid);renderGrpInfo();grpListSoon()};
$('giLeave').onclick=async()=>{const en=LANG==='en';const g=GR.list.find(x=>x.id===CUR.id);if(!g)return;
 if(!confirm(en?`Leave "${g.name}"? You will stop getting its messages.`:`Keluar dari grup "${g.name}"? Kamu tidak akan menerima pesannya lagi.`))return;
 const {error}=await sb.rpc('group_remove',{p_group:g.id,p_user:me.id});if(error){toast(en?'Could not leave the group':'Gagal keluar dari grup');return}
 GR.list=GR.list.filter(x=>x.id!==g.id);delete GR.msgs[g.id];delete GR.mem[g.id];CUR={t:'team'};$('grpInfo').hidden=true;$('chatP').classList.remove('open');renderChat(true);renderThreads();chatBadge();toast(en?'You left the group':'Kamu keluar dari grup')};
const chatGrow=()=>{const t=$('chatIn');t.style.height='auto';t.style.height=Math.min(160,t.scrollHeight)+'px'};
$('chatIn').addEventListener('input',chatGrow);
$('chatIn').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(pointer:fine)').matches){e.preventDefault();$('chatForm').requestSubmit()}});
/* Balas pesan (geser ke kanan / tekan lama → Balas), seperti WhatsApp & iMessage */
let RPL=null;
const rplVal=()=>RPL&&RPL.key===rplKey()?{id:RPL.id,uid:RPL.uid||null,name:String(RPL.name||'').slice(0,60),body:String(RPL.body||'').replace(/\s+/g,' ').slice(0,160)}:null;
const rplKey=()=>CUR.t+':'+(CUR.id||'');
function rplSet(m){const en=LANG==='en';if(!m||m.sys)return;const myId=me&&me.id;const uid=m.user_id||m.sender;const name=uid===myId?myName():((cardOf(uid)||{}).name||m.user_name||m.sender_name||(CUR.t==='dm'?((DM.threads.find(x=>x.id===CUR.id)||{}).name||''):'')||(en?'Member':'Anggota'));
 RPL={id:m.id,uid,name,body:m.body,key:rplKey()};rplUI();const t=$('chatIn');if(t&&!t.disabled){t.focus({preventScroll:true})}if(navigator.vibrate)try{navigator.vibrate(8)}catch(e){}}
function rplClear(){RPL=null;rplUI()}
function rplUI(){const en=LANG==='en';let bar=$('chatRpl');if(!bar){bar=document.createElement('div');bar.id='chatRpl';bar.className='crbar';$('chatForm').parentNode.insertBefore(bar,$('chatForm'))}
 if(!RPL||RPL.key!==rplKey()){bar.hidden=true;bar.innerHTML='';return}bar.hidden=false;
 bar.innerHTML=`<div class="crbar-q"><b>${en?'Replying to':'Membalas'} ${esc(RPL.uid&&me&&RPL.uid===me.id?(en?'yourself':'diri sendiri'):RPL.name)}</b><span>${esc(String(RPL.body||'').replace(/\s+/g,' ').slice(0,140))}</span></div><button type="button" class="crbar-x" aria-label="${en?'Cancel reply':'Batal membalas'}">×</button>`;
 bar.querySelector('.crbar-x').onclick=()=>{rplClear();$('chatIn').focus()}}
function rplJump(id){const row=document.querySelector(`#chatList .cm[data-mid="${id}"]`);if(!row){toast(LANG==='en'?'The original message is no longer loaded':'Pesan aslinya sudah tidak ada di daftar');return}
 row.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});row.classList.remove('flash');void row.offsetWidth;row.classList.add('flash');setTimeout(()=>row.classList.remove('flash'),1400)}
$('chatIn').addEventListener('keydown',e=>{if(e.key==='Escape'&&RPL){e.preventDefault();rplClear()}});
$('chatForm').onsubmit=async e=>{e.preventDefault();const t=$('chatIn'),stk=CH.stk||'';CH.stk='';const body=stk||t.value.trim();if(!body||CH.busy)return;CH.busy=true;$('chatSend').disabled=true;
 try{if(CUR.t==='team'){if(!WS)throw 0;const mx=extractMentions(body);const {data,error}=await sb.from('chat_messages').insert({workspace_id:WS.id,body,mentions:mx.ids,mention_all:mx.all,reply:rplVal()}).select().single();if(error)throw error;if(!stk){t.value='';chatGrow()}chatAdd(data)}
  else if(CUR.t==='grp'){const gid=CUR.id;const mx=extractMentions(body);const {data,error}=await sb.from('group_messages').insert({group_id:gid,body,mentions:mx.ids,mention_all:mx.all,reply:rplVal()}).select().single();if(error)throw error;if(!stk){t.value='';chatGrow()}
   const box=GR.msgs[gid];if(box&&!box.list.some(x=>x.id===data.id)){box.list.push(data);box.list.sort((a,b)=>a.id-b.id)}const g=GR.list.find(x=>x.id===gid);if(g){g.last_body=data.body;g.last_sender=me.id;g.last_at=data.created_at}renderChat(true);renderThreads()}
  else{const tid=CUR.id;const {data,error}=await sb.from('dm_messages').insert({thread_id:tid,body,reply:rplVal()}).select().single();if(error)throw error;if(!stk){t.value='';chatGrow()}
   const box=DM.msgs[tid];if(box&&!box.list.some(x=>x.id===data.id)){box.list.push(data);box.list.sort((a,b)=>a.id-b.id)}const th=DM.threads.find(x=>x.id===tid);if(th){th.last_body=data.body;th.last_sender=me.id;th.last_at=data.created_at;DM.threads.sort((a,b)=>String(b.last_at).localeCompare(String(a.last_at)))}renderChat(true);renderThreads()}if(!t.value)rplClear()}
 catch(err){toast(LANG==='en'?'Message not sent. Check your connection.':'Pesan gagal terkirim. Cek koneksi.')}
 CH.busy=false;$('chatSend').disabled=false;t.focus()};

/* Emoji & stiker di chat. Pesan yang isinya cuma 1-3 emoji tampil besar sebagai stiker. */
const EMO_SEG=typeof Intl!=='undefined'&&Intl.Segmenter?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
const emoSplit=s=>EMO_SEG?[...EMO_SEG.segment(s)].map(x=>x.segment):Array.from(s);
function emoOnly(b){b=String(b||'').trim();if(!b||b.length>40||!/^[\p{Extended_Pictographic}\p{Emoji_Component}‍️⃣\s]+$/u.test(b)||!/\p{Extended_Pictographic}/u.test(b))return 0;const n=emoSplit(b.replace(/\s+/g,'')).length;return n<=3?n:0}
const EMO_CATS=[['smile','😀',['😀😃😄😁😆😅🤣😂🙂🙃🫠😉😊😇🥰😍🤩😘😗😚😙🥲😋😛😜🤪😝🤑🤗🤭🫢🫣🤫🤔🫡🤐🤨😐😑😶🫥😏😒🙄😬🤥😌😔😪🤤😴😷🤒🤕🤢🤮🤧🥵🥶🥴😵🤯🤠🥳🥸😎🤓🧐😕🫤😟🙁😮😯😲😳🥺🥹😦😧😨😰😥😢😭😱😖😣😞😓😩😫🥱😤😡😠🤬😈👿💀☠️💩🤡👹👺👻👽👾🤖😺😸😹😻😼😽🙀😿😾🙈🙉🙊']],
 ['hand','👍',['👋🤚🖐️✋🖖🫱🫲🫳🫴👌🤌🤏✌️🤞🫰🤟🤘🤙👈👉👆🖕👇☝️🫵👍👎✊👊🤛🤜👏🙌🫶👐🤲🤝🙏✍️💅🤳💪🦾🧠👀👁️👅👄🫦💋👶🧒👦👧🧑👱👨🧔👩🧓👴👵🙍🙎🙅🙆💁🙋🧏🙇🤦🤷👮🕵️💂🥷👷🤴👸👳👲🧕🤵👰🤰🫄🤱👼🎅🤶🦸🦹🧙🧚🧛🧜🧝🧞🧟💆💇🚶🧍🧎🏃💃🕺👯🧖🧗🤺🏇⛷️🏂🏌️🏄🚣🏊⛹️🏋️🚴🚵🤸🤼🤽🤾🤹🧘']],
 ['heart','❤️',['❤️🧡💛💚💙💜🖤🤍🤎🩷🩵🩶💔❤️‍🔥❤️‍🩹❣️💕💞💓💗💖💘💝💟💌💯💢💥💫💦💨🕳️💬👁️‍🗨️🗨️🗯️💭💤✨🌟⭐🔥🎉🎊🎈🎁🏆🥇🥈🥉🏅🎖️🎗️✅❌⭕❗❓‼️⁉️⚠️🚫💲💰💸💵💶💳🧾📈📉📊📌📍📎✏️📝📅📆⏰⌛⏳📣📢🔔🔕🎵🎶🎤🎧📷📸🎥📹🎬📱💻⌨️🖥️🖨️💡🔑🔒🔓']],
 ['food','🍕',['🍏🍎🍐🍊🍋🍌🍉🍇🍓🫐🍈🍒🍑🥭🍍🥥🥝🍅🍆🥑🥦🥬🥒🌶️🫑🌽🥕🫒🧄🧅🥔🍠🥐🥯🍞🥖🥨🧀🥚🍳🧈🥞🧇🥓🥩🍗🍖🌭🍔🍟🍕🫓🥪🥙🧆🌮🌯🫔🥗🥘🫕🥫🍝🍜🍲🍛🍣🍱🥟🦪🍤🍙🍚🍘🍥🥠🥮🍢🍡🍧🍨🍦🥧🧁🍰🎂🍮🍭🍬🍫🍿🍩🍪🌰🥜🍯🥛🍼🫖☕🍵🧃🥤🧋🍶🍺🍻🥂🍷🥃🍸🍹🧉🍾🧊']],
 ['travel','✈️',['🌍🌎🌏🗺️🏔️⛰️🌋🗻🏕️🏖️🏜️🏝️🏞️🏟️🏛️🏗️🏘️🏠🏡🏢🏣🏤🏥🏦🏨🏩🏪🏫🏬🏭🏯🏰💒🗼🗽⛪🕌🛕🕍⛩️🕋⛲⛺🌁🌃🏙️🌄🌅🌆🌇🌉🎠🎡🎢🚂🚆🚇🚊🚝🚌🚎🚐🚑🚒🚓🚕🚗🚙🛻🚚🚛🚜🏎️🏍️🛵🚲🛴🛹🚏🛣️⛽🚨🚥🚦🛑🚧⚓⛵🛶🚤🛳️⛴️🚢✈️🛩️🛫🛬🪂💺🚁🚀🛸🧳⌛🌙☀️⭐🌤️⛅🌧️⛈️🌩️❄️☃️⛄🌈☔⚡🌊']],
 ['animal','🐶',['🐶🐱🐭🐹🐰🦊🐻🐼🐻‍❄️🐨🐯🦁🐮🐷🐽🐸🐵🐔🐧🐦🐤🐣🐥🦆🦅🦉🦇🐺🐗🐴🦄🐝🪱🐛🦋🐌🐞🐜🪰🪲🪳🦟🦗🕷️🦂🐢🐍🦎🦖🦕🐙🦑🦐🦞🦀🐡🐠🐟🐬🐳🐋🦈🐊🐅🐆🦓🦍🦧🐘🦛🦏🐪🐫🦒🦘🦬🐃🐂🐄🐎🐖🐏🐑🦙🐐🦌🐕🐩🦮🐈🐓🦃🦤🦚🦜🦢🦩🕊️🐇🦝🦨🦡🦫🦦🦥🐁🐀🐿️🦔🌵🎄🌲🌳🌴🌱🌿☘️🍀🍁🍂🍃🍄🌾💐🌷🌹🥀🌺🌸🌼🌻']]];
const EMO_STK=['😂','🤣','😭','🥹','🥺','😍','🥰','😘','😎','🤩','🥳','😴','🤔','🫡','🙃','🫠','😬','😱','🤯','😤','😡','🤬','💀','🤡','🙈','🫣','🤭','😏','🙄','😇','👍','👎','👏','🙌','🙏','🫶','💪','👀','💅','🤝','✌️','🤌','❤️','🔥','💯','🎉','✨','💔','👋','🫂','🐶','🐱','🐣','☕','🍕','🍜','💸','🚀','✅','❌'];
let EMO={tab:'emo',cat:0};const emoRecent=()=>{try{return JSON.parse(localStorage.getItem('tt-emo')||'[]')}catch(e){return []}};
function emoUse(x){const r=[x,...emoRecent().filter(y=>y!==x)].slice(0,24);try{localStorage.setItem('tt-emo',JSON.stringify(r))}catch(e){}}
function emoDraw(){const box=$('emoPick');if(!box)return;const en=LANG==='en';const rec=emoRecent();
 const head=`<div class="emtabs" role="tablist"><button type="button" role="tab" aria-selected="${EMO.tab==='emo'}" data-emt="emo">Emoji</button><button type="button" role="tab" aria-selected="${EMO.tab==='stk'}" data-emt="stk">${en?'Stickers':'Stiker'}</button><button type="button" class="emx" data-emx aria-label="${en?'Close':'Tutup'}">×</button></div>`;
 if(EMO.tab==='stk'){box.innerHTML=head+`<p class="emhint">${en?'Tap to send right away':'Ketuk untuk langsung kirim'}</p><div class="emgrid stk">${EMO_STK.map(x=>`<button type="button" data-ems="${x}" aria-label="${x}">${x}</button>`).join('')}</div>`;return}
 const cats=(rec.length?[['recent','🕘',null]]:[]).concat(EMO_CATS);if(EMO.cat>=cats.length)EMO.cat=0;const c=cats[EMO.cat];const list=c[2]?emoSplit(c[2][0]):rec;
 box.innerHTML=head+`<div class="emcats">${cats.map((k,i)=>`<button type="button" data-emc="${i}" class="${i===EMO.cat?'on':''}" aria-label="${k[0]}">${k[1]}</button>`).join('')}</div><div class="emgrid">${list.map(x=>`<button type="button" data-emi="${x}">${x}</button>`).join('')}</div>`}
function emoToggle(open){const box=$('emoPick');const o=open==null?box.hidden:open;box.hidden=!o;$('chatEmo').setAttribute('aria-expanded',o);if(o){if(typeof mpClose==='function')mpClose();emoDraw()}}
$('chatEmo').onclick=e=>{e.preventDefault();emoToggle()};
$('emoPick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();
 if(b.dataset.emx!=null){emoToggle(false);return}if(b.dataset.emt){EMO.tab=b.dataset.emt;emoDraw();return}if(b.dataset.emc){EMO.cat=+b.dataset.emc;emoDraw();$('emoPick').querySelector('.emgrid').scrollTop=0;return}
 if(b.dataset.emi){const x=b.dataset.emi,ta=$('chatIn');if(ta.disabled)return;const p0=ta.selectionStart??ta.value.length,p1=ta.selectionEnd??p0;ta.value=ta.value.slice(0,p0)+x+ta.value.slice(p1);const np=p0+x.length;ta.setSelectionRange(np,np);emoUse(x);if(typeof chatGrow==='function')chatGrow();if(matchMedia('(pointer:fine)').matches)ta.focus();return}
 if(b.dataset.ems){if($('chatIn').disabled||CH.busy)return;CH.stk=b.dataset.ems;emoUse(b.dataset.ems);emoToggle(false);$('chatForm').requestSubmit()}});
document.addEventListener('pointerdown',e=>{const box=$('emoPick');if(box&&!box.hidden&&!box.contains(e.target)&&!e.target.closest('#chatEmo'))emoToggle(false)},true);
$('chatIn').addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('emoPick').hidden)emoToggle(false)});
/* Tekan lama pesan → menu ala Haptic Touch (Salin / Hapus) */
async function chatDelete(id){const tbl={team:'chat_messages',dm:'dm_messages',grp:'group_messages'}[CUR.t];const {error}=await sb.from(tbl).delete().eq('id',id);if(error){toast(LANG==='en'?'Could not delete':'Gagal menghapus');return false}
 const row=document.querySelector(`#chatList .cm[data-mid="${id}"]`);if(row&&!matchMedia('(prefers-reduced-motion: reduce)').matches){row.style.height=row.offsetHeight+'px';row.classList.add('gone');await new Promise(r=>setTimeout(r,300))}
 if(CUR.t==='team')CH.list=CH.list.filter(m=>m.id!==id);else{const box=(CUR.t==='grp'?GR.msgs:DM.msgs)[CUR.id];if(box)box.list=box.list.filter(m=>m.id!==id)}keepScroll(()=>renderChat(false));return true}
function rcptOpen(btn,id){if(CMX)cmxClose();const en=LANG==='en';const myId=me&&me.id;const P=(CUR.t==='grp'?(GR.mem[CUR.id]||[]):TR.list).filter(x=>x.user_id!==myId);
 const nm=x=>(cardOf(x.user_id)||{}).name||x.name||(en?'Member':'Anggota');const av=x=>{const c=cardOf(x.user_id)||{};return avHTML(nm(x),c.avatar_url||x.avatar_url,26)};
 const R=P.filter(x=>+x.read_id>=id).sort((a,b)=>nm(a).localeCompare(nm(b))),U=P.filter(x=>+x.read_id<id).sort((a,b)=>nm(a).localeCompare(nm(b)));
 const sec=(t,L,ok)=>L.length?`<div class="rcs"><h5>${t} · ${L.length}</h5>${L.map(x=>`<div class="rcp">${av(x)}<span class="rcn">${esc(nm(x))}</span>${ok?'<i aria-hidden="true">✓✓</i>':''}</div>`).join('')}</div>`:'';
 const el=document.createElement('div');el.className='cmx';el.innerHTML=`<div class="cmx-bg"></div><div class="cmx-m rcpm" role="dialog" aria-label="${en?'Read by':'Dibaca oleh'}" tabindex="-1">${sec(en?'Read by':'Dibaca oleh',R,1)}${sec(en?'Not read yet':'Belum dibaca',U,0)||''}</div>`;document.body.appendChild(el);
 const m=el.querySelector('.cmx-m');const r=btn.getBoundingClientRect();const mw=Math.max(240,m.offsetWidth),mh=m.offsetHeight;let top=r.bottom+8;if(top+mh>innerHeight-12)top=Math.max(12,r.top-mh-8);
 Object.assign(m.style,{left:Math.min(Math.max(10,r.right-mw),innerWidth-mw-10)+'px',top:top+'px',transformOrigin:'right '+(top<r.top?'bottom':'top')});
 requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on')));CMX={el,bub:null,back:btn};setTimeout(()=>m.focus({preventScroll:true}),40);
 el.addEventListener('click',e=>{if(!e.target.closest('.cmx-m'))cmxClose()});el.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();cmxClose()}})}
function chatTplOpen(btn){if(CMX)cmxClose();const en=LANG==='en';const L=tpls().filter(t=>t.type==='reply').sort((a,b)=>a.name.localeCompare(b.name));
 const el=document.createElement('div');el.className='cmx';el.innerHTML=`<div class="cmx-bg"></div><div class="cmx-m ctpm" role="menu" aria-label="${en?'Chat reply templates':'Template balas chat'}">${L.length?L.map(t=>`<button type="button" role="menuitem" data-ctpl="${esc(t.id)}"><span><b>${esc(t.name)}</b><small>${esc(t.text.replace(/\s+/g,' ').slice(0,70))}</small></span></button>`).join(''):`<p class="note" style="margin:12px 14px">${en?'No chat reply templates yet.':'Belum ada template balas chat.'}</p>`}<button type="button" role="menuitem" data-ctpl="__manage" class="ctpman">${en?'Manage templates →':'Kelola template →'}</button></div>`;document.body.appendChild(el);
 const m=el.querySelector('.cmx-m');const r=btn.getBoundingClientRect();const mw=Math.min(340,innerWidth-20);m.style.width=mw+'px';const mh=m.offsetHeight;
 Object.assign(m.style,{left:Math.min(Math.max(10,r.left),innerWidth-mw-10)+'px',top:Math.max(12,r.top-mh-8)+'px',transformOrigin:'left bottom'});requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on')));CMX={el,bub:null,back:btn};
 const first=m.querySelector('button');setTimeout(()=>first&&first.focus({preventScroll:true}),40);
 el.addEventListener('click',e=>{const b=e.target.closest('[data-ctpl]');if(!b){cmxClose();return}if(b.dataset.ctpl==='__manage'){CMX.back=null;cmxClose();location.hash='template';TPF='reply';setTimeout(renderTpls,50);return}
  const T=tpls().find(t=>t.id===b.dataset.ctpl);if(!T)return;let nm='';if(CUR.t==='dm'){const th=DM.threads.find(x=>x.id===CUR.id);nm=th?String(th.name||'').split(/\s+/)[0]:''}
  const txt=nm?T.text.replace(/\{nama\}/g,nm):T.text.replace(/\s?\{nama\}/g,'');const ta=$('chatIn');const a=ta.selectionStart??ta.value.length,z=ta.selectionEnd??ta.value.length;ta.value=(ta.value.slice(0,a)+txt+ta.value.slice(z)).slice(0,2000);CMX.back=null;cmxClose();ta.focus();const pos=Math.min(2000,a+txt.length);try{ta.setSelectionRange(pos,pos)}catch(x){}if(typeof chatGrow==='function')chatGrow()});
 el.addEventListener('keydown',e=>{const B=[...m.querySelectorAll('button')];const i=B.indexOf(document.activeElement);if(e.key==='Escape'){e.preventDefault();cmxClose()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();B[(i+(e.key==='ArrowDown'?1:-1)+B.length)%B.length].focus()}})}
$('chatTpl').onclick=e=>{e.preventDefault();chatTplOpen($('chatTpl'))};
let CMX=null;
function cmxClose(){if(!CMX)return;const {el,bub,back}=CMX;CMX=null;el.classList.add('out');el.classList.remove('on');const c=el.querySelector('.cmx-b');if(c)c.style.transform='translate(0,0) scale(1)';
 setTimeout(()=>{el.remove();if(bub)bub.style.visibility='';if(back&&document.contains(back))back.focus({preventScroll:true})},240)}
function cmxOpen(bub){if(CMX)cmxClose();const row=bub.closest('.cm');if(!row)return;const id=+row.dataset.mid;const m=curMsgs().find(x=>x.id===id);if(!m)return;const en=LANG==='en';const mine=m.sender===(me&&me.id)||m.user_id===(me&&me.id);
 if(navigator.vibrate)try{navigator.vibrate(12)}catch(e){}
 const r=bub.getBoundingClientRect();const el=document.createElement('div');el.className='cmx';el.setAttribute('role','presentation');
 const inner=bub.cloneNode(true);inner.classList.remove('pressing');inner.removeAttribute('tabindex');inner.style.visibility='';inner.style.transition='none';inner.style.transform='none';const clone=document.createElement('div');clone.className=row.className.replace(/\bgone\b/g,'')+' cmx-b';clone.style.cssText='display:block;padding:0;margin:0;gap:0';clone.appendChild(inner);{const isMe=row.classList.contains('me');Object.assign(clone.style,{top:r.top+'px',left:isMe?'auto':r.left+'px',right:isMe?(innerWidth-r.right)+'px':'auto',width:'max-content',maxWidth:(isMe?r.right:innerWidth-r.left)-12+'px',transformOrigin:isMe?'right center':'left center',transform:'translate(0,0) scale(.955)'})}
 const ic={copy:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',del:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>'};
 const menu=document.createElement('div');menu.className='cmx-m';menu.setAttribute('role','menu');menu.innerHTML=`<button type="button" role="menuitem" data-x="reply"><span>${en?'Reply':'Balas'}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v5"/></svg></button><button type="button" role="menuitem" data-x="copy"><span>${en?'Copy':'Salin'}</span>${ic.copy}</button>${mine?`<button type="button" role="menuitem" class="dl" data-x="del"><span>${en?'Delete':'Hapus'}</span>${ic.del}</button>`:''}`;
 el.innerHTML='<div class="cmx-bg"></div>';el.appendChild(clone);el.appendChild(menu);document.body.appendChild(el);bub.style.visibility='hidden';
 const vh=innerHeight,vw=innerWidth,mh=mine?140:94,gap=10,sc=1.04;let dy=0;const bottom=r.bottom+gap+mh+12;if(bottom>vh)dy=vh-bottom;if(r.top+dy<12)dy=12-r.top;
 const mw=Math.max(210,menu.offsetWidth);const right=row.classList.contains('me');let left=right?r.right-mw:r.left;left=Math.min(Math.max(10,left),vw-mw-10);
 Object.assign(menu.style,{left:left+'px',top:(r.bottom+dy+gap+r.height*(sc-1)/2)+'px',transformOrigin:(right?'right':'left')+' top'});
 requestAnimationFrame(()=>requestAnimationFrame(()=>{el.classList.add('on');clone.style.transform=`translate(0,${dy}px) scale(${sc})`}));
 CMX={el,bub,back:bub,id,m};const first=menu.querySelector('button');setTimeout(()=>first&&first.focus({preventScroll:true}),60);
 el.addEventListener('click',async e=>{const b=e.target.closest('[data-x]');if(!b){cmxClose();return}
  if(b.dataset.x==='reply'){CMX.back=null;cmxClose();rplSet(m);return}
  if(b.dataset.x==='copy'){try{await navigator.clipboard.writeText(m.body);toast(en?'Message copied':'Pesan tersalin')}catch(x){toast(en?'Could not copy':'Gagal menyalin')}cmxClose();return}
  if(b.dataset.x==='del'){if(!b.classList.contains('sure')){b.classList.add('sure');b.querySelector('span').textContent=en?'Tap again to delete':'Ketuk lagi untuk hapus';if(navigator.vibrate)try{navigator.vibrate(8)}catch(x){}return}
   const bb=CMX&&CMX.bub;CMX.back=null;cmxClose();if(bb)bb.style.visibility='hidden';const ok=await chatDelete(id);if(!ok&&bb)bb.style.visibility=''}});
 el.addEventListener('keydown',e=>{const B=[...menu.querySelectorAll('button')];const i=B.indexOf(document.activeElement);if(e.key==='Escape'){e.preventDefault();cmxClose()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();B[(i+(e.key==='ArrowDown'?1:-1)+B.length)%B.length].focus()}else if(e.key==='Tab'){e.preventDefault();B[(i+1)%B.length].focus()}})}
{let T=null,P=null,SW=null;const list=$('chatList');const cancel=()=>{clearTimeout(T);T=null;if(P){P.b.classList.remove('pressing');P=null}};
 list.addEventListener('click',e=>{const q=e.target.closest('[data-jump]');if(q){e.stopPropagation();rplJump(+q.dataset.jump);return}const rb=e.target.closest('[data-rcpt]');if(rb)rcptOpen(rb,+rb.dataset.rcpt)});
 const swEnd=(ok)=>{if(!SW)return;const {row,cw,dx}=SW;SW=null;cw.style.transition='transform .22s cubic-bezier(.2,.8,.2,1)';cw.style.transform='';row.classList.remove('swiping','swok');setTimeout(()=>{cw.style.transition=''},240);
  if(ok&&dx>=56){const id=+row.dataset.mid;const m=curMsgs().find(x=>x.id===id);if(m)rplSet(m)}};
 list.addEventListener('pointerdown',e=>{if(e.button>0||e.target.closest('a,button'))return;const b=e.target.closest('.cb');if(!b)return;const row=b.closest('.cm');SW={row,cw:row.querySelector('.cw'),x:e.clientX,y:e.clientY,dx:0,on:false,pid:e.pointerId,dir:row.classList.contains('me')?-1:1}});
 list.addEventListener('pointermove',e=>{if(!SW||e.pointerId!==SW.pid)return;const dx=(e.clientX-SW.x)*SW.dir,dy=e.clientY-SW.y;if(!SW.on){if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){SW=null;return}if(dx>12&&dx>Math.abs(dy)*1.4){SW.on=true;SW.row.classList.add('swiping');cancel()}else return}
  const d=Math.max(0,dx);const v=d<70?d:70+(d-70)*.25;SW.dx=d;SW.cw.style.transform=`translateX(${SW.dir*Math.min(v,100)}px)`;const ok=d>=56;if(ok!==SW.row.classList.contains('swok')){SW.row.classList.toggle('swok',ok);if(ok&&navigator.vibrate)try{navigator.vibrate(6)}catch(x){}}});
 list.addEventListener('pointerup',e=>{if(SW&&SW.on){swEnd(true)}else SW=null});list.addEventListener('pointercancel',()=>swEnd(false));
 list.addEventListener('pointerdown',e=>{if(e.button>0||e.target.closest('a'))return;const b=e.target.closest('.cb');if(!b)return;cancel();P={b,x:e.clientX,y:e.clientY};b.classList.add('pressing');T=setTimeout(()=>{const bb=P&&P.b;T=null;P=null;if(bb){bb.classList.remove('pressing');bb._lp=Date.now();cmxOpen(bb)}},430)});
 list.addEventListener('pointermove',e=>{if(P&&Math.hypot(e.clientX-P.x,e.clientY-P.y)>9)cancel()});['pointerup','pointercancel','pointerleave'].forEach(ev=>list.addEventListener(ev,cancel));list.addEventListener('scroll',cancel,{passive:true});
 list.addEventListener('contextmenu',e=>{const b=e.target.closest('.cb');if(!b||e.target.closest('a'))return;e.preventDefault();cancel();if(b._lp&&Date.now()-b._lp<800)return;cmxOpen(b)});
 list.addEventListener('keydown',e=>{const b=e.target.closest('.cb');if(!b)return;if(e.key==='Enter'||e.key===' '||(e.shiftKey&&e.key==='F10')||e.key==='ContextMenu'){e.preventDefault();cmxOpen(b)}});
 addEventListener('resize',()=>{if(CMX)cmxClose()});window.addEventListener('hashchange',()=>{if(CMX)cmxClose()})}
function curMsgs(){return CUR.t==='team'?CH.list:((CUR.t==='grp'?GR.msgs:DM.msgs)[CUR.id]||{list:[]}).list}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&view==='chat'&&gated)chatMarkRead();chatBadge()});
/* Saat aplikasi dibuka lagi dari latar belakang (iPad/HP sering memutus koneksi realtime): ambil ulang notifikasi, chat, dan data */
let hiddenAt=0,resuming=false;
async function resumeSync(){if(!gated||!sb||!me||resuming)return;resuming=true;const away=hiddenAt?Date.now()-hiddenAt:0;hiddenAt=0;
 try{ntLoad();dmList();grpList();if(WS&&away>20000){if(dirty||tmr){clearTimeout(tmr);tmr=null;await flush()}await wsLoad(WS.id)}else if(WS&&CH.ws===WS.id){const last=CH.list.reduce((a,m)=>Math.max(a,m.id),0);const {data}=await sb.from('chat_messages').select('*').eq('workspace_id',WS.id).gt('id',last).order('id').limit(100);(data||[]).forEach(chatAdd)}
  if(CUR.t==='dm'&&CUR.id&&DM.msgs[CUR.id]){const box=DM.msgs[CUR.id];const last=box.list.reduce((a,m)=>Math.max(a,m.id),0);const {data}=await sb.from('dm_messages').select('*').eq('thread_id',CUR.id).gt('id',last).order('id');(data||[]).forEach(m=>{if(!box.list.some(x=>x.id===m.id))box.list.push(m)});if(view==='chat')renderChat(true)}
  if(CUR.t==='grp'&&CUR.id&&GR.msgs[CUR.id]){const box=GR.msgs[CUR.id];const last=box.list.reduce((a,m)=>Math.max(a,m.id),0);const [{data}]=await Promise.all([sb.from('group_messages').select('*').eq('group_id',CUR.id).gt('id',last).order('id'),grpMem(CUR.id)]);(data||[]).forEach(m=>{if(!box.list.some(x=>x.id===m.id))box.list.push(m)});if(view==='chat')renderChat(true)}}catch(e){}
 resuming=false}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')hiddenAt=Date.now();else resumeSync()});
window.addEventListener('pageshow',e=>{if(e.persisted)resumeSync()});window.addEventListener('online',()=>{hiddenAt=hiddenAt||Date.now()-60000;resumeSync()});
function chatEnter(){if(lastRV!=='chat'&&innerWidth<=900)$('chatP').classList.remove('open');renderThreads();if(WS&&CH.ws!==WS.id&&!CH.loading)chatLoad();else renderChat(true);if(!DM.loaded)dmList();if(!GR.loaded)grpList();if(innerWidth>900||$('chatP').classList.contains('open'))chatMarkRead();
 setTimeout(()=>{if(matchMedia('(pointer:fine)').matches)$('chatIn').focus()},50)}

/* ---------- Advertising: receipt iklan & Report Ads ---------- */
VIEWS.push('adreceipt','adreport');
/* Membaca teks OCR bukti transfer bank / e-wallet Indonesia */
const TX_BANKS=[[/bank central asia|\bbca\b/,'BCA'],[/syariah indonesia|\bbsi\b/,'BSI'],[/mandiri/,'Bank Mandiri'],[/bank negara indonesia|\bbni\b/,'BNI'],[/bank rakyat indonesia|\bbri\b|brimo/,'BRI'],
 [/cimb/,'CIMB Niaga'],[/permata/,'Bank Permata'],[/danamon/,'Bank Danamon'],[/tabungan negara|\bbtn\b/,'BTN'],[/\bjago\b/,'Bank Jago'],[/sea ?bank/,'SeaBank'],[/jenius|btpn/,'Jenius / BTPN'],
 [/\bocbc\b/,'OCBC'],[/maybank/,'Maybank'],[/panin/,'Panin Bank'],[/bank mega\b/,'Bank Mega'],[/\bdbs\b/,'DBS'],[/\buob\b/,'UOB'],[/\bhsbc\b/,'HSBC'],[/citi ?bank/,'Citibank'],[/\bbjb\b/,'Bank BJB'],
 [/bank dki/,'Bank DKI'],[/\bblu\b/,'blu by BCA Digital'],[/allo ?bank/,'Allo Bank'],[/bank neo|neo ?commerce/,'Bank Neo Commerce'],[/muamalat/,'Bank Muamalat'],[/sinarmas/,'Bank Sinarmas'],[/bukopin/,'KB Bukopin'],
 [/line ?bank/,'LINE Bank'],[/superbank/,'Superbank'],[/krom/,'Krom'],[/\bdana\b/,'DANA'],[/gopay/,'GoPay'],[/\bovo\b/,'OVO'],[/shopee ?pay/,'ShopeePay'],[/linkaja/,'LinkAja']];
const txBank=s=>{const l=String(s||'').toLowerCase();for(const [re,n] of TX_BANKS)if(re.test(l))return n;return ''};
const TX_MON={jan:1,januari:1,january:1,feb:2,februari:2,february:2,mar:3,maret:3,march:3,apr:4,april:4,mei:5,may:5,jun:6,juni:6,june:6,jul:7,juli:7,july:7,agu:8,agt:8,ags:8,agustus:8,aug:8,august:8,
 sep:9,sept:9,september:9,okt:10,oct:10,oktober:10,october:10,nov:11,nop:11,november:11,des:12,dec:12,desember:12,december:12};
function txMoney(s){s=String(s||'').replace(/\s/g,'').replace(/[,.]$/,'');if(!s)return null;let v;
 if(/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(s))v=parseFloat(s.replace(/\./g,'').replace(',','.'));
 else if(/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(s))v=parseFloat(s.replace(/,/g,''));
 else if(/^\d+([.,]\d{1,2})?$/.test(s))v=parseFloat(s.replace(',','.'));
 else v=parseFloat(s.replace(/[^\d]/g,''));return isFinite(v)&&v>0?v:null}
const txP2=n=>String(n).padStart(2,'0');
function txDate(line){const l=line.toLowerCase();let m,y,mo,d;
 if((m=l.match(/\b(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})\b/))){y=+m[1];mo=+m[2];d=+m[3]}
 else if((m=l.match(/\b(\d{1,2})[-/.](\d{1,2})[-/.](\d{4}|\d{2})\b/))){d=+m[1];mo=+m[2];y=+m[3];if(y<100)y+=2000}
 else if((m=l.match(/\b(\d{1,2})\s*([a-z]{3,9})\.?,?\s*(\d{4})\b/))&&TX_MON[m[2]]){d=+m[1];mo=TX_MON[m[2]];y=+m[3]}
 else if((m=l.match(/\b([a-z]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4})\b/))&&TX_MON[m[1]]){mo=TX_MON[m[1]];d=+m[2];y=+m[3]}
 if(!m||!(y>=2000&&y<2100&&mo>=1&&mo<=12&&d>=1&&d<=31))return null;return {v:`${y}-${txP2(mo)}-${txP2(d)}`,rest:line.slice(0,m.index)+' '+line.slice(m.index+m[0].length)}}
function txTime(s){const m=String(s).match(/(?:^|[^\d.,:])([01]?\d|2[0-3])[:.]([0-5]\d)(?:[:.]([0-5]\d))?\s*(am|pm)?(?![\d.,])/i);if(!m)return null;let h=+m[1];const ap=(m[4]||'').toLowerCase();if(ap==='pm'&&h<12)h+=12;if(ap==='am'&&h===12)h=0;return `${txP2(h)}:${m[2]}`}
const TX_RCPT=/^(nama penerima|nama tujuan|rekening tujuan|ke rekening|penerima|tujuan|kepada|ke|to|recipient|beneficiary(?: name)?|destination)\b\s*[:\-–]?\s*/i;
const TX_SEND=/^(sumber dana|rekening sumber|dari rekening|dari|pengirim|from|sender|source of fund|source)\b/i;
const TX_STOP=/^(sumber|dari|pengirim|from|sender|nominal|jumlah|amount|biaya|fee|admin|total|berita|catatan|keterangan|pesan|note|remark|no\.?\s*ref|nomor ref|ref|reference|id transaksi|transaction|no\.?\s*transaksi|waktu|tanggal|date|time|jenis|metode|status|kode)\b/i;
function txParse(text){const L=String(text||'').replace(/[“”«»•|]/g,' ').split(/\r?\n/).map(l=>l.replace(/\s+/g,' ').trim()).filter(Boolean);const R={};
 // nominal
 const money=[];L.forEach((l,i)=>{const re=/(rp\.?|idr|usd|us\$|\$)\s*([\d][\d.,\s]*\d|\d)/ig;let m;while((m=re.exec(l))){const v=txMoney(m[2]);if(v)money.push({i,v,cur:/usd|\$/i.test(m[1])?'USD':'IDR',l:l.toLowerCase()})}});
 const lab=money.find(x=>/nominal|jumlah|amount|transfer/.test(x.l)&&!/biaya|admin|fee|charge/.test(x.l));
 const plain=money.find(x=>!/biaya|admin|fee|charge|total|saldo|balance|limit/.test(x.l));const tot=money.find(x=>/total/.test(x.l));
 const pick=lab||plain||tot||money[0];if(pick){R.amount=pick.v;R.cur=pick.cur}
 // tanggal & jam
 for(let i=0;i<L.length;i++){const d=txDate(L[i]);if(d){R.date=d.v;const t=txTime(d.rest)||(L[i+1]&&!txDate(L[i+1])&&/^[^a-z]*\d{1,2}[:.]\d{2}/i.test(L[i+1])?txTime(L[i+1]):null);if(t)R.time=t;break}}
 if(!R.time){for(const l of L){if(/rp|idr|\$/i.test(l))continue;if(/wib|wita|wit\b|am\b|pm\b|jam|pukul|waktu|time/i.test(l)){const t=txTime(l);if(t){R.time=t;break}}}}
 // penerima: field berlabel dulu
 const val=(re)=>{for(let i=0;i<L.length;i++){const m=L[i].match(re);if(m){const v=L[i].slice(m[0].length).replace(/^[\s:\-–]+/,'').trim();if(v)return v;const nx=L[i+1];if(nx&&!TX_STOP.test(nx)&&!TX_RCPT.test(nx))return nx}}return ''};
 const isRek=s=>{const d=String(s).replace(/[\s\-.]/g,'');return /^\d{6,20}$/.test(d)};
 const rekOf=s=>{const m=String(s).match(/(\d[\d\s\-.]{4,26}\d)/g);if(!m)return '';const c=m.map(x=>x.trim()).find(x=>{const d=x.replace(/[\s\-.]/g,'');return /^\d{6,20}$/.test(d)&&!txDate(x)});return c||''};
 for(const l of L){const m=l.match(/^(to account|beneficiary account|destination account|rekening tujuan|ke rekening|rekening penerima)\s*[:\-–]?\s*(\d[\d\s.\-]{4,28}\d)\s*[-–]\s*(?:(?:idr|usd|rp)\s*[-–]\s*)?([A-Za-z].{1,80})$/i);if(m){R.rek=m[2].trim();R.name=m[3].replace(/[^A-Za-z.)]+$/,'').trim();break}}
 if(!R.name){const nm=val(/^(nama penerima|nama tujuan|beneficiary name|recipient name|nama rekening)\b\s*[:\-–]?/i);if(nm&&!isRek(nm))R.name=nm}
 {const nt=val(/^(extended payment detail|payment detail)\b\s*[:\-–]?/i)||val(/^(remark|berita|keterangan|catatan|deskripsi|description|pesan)\b\s*[:\-–]?/i);if(nt&&nt.replace(/[^A-Za-z]/g,'').length>=3)R.note=nt.slice(0,300)}
 const bk=val(/^(beneficiary bank|bank tujuan|bank penerima|nama bank|bank)\s*[:\-–]/i)||val(/^(beneficiary bank|bank tujuan|bank penerima|nama bank)\b/i);if(bk)R.bank=txBank(bk)||bk.replace(/^bank\s+/i,m=>m).slice(0,40);
 const rk=val(/^(rekening tujuan|no\.?\s*rekening(?: tujuan)?|nomor rekening(?: tujuan)?|no\.?\s*rek\.?|account (?:no\.?|number)|acc(?:ount)?\.? no\.?)\b\s*[:\-–]?/i);if(rk&&rekOf(rk))R.rek=rekOf(rk);
 // bagian penerima (label lalu beberapa baris di bawahnya)
 let st=-1;for(let i=0;i<L.length;i++){if(TX_RCPT.test(L[i])&&!TX_SEND.test(L[i])){st=i;break}}
 if(st>=0){const first=L[st].replace(TX_RCPT,'').trim();const sec=[];if(first)sec.push(first);for(let j=st+1;j<L.length&&j<=st+4;j++){if(TX_STOP.test(L[j])||TX_SEND.test(L[j]))break;sec.push(L[j])}
  sec.forEach(s=>{const b=txBank(s),r=rekOf(s);if(b&&!R.bank)R.bank=b;if(r&&!R.rek)R.rek=r;const letters=s.replace(/[^A-Za-z]/g,'').length;
   if(!R.name&&!b&&letters>=3&&!/\d{4,}/.test(s)&&!/berhasil|success|transfer|rp|idr/i.test(s))R.name=s.replace(/^[^A-Za-z]+|[^A-Za-z.)]+$/g,'')})}
 if(!R.bank){const sendI=L.findIndex(l=>TX_SEND.test(l));for(let i=0;i<L.length;i++){if(sendI>=0&&i>=sendI&&i<=sendI+2)continue;const b=txBank(L[i]);if(b&&!/^(m-?transfer|transfer)/i.test(L[i])){R.bank=b;break}}}
 // referensi
 const ref=val(/^(no\.?\s*referensi|nomor referensi|no\.?\s*ref\.?|ref(?:erence)?(?: no\.?| number)?|id transaksi|transaction id|no\.?\s*transaksi|kode transaksi)\b\s*[:\-–]?/i);
 const rm=ref&&ref.match(/[A-Za-z0-9\-]{6,40}/);if(rm&&/\d/.test(rm[0]))R.ref=rm[0];
 if(R.name)R.name=R.name.slice(0,80);return R}
/* Membaca teks OCR screenshot Meta Ads Manager / TikTok Ads Manager */
const AD_LBL=[['spend',['amountspent','jumlahyangdibelanjakan','jumlahdibelanjakan','totalcost','totalbiaya','spend','pengeluaran','cost','biaya']],
 ['cpr',['costperresult','biayaperhasil','costperconversion','biayaperkonversi','costperlead','biayaperprospek','cpa']],
 ['results',['results','hasil','conversions','konversi','leads','prospek']],['reach',['reach','jangkauan']],['impr',['impressions','impresi','tayangan']],
 ['clicks',['linkclicks','kliktautan','clicksall','kliksemua','clicks','klik']],['ctr',['ctr']],['cpc',['cpc']],['cpm',['cpm']],['freq',['frequency','frekuensi']],
 ['vviews',['videoviews','penayanganvideo']],
 ['_skip',['campaignname','namakampanye','adsetname','namaset','adname','namaiklan','delivery','pengiriman','status','bidstrategy','strategipenawaran','attributionsetting','pengaturanatribusi','ends','berakhir','schedule','jadwal']],
 ['_num',['budget','anggaran','dailybudget','anggaranharian']]];
const AD_FLAT=AD_LBL.flatMap(([k,a])=>a.map(w=>[w,k])).sort((a,b)=>b[0].length-a[0].length);
const adCompact=s=>String(s||'').toLowerCase().replace(/\([^)]*\)/g,'').replace(/[^a-z]/g,'');
function adHeader(line){const c=adCompact(line);const out=[];let i=0,hits=0;
 while(i<c.length){const f=AD_FLAT.find(([w])=>c.startsWith(w,i));if(f){out.push(f[1]);i+=f[0].length;if(f[1][0]!=='_')hits++}else i++}
 return hits>=2?out:null}
const AD_NUM=/(?:rp\.?|idr|us\$|\$)?\s?\d[\d.,]*(?:\s?(?:%|rb|jt|k|m)\b|%)?/gi;
function adNum(raw){let s=String(raw).trim();const pct=/%$/.test(s);s=s.replace(/^(rp\.?|idr|us\$|\$)\s?/i,'').replace(/%$/,'').trim();
 const suf=s.match(/^([\d.,]+)\s?(rb|jt|k|m)$/i);if(suf){const b=parseFloat(suf[1].replace(/[.,](?=\d{3}\b)/g,'').replace(',','.'));return {v:b*({rb:1e3,k:1e3,jt:1e6,m:1e6}[suf[2].toLowerCase()]),pct:false,money:false}}
 let v;if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))v=parseFloat(s.replace(/\./g,'').replace(',','.'));
 else if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(s))v=parseFloat(s.replace(/,/g,''));
 else if(/^\d+[.,]\d+$/.test(s))v=parseFloat(s.replace(',','.'));else v=parseFloat(s.replace(/[^\d]/g,''));
 return isFinite(v)?{v,pct,money:/^(rp|idr|us\$|\$)/i.test(String(raw).trim())}:null}
const adNums=l=>(String(l).match(AD_NUM)||[]).map(x=>x.trim()).filter(x=>/\d/.test(x)).map(adNum).filter(Boolean);
function adParse(text){const L=String(text||'').split(/\r?\n/).map(l=>l.replace(/[|’']/g,' ').replace(/\s+/g,' ').trim()).filter(Boolean);const R={};let rows=0;
 const ADD=['spend','results','reach','impr','clicks','vviews'];
 for(let i=0;i<L.length;i++){const H=adHeader(L[i]);if(!H)continue;const keys=H.filter(k=>k!=='_skip');const vals=[];
  for(let j=i+1;j<L.length;j++){if(adHeader(L[j]))break;const n=adNums(L[j]);if(n.length>=Math.max(2,keys.length-1))vals.push({l:L[j],n})}
  if(!vals.length)continue;const sum=vals.find(x=>/^(results from|hasil dari|total)/i.test(x.l));const use=sum?[sum]:vals;
  const acc={};use.forEach(({n})=>{const t=n.slice(-keys.length);const off=keys.length-t.length;t.forEach((x,k)=>{const key=keys[k+off];if(key[0]==='_')return;if(sum||use.length===1||!ADD.includes(key)){if(acc[key]===undefined)acc[key]=x.v}else acc[key]=(acc[key]||0)+x.v})});
  Object.entries(acc).forEach(([k,v])=>{if(R[k]===undefined)R[k]=v});rows=use.length;break}
 // tata letak kartu: label di satu baris, angka di baris itu / baris berikutnya
 for(let i=0;i<L.length;i++){const c=adCompact(L[i].replace(/[\d.,%]+|rp|idr/gi,''));const f=AD_FLAT.find(([w])=>c===w);if(!f||f[1][0]==='_'||R[f[1]]!==undefined)continue;
  const n=adNums(L[i]).concat(L[i+1]?adNums(L[i+1]):[]);if(n.length)R[f[1]]=n[0].v}
 if(rows>1)R._rows=rows;return R}
const adkit=()=>{if(!S.adkit||typeof S.adkit!=='object')S.adkit={color:'#1445ce',logo:'',company:'',addr:'',sign:''};return S.adkit};
const adLogo=()=>adkit().logo||kit().logo||'';const adCol=()=>adkit().color||'#1445ce';
const adrs=()=>Array.isArray(S.adr)?S.adr:(S.adr=[]);const adreps=()=>Array.isArray(S.adrep)?S.adrep:(S.adrep=[]);
const ADPF={meta:['Meta Ads','Meta Ads'],tiktok:['TikTok Ads','TikTok Ads'],google:['Google Ads','Google Ads'],other:['Lainnya','Other']};
const adPfName=(k,lang)=>(ADPF[k]||ADPF.other)[lang==='en'?1:0];
const AD_DAYS={id:['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']};
const AD_MON={id:['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
const adD=s=>{const d=new Date((s||'')+'T00:00');return isNaN(d)?null:d};
const adLong=(s,lang)=>{const d=adD(s);if(!d)return '';const L=lang==='en'?'en':'id';return `${AD_DAYS[L][d.getDay()]}, ${d.getDate()} ${AD_MON[L][d.getMonth()]} ${d.getFullYear()}`};
const adShort=(s,lang)=>{const d=adD(s);if(!d)return '';return `${d.getDate()} ${AD_MON[lang==='en'?'en':'id'][d.getMonth()].slice(0,3)} ${d.getFullYear()}`};
const adMoney=(v,cur,lang)=>{if(v==null||v===''||!isFinite(+v))return '–';v=+v;if(cur==='USD')return 'US$'+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
 const dec=Math.round(v)!==v;return lang==='en'?'IDR '+v.toLocaleString('en-US',{maximumFractionDigits:2,minimumFractionDigits:dec?2:0}):'Rp '+v.toLocaleString('id-ID',{maximumFractionDigits:2,minimumFractionDigits:dec?2:0})};
const adN=(v,lang,d=0)=>v==null||!isFinite(+v)?'–':(+v).toLocaleString(lang==='en'?'en-US':'id-ID',{maximumFractionDigits:d});
function adTerbilang(n){n=Math.floor(Math.abs(+n||0));const a=['','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas'];
 const f=x=>x<12?a[x]:x<20?f(x-10)+' belas':x<100?f(Math.floor(x/10))+' puluh'+(x%10?' '+f(x%10):''):x<200?'seratus'+(x-100?' '+f(x-100):''):x<1000?f(Math.floor(x/100))+' ratus'+(x%100?' '+f(x%100):''):
  x<2000?'seribu'+(x-1000?' '+f(x-1000):''):x<1e6?f(Math.floor(x/1000))+' ribu'+(x%1000?' '+f(x%1000):''):x<1e9?f(Math.floor(x/1e6))+' juta'+(x%1e6?' '+f(x%1e6):''):x<1e12?f(Math.floor(x/1e9))+' miliar'+(x%1e9?' '+f(x%1e9):''):f(Math.floor(x/1e12))+' triliun'+(x%1e12?' '+f(x%1e12):'');
 return n?f(n).replace(/\s+/g,' ').trim():'nol'}
function adWords(n){n=Math.floor(Math.abs(+n||0));const o=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],t=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
 const h=x=>x<20?o[x]:x<100?t[Math.floor(x/10)]+(x%10?'-'+o[x%10]:''):o[Math.floor(x/100)]+' hundred'+(x%100?' '+h(x%100):'');
 if(!n)return 'zero';const sc=[[1e12,'trillion'],[1e9,'billion'],[1e6,'million'],[1e3,'thousand']];let out=[];for(const [v,w] of sc){if(n>=v){out.push(h(Math.floor(n/v))+' '+w);n%=v}}if(n)out.push(h(n));return out.join(' ')}
const adSpell=(v,cur,lang)=>{if(v==null||!isFinite(+v)||+v<=0)return '';const w=lang==='en'?adWords(v):adTerbilang(v);const u=cur==='USD'?(lang==='en'?' US dollars':' dolar AS'):(lang==='en'?' rupiah':' rupiah');const s=w+u;return s.charAt(0).toUpperCase()+s.slice(1)};
/* gambar: kompres, simpan di Supabase Storage (privat per workspace) */
const ADURL={};
function adCompress(file,max=1600,q=.85){return new Promise((res,rej)=>{const u=URL.createObjectURL(file);const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);
 const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(new Error('blob')),'image/jpeg',q)};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('img'))};im.src=u})}
async function adSign(paths){const need=[...new Set(paths)].filter(p=>p&&!ADURL[p]);if(!need.length||!sb)return;try{const {data}=await sb.storage.from('ads').createSignedUrls(need,6*3600);(data||[]).forEach(x=>{if(x.signedUrl&&x.path)ADURL[x.path]=x.signedUrl})}catch(e){}}
async function adPut(blob,path){const {error}=await sb.storage.from('ads').upload(path,blob,{contentType:'image/jpeg',upsert:true,cacheControl:'3600'});if(error)throw error;ADURL[path]=URL.createObjectURL(blob);return path}
function adRm(paths){paths=(paths||[]).filter(Boolean);if(paths.length&&sb)sb.storage.from('ads').remove(paths).then(()=>{},()=>{})}
function adDownload(u8,name){const b=new Blob([u8],{type:'application/pdf'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name.replace(/[–—]/g,'-').replace(/[\\/:*?"<>|]/g,'').replace(/\s+/g,' ').trim()+'.pdf';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
function adFit(box,W,H){const pg=box.firstElementChild;if(!pg)return;const k=Math.min(1,(box.clientWidth||W)/W);box.style.height=Math.round(H*k)+'px';pg.style.transform=`scale(${k})`}
const adaccs=()=>{if(!Array.isArray(S.adacc))S.adacc=[];return S.adacc};
function adAccAll(){const m=new Map();adaccs().forEach(a=>m.set(accKey(a),a));[...adrs(),...adreps(),...adpays(),...(Array.isArray(S.adpp)?S.adpp:[])].forEach(x=>{const k=accKey(x.acc);if(k&&!m.has(k))m.set(k,x.acc)});return [...m.values()].sort((a,b)=>a.localeCompare(b))}
function adAccAdd(a){a=String(a||'').trim().replace(/^@/,'').slice(0,60);if(!a)return '';if(!adaccs().some(x=>accKey(x)===accKey(a))){adaccs().push(a);S.adacc=norm({adacc:adaccs()}).adacc;save()}return a}
function adAccSel(el,cur){const en=LANG==='en';const A=adAccAll();if(cur&&!A.some(a=>accKey(a)===accKey(cur)))A.push(cur);const lok=el.id==='rcAcc'||el.id==='ppAcc';
 el.innerHTML=`<option value="">${lok?(en?'— Choose a job-board account —':'— Pilih akun loker —'):(en?'— Choose account —':'— Pilih akun —')}</option>`+A.map(a=>`<option value="${esc(a)}">@${esc(a)}</option>`).join('')+`<option value="__new">${lok?(en?'+ Add job-board account…':'+ Tambah akun loker…'):(en?'+ Add account…':'+ Tambah akun…')}</option>`;
 el.value=cur?(A.find(a=>accKey(a)===accKey(cur))||''):'';el.dataset.prev=el.value}
function adAccPick(el,set){el.addEventListener('change',()=>{if(el.value!=='__new'){el.dataset.prev=el.value;set(el.value.replace(/^@/,'').slice(0,60));return}const en=LANG==='en';const n=prompt(el.id==='rcAcc'||el.id==='ppAcc'?(en?'Job-board account name (e.g. @infolokerbali.id)':'Nama akun loker (mis. @infolokerbali.id)'):(en?'Account name (e.g. @eliterecruitment.id)':'Nama akun (mis. @eliterecruitment.id)'),'@');const a=n&&n.replace(/^@/,'').trim()?adAccAdd(n):'';adAccSel(el,a||(el.dataset.prev||'').replace(/^@/,''));set(el.value.replace(/^@/,'').slice(0,60))})}
const imgFromClip=e=>{const it=[...((e.clipboardData||{}).items||[])].find(x=>x.kind==='file'&&/^image\//.test(x.type));return it?it.getAsFile():null};
function adDrop(zone,onFiles){['dragenter','dragover'].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();zone.classList.add('over')}));['dragleave','drop'].forEach(ev=>zone.addEventListener(ev,()=>zone.classList.remove('over')));
 zone.addEventListener('drop',e=>{e.preventDefault();const f=[...(e.dataTransfer.files||[])].filter(x=>/^image\//.test(x.type));if(f.length)onFiles(f);else toast(LANG==='en'?'Drop an image file':'Seret file gambar')})}
/* logo & kop (dipakai receipt dan Report Ads) */
function renderAdKit(){const k=adkit();$('adLogoPrev').innerHTML=adLogo()?`<img src="${esc(adLogo())}" alt="">`:'';$('adLogoRm').hidden=!k.logo;['company','addr'].forEach(x=>{const el=$('ad'+x[0].toUpperCase()+x.slice(1));if(document.activeElement!==el)el.value=k[x]||''});$('adColor').value=k.color||'#1445ce'}
$('adLogo').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const u=URL.createObjectURL(f);const img=new Image();img.onload=()=>{const k=Math.min(1,480/img.width,160/img.height);const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);
 adkit().logo=c.toDataURL('image/png');if(adkit().logo.length>=250000)adkit().logo=c.toDataURL('image/jpeg',.85);save();renderAdKit();rcPreview();axPreview();toast(LANG==='en'?'Logo saved for this workspace':'Logo tersimpan untuk workspace ini')};img.onerror=()=>toast(LANG==='en'?'Could not read that image':'Gambar tidak bisa dibaca');img.src=u};
$('adLogoRm').onclick=()=>{adkit().logo='';save();renderAdKit();rcPreview();axPreview()};
['adCompany','adAddr'].forEach(id=>$(id).addEventListener('input',e=>{adkit()[{adCompany:'company',adAddr:'addr'}[id]]=e.target.value.slice(0,id==='adAddr'?160:80);rcPreview();axPreview();clearTimeout(renderAdKit.t);renderAdKit.t=setTimeout(()=>save(),800)}));
$('adColor').addEventListener('input',e=>{adkit().color=e.target.value;rcPreview();axPreview()});$('adColor').addEventListener('change',()=>save());

/* ===== Receipt ===== */
let RC=null,rcDirty=false,rcBusy=false;
function rcNextNo(date){const d=adD(date)||new Date();const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0');const pre=`RCPT/${y}/${m}/`;let n=0;adrs().forEach(r=>{if(String(r.no).startsWith(pre)){const k=parseInt(String(r.no).slice(pre.length),10);if(k>n)n=k}});return pre+String(n+1).padStart(3,'0')}
function rcNew(){const last=[...adrs()].sort((a,b)=>String(b.at).localeCompare(String(a.at)))[0];const d=iso(today);
 return {id:uid('rc'),acc:last?last.acc:'',pf:last?last.pf:'meta',purpose:last?last.purpose:'topup',no:rcNextNo(d),date:d,time:'',amount:undefined,cur:last?last.cur:'IDR',name:last?last.name:'',bank:last?last.bank:'',rek:last?last.rek:'',ref:'',note:'',proof:'',lang:last?last.lang:(LANG==='en'?'en':'id'),by:last&&last.by?last.by:myName(),at:new Date().toISOString(),auto:{},_new:true}}
function rcFileName(r){return `@${r.acc||'akun'} - ${adLong(r.date,r.lang)||adLong(iso(today),r.lang)}`}
function rcHTML(r){const en=r.lang==='en',col=adCol(),k=adkit(),logo=adLogo();const src=r._img||(r.proof?ADURL[r.proof]:'');
 const row=(l,v)=>v?`<div class="rc-row"><span>${l}</span><b>${esc(v)}</b></div>`:'';const tm=r.time?(en?r.time:r.time.replace(':','.')):'';
 const when=r.date?(en?`Transferred on <b>${esc(adLong(r.date,'en'))}</b>${tm?` at <b>${esc(tm)} WIB</b>`:''}`:`Ditransfer pada <b>${esc(adLong(r.date,'id'))}</b>${tm?` pukul <b>${esc(tm)} WIB</b>`:''}`):(en?'Transfer date not filled in yet':'Tanggal transfer belum diisi');
 const purp=r.purpose==='bill'?(en?'Ad bill payment':'Pembayaran tagihan iklan'):(en?'Ad balance top-up':'Top up saldo iklan');
 return `<div class="rc-page" data-nt><div class="rc-top" style="border-top:8px solid ${col}"><div class="rc-brand">${logo?`<img src="${esc(logo)}" alt="">`:''}<div>${k.company?`<b>${esc(k.company)}</b>`:''}${k.addr?`<small>${esc(k.addr)}</small>`:''}</div></div>
  <div class="rc-ttl"><h1 style="color:${col}">RECEIPT</h1><p>${en?'Advertising payment':'Bukti pembayaran iklan'}</p><dl><dt>No.</dt><dd>${esc(r.no||'-')}</dd><dt>${en?'Issued':'Dibuat'}</dt><dd>${esc(adShort(String(r.at||'').slice(0,10)||iso(today),r.lang))}</dd></dl></div></div>
  <div class="rc-amt" style="background:linear-gradient(120deg,${col},color-mix(in srgb,${col} 68%,#000))"><small>${en?'Amount paid':'Jumlah dibayarkan'}</small><b>${esc(adMoney(r.amount,r.cur,r.lang))}</b>${adSpell(r.amount,r.cur,r.lang)?`<em>${en?'In words':'Terbilang'}: ${esc(adSpell(r.amount,r.cur,r.lang))}</em>`:''}<span class="rc-stamp">${en?'PAID':'LUNAS'}</span></div>
  <div class="rc-when"><i aria-hidden="true">🕒</i><span>${when}</span></div>
  <div class="rc-grid"><div class="rc-box"><h4>${en?'Ad details':'Detail iklan'}</h4>${row(en?'Job-board account':'Akun loker',r.acc?'@'+r.acc:'-')}${row('Platform',adPfName(r.pf,r.lang))}${row(en?'Purpose':'Keperluan',purp)}${row(en?'Note':'Keterangan',r.note)}</div>
   <div class="rc-box"><h4>${en?'Paid to':'Rekening penerima'}</h4>${row(en?'Name':'Nama',r.name||'-')}${row('Bank',r.bank||'-')}${row(en?'Account no.':'No. rekening',r.rek||'-')}${row(en?'Reference':'No. referensi',r.ref)}</div></div>
  <div class="rc-proof"><h4>${en?'Proof of transfer':'Bukti transfer'}</h4><div>${src?`<img src="${esc(src)}" alt="">`:`<p>${en?'No proof attached':'Belum ada bukti transfer'}</p>`}</div></div>
  <div class="rc-foot"><div>${en?'Prepared by':'Dibuat oleh'}<br><b>${esc(r.by||'-')}</b>${k.company?`<br>${esc(k.company)}`:''}</div></div>
  <div class="rc-bar" style="background:${col}"></div></div>`}
function rcList(){const fa=$('rcAccF');const H=[...new Set(adrs().map(r=>accKey(r.acc)).filter(Boolean))];const en=LANG==='en';const cur=fa.value;
 const opt=`<option value="">${en?'All ad accounts':'Semua akun iklan'}</option>`+H.map(h=>`<option value="${esc(h)}">@${esc(h)}</option>`).join('');if(fa.dataset.h!==opt){fa.innerHTML=opt;fa.dataset.h=opt;fa.value=H.includes(cur)?cur:''}fa.hidden=H.length<2;const f=fa.hidden?'':fa.value;
 const L=adrs().filter(r=>!f||accKey(r.acc)===f).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time)||String(b.at).localeCompare(String(a.at)));
 if(!L.length){$('rcList').innerHTML=`<p class="note" style="margin:0">${en?'No receipts yet.':'Belum ada receipt.'}</p>`;return}
 let h='',mk='';L.forEach(r=>{const d=adD(r.date);const k=d?d.getFullYear()+'-'+d.getMonth():'x';if(k!==mk){mk=k;const same=L.filter(x=>{const e=adD(x.date);return (e?e.getFullYear()+'-'+e.getMonth():'x')===k});const tot={};same.forEach(x=>{if(isFinite(+x.amount))tot[x.cur]=(tot[x.cur]||0)+(+x.amount)});
   h+=`<div class="admon"><span>${d?AD_MON[en?'en':'id'][d.getMonth()]+' '+d.getFullYear():(en?'No date':'Tanpa tanggal')}</span><span>${Object.entries(tot).map(([c,v])=>adMoney(v,c,en?'en':'id')).join(' + ')}</span></div>`}
  h+=`<button class="igri${RC&&RC.id===r.id?' on':''}" data-rc="${esc(r.id)}"><strong>@${esc(r.acc||'-')} · ${esc(adMoney(r.amount,r.cur,LANG==='en'?'en':'id'))}</strong><small>${esc(adShort(r.date,LANG==='en'?'en':'id'))}${r.time?' '+esc(r.time):''} · ${esc(adPfName(r.pf,LANG==='en'?'en':'id'))}</small></button>`});
 $('rcList').innerHTML=h}
/* penerima tersimpan */
const adpays=()=>Array.isArray(S.adpay)?S.adpay:(S.adpay=[]);const rekKey=x=>String(x||'').replace(/\D/g,'');
const payLabel=x=>(x.acc?'@'+x.acc+' — ':'')+[x.name||'-',x.bank,x.rek].filter(Boolean).join(' · ');
function rcPayMatch(r,anyAcc){const k=rekKey(r.rek);if(k.length<6)return null;const L=adpays().filter(x=>rekKey(x.rek)===k).sort((a,b)=>String(b.used).localeCompare(String(a.used)));return (!anyAcc&&L.find(x=>accKey(x.acc)===accKey(r.acc)))||(anyAcc||!r.acc?L[0]:null)||null}
function rcPayUI(){if(!RC)return;const en=LANG==='en';const L=[...adpays()].sort((a,b)=>String(b.used).localeCompare(String(a.used))||a.name.localeCompare(b.name));const cur=rcPayMatch(RC);
 $('rcPayee').innerHTML=`<option value="">${en?(L.length?'— Choose a saved recipient —':'No saved recipients yet'):(L.length?'— Pilih penerima tersimpan —':'Belum ada penerima tersimpan')}</option>`+L.map(x=>`<option value="${esc(x.id)}">${esc(payLabel(x))}</option>`).join('');
 $('rcPayee').value=cur?cur.id:'';$('rcPayDel').hidden=!cur;$('rcPaySave').hidden=!!cur||!(RC.name&&rekKey(RC.rek).length>=6);
 $('rcPayHint').textContent=cur?(en?'Saved recipient. Drop the screenshot: only the date, time and amount will be filled in.':'Penerima tersimpan. Tinggal tempel screenshot, yang diisi cuma tanggal, jam, dan nominal.'):(L.length?'':(en?'Recipients are saved automatically when you save a receipt.':'Penerima otomatis tersimpan saat kamu menyimpan receipt.'))}
function rcPayApply(x){const r=RC;r.name=x.name;r.bank=x.bank;r.rek=x.rek;if(x.acc)r.acc=x.acc;if(x.pf&&r._new&&!r._pfTouched)r.pf=x.pf;if(r.auto){delete r.auto.name;delete r.auto.bank;delete r.auto.rek}}
function rcPayRemember(r){if(!r.name||rekKey(r.rek).length<6)return;const ex=rcPayMatch(r);const now=new Date().toISOString();
 if(ex){ex.name=r.name;ex.bank=r.bank;ex.rek=r.rek;ex.acc=r.acc||ex.acc;ex.pf=r.pf||ex.pf;ex.used=now}else adpays().push({id:uid('py'),name:r.name,bank:r.bank,rek:r.rek,acc:r.acc,pf:r.pf,used:now});S.adpay=norm({adpay:adpays()}).adpay}
$('rcPayee').addEventListener('change',e=>{if(!RC)return;const x=adpays().find(y=>y.id===e.target.value);if(!x)return;rcPayApply(x);rcForm();rcSetDirty()});
$('rcPaySave').onclick=()=>{if(!RC)return;rcPayRemember(RC);save();rcPayUI();toast(LANG==='en'?'Recipient saved':'Penerima disimpan')};
$('rcPayDel').onclick=()=>{const x=RC&&rcPayMatch(RC);if(!x||!confirm(LANG==='en'?`Remove "${x.name}" from saved recipients?`:`Hapus "${x.name}" dari penerima tersimpan?`))return;S.adpay=adpays().filter(y=>y.id!==x.id);save();rcPayUI()};
const RCF={date:'rcDate',time:'rcTime',amount:'rcAmt',name:'rcName',bank:'rcBank',rek:'rcRek',ref:'rcRef',note:'rcNote'};
function rcForm(){const r=RC;adAccSel($('rcAcc'),r.acc);$('rcPf').value=r.pf;$('rcPurpose').value=r.purpose;$('rcDate').value=r.date||'';$('rcTime').value=r.time||'';$('rcCur').value=r.cur;
 $('rcAmt').value=r.amount!=null&&isFinite(r.amount)?(+r.amount).toLocaleString(r.cur==='USD'?'en-US':'id-ID',{maximumFractionDigits:2}):'';$('rcName').value=r.name||'';$('rcBank').value=r.bank||'';$('rcRek').value=r.rek||'';$('rcRef').value=r.ref||'';$('rcNo').value=r.no||'';$('rcLang').value=r.lang;$('rcNote').value=r.note||'';$('rcBy').value=r.by||'';
 document.querySelectorAll('#rcForm label[data-k]').forEach(l=>l.classList.toggle('auto',!!(r.auto&&r.auto[l.dataset.k])));rcPayUI();
 $('rcBanks').innerHTML=TX_BANKS.map(b=>`<option value="${esc(b[1])}">`).join('');rcProofUI()}
function rcProofUI(msg){const r=RC;const src=r&&(r._img||(r.proof?ADURL[r.proof]:''));const box=$('rcProof');box.hidden=!src&&!msg;if(box.hidden)return;
 box.innerHTML=`${src?`<img src="${esc(src)}" alt="Bukti transfer">`:''}<div class="adst">${msg?`<b>${esc(msg)}</b>`:''}${src?`<span class="note">${LANG==='en'?'Drop or paste another image to replace it.':'Seret atau tempel gambar lain untuk mengganti.'}</span><button type="button" class="btn ghost sm" id="rcProofRm" style="justify-self:start">${LANG==='en'?'Remove proof':'Hapus bukti'}</button>`:''}</div>`}
function rcPreview(){if(view!=='adreceipt'||!RC)return;const box=$('rcPrev');box.innerHTML=rcHTML(RC);adFit(box,794,1123)}
function rcSetDirty(){rcDirty=true;$('rcMsg').textContent=LANG==='en'?'Unsaved changes':'Belum disimpan';rcPreview()}
function renderRC(){renderAdKit();rcList();const ed=$('rcEd');ed.hidden=!RC;if(!RC)return;$('rcDel').hidden=!!RC._new;rcForm();rcPreview();if(RC.proof&&!ADURL[RC.proof])adSign([RC.proof]).then(()=>{rcProofUI();rcPreview()})}
const rcLeave=()=>!rcDirty||confirm(LANG==='en'?'Discard unsaved changes to this receipt?':'Buang perubahan receipt yang belum disimpan?');
$('rcNew').onclick=()=>{if(!planGate(2,'Receipt iklan'))return;if(!rcLeave())return;RC=rcNew();rcDirty=false;$('rcMsg').textContent='';renderRC();$('rcDrop').focus()};
$('rcList').onclick=e=>{const b=e.target.closest('[data-rc]');if(!b||!rcLeave())return;const r=adrs().find(x=>x.id===b.dataset.rc);if(!r)return;RC=JSON.parse(JSON.stringify(r));rcDirty=false;$('rcMsg').textContent='';renderRC()};
$('rcAccF').onchange=rcList;
adAccPick($('rcAcc'),v=>{if(RC){RC.acc=v;rcPayUI();rcSetDirty()}});
const rcNum=s=>{s=String(s||'').trim();if(!s)return undefined;const v=txMoney(s.replace(/^(rp|idr|us\$|\$)\s*/i,''));return v==null?undefined:v};
$('rcForm').addEventListener('input',e=>{const t=e.target;if(!RC||t.id==='rcAcc')return;const r=RC;
 const map={rcPf:'pf',rcPurpose:'purpose',rcDate:'date',rcTime:'time',rcCur:'cur',rcName:'name',rcBank:'bank',rcRek:'rek',rcRef:'ref',rcNo:'no',rcLang:'lang',rcNote:'note',rcBy:'by'};
 if(t.id==='rcAmt')r.amount=rcNum(t.value);else if(map[t.id])r[map[t.id]]=t.value;else return;
 if(t.id==='rcPf')r._pfTouched=1;if(t.id==='rcName'||t.id==='rcRek'||t.id==='rcBank')setTimeout(rcPayUI,0);
 if(t.id==='rcDate'&&r._new&&/^RCPT\//.test(r.no)){r.no=rcNextNo(r.date);$('rcNo').value=r.no}
 const k=Object.keys(RCF).find(x=>RCF[x]===t.id);if(k&&r.auto){delete r.auto[k];const l=t.closest('label');if(l)l.classList.remove('auto')}rcSetDirty()});
async function rcIngest(file){if(!file)return;const en=LANG==='en';if(!RC){if(!planGate(2,'Receipt iklan'))return;RC=rcNew();rcDirty=false;renderRC()}const r=RC;
 let blob;try{blob=await adCompress(file,1600,.85)}catch(e){toast(en?'Could not read that image':'Gambar tidak bisa dibaca');return}
 if(r._img&&/^blob:/.test(r._img))URL.revokeObjectURL(r._img);r._img=URL.createObjectURL(blob);r._blob=blob;rcProofUI(en?'Reading the proof of transfer…':'Membaca bukti transfer…');rcSetDirty();
 try{const w=await loadOCR();const {canvas}=await prepImage(file);const {data}=await w.recognize(canvas);const P=txParse(data.text);let n=0;r.auto=r.auto||{};const pay=rcPayMatch(r)||(P.rek&&rcPayMatch({rek:P.rek},true));if(pay){if(!rcPayMatch(r))rcPayApply(pay);['name','bank','rek'].forEach(k=>delete P[k])}
  ['amount','date','time','name','bank','rek','ref','note'].forEach(k=>{if(P[k]==null||P[k]==='')return;if(k==='note'&&r.note&&!r.auto.note)return;if(k==='date'||k==='time'||k==='amount'||k==='ref'||!r[k]||r.auto[k]||r._new){r[k]=P[k];r.auto[k]=1;n++}});
  if(P.cur&&r.auto.amount)r.cur=P.cur;if(r.auto.date&&r._new&&/^RCPT\//.test(r.no))r.no=rcNextNo(r.date);
  if(RC===r){rcForm();rcProofUI(n?(en?`${n} details read automatically. Check the yellow boxes.`:`${n} data terbaca otomatis. Cek kotak kuning.`):(en?'Nothing could be read automatically. Fill in manually.':'Tidak ada data yang terbaca. Isi manual.'));rcSetDirty()}}
 catch(e){if(RC===r)rcProofUI(en?'Could not read automatically. Fill in manually.':'Gagal dibaca otomatis. Isi manual.')}}
$('rcFile').onchange=e=>{const f=e.target.files[0];e.target.value='';rcIngest(f)};
adDrop($('rcDrop'),f=>rcIngest(f[0]));
$('rcProof').addEventListener('click',e=>{if(!e.target.closest('#rcProofRm')||!RC)return;if(RC._img&&/^blob:/.test(RC._img))URL.revokeObjectURL(RC._img);RC._img='';RC._blob=null;RC._rmProof=RC.proof||RC._rmProof;RC.proof='';rcProofUI();rcSetDirty()});
$('rcSave').onclick=async()=>{if(!RC||rcBusy)return;const en=LANG==='en';const r=RC;
 if(!r.acc){toast(en?'Choose the job-board account first':'Pilih akun loker dulu');$('rcAcc').focus();return}if(!(+r.amount>0)){toast(en?'Fill in the amount':'Isi nominalnya dulu');$('rcAmt').focus();return}if(!r.date){toast(en?'Fill in the transfer date':'Isi tanggal transfer dulu');$('rcDate').focus();return}
 rcBusy=true;$('rcMsg').textContent=en?'Saving…':'Menyimpan…';const old=[];
 try{if(r._blob){if(!WS)throw {m:'ws'};const path=`${WS.id}/rc/${r.id}-${Date.now().toString(36)}.jpg`;await adPut(r._blob,path);if(r.proof&&r.proof!==path)old.push(r.proof);r.proof=path;r._blob=null}
  if(r._rmProof&&r._rmProof!==r.proof)old.push(r._rmProof);delete r._rmProof;
  const clean=JSON.parse(JSON.stringify(r));['_new','_img','_blob','_rmProof','_pfTouched'].forEach(k=>delete clean[k]);const n=norm({adr:[clean]}).adr[0];
  const i=adrs().findIndex(x=>x.id===r.id);if(i>=0)adrs()[i]=n;else adrs().push(n);rcPayRemember(n);delete r._new;save();adRm(old);rcPayUI();rcDirty=false;$('rcMsg').textContent=en?'Saved':'Tersimpan';$('rcDel').hidden=false;rcList()}
 catch(e){$('rcMsg').textContent=e&&e.m==='ws'?(en?'Open a workspace first.':'Buka workspace dulu.'):(en?'Could not upload the proof. Check your connection and try again.':'Gagal mengunggah bukti transfer. Cek koneksi lalu coba lagi.')}
 rcBusy=false};
$('rcDel').onclick=()=>{if(!RC||!confirm(LANG==='en'?'Delete this receipt?':'Hapus receipt ini?'))return;const r=RC;S.adr=adrs().filter(x=>x.id!==r.id);adRm([r.proof]);RC=null;rcDirty=false;save();renderRC();toast(LANG==='en'?'Receipt deleted':'Receipt dihapus')};
$('rcPdf').onclick=async()=>{if(!RC)return;const en=LANG==='en';const b=$('rcPdf');b.disabled=true;const t0=b.textContent;b.textContent=en?'Making PDF…':'Membuat PDF…';
 try{if(RC.proof&&!ADURL[RC.proof])await adSign([RC.proof]);const css=await pdfStyles();const pg=await pageToJpeg(rcHTML(RC),css,2,794,1123);adDownload(jpegsToPdf([pg]),rcFileName(RC));if(rcDirty)toast(en?'PDF downloaded. Don’t forget to save the receipt.':'PDF terunduh. Jangan lupa simpan receiptnya.')}
 catch(e){toast(en?'Could not make the PDF. Opening print instead…':'Gagal membuat PDF. Membuka jendela cetak…');printPages(rcHTML(RC),rcFileName(RC))}
 b.disabled=false;b.textContent=t0};

/* ===== Report Ads ===== */
let AX=null,axDirty=false,axBusy=false;
const AXK=[['spend','Biaya iklan (spend)','Amount spent','money'],['results','Hasil','Results',''],['cpr','Biaya per hasil','Cost per result','money'],['reach','Jangkauan','Reach',''],['impr','Impresi','Impressions',''],['clicks','Klik','Clicks',''],
 ['ctr','CTR (%)','CTR (%)','pct'],['cpc','CPC','CPC','money'],['cpm','CPM','CPM','money'],['freq','Frekuensi','Frequency','dec'],['vviews','Video views','Video views',''],['lpv','Tayangan halaman tujuan','Landing page views',''],['clicksAll','Klik (semua)','Clicks (all)','']];
const AXOBJ={leads:['Leads / prospek','Leads'],msg:['Pesan (WhatsApp / DM)','Messages'],traffic:['Traffic','Traffic'],awareness:['Awareness / jangkauan','Awareness'],engagement:['Engagement','Engagement'],video:['Video views','Video views'],sales:['Penjualan / konversi','Sales / conversions'],app:['Install aplikasi','App installs']};
function axCalc(r){const m=r.m||{},o={...m};const f=k=>m[k]!=null&&isFinite(m[k]);
 if(!f('ctr')&&f('clicks')&&+m.impr>0)o.ctr=m.clicks/m.impr*100;if(!f('cpc')&&f('spend')&&+m.clicks>0)o.cpc=m.spend/m.clicks;if(!f('cpm')&&f('spend')&&+m.impr>0)o.cpm=m.spend/m.impr*1000;
 if(!f('cpr')&&f('spend')&&+m.results>0)o.cpr=m.spend/m.results;if(!f('freq')&&f('impr')&&+m.reach>0)o.freq=m.impr/m.reach;return o}
function axBudget(r){const L=adrs().filter(x=>accKey(x.acc)===accKey(r.acc)&&x.pf===r.pf&&x.date>=r.start&&x.date<=r.end&&x.cur===r.cur&&isFinite(+x.amount));return {n:L.length,sum:L.reduce((a,x)=>a+(+x.amount),0)}}
function axNew(){const last=[...adreps()].sort((a,b)=>b.end.localeCompare(a.end))[0];const e=new Date(today),s=new Date(today);s.setMonth(s.getMonth()-1);s.setDate(s.getDate()+1);
 const st=last?(()=>{const d=adD(last.end);d.setDate(d.getDate()+1);return iso(d)})():iso(s);const en2=last?(()=>{const d=adD(st);d.setMonth(d.getMonth()+1);d.setDate(d.getDate()-1);return iso(d)})():iso(e);
 return {id:uid('ax'),acc:last?last.acc:((adrs()[0]||{}).acc||''),pf:last?last.pf:'meta',start:st,end:en2,title:'',obj:last?last.obj:'',resl:last?last.resl:'',cur:last?last.cur:'IDR',m:{},auto:{},shots:[],note:'',lang:last?last.lang:(LANG==='en'?'en':'id'),by:byName(),at:new Date().toISOString(),_new:true,_loc:[]}}
const axRange=r=>{const a=adD(r.start),b=adD(r.end);if(!a||!b)return '';const L=r.lang==='en'?'en':'id';const M=AD_MON[L];return a.getFullYear()===b.getFullYear()?`${a.getDate()} ${M[a.getMonth()].slice(0,3)} – ${b.getDate()} ${M[b.getMonth()].slice(0,3)} ${b.getFullYear()}`:`${adShort(r.start,L)} – ${adShort(r.end,L)}`};
const axSrc=x=>typeof x==='string'?ADURL[x]||'':x.url;
const chNumC=(v,L)=>rC({lang:L},Math.round(+v||0));
const chMoneyC=(v,cur,L)=>v==null||!isFinite(+v)?'–':cur==='USD'?'$'+(Math.abs(v)<1e4?(+v).toLocaleString('en-US',{maximumFractionDigits:2}):rC({lang:'en'},Math.round(v))):'Rp'+rC({lang:L},Math.round(v));
function axCharts(r,resl,head,foot,money){const en=r.lang==='en',L=r.lang,col=adCol(),m=axCalc(r);const cm=v=>chMoneyC(v,r.cur,L),nn=v=>chNumC(v,L);const C=[];
 const F=[[en?'Impressions':'Impresi',m.impr],[en?'Reach':'Jangkauan',m.reach],[en?'Link clicks':'Klik tautan',m.clicks],[en?'Landing page views':'Tayangan halaman',m.lpv],...(m.results!=null&&+m.results!==+m.clicks&&+m.results!==+m.lpv?[[resl,m.results]]:[])].filter(x=>x[1]!=null&&isFinite(x[1])&&+x[1]>0);
 if(F.length>=2)C.push(chCard(en?'Ad funnel':'Funnel iklan',chBars(F.map(([l,v])=>({l,v:+v})),col,nn),m.ctr!=null?`CTR ${adN(m.ctr,L,2)}%`:''));
 const bud=axBudget(r);if(bud.n&&m.spend!=null&&bud.sum>0){C.push(chCard(en?'Budget used':'Pemakaian saldo',chDonut([{l:en?'Spent':'Terpakai',v:Math.min(m.spend,bud.sum)},{l:en?'Remaining':'Sisa',v:Math.max(0,bud.sum-m.spend),c:'#cbd5e1'}],col,cm,Math.round(Math.min(100,m.spend/bud.sum*100))+'%'),`${en?'Top-ups':'Top up'}: ${money(bud.sum)}`))}
 const hist=adreps().filter(x=>x.id!==r.id&&accKey(x.acc)===accKey(r.acc)&&x.pf===r.pf&&x.cur===r.cur&&x.end<r.end).sort((a,b)=>a.end.localeCompare(b.end)).slice(-5).concat([r]).map(x=>({x,c:axCalc(x)}));
 const ser=(k,title,fmt,sub)=>{const H=hist.filter(h=>h.c[k]!=null&&isFinite(h.c[k]));if(H.length>=2)C.push(chCard(title,chCols(H.map(h=>({l:chLbl({lang:L},h.x),v:+h.c[k]})),col,fmt,{hlLast:1}),sub))};
 ser('spend',en?'Spend per period':'Biaya iklan per periode',cm);ser('results',`${resl} ${en?'per period':'per periode'}`,nn);ser('cpr',en?'Cost per result':'Biaya per hasil',cm,en?'Lower is better':'Makin rendah makin baik');ser('ctr','CTR',v=>adN(v,L,2)+'%');
 {const ic=axInvCalc(r);if(ic&&(ic.bill!=null||ic.fund!=null)){const X=[...(ic.hasOpen?[{l:en?'Opening':'Saldo awal',v:+ic.open||0,c:chTint(col,.45)}]:[]),{l:en?'Funds added':'Dana masuk',v:+ic.fund||0,c:'#16a34a'},{l:en?'Billed':'Tagihan',v:+ic.bill||0,c:col},{l:en?'Closing':'Saldo akhir',v:Math.max(0,+ic.bal||0),c:'#0f172a'}];C.push(chCard(en?'Balance flow':'Alur saldo',chCols(X,col,cm),`${en?'Closing balance':'Saldo akhir'}: ${cm(ic.bal)}`))}}
 {const K=(r.camps||[]).filter(c=>c.on);const nm=c=>String(c.n).replace(/^Instagram post:\s*/i,'').replace(/\.{3}$/,'…');if(K.length>=2){
  const top=(k,asc)=>K.filter(c=>c[k]!=null&&isFinite(c[k])&&+c[k]>0).sort((a,b)=>asc?a[k]-b[k]:b[k]-a[k]).slice(0,6);
  const S=top('spend');if(S.length>=2)C.push(chCard(en?'Spend per campaign':'Biaya per kampanye',chBars(S.map(c=>({l:nm(c),v:+c.spend})),col,cm),en?`Top ${S.length} of ${K.length} campaigns`:`${S.length} teratas dari ${K.length} kampanye`));
  const Rs=top('res');if(Rs.length>=2)C.push(chCard(`${resl} ${en?'per campaign':'per kampanye'}`,chBars(Rs.map(c=>({l:nm(c),v:+c.res})),col,nn)));
  const P=K.filter(c=>+c.res>0&&+c.spend>0).map(c=>({...c,cpr:c.spend/c.res})).sort((a,b)=>a.cpr-b.cpr).slice(0,6);if(P.length>=2)C.push(chCard(en?'Cheapest cost per result':'Biaya per hasil termurah',chBars(P.map(c=>({l:nm(c),v:c.cpr})),col,cm),en?'Lower is better':'Makin rendah makin baik'))}}
 if(C.length<2){const E=[['CPC',m.cpc],['CPM',m.cpm]].filter(x=>x[1]!=null&&isFinite(x[1]));if(E.length)C.push(chCard(en?'Cost efficiency':'Efisiensi biaya',chCols(E.map(([l,v])=>({l,v:+v})),col,cm),en?'Cost per click & per 1,000 impressions':'Biaya per klik & per 1.000 impresi'))}
 return chPages(head(en?'Charts':'Grafik'),C,foot)}
function ppCharts(r,head,foot,money){const en=r.lang==='en',L=r.lang,col=adCol(),t=ppTot(r);const nn=v=>chNumC(v,L),cm=v=>chMoneyC(v,r.cur,L);const C=[];const lab=(q,i)=>`#${i+1} ${PPTYPE[q.type]||''}`;
 const Q=r.posts.map((q,i)=>({q,i}));const one=r.posts.length<2;
 const per=(k,title)=>{const X=Q.filter(({q})=>q.m[k]!=null&&isFinite(q.m[k]));if(X.length>=2)C.push(chCard(title,chCols(X.map(({q,i})=>({l:lab(q,i),v:+q.m[k]})),col,nn)))};
 per('views',en?'Views per post':'Views per postingan');per('reach',en?'Reach per post':'Reach per postingan');
 if(one&&(t.views||t.reach)){const X=[['Views',t.views],['Reach',t.reach],['Engagement',t.eng]].filter(x=>x[1]);if(X.length>=2)C.push(chCard(en?'Views, reach & engagement':'Views, reach & engagement',chBars(X.map(([l,v])=>({l,v})),col,nn)))}
 const E=[{l:'Likes',v:t.likes||0},{l:en?'Comments':'Komentar',v:t.comments||0},{l:'Share',v:t.shares||0},{l:'Save',v:t.saves||0}];
 if(E.some(x=>x.v))C.push(chCard(en?'Engagement breakdown':'Rincian engagement',chDonut(E,col,nn,nn(t.eng||0)),t.er!=null?`Engagement rate ${adN(t.er,L,2)}%`:''));
 const ER=Q.map(({q,i})=>{const b=+q.m.reach||+q.m.views||0;const e=['likes','comments','shares','saves'].reduce((a,k)=>a+(+q.m[k]||0),0);return b&&e?{l:lab(q,i),v:e/b*100}:null}).filter(Boolean);
 if(ER.length>=2)C.push(chCard(en?'Engagement rate per post':'Engagement rate per postingan',chCols(ER,col,v=>adN(v,L,1)+'%')));
 const hist=adpps().filter(x=>x.id!==r.id&&accKey(x.acc)===accKey(r.acc)).map(x=>({x,t:ppTot(x),d:(x.posts.map(q=>q.date).filter(Boolean).sort()[0])||String(x.at||'').slice(0,10)})).filter(h=>h.d&&h.d<=(r.posts.map(q=>q.date).filter(Boolean).sort()[0]||'9999')).sort((a,b)=>a.d.localeCompare(b.d)).slice(-5).concat([{x:r,t,d:r.posts.map(q=>q.date).filter(Boolean).sort()[0]||iso(today)}]);
 const hs=(k,title,fmt,sub)=>{const H=hist.filter(h=>h.t[k]!=null&&isFinite(h.t[k]));if(H.length>=2)C.push(chCard(title,chCols(H.map(h=>({l:adShort(h.d,L).replace(/\s\d{4}$/,''),v:+h.t[k]})),col,fmt,{hlLast:1}),sub))};
 hs('views',en?'Total views per campaign':'Total views per kampanye',nn);hs('cpm',en?'Cost per 1,000 views':'Biaya per 1.000 views',cm,en?'Lower is better':'Makin rendah makin baik');
 return chPages(head(en?'Paid Promote · Charts':'Paid Promote · Grafik'),C,foot)}
function axHTML(r){const en=r.lang==='en',col=adCol(),k=adkit(),logo=adLogo(),m=axCalc(r),L=r.lang;const money=v=>adMoney(v==null?null:r.cur==='IDR'?Math.round(v):Math.round(v*100)/100,r.cur,L);
 const resl=r.resl||(r.obj&&AXOBJ[r.obj]?AXOBJ[r.obj][en?1:0].split(' / ')[0]:(en?'Results':'Hasil'));
 const shots=[...r.shots,...(r._loc||[])].map(axSrc).filter(Boolean);const s1=shots.slice(0,2),s2=shots.slice(2);
 const head=sub=>`<div class="rp-hd"><h1>@${esc(r.acc||'akun')} ${esc(adPfName(r.pf,L))} ${sub} <span style="color:${col}">${esc(axRange(r))}</span></h1>${logo?`<img class="rp-logo" src="${esc(logo)}" alt="">`:''}</div>`;
 const foot=`<div class="rp-ft" style="background:linear-gradient(90deg,${col},color-mix(in srgb,${col} 70%,#000))"></div>`;
 const kp=(l,v,hl)=>{const n=String(v).length;return `<div class="ax-k${hl?' hl':''}"${hl?` style="background:${col}"`:''}><small>${l}</small><b${n>15?' style="font-size:15px"':n>10?' style="font-size:18px"':''}>${v}</b></div>`};
 const bud=axBudget(r);const info=[];if(r.title)info.push(`<p><b>${en?'Campaign':'Kampanye'}:</b> ${esc(r.title)}</p>`);if(r.obj&&AXOBJ[r.obj])info.push(`<p><b>${en?'Objective':'Tujuan'}:</b> ${esc(AXOBJ[r.obj][en?1:0])}</p>`);
 const ic=axInvCalc(r);if(!ic&&bud.n){info.push(`<p><b>${en?'Top-ups this period':'Top up periode ini'}:</b> ${esc(money(bud.sum))} (${bud.n} receipt)</p>`);if(m.spend!=null)info.push(`<p><b>${en?'Estimated balance left':'Perkiraan sisa saldo'}:</b> <span style="color:${bud.sum-m.spend>=0?'#16a34a':'#e70b4b'}">${esc(money(bud.sum-m.spend))}</span></p>`)}
 const p1=`<div class="rp-page" data-nt>${head(en?'Report':'Report')}<div class="ax-body"><div class="ax-col">
  <div class="ax-kpis">${kp(en?'Amount spent':'Biaya iklan',money(m.spend),1)}${kp(esc(resl),adN(m.results,L))}${kp((en?'Cost per ':'Biaya per ')+esc(resl.toLowerCase()),money(m.cpr))}${kp(en?'Reach':'Jangkauan',adN(m.reach,L))}${kp(en?'Impressions':'Impresi',adN(m.impr,L))}${m.lpv!=null&&m.clicks!=null&&+m.clicks===+m.results?kp(en?'Landing page views':'Tayangan halaman',adN(m.lpv,L)):kp(en?'Clicks':'Klik',adN(m.clicks,L))}</div>
  <div class="ax-mini"><div><small>CTR</small><b>${m.ctr!=null?adN(m.ctr,L,2)+'%':'–'}</b></div><div><small>CPC</small><b>${money(m.cpc)}</b></div><div><small>CPM</small><b>${money(m.cpm)}</b></div><div><small>${en?'Frequency':'Frekuensi'}</small><b>${m.freq!=null?adN(m.freq,L,2):'–'}</b></div></div>
  ${ic&&(ic.bill!=null||ic.fund!=null)?`<div class="ax-box"><h4>${en?'Invoice & balance':'Invoice & saldo'}</h4><div class="ax-mini ax-inv">${[[en?'Billed':'Tagihan',ic.bill],...(ic.vat!=null?[[`${en?'Tax / VAT':'Pajak / PPN'}${ic.vatRate?' '+adN(ic.vatRate,L)+'%':''}`,ic.vat]]:[]),[en?'Funds added':'Dana masuk',ic.fund],...(ic.hasOpen?[[en?'Opening':'Saldo awal',ic.open]]:[]),[en?'Closing balance':'Saldo akhir',ic.bal,1]].map(([l,v,hl])=>`<div><small>${l}</small><b${hl?` style="color:${v>=0?'#16a34a':'#e70b4b'}"`:''}>${v!=null?money(v):'–'}</b></div>`).join('')}</div>${ic.vat!=null&&ic.bill!=null?`<p style="margin:6px 0 0">${en?'Billed before tax':'Tagihan sebelum pajak'}: ${money(ic.bill-ic.vat)} · ${en?'tax is included in the billed amount':'pajak sudah termasuk di tagihan'}</p>`:''}</div>`:''}${info.length?`<div class="ax-box"><h4>${en?'Summary':'Ringkasan'}</h4>${info.join('')}</div>`:''}${r.note?`<div class="ax-box"><h4>${en?'Notes & insight':'Catatan & insight'}</h4><p>${esc(r.note).replace(/\n/g,'<br>')}</p></div>`:''}
  </div><div class="ax-col">${!s1.length&&(r.camps||[]).some(c=>c.on)?(()=>{const K=r.camps.filter(c=>c.on).sort((a,b)=>(+b.res||0)-(+a.res||0)).slice(0,15);const nm=c=>String(c.n).replace(/^Instagram post:\s*/i,'');return `<div class="ax-box" style="flex:1"><h4>${en?'Top campaigns by':'Kampanye teratas:'} ${esc(resl.toLowerCase())}</h4><table class="mb-t mb-tf"><colgroup><col><col style="width:100px"><col style="width:96px"></colgroup><thead><tr><th>${en?'Campaign':'Kampanye'}</th><th class="n">${esc(resl)}</th><th class="n">${en?'Cost/result':'Biaya/hasil'}</th></tr></thead><tbody>${K.map(c=>`<tr><td title="${esc(c.n)}">${esc(nm(c))}</td><td class="n">${c.res!=null?adN(c.res,L):'–'}</td><td class="n">${+c.res>0?money(c.spend/c.res):'–'}</td></tr>`).join('')}</tbody></table></div>`})():s1.length?`<div class="ax-shots${s1.length>1?' two':''}">${s1.map(u=>`<div><img src="${esc(u)}" alt=""></div>`).join('')}</div>`:`<div class="ax-box" style="flex:1;display:flex;align-items:center;justify-content:center;color:#9ca3af">${en?'No Ads Manager screenshot':'Belum ada screenshot Ads Manager'}</div>`}</div></div>${foot}</div>`;
 const pages=[p1,...axCharts(r,resl,head,foot,money)];
 if(ic&&ic.tx&&ic.tx.length){const T=ic.tx.slice().sort((a,b)=>a.d.localeCompare(b.d));const lab=t=>ic.ok?(t.t==='f'?(en?'Top-up':'Top up'):(en?'Charge':'Tagihan')):'–';
  const tb=L2=>`<table class="mb-t mb-tf"><colgroup><col style="width:96px"><col><col style="width:130px"></colgroup><thead><tr><th>${en?'Date':'Tanggal'}</th><th>${en?'Type':'Jenis'}</th><th class="n">${en?'Amount':'Jumlah'}</th></tr></thead><tbody>${L2.map(t=>`<tr><td>${esc(adShort(t.d,L))}</td><td>${t.t==='f'&&ic.ok?`<b style="color:#16a34a">${lab(t)}</b>`:lab(t)}</td><td class="n">${money(t.a)}</td></tr>`).join('')}</tbody></table>`;
  const N=16;for(let i=0;i<T.length;i+=N*2){const A=T.slice(i,i+N),B=T.slice(i+N,i+N*2);pages.push(`<div class="rp-page" data-nt>${head(en?'Invoice':'Invoice')}<div class="mb-body"><h3 style="margin:0">${en?'Billing transactions':'Riwayat tagihan & top up'} <small class="mb-sub">${T.length} ${en?'transactions':'transaksi'}${ic.bill!=null?` · ${en?'billed':'tagihan'} ${esc(money(ic.bill))}`:''}${ic.vat!=null?` · ${en?'VAT':'PPN'} ${esc(money(ic.vat))}`:''}${ic.fund!=null?` · ${en?'funds added':'dana masuk'} ${esc(money(ic.fund))}`:''} · ${en?'closing balance':'saldo akhir'} ${esc(money(ic.bal))}</small></h3><div class="mb-two" style="grid-template-columns:1fr 1fr">${tb(A)}${B.length?tb(B):'<div></div>'}</div></div>${foot}</div>`)}}
 {const K=(r.camps||[]).filter(c=>c.on).sort((a,b)=>(b.spend||0)-(a.spend||0));const nm=c=>String(c.n).replace(/^Instagram post:\s*/i,'');const pct=(a,b)=>b>0?adN(a/b*100,L,2)+'%':'–';
  const tr=c=>`<tr><td title="${esc(c.n)}">${esc(nm(c))}</td><td class="n">${c.res!=null?adN(c.res,L):'–'}</td><td class="n">${+c.res>0?money(c.spend/c.res):'–'}</td><td class="n">${c.reach!=null?adN(c.reach,L):'–'}</td><td class="n">${c.impr!=null?adN(c.impr,L):'–'}</td><td class="n">${c.clk!=null&&c.impr?pct(c.clk,c.impr):'–'}</td><td class="n">${money(c.spend||0)}</td></tr>`;
  const N=17;for(let i=0;i<K.length;i+=N){const S=K.slice(i,i+N);pages.push(`<div class="rp-page" data-nt>${head(en?'Campaigns':'Kampanye')}<div class="mb-body"><h3 style="margin:0">${en?'Campaign details':'Rincian kampanye'} <small class="mb-sub">${K.length>N?`${i+1}–${i+S.length} ${en?'of':'dari'} `:''}${K.length} ${en?'campaigns':'kampanye'}</small></h3>
   <table class="mb-t mb-tf"><colgroup><col><col style="width:104px"><col style="width:112px"><col style="width:96px"><col style="width:96px"><col style="width:70px"><col style="width:120px"></colgroup><thead><tr><th>${en?'Campaign':'Kampanye'}</th><th class="n">${esc(resl)}</th><th class="n">${en?'Cost/result':'Biaya/hasil'}</th><th class="n">${en?'Reach':'Jangkauan'}</th><th class="n">${en?'Impr.':'Impresi'}</th><th class="n">CTR</th><th class="n">${en?'Spend':'Biaya'}</th></tr></thead><tbody>${S.map(tr).join('')}${i+N>=K.length?`<tr class="mb-tot"><td>Total</td><td class="n">${adN(m.results,L)}</td><td class="n">${money(m.cpr)}</td><td class="n">${adN(m.reach,L)}</td><td class="n">${adN(m.impr,L)}</td><td class="n">${m.ctr!=null?adN(m.ctr,L,2)+'%':'–'}</td><td class="n">${money(m.spend)}</td></tr>`:''}</tbody></table></div>${foot}</div>`)}}for(let i=0;i<s2.length;i+=4)pages.push(`<div class="rp-page" data-nt>${head(en?'Screenshots':'Lampiran')}<div class="ax-gal">${s2.slice(i,i+4).map(u=>`<div><img src="${esc(u)}" alt=""></div>`).join('')}</div>${foot}</div>`);return pages}
function axList(){const fa=$('axAccF');const H=[...new Set(adreps().map(r=>accKey(r.acc)).filter(Boolean))];const en=LANG==='en';const cur=fa.value;const opt=`<option value="">${en?'All ad accounts':'Semua akun iklan'}</option>`+H.map(h=>`<option value="${esc(h)}">@${esc(h)}</option>`).join('');
 if(fa.dataset.h!==opt){fa.innerHTML=opt;fa.dataset.h=opt;fa.value=H.includes(cur)?cur:''}fa.hidden=H.length<2;const f=fa.hidden?'':fa.value;const L=adreps().filter(r=>!f||accKey(r.acc)===f).sort((a,b)=>b.end.localeCompare(a.end));
 $('axList').innerHTML=L.length?L.map(r=>`<button class="igri${AX&&AX.id===r.id?' on':''}" data-ax="${esc(r.id)}"><strong>@${esc(r.acc||'-')} · ${esc(adPfName(r.pf,'id'))}</strong><small>${esc(axRange(r))}${r.m&&r.m.spend!=null?' · '+esc(adMoney(r.m.spend,r.cur,en?'en':'id')):''}</small></button>`).join(''):`<p class="note" style="margin:0">${en?'No reports yet.':'Belum ada report.'}</p>`}
function axForm(){const r=AX,en=LANG==='en';adAccSel($('axAcc'),r.acc);$('axPf').value=r.pf;$('axStart').value=r.start;$('axEnd').value=r.end;$('axTitle').value=r.title||'';$('axObj').value=r.obj||'';$('axResl').value=r.resl||'';$('axCur').value=r.cur;$('axLang').value=r.lang;$('axNote').value=r.note||'';
 const c=axCalc({...r,m:Object.fromEntries(Object.entries(r.m||{}))});const loc=r.cur==='USD'?'en-US':'id-ID';
 axCampsUI();axInvUI();$('axForm').innerHTML=AXK.map(([k,l,le,t])=>{const v=r.m[k];const ph=v==null&&c[k]!=null?(en?'Auto: ':'Otomatis: ')+(+c[k]).toLocaleString(loc,{maximumFractionDigits:2}):'';
  return `<label class="${r.auto&&r.auto[k]?'auto':''}">${esc(en?le:l)}<input data-axk="${k}" inputmode="decimal" autocomplete="off" value="${v!=null?esc((+v).toLocaleString(loc,{maximumFractionDigits:2})):''}" placeholder="${esc(ph)}"></label>`}).join('');axShotsUI();axBudgetUI()}
function axCampsUI(){const r=AX,box=$('axCamps');if(!box)return;const C=r.camps||[];box.hidden=!C.length;if(!C.length){box.innerHTML='';return}const en=LANG==='en',L=r.lang;const mon=v=>chMoneyC(v,r.cur,L);
 const order=C.map((c,i)=>({c,i})).sort((a,b)=>(b.c.on-a.c.on)||((b.c.spend||0)-(a.c.spend||0)));const on=C.filter(c=>c.on).length,act=C.filter(c=>(c.spend||0)>0).length;
 box.innerHTML=`<div class="axc-h"><b>${en?'Campaigns in the report':'Kampanye di report'}</b><span class="note">${on} ${en?'of':'dari'} ${C.length} ${en?'selected':'dipilih'}</span><span class="sp"></span><button type="button" class="btn ghost sm" data-axall="spend">${en?`With spend (${act})`:`Yang ada biaya (${act})`}</button><button type="button" class="btn ghost sm" data-axall="all">${en?'All':'Semua'}</button><button type="button" class="btn ghost sm" data-axall="none">${en?'None':'Kosongkan'}</button></div>
 <div class="axc-l">${order.map(({c,i})=>`<button type="button" class="axc${c.on?' on':''}" data-axc="${i}" title="${esc(c.n)}"><span class="axc-n">${esc(String(c.n).replace(/^Instagram post:\s*/i,''))}</span><small>${c.spend?mon(c.spend):(en?'no spend':'tanpa biaya')}${c.res?` · ${adN(c.res,L)} ${esc((r.resl||'').toLowerCase()||(en?'results':'hasil'))}`:''}${c.st?` · ${esc(c.st.replace(/_/g,' '))}`:''}</small></button>`).join('')}</div>
 <p class="note" style="margin:6px 0 0;font-size:12px">${en?'Tap a campaign to include or exclude it. Totals update automatically. Reach is the sum per campaign, so people reached by several campaigns are counted more than once.':'Ketuk kampanye untuk memasukkan atau mengeluarkannya dari report. Total dihitung ulang otomatis. Jangkauan dijumlah per kampanye, jadi orang yang melihat beberapa kampanye terhitung lebih dari sekali.'}</p>`}
function axInvUI(){const r=AX,box=$('axInv');if(!box)return;const en=LANG==='en',loc=r.cur==='USD'?'en-US':'id-ID';const c=axInvCalc(r)||{};const v=r.inv||{};const au=v.auto||{};
 const F=[['bill',en?'Total billed (invoice)':'Total tagihan (invoice)'],['fund',en?'Funds added (top-up)':'Dana masuk (top up)'],['vat',en?'VAT':'PPN / VAT'],['open',en?'Opening balance':'Saldo awal'],['bal',en?'Closing balance':'Saldo akhir']];
 const val=k=>v[k]!=null?(+v[k]).toLocaleString(loc,{maximumFractionDigits:2}):'';const ph=k=>k==='open'&&c.openAuto?(en?'From last report: ':'Dari report lalu: ')+(+c.open).toLocaleString(loc):k==='bal'&&v.bal==null&&(v.bill!=null||v.fund!=null)?(en?'Auto: ':'Otomatis: ')+(+c.bal).toLocaleString(loc):'';
 box.innerHTML=`<h4 style="margin:14px 0 6px">${en?'Invoice & balance':'Invoice & saldo'} <small class="note" style="font-weight:400">${en?'(upload the Billing summary CSV, or fill in manually)':'(upload CSV ringkasan tagihan/invoice, atau isi manual)'}</small></h4><div class="igrow">${F.map(([k,l])=>`<label class="${au[k]?'auto':''}">${l}<input data-axi="${k}" inputmode="decimal" autocomplete="off" value="${esc(val(k))}" placeholder="${esc(ph(k))}"></label>`).join('')}</div>
 <p class="note" style="margin:6px 0 0;font-size:12px">${en?'Closing balance = opening balance + funds added − total billed. Fill it in yourself to use the balance shown in Ads Manager.':'Saldo akhir = saldo awal + dana masuk − total tagihan. Isi sendiri kalau mau pakai saldo yang tertera di Ads Manager.'}${v.tx&&v.tx.length?` ${en?`${v.tx.length} transactions from the invoice.`:`${v.tx.length} transaksi dari invoice.`}${v.ok?'':(en?' Top-ups and charges could not be told apart, so only totals are shown.':' Top up dan tagihan tidak bisa dipisah otomatis, jadi hanya totalnya yang ditampilkan.')}`:''}</p>`}
function axBudgetUI(){const r=AX;if(!r)return;const b=axBudget(r);const en=LANG==='en';$('axBudget').textContent=b.n?(en?`Linked to ${b.n} receipt(s) in this period: total top-ups ${adMoney(b.sum,r.cur,'en')}.`:`Terhubung dengan ${b.n} receipt di periode ini: total top up ${adMoney(b.sum,r.cur,'id')}.`):(en?'Tip: receipts for the same ad account & platform in this period are added up automatically as total top-ups.':'Tips: receipt dengan akun iklan & platform yang sama di periode ini otomatis dijumlahkan sebagai total top up.')}
function axShotsUI(){const r=AX;const all=[...r.shots.map(p=>({p})),...(r._loc||[]).map((x,i)=>({x,i}))];const en=LANG==='en';
 $('axShots').innerHTML=all.map((s,j)=>`<div class="igs"><div class="igs-img" style="background-image:url('${esc(s.p?ADURL[s.p]||'':s.x.url)}')"></div><div class="igs-b"><small class="note">${esc(s.x?s.x.status||'':(en?'Saved':'Tersimpan'))}</small><button type="button" class="chip" data-axrm="${j}" aria-label="${en?'Remove screenshot':'Hapus screenshot'}">×</button></div></div>`).join('')}
function axPreview(){if(view!=='adreport'||!AX)return;const box=$('axPrev');const P=axHTML(AX);box.innerHTML=P.join('');fitStack(box,1123,794);$('axMsg').dataset.pages=P.length}
function axSetDirty(){axDirty=true;$('axMsg').textContent=LANG==='en'?'Unsaved changes':'Belum disimpan';axPreview()}
function renderAX(){renderAdKit();axList();const ed=$('axEd');ed.hidden=!AX;if(!AX)return;$('axDel').hidden=!!AX._new;axForm();axPreview();const need=AX.shots.filter(p=>!ADURL[p]);if(need.length)adSign(need).then(()=>{if(AX){axShotsUI();axPreview()}})}
const axLeave=()=>!axDirty||confirm(LANG==='en'?'Discard unsaved changes to this report?':'Buang perubahan report yang belum disimpan?');
$('axNew').onclick=()=>{if(!planGate(2,'Report Ads'))return;if(!axLeave())return;AX=axNew();axDirty=false;$('axMsg').textContent='';renderAX()};
$('axList').onclick=e=>{const b=e.target.closest('[data-ax]');if(!b||!axLeave())return;const r=adreps().find(x=>x.id===b.dataset.ax);if(!r)return;AX={...JSON.parse(JSON.stringify(r)),_loc:[]};axDirty=false;$('axMsg').textContent='';renderAX()};
$('axAccF').onchange=axList;
adAccPick($('axAcc'),v=>{if(AX){AX.acc=v;axBudgetUI();axSetDirty()}});
['axPf','axStart','axEnd','axTitle','axObj','axResl','axCur','axLang','axNote'].forEach(id=>$(id).addEventListener('input',()=>{if(!AX)return;const k={axPf:'pf',axStart:'start',axEnd:'end',axTitle:'title',axObj:'obj',axResl:'resl',axCur:'cur',axLang:'lang',axNote:'note'}[id];AX[k]=$(id).value||(k==='start'||k==='end'?AX[k]:'');if(k==='cur')axForm();axBudgetUI();axSetDirty()}));
$('axInv').addEventListener('input',e=>{const i=e.target.closest('[data-axi]');if(!i||!AX)return;const k=i.dataset.axi;const s=i.value.trim();AX.inv=AX.inv||{tx:[],auto:{}};if(!s)delete AX.inv[k];else{const v=adNum(s.replace(/\s/g,''));if(v)AX.inv[k]=v.v}if(AX.inv.auto)delete AX.inv.auto[k];i.parentElement.classList.remove('auto');axSetDirty()});
$('axInv').addEventListener('change',()=>{if(AX)axInvUI()});
$('axForm').addEventListener('input',e=>{const i=e.target.closest('[data-axk]');if(!i||!AX)return;const k=i.dataset.axk;const s=i.value.trim();if(!s)delete AX.m[k];else{const v=adNum(s.replace(/\s/g,''));if(v)AX.m[k]=v.v}if(AX.auto)delete AX.auto[k];i.parentElement.classList.remove('auto');axSetDirty()});
$('axForm').addEventListener('change',()=>{if(AX)axForm()});
const AXRES={link_click:['Klik tautan','Link clicks','traffic'],landing_page_view:['Tayangan halaman','Landing page views','traffic'],lead:['Leads','Leads','leads'],leadgen:['Leads','Leads','leads'],messaging:['Pesan','Messages','msg'],video_view:['Video views','Video views','video'],thruplay:['ThruPlay','ThruPlay','video'],reach:['Jangkauan','Reach','awareness'],post_engagement:['Engagement','Engagement','engagement'],purchase:['Pembelian','Purchases','sales'],app_install:['Install','Installs','app']};
function axCsvParse(t){const R=csvRows(t).filter(r=>r.some(x=>x));const H=(R[0]||[]).map(h=>h.toLowerCase());const col=(...re)=>H.findIndex(h=>re.some(x=>x.test(h)));
 const C={name:col(/^nama kampanye/,/^campaign name/,/^nama set iklan/,/^ad set name/,/^nama iklan/,/^ad name/),st:col(/penayangan/,/delivery/),res:col(/^hasil$/,/^results$/),ind:col(/indikator hasil$/,/^result indicator$/,/indikator hasil/),reach:col(/^jangkauan/,/^reach/),impr:col(/^impresi/,/^impressions/),
  spend:col(/dibelanjakan/,/amount spent/),clk:col(/^klik tautan/,/^link clicks/),clkAll:col(/^klik \(semua\)/,/^clicks \(all\)/),lpv:col(/tayangan halaman tujuan/,/landing page views/),end:col(/^berakhir/,/^ends$/),rs:col(/^awal pelaporan/,/^reporting starts/),re:col(/^akhir pelaporan/,/^reporting ends/)};
 if(C.name<0||C.spend<0)return null;const cur=/\(usd\)/.test(H[C.spend])?'USD':'IDR';const n=(r,k)=>C[k]>=0?csvNum(r[C[k]]):null;
 const rows=R.slice(1).filter(r=>r[C.name]);const camps=rows.map(r=>{const o={n:r[C.name],st:C.st>=0?r[C.st]:'',spend:n(r,'spend')||0,res:n(r,'res'),reach:n(r,'reach'),impr:n(r,'impr'),clk:n(r,'clk'),clkAll:n(r,'clkAll'),lpv:n(r,'lpv')};const e=C.end>=0?String(r[C.end]||''):'';if(/^\d{4}-\d\d-\d\d/.test(e))o.end=e.slice(0,10);Object.keys(o).forEach(k=>o[k]==null&&delete o[k]);o.on=o.spend>0||(o.impr||0)>0;o.ind=C.ind>=0?r[C.ind]:'';return o});
 const r0=rows[0]||[];const D=/^\d{4}-\d\d-\d\d$/;return {camps,cur,start:C.rs>=0&&D.test(r0[C.rs])?r0[C.rs]:'',end:C.re>=0&&D.test(r0[C.re])?r0[C.re]:'',ind:(camps.find(c=>c.on&&c.ind)||camps.find(c=>c.ind)||{}).ind||''}}
function axResKey(ind){const s=String(ind||'').toLowerCase();return Object.keys(AXRES).find(k=>s.includes(k))||(s.includes('messag')?'messaging':s.includes('lead')?'lead':'')}
function axRecalc(r){const L=(r.camps||[]).filter(c=>c.on);const sum=k=>{const X=L.filter(c=>c[k]!=null);return X.length?X.reduce((a,c)=>a+(+c[k]||0),0):null};r.auto=r.auto||{};
 const T={spend:sum('spend'),results:sum('res'),reach:sum('reach'),impr:sum('impr'),clicks:sum('clk'),clicksAll:sum('clkAll'),lpv:sum('lpv')};
 ['cpr','ctr','cpc','cpm','freq'].forEach(k=>{if(r.auto[k]){delete r.m[k];delete r.auto[k]}});
 Object.entries(T).forEach(([k,v])=>{if(r.m[k]!=null&&!r.auto[k])return;if(v==null||!L.length){if(r.auto[k]){delete r.m[k];delete r.auto[k]}return}r.m[k]=r.cur==='IDR'&&k==='spend'?Math.round(v):Math.round(v*100)/100;r.auto[k]=1})}
function axInvParse(t){if(!/laporan penagihan|billing report|dana tambahan|added funds|total amount billed|jumlah total tagihan/i.test(t))return null;const num=x=>{const s=String(x||'').trim();if(!s)return null;const v=/^\d{1,3}(\.\d{3})+$/.test(s)?+s.replace(/\./g,''):/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)?+s.replace(/,/g,''):csvNum(s);return isFinite(v)?v:null};
 const R=csvRows(t);const tx=[];let bill=null,fund=null,vat=null,vatRate=null,cur='IDR';const D=s=>{const m=String(s).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);return m?`${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`:null};
 R.forEach(r=>{const d=D(r[0]);if(d&&r.length>=3){const a=num(r[2]);if(a!=null)tx.push({d,a});if(r[3])cur=/usd/i.test(r[3])?'USD':'IDR';return}const L=r.join(',');
  if(/jumlah total tagihan|total amount billed/i.test(L))bill=num(r[2]);else if(/total dana tambahan|total (added )?funds/i.test(L))fund=num(r[2]);
  let m=L.match(/vat rate:\s*([\d.,]+)/i);if(m)vatRate=csvNum(m[1]);m=L.match(/vat amount:\s*([\d.,]+)/i);if(m)vat=num(m[1])});
 const P=R.map(r=>r.join(',')).join('\n').match(/(\d{1,2}\/\d{1,2}\/\d{4})\s*-\s*(\d{1,2}\/\d{1,2}\/\d{4})/);
 /* tandai baris top up (dana tambahan) vs tagihan: top up biasanya angka bulat; dicek dengan total di file */
 let ok=false;for(const step of [500000,100000,50000,10000]){const f=tx.filter(x=>x.a%step===0);const sf=f.reduce((a,x)=>a+x.a,0),sc=tx.reduce((a,x)=>a+x.a,0)-sf;if(fund!=null&&Math.round(sf)===Math.round(fund)&&(bill==null||Math.round(sc)===Math.round(bill))){tx.forEach(x=>x.t=x.a%step===0?'f':'c');ok=true;break}}
 if(!ok)tx.forEach(x=>x.t='c');return {tx:tx.sort((a,b)=>a.d.localeCompare(b.d)),bill,fund,vat,vatRate,cur,ok,from:P?D(P[1]):null,to:P?D(P[2]):null}}
const axInvPrev=r=>{const L=adreps().filter(x=>x.id!==r.id&&accKey(x.acc)===accKey(r.acc)&&x.pf===r.pf&&x.inv&&x.end<=r.start).sort((a,b)=>b.end.localeCompare(a.end));return L[0]||null};
function axInvCalc(r){const v=r.inv;if(!v)return null;const prev=axInvPrev(r);const pc=prev?axInvCalc(prev):null;const open=v.open!=null?+v.open:pc&&pc.bal!=null?pc.bal:null;
 const est=(open||0)+(+v.fund||0)-(+v.bill||0);return {...v,open,openAuto:v.open==null&&open!=null,bal:v.bal!=null?+v.bal:est,balAuto:v.bal==null,hasOpen:open!=null}}
async function axCsvIn(files){const en=LANG==='en';const r=AX;for(const f of files){let t='';try{t=csvText(await f.arrayBuffer())}catch(e){continue}const iv=axInvParse(t);if(iv){r.inv={...(r.inv||{}),tx:iv.tx,bill:iv.bill,fund:iv.fund,vat:iv.vat,vatRate:iv.vatRate,ok:iv.ok,auto:{bill:1,fund:1,vat:1,vatRate:1}};if(!r.csv&&iv.from&&iv.to){r.start=iv.from;r.end=iv.to>iv.from?addDays(iv.to,iv.to.slice(8)==='01'?-1:0):iv.to}
  toast(en?`Invoice read: billed ${adMoney(iv.bill,iv.cur,'en')} · funds added ${adMoney(iv.fund,iv.cur,'en')}`:`Invoice terbaca: tagihan ${adMoney(iv.bill,iv.cur,'id')} · dana masuk ${adMoney(iv.fund,iv.cur,'id')}`);continue}
  const o=axCsvParse(t);if(!o||!o.camps.length){toast(en?`${f.name}: not a campaign export from Ads Manager`:`${f.name}: bukan file export kampanye dari Ads Manager`);continue}
  r.camps=o.camps.map(({ind,...c})=>c);r.csv=true;r.pf='meta';r.cur=o.cur;if(o.start)r.start=o.start;if(o.end)r.end=o.end;const k=axResKey(o.ind);if(k){if(!r.resl||r.auto&&r.auto._resl){r.resl=AXRES[k][r.lang==='en'?1:0];r.auto=r.auto||{};r.auto._resl=1}if(!r.obj)r.obj=AXRES[k][2]}
  axRecalc(r);const on=r.camps.filter(c=>c.on).length;toast(en?`${r.camps.length} campaigns read · ${on} with spend this period`:`${r.camps.length} kampanye terbaca · ${on} ada biayanya di periode ini`)}
 if(AX===r){axForm();axSetDirty()}}
async function axIngest(files){const en=LANG==='en';if(!AX){if(!planGate(2,'Report Ads'))return;AX=axNew();axDirty=false;renderAX()}const r=AX;
 {const csv=files.filter(f=>/\.csv$/i.test(f.name)||/csv/.test(f.type));if(csv.length){await axCsvIn(csv);files=files.filter(f=>!csv.includes(f))}if(!files.length)return}
 for(const f of files){if(r.shots.length+r._loc.length>=8){toast(en?'Max. 8 screenshots per report':'Maksimal 8 screenshot per report');break}let blob;try{blob=await adCompress(f,1800,.85)}catch(e){continue}
  const x={blob,url:URL.createObjectURL(blob),status:en?'Reading numbers…':'Membaca angka…'};r._loc.push(x);if(AX===r){axShotsUI();axSetDirty()}
  try{const w=await loadOCR();const {canvas}=await prepImage(f);const {data}=await w.recognize(canvas);const P=adParse(data.text);let n=0;r.auto=r.auto||{};
   AXK.forEach(([k])=>{if(P[k]==null||r.m[k]!=null)return;r.m[k]=P[k];r.auto[k]=1;n++});if(/(us\$|\$\s?\d)/i.test(data.text)&&!/rp\s?\d/i.test(data.text)&&n&&r.cur!=='USD'){r.cur='USD'}
   if(/tiktok/i.test(data.text))r.pf='tiktok';x.status=n?(en?`${n} numbers read`:`${n} angka terbaca`):(en?'No numbers recognised':'Tidak ada angka terbaca')}
  catch(e){x.status=en?'Could not read automatically':'Gagal dibaca otomatis'}
  if(AX===r){axForm();axSetDirty()}}}
$('axCamps').addEventListener('click',e=>{if(!AX)return;const b=e.target.closest('[data-axc]'),a=e.target.closest('[data-axall]');if(!b&&!a)return;const C=AX.camps||[];
 if(b){const c=C[+b.dataset.axc];if(c)c.on=!c.on}else{const m=a.dataset.axall;C.forEach(c=>c.on=m==='all'?true:m==='none'?false:(c.spend||0)>0||(c.impr||0)>0)}axRecalc(AX);axForm();axSetDirty()});
$('axFile').onchange=e=>{const f=[...e.target.files];e.target.value='';if(f.length)axIngest(f)};
adDrop($('axDrop'),axIngest);
$('axShots').addEventListener('click',e=>{const b=e.target.closest('[data-axrm]');if(!b||!AX)return;const j=+b.dataset.axrm;if(j<AX.shots.length){AX._rm=(AX._rm||[]).concat(AX.shots.splice(j,1))}else{const x=AX._loc.splice(j-AX.shots.length,1)[0];if(x)URL.revokeObjectURL(x.url)}axShotsUI();axSetDirty()});
$('axSave').onclick=async()=>{if(!AX||axBusy)return;const en=LANG==='en';const r=AX;if(!r.acc){toast(en?'Choose the ad account first':'Pilih akun iklan dulu');$('axAcc').focus();return}if(r.start>r.end){toast(en?'The start date is after the end date':'Tanggal mulai lebih besar dari tanggal akhir');return}
 axBusy=true;$('axMsg').textContent=en?'Saving…':'Menyimpan…';
 try{if(r._loc.length&&!WS)throw {m:'ws'};while(r._loc.length){const x=r._loc[0];const path=`${WS.id}/ax/${r.id}-${Date.now().toString(36)}${Math.random().toString(36).slice(2,5)}.jpg`;await adPut(x.blob,path);r.shots.push(path);r._loc.shift()}
  const clean=JSON.parse(JSON.stringify({...r,_loc:[]}));['_new','_loc','_rm'].forEach(k=>delete clean[k]);const n=norm({adrep:[clean]}).adrep[0];const i=adreps().findIndex(x=>x.id===r.id);if(i>=0)adreps()[i]=n;else adreps().push(n);
  delete r._new;adRm(r._rm);r._rm=[];save();axDirty=false;$('axMsg').textContent=en?'Saved':'Tersimpan';$('axDel').hidden=false;axList();axShotsUI()}
 catch(e){$('axMsg').textContent=e&&e.m==='ws'?(en?'Open a workspace first.':'Buka workspace dulu.'):(en?'Could not upload the screenshots. Check your connection and try again.':'Gagal mengunggah screenshot. Cek koneksi lalu coba lagi.')}
 axBusy=false};
$('axDel').onclick=()=>{if(!AX||!confirm(LANG==='en'?'Delete this report?':'Hapus report ini?'))return;const r=AX;S.adrep=adreps().filter(x=>x.id!==r.id);adRm(r.shots.concat(r._rm||[]));AX=null;axDirty=false;save();renderAX();toast(LANG==='en'?'Report deleted':'Report dihapus')};
const axFileName=r=>`@${r.acc||'akun'} - Report ${adPfName(r.pf,r.lang)} - ${axRange(r)}`;
$('axPdf').onclick=async()=>{if(!AX)return;const en=LANG==='en';const b=$('axPdf');b.disabled=true;const t0=b.textContent;b.textContent=en?'Making PDF…':'Membuat PDF…';
 try{await adSign(AX.shots);const css=await pdfStyles();const P=axHTML(AX);const out=[];for(const h of P)out.push(await pageToJpeg(h,css,2,1123,794));adDownload(jpegsToPdf(out),axFileName(AX))}
 catch(e){toast(en?'Could not make the PDF. Opening print instead…':'Gagal membuat PDF. Membuka jendela cetak…');printPages(axHTML(AX).join(''),axFileName(AX))}
 b.disabled=false;b.textContent=t0};
/* ===== Paid Promote: report per akun loker ===== */
VIEWS.push('adpromo');
let PP=null,ppDirty=false,ppBusy=false,PPQ=null;const PPOPEN=new Set();
const adpps=()=>Array.isArray(S.adpp)?S.adpp:(S.adpp=[]);
const PPK=[['views','Views','Views'],['reach','Reach','Reach'],['likes','Likes','Likes'],['comments','Komentar','Comments'],['shares','Share','Shares'],['saves','Save','Saves']];
const PPTYPE={feed:'Feed',reels:'Reels',carousel:'Carousel',story:'Story'};
const ppPost=()=>({id:uid('pq'),type:'feed',date:iso(today),link:'',m:{},auto:{},shots:[],_loc:[]});
function ppNew(acc){const last=[...adpps()].sort((a,b)=>String(b.at).localeCompare(String(a.at)))[0];const r={id:uid('pp'),acc:acc||'',title:'',cost:undefined,cur:'IDR',rc:'',lang:last?last.lang:(LANG==='en'?'en':'id'),note:'',posts:[ppPost()],by:myName(),at:new Date().toISOString(),_new:true};ppAutoRc(r);return r}
const ppRcs=r=>adrs().filter(x=>accKey(x.acc)===accKey(r.acc)).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time));
function ppAutoRc(r){if(r.rc||r.cost!=null||!r.acc)return;const x=ppRcs(r)[0];if(x){r.rc=x.id;r.cost=x.amount;r.cur=x.cur}}
function ppTot(r){const t={};PPK.forEach(([k])=>{const v=r.posts.map(q=>q.m[k]).filter(v=>v!=null&&isFinite(v));if(v.length)t[k]=v.reduce((a,b)=>a+(+b),0)});
 const E=['likes','comments','shares','saves'].filter(k=>t[k]!=null);if(E.length)t.eng=E.reduce((a,k)=>a+t[k],0);
 {let eg=0,bs=0;r.posts.forEach(q=>{const b=+q.m.reach||+q.m.views||0;if(!b)return;eg+=['likes','comments','shares','saves'].reduce((a,k)=>a+(+q.m[k]||0),0);bs+=b});if(bs&&t.eng!=null)t.er=eg/bs*100}
 const c=+r.cost;if(c>0){if(t.views)t.cpm=c/t.views*1000;if(t.eng)t.cpe=c/t.eng;if(t.reach)t.cpr=c/t.reach*1000}return t}
const ppRange=r=>{const D=r.posts.map(q=>q.date).filter(Boolean).sort();if(!D.length)return '';return D[0]===D[D.length-1]?adShort(D[0],r.lang):axRange({start:D[0],end:D[D.length-1],lang:r.lang})};
const ppSrc=x=>typeof x==='string'?ADURL[x]||'':x.url;
function ppHTML(r){const en=r.lang==='en',col=adCol(),logo=adLogo(),L=r.lang,t=ppTot(r);const money=v=>adMoney(v==null?null:r.cur==='IDR'?Math.round(v):Math.round(v*100)/100,r.cur,L);
 const head=sub=>`<div class="rp-hd"><h1>@${esc(r.acc||'akun')} ${sub} <span style="color:${col}">${esc(ppRange(r))}</span></h1>${logo?`<img class="rp-logo" src="${esc(logo)}" alt="">`:''}</div>`;
 const foot=`<div class="rp-ft" style="background:linear-gradient(90deg,${col},color-mix(in srgb,${col} 70%,#000))"></div>`;
 const kp=(l,v,hl)=>{const n=String(v).length;return `<div class="ax-k${hl?' hl':''}"${hl?` style="background:${col}"`:''}><small>${l}</small><b${n>15?' style="font-size:15px"':n>10?' style="font-size:18px"':''}>${v}</b></div>`};
 const rc=adrs().find(x=>x.id===r.rc);const shots=r.posts.flatMap(q=>[...q.shots,...(q._loc||[])]).map(ppSrc).filter(Boolean);const s1=shots.slice(0,r.posts.length>3?0:2),s2=shots.slice(s1.length);
 const info=[];if(r.title)info.push(`<p><b>${en?'Campaign':'Kampanye'}:</b> ${esc(r.title)}</p>`);info.push(`<p><b>${en?'Posts':'Postingan'}:</b> ${r.posts.length} (${[...new Set(r.posts.map(q=>PPTYPE[q.type]))].join(', ')})</p>`);
 if(t.cpe!=null)info.push(`<p><b>${en?'Cost per engagement':'Biaya per engagement'}:</b> ${esc(money(t.cpe))}</p>`);if(t.cpr!=null)info.push(`<p><b>${en?'Cost per 1,000 reach':'Biaya per 1.000 reach'}:</b> ${esc(money(t.cpr))}</p>`);if(rc)info.push(`<p><b>Receipt:</b> ${esc(rc.no||'')} · ${esc(adShort(rc.date,L))}</p>`);
 const rows=r.posts.map(q=>{const e=['likes','comments','shares','saves'].reduce((a,k)=>a+(+q.m[k]||0),0);return `<tr><td>${esc(PPTYPE[q.type])} · ${esc(adShort(q.date,L))}</td><td>${adN(q.m.views,L)}</td><td>${adN(q.m.reach,L)}</td><td>${adN(q.m.likes,L)}</td><td>${adN(q.m.comments,L)}</td><td>${adN(q.m.shares,L)}</td><td>${adN(q.m.saves,L)}</td><td><b>${e?adN(e,L):'–'}</b></td></tr>`}).join('');
 const tbl=`<div class="ax-box" style="padding:8px 10px"><table class="pp-tbl"><tr><th>${en?'Post':'Postingan'}</th><th>Views</th><th>Reach</th><th>Likes</th><th>${en?'Comm.':'Komen'}</th><th>Share</th><th>Save</th><th>Eng.</th></tr>${rows}</table></div>`;
 const p1=`<div class="rp-page" data-nt>${head('Paid Promote')}<div class="ax-body"><div class="ax-col">
  <div class="ax-kpis">${kp(en?'Cost':'Biaya',money(r.cost),1)}${kp('Views',adN(t.views,L))}${kp('Reach',adN(t.reach,L))}${kp('Engagement',adN(t.eng,L))}${kp('Engagement rate',t.er!=null?adN(t.er,L,2)+'%':'–')}${kp(en?'Cost / 1,000 views':'Biaya / 1.000 views',money(t.cpm))}</div>
  <div class="ax-mini"><div><small>Likes</small><b>${adN(t.likes,L)}</b></div><div><small>${en?'Comments':'Komentar'}</small><b>${adN(t.comments,L)}</b></div><div><small>Share</small><b>${adN(t.shares,L)}</b></div><div><small>Save</small><b>${adN(t.saves,L)}</b></div></div>
  <div class="ax-box"><h4>${en?'Summary':'Ringkasan'}</h4>${info.join('')}</div>${r.note?`<div class="ax-box"><h4>${en?'Notes & insight':'Catatan & insight'}</h4><p>${esc(r.note).replace(/\n/g,'<br>')}</p></div>`:''}
  </div><div class="ax-col">${tbl}${s1.length?`<div class="ax-shots${s1.length>1?' two':''}" style="grid-template-columns:${s1.length>1?'1fr 1fr':'1fr'};grid-template-rows:1fr">${s1.map(u=>`<div><img src="${esc(u)}" alt=""></div>`).join('')}</div>`:''}</div></div>${foot}</div>`;
 const pages=[p1,...ppCharts(r,head,foot,money)];for(let i=0;i<s2.length;i+=4)pages.push(`<div class="rp-page" data-nt>${head(en?'Screenshots':'Lampiran')}<div class="ax-gal">${s2.slice(i,i+4).map(u=>`<div><img src="${esc(u)}" alt=""></div>`).join('')}</div>${foot}</div>`);return pages}
function ppList(){const en=LANG==='en';const L=adpps();const accs=[...new Set([...adAccAll(),...L.map(r=>r.acc)].filter(Boolean).map(a=>a))].sort((a,b)=>{const na=L.filter(r=>accKey(r.acc)===accKey(a)).length,nb=L.filter(r=>accKey(r.acc)===accKey(b)).length;return nb-na||a.localeCompare(b)});
 if(PP&&PP.acc)PPOPEN.add(accKey(PP.acc));
 if(!accs.length){$('ppList').innerHTML=`<p class="note" style="margin:0">${en?'No job-board accounts yet. Tap “+ New report” to add one.':'Belum ada akun loker. Klik “+ Report baru” untuk menambahkan.'}</p>`;return}
 $('ppList').innerHTML=accs.map(a=>{const k=accKey(a);const R=L.filter(r=>accKey(r.acc)===k).sort((x,y)=>String(ppRange(y)&&y.posts.map(q=>q.date).sort().pop()).localeCompare(String(x.posts.map(q=>q.date).sort().pop())));const open=PPOPEN.has(k);
  const tot={};R.forEach(r=>{if(+r.cost>0)tot[r.cur]=(tot[r.cur]||0)+(+r.cost)});
  return `<div><button type="button" class="ppacc" data-ppacc="${esc(k)}" aria-expanded="${open}"><span><b>@${esc(a)}</b><small>${R.length} report${Object.keys(tot).length?' · '+Object.entries(tot).map(([c,v])=>adMoney(v,c,en?'en':'id')).join(' + '):''}</small></span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
   ${open?`<div class="ppsub">${R.map(r=>{const t=ppTot(r);return `<button class="igri${PP&&PP.id===r.id?' on':''}" data-pp="${esc(r.id)}"><strong>${esc(r.title||(en?'Paid promote':'Paid promote'))}</strong><small>${esc(ppRange(r)||'-')}${t.views!=null?' · '+adN(t.views,en?'en':'id')+' views':''}</small></button>`}).join('')}<button type="button" class="btn ghost sm ppadd" data-ppnew="${esc(a)}">+ Report @${esc(a)}</button></div>`:''}</div>`}).join('')}
function ppRcUI(){const r=PP,en=LANG==='en';const R=ppRcs(r);$('ppRc').innerHTML=`<option value="">${en?(R.length?'— No receipt —':'No receipts for this account'):(R.length?'— Tanpa receipt —':'Belum ada receipt untuk akun ini')}</option>`+R.map(x=>`<option value="${esc(x.id)}">${esc(adShort(x.date,en?'en':'id'))} · ${esc(adMoney(x.amount,x.cur,en?'en':'id'))}${x.no?' · '+esc(x.no):''}</option>`).join('');$('ppRc').value=r.rc&&R.some(x=>x.id===r.rc)?r.rc:'';
 $('ppRcHint').textContent=r.rc?(en?'The cost follows the linked receipt (you can still change it).':'Biaya diambil dari receipt terkait (masih bisa diubah).'):''}
function ppPostsUI(){const r=PP,en=LANG==='en';const loc=r.cur==='USD'?'en-US':'id-ID';
 $('ppPosts').innerHTML=r.posts.map((q,i)=>`<div class="ppq${PPQ===q.id?' on':''}" data-q="${esc(q.id)}"><div class="ppq-h"><b>${en?'Post':'Postingan'} ${i+1}</b><select data-qf="type" aria-label="${en?'Post type':'Jenis postingan'}">${Object.entries(PPTYPE).map(([k,v])=>`<option value="${k}"${q.type===k?' selected':''}>${v}</option>`).join('')}</select><input type="date" data-qf="date" value="${esc(q.date)}" aria-label="${en?'Posted on':'Tanggal tayang'}">${r.posts.length>1?`<button type="button" class="chip" data-qrm aria-label="${en?'Remove post':'Hapus postingan'}">×</button>`:''}</div>
  <input data-qf="link" type="url" maxlength="300" placeholder="${en?'Post link (optional)':'Link postingan (opsional)'}" value="${esc(q.link)}">
  <label class="dropzone"><input type="file" accept="image/*" multiple hidden data-qfile><strong>${en?'Upload, drag, or paste the insight screenshot':'Upload, seret, atau tempel screenshot insight'}</strong></label>
  ${(q.shots.length||q._loc.length)?`<div class="igshots">${[...q.shots.map(p=>({p})),...q._loc.map(x=>({x}))].map((s,j)=>`<div class="igs"><div class="igs-img" style="background-image:url('${esc(s.p?ADURL[s.p]||'':s.x.url)}')"></div><div class="igs-b"><small class="note">${esc(s.x?s.x.status||'':(en?'Saved':'Tersimpan'))}</small><button type="button" class="chip" data-qsrm="${j}" aria-label="${en?'Remove screenshot':'Hapus screenshot'}">×</button></div></div>`).join('')}</div>`:''}
  <div class="ppq-row">${PPK.map(([k,l,le])=>`<label class="${q.auto[k]?'auto':''}">${esc(en?le:l)}<input data-qk="${k}" inputmode="decimal" autocomplete="off" value="${q.m[k]!=null?esc((+q.m[k]).toLocaleString(loc,{maximumFractionDigits:2})):''}"></label>`).join('')}</div></div>`).join('')}
function ppPreview(){if(view!=='adpromo'||!PP)return;const box=$('ppPrev');box.innerHTML=ppHTML(PP).join('');fitStack(box,1123,794)}
function ppSetDirty(){ppDirty=true;$('ppMsg').textContent=LANG==='en'?'Unsaved changes':'Belum disimpan';ppPreview()}
function ppForm(){const r=PP;adAccSel($('ppAcc'),r.acc);$('ppTitle').value=r.title||'';$('ppCur').value=r.cur;$('ppCost').value=r.cost!=null?(+r.cost).toLocaleString(r.cur==='USD'?'en-US':'id-ID',{maximumFractionDigits:2}):'';$('ppLang').value=r.lang;$('ppNote').value=r.note||'';ppRcUI();ppPostsUI()}
function renderPP(){ppList();$('ppEd').hidden=!PP;if(!PP)return;$('ppDel').hidden=!!PP._new;ppForm();ppPreview();const need=PP.posts.flatMap(q=>q.shots).filter(p=>!ADURL[p]);if(need.length)adSign(need).then(()=>{if(PP){ppPostsUI();ppPreview()}})}
const ppLeave=()=>!ppDirty||confirm(LANG==='en'?'Discard unsaved changes to this report?':'Buang perubahan report yang belum disimpan?');
const ppOpenNew=acc=>{if(!planGate(2,'Paid Promote'))return;if(!ppLeave())return;PP=ppNew(acc);PPQ=PP.posts[0].id;ppDirty=false;$('ppMsg').textContent='';renderPP()};
$('ppNew').onclick=()=>ppOpenNew('');
$('ppList').onclick=e=>{const a=e.target.closest('[data-ppacc]');if(a){const k=a.dataset.ppacc;if(PPOPEN.has(k))PPOPEN.delete(k);else PPOPEN.add(k);ppList();return}
 const n=e.target.closest('[data-ppnew]');if(n){ppOpenNew(n.dataset.ppnew);return}
 const b=e.target.closest('[data-pp]');if(!b||!ppLeave())return;const r=adpps().find(x=>x.id===b.dataset.pp);if(!r)return;PP=JSON.parse(JSON.stringify(r));PP.posts.forEach(q=>q._loc=[]);if(!PP.posts.length)PP.posts=[ppPost()];PPQ=PP.posts[0].id;ppDirty=false;$('ppMsg').textContent='';renderPP()};
adAccPick($('ppAcc'),v=>{if(!PP)return;PP.acc=v;if(!PP.rc&&PP.cost==null)ppAutoRc(PP);else if(PP.rc&&!ppRcs(PP).some(x=>x.id===PP.rc))PP.rc='';ppForm();ppList();ppSetDirty()});
$('ppTitle').addEventListener('input',e=>{if(PP){PP.title=e.target.value;ppSetDirty()}});$('ppNote').addEventListener('input',e=>{if(PP){PP.note=e.target.value;ppSetDirty()}});
$('ppLang').addEventListener('input',e=>{if(PP){PP.lang=e.target.value;ppSetDirty()}});$('ppCur').addEventListener('input',e=>{if(PP){PP.cur=e.target.value;ppSetDirty()}});
$('ppCost').addEventListener('input',e=>{if(!PP)return;const s=e.target.value.trim();PP.cost=s?(txMoney(s.replace(/^(rp|idr|us\$|\$)\s*/i,''))??undefined):undefined;ppSetDirty()});
$('ppRc').addEventListener('change',e=>{if(!PP)return;PP.rc=e.target.value;const x=adrs().find(y=>y.id===PP.rc);if(x){PP.cost=x.amount;PP.cur=x.cur}ppForm();ppSetDirty()});
$('ppAddPost').onclick=()=>{if(!PP)return;if(PP.posts.length>=20){toast(LANG==='en'?'Max. 20 posts per report':'Maksimal 20 postingan per report');return}const q=ppPost();const last=PP.posts[PP.posts.length-1];if(last&&last.date)q.date=last.date;PP.posts.push(q);PPQ=q.id;ppPostsUI();ppSetDirty()};
const ppQ=el=>{const c=el.closest('[data-q]');return c&&PP?PP.posts.find(q=>q.id===c.dataset.q):null};
$('ppPosts').addEventListener('focusin',e=>{const q=ppQ(e.target);if(q&&PPQ!==q.id){PPQ=q.id;document.querySelectorAll('#ppPosts .ppq').forEach(c=>c.classList.toggle('on',c.dataset.q===q.id))}});
$('ppPosts').addEventListener('pointerdown',e=>{const q=ppQ(e.target);if(q&&PPQ!==q.id){PPQ=q.id;document.querySelectorAll('#ppPosts .ppq').forEach(c=>c.classList.toggle('on',c.dataset.q===q.id))}});
$('ppPosts').addEventListener('input',e=>{const q=ppQ(e.target);if(!q)return;const t=e.target;
 if(t.dataset.qf){q[t.dataset.qf]=t.value;ppSetDirty();return}
 if(t.dataset.qk){const k=t.dataset.qk,s=t.value.trim();if(!s)delete q.m[k];else{const v=adNum(s.replace(/\s/g,''));if(v)q.m[k]=v.v}delete q.auto[k];t.parentElement.classList.remove('auto');ppSetDirty()}});
$('ppPosts').addEventListener('change',e=>{const q=ppQ(e.target);if(!q)return;if(e.target.dataset.qk)ppPostsUI();if(e.target.matches('[data-qfile]')){const f=[...e.target.files];e.target.value='';if(f.length)ppIngest(q,f)}});
$('ppPosts').addEventListener('click',e=>{const q=ppQ(e.target);if(!q)return;
 if(e.target.closest('[data-qrm]')){if(!confirm(LANG==='en'?'Remove this post from the report?':'Hapus postingan ini dari report?'))return;PP._rm=(PP._rm||[]).concat(q.shots);q._loc.forEach(x=>URL.revokeObjectURL(x.url));PP.posts=PP.posts.filter(x=>x!==q);PPQ=(PP.posts[0]||{}).id;ppPostsUI();ppSetDirty();return}
 const rm=e.target.closest('[data-qsrm]');if(rm){const j=+rm.dataset.qsrm;if(j<q.shots.length)PP._rm=(PP._rm||[]).concat(q.shots.splice(j,1));else{const x=q._loc.splice(j-q.shots.length,1)[0];if(x)URL.revokeObjectURL(x.url)}ppPostsUI();ppSetDirty()}});
['dragenter','dragover'].forEach(ev=>$('ppPosts').addEventListener(ev,e=>{const z=e.target.closest('.ppq');if(!z)return;e.preventDefault();z.classList.add('on')}));
$('ppPosts').addEventListener('drop',e=>{const q=ppQ(e.target);if(!q)return;e.preventDefault();const f=[...(e.dataTransfer.files||[])].filter(x=>/^image\//.test(x.type));if(f.length){PPQ=q.id;ppIngest(q,f)}});
async function ppIngest(q,files){const en=LANG==='en';const r=PP;
 for(const f of files){if(q.shots.length+q._loc.length>=6){toast(en?'Max. 6 screenshots per post':'Maksimal 6 screenshot per postingan');break}let blob;try{blob=await adCompress(f,1800,.85)}catch(e){continue}
  const x={blob,url:URL.createObjectURL(blob),status:en?'Reading numbers…':'Membaca angka…'};q._loc.push(x);if(PP===r){ppPostsUI();ppSetDirty()}
  try{const w=await loadOCR();const {canvas}=await prepImage(f);const {data}=await w.recognize(canvas);const P=postParse(data.text);let n=0;
   PPK.forEach(([k])=>{if(P[k]==null)return;if(q.m[k]==null||q.auto[k]){q.m[k]=P[k];q.auto[k]=1;n++}});x.status=n?(en?`${n} numbers read`:`${n} angka terbaca`):(en?'No numbers recognised':'Tidak ada angka terbaca')}
  catch(e){x.status=en?'Could not read automatically':'Gagal dibaca otomatis'}
  if(PP===r){ppPostsUI();ppSetDirty()}}}
$('ppSave').onclick=async()=>{if(!PP||ppBusy)return;const en=LANG==='en';const r=PP;if(!r.acc){toast(en?'Choose the job-board account first':'Pilih akun loker dulu');$('ppAcc').focus();return}
 ppBusy=true;$('ppMsg').textContent=en?'Saving…':'Menyimpan…';
 try{for(const q of r.posts){if(q._loc.length&&!WS)throw {m:'ws'};while(q._loc.length){const x=q._loc[0];const path=`${WS.id}/pp/${r.id}-${Date.now().toString(36)}${Math.random().toString(36).slice(2,5)}.jpg`;await adPut(x.blob,path);q.shots.push(path);q._loc.shift()}}
  const clean=JSON.parse(JSON.stringify({...r,posts:r.posts.map(q=>({...q,_loc:[]}))}));['_new','_rm'].forEach(k=>delete clean[k]);clean.posts.forEach(q=>delete q._loc);const n=norm({adpp:[clean]}).adpp[0];
  const i=adpps().findIndex(x=>x.id===r.id);if(i>=0)adpps()[i]=n;else adpps().push(n);adAccAdd(r.acc);delete r._new;adRm(r._rm);r._rm=[];save();ppDirty=false;$('ppMsg').textContent=en?'Saved':'Tersimpan';$('ppDel').hidden=false;ppList();ppPostsUI()}
 catch(e){$('ppMsg').textContent=e&&e.m==='ws'?(en?'Open a workspace first.':'Buka workspace dulu.'):(en?'Could not upload the screenshots. Check your connection and try again.':'Gagal mengunggah screenshot. Cek koneksi lalu coba lagi.')}
 ppBusy=false};
$('ppDel').onclick=()=>{if(!PP||!confirm(LANG==='en'?'Delete this report?':'Hapus report ini?'))return;const r=PP;S.adpp=adpps().filter(x=>x.id!==r.id);adRm(r.posts.flatMap(q=>q.shots).concat(r._rm||[]));PP=null;ppDirty=false;save();renderPP();toast(LANG==='en'?'Report deleted':'Report dihapus')};
const ppFileName=r=>`@${r.acc||'akun'} - Paid Promote - ${ppRange(r)||adShort(iso(today),r.lang)}`;
$('ppPdf').onclick=async()=>{if(!PP)return;const en=LANG==='en';const b=$('ppPdf');b.disabled=true;const t0=b.textContent;b.textContent=en?'Making PDF…':'Membuat PDF…';
 try{await adSign(PP.posts.flatMap(q=>q.shots));const css=await pdfStyles();const out=[];for(const h of ppHTML(PP))out.push(await pageToJpeg(h,css,2,1123,794));adDownload(jpegsToPdf(out),ppFileName(PP))}
 catch(e){toast(en?'Could not make the PDF. Opening print instead…':'Gagal membuat PDF. Membuka jendela cetak…');printPages(ppHTML(PP).join(''),ppFileName(PP))}
 b.disabled=false;b.textContent=t0};
/* Tempel (Ctrl+V / Cmd+V) & seret file di semua tempat upload lain */
function feedInput(inp,files){if(!inp||!files.length)return false;try{const dt=new DataTransfer();files.forEach(f=>dt.items.add(f));inp.files=dt.files}catch(e){return false}inp.dispatchEvent(new Event('change',{bubbles:true}));return true}
const clipFiles=(e,video)=>[...((e.clipboardData||{}).items||[])].filter(x=>x.kind==='file'&&(/^image\//.test(x.type)||(video&&/^video\//.test(x.type)))).map(x=>{const f=x.getAsFile();return f&&!f.name.includes('.')?new File([f],'tempel-'+Date.now()+'.'+(f.type.split('/')[1]||'png').replace('jpeg','jpg'),{type:f.type}):f}).filter(Boolean);
let CVF_LAST=null;document.addEventListener('focusin',e=>{if(e.target.matches&&e.target.matches('[data-cvf]'))CVF_LAST=e.target});
document.addEventListener('paste',e=>{if(e.defaultPrevented)return;const dlgOpen=$('dlg')&&$('dlg').open;
 if(dlgOpen){const f=clipFiles(e,true);if(!f.length)return;e.preventDefault();if(!planGate(1,'google'))return;if(!gLinked){toast(LANG==='en'?'Connect Google first to upload files to Drive':'Hubungkan Google dulu untuk upload file ke Drive');return}attachFiles(f);toast(LANG==='en'?`${f.length} file(s) pasted`:`${f.length} file ditempel`);return}
 if(anyOpen&&anyOpen())return;
 if(/^(ig|tt|st)report$/.test(view)){const f=clipFiles(e);if(!f.length)return;e.preventDefault();if(!IGR){$('igNew').click();if(!IGR)return}feedInput($('igFiles'),f);return}
 if(view==='poster'){const f=clipFiles(e);if(!f.length)return;const ins=[...document.querySelectorAll('[data-cvf]')];if(!ins.length)return;e.preventDefault();const t=CVF_LAST&&document.contains(CVF_LAST)?CVF_LAST:(ins.find(i=>!i.files||!i.files.length)||ins[0]);feedInput(t,[f[0]]);toast(LANG==='en'?'Photo pasted':'Foto ditempel');return}});
['dragenter','dragover'].forEach(ev=>document.addEventListener(ev,e=>{const z=e.target.closest&&e.target.closest('label.dropzone');if(!z||e.defaultPrevented)return;if(!z.querySelector('input[type=file]'))return;e.preventDefault();z.classList.add('over')}));
document.addEventListener('dragleave',e=>{const z=e.target.closest&&e.target.closest('label.dropzone');if(z)z.classList.remove('over')});
document.addEventListener('drop',e=>{const z=e.target.closest&&e.target.closest('label.dropzone');if(!z)return;z.classList.remove('over');if(e.defaultPrevented)return;const inp=z.querySelector('input[type=file]');if(!inp)return;e.preventDefault();
 const acc=inp.accept||'';const f=[...(e.dataTransfer.files||[])].filter(x=>!acc||acc.split(',').some(a=>{a=a.trim();return a.startsWith('.')?x.name.toLowerCase().endsWith(a):a.endsWith('/*')?x.type.startsWith(a.slice(0,-1)):x.type===a}));if(!f.length){toast(LANG==='en'?'That file type is not supported here':'Jenis file itu tidak bisa dipakai di sini');return}
 if(z.contains($('igFiles'))&&!IGR){$('igNew').click();if(!IGR)return}feedInput(inp,inp.multiple?f:[f[0]])});
{const fb=$('fUpBtn')&&$('fUpBtn').closest('.fbox');if(fb){['dragenter','dragover'].forEach(ev=>fb.addEventListener(ev,e=>{if([...(e.dataTransfer.types||[])].includes('Files')){e.preventDefault();fb.classList.add('over')}}));['dragleave','drop'].forEach(ev=>fb.addEventListener(ev,()=>fb.classList.remove('over')));
 fb.addEventListener('drop',e=>{const f=[...(e.dataTransfer.files||[])].filter(x=>/^(image|video)\//.test(x.type));if(!f.length)return;e.preventDefault();if(!planGate(1,'google'))return;if(!gLinked){toast(LANG==='en'?'Connect Google first to upload files to Drive':'Hubungkan Google dulu untuk upload file ke Drive');return}attachFiles(f)})}}
/* tempel gambar (Ctrl+V / Cmd+V) di halaman receipt / report */
document.addEventListener('paste',e=>{if(view!=='adreceipt'&&view!=='adreport'&&view!=='adpromo')return;const f=imgFromClip(e);if(!f)return;e.preventDefault();if(view==='adreceipt')rcIngest(f);else if(view==='adreport')axIngest([f]);else{if(!PP){ppOpenNew('');if(!PP)return}const q=PP.posts.find(x=>x.id===PPQ)||PP.posts[PP.posts.length-1];ppIngest(q,[f])}});
function adRemote(){if(view==='adreceipt'){rcList();if(RC&&!rcDirty){const r=adrs().find(x=>x.id===RC.id);if(r){RC=JSON.parse(JSON.stringify(r));renderRC()}else if(!RC._new){RC=null;renderRC()}}else renderAdKit()}
 if(view==='adpromo'){ppList();if(PP&&!ppDirty){const r=adpps().find(x=>x.id===PP.id);if(r){PP=JSON.parse(JSON.stringify(r));PP.posts.forEach(q=>q._loc=[]);renderPP()}else if(!PP._new){PP=null;renderPP()}}}
 if(view==='adreport'){axList();if(AX&&!axDirty){const r=adreps().find(x=>x.id===AX.id);if(r){AX={...JSON.parse(JSON.stringify(r)),_loc:[]};renderAX()}else if(!AX._new){AX=null;renderAX()}}else renderAdKit()}}
window.addEventListener('resize',()=>{if(view==='adreceipt')rcPreview();if(view==='adreport')axPreview();if(view==='adpromo')ppPreview()});
window.addEventListener('beforeunload',e=>{if((rcDirty&&view==='adreceipt')||(axDirty&&view==='adreport')||(ppDirty&&view==='adpromo')){e.preventDefault();e.returnValue=''}});

/* ---------- Harga & langganan ---------- */
const PLAN_L={free:'Free',standard:'Standard',pro:'Pro'};var PLAN_PICK=null;
(function(){const nv=document.querySelector('#landing .lnav');if(nv){const f=()=>nv.classList.toggle('solid',scrollY>24);addEventListener('scroll',f,{passive:true});f()}})();
(function(){const els=[...document.querySelectorAll('#landing .rv')];if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(e=>e.classList.add('on'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});els.forEach(e=>io.observe(e))})();
$('harga').addEventListener('click',e=>{const b=e.target.closest('[data-plan]');if(!b)return;const k=b.dataset.plan,en=LANG==='en';
 if(gated){PLAN_PICK=k;location.hash='langganan';return}
 try{if(k!=='free')localStorage.setItem('tethreal-want-plan',k);else localStorage.removeItem('tethreal-want-plan')}catch(x){}
 const n=$('planNote');n.hidden=false;n.textContent=k==='free'?(en?'Create a free account to get started.':'Buat akun gratis untuk mulai.'):(en?`Sign in or create an account first to choose the ${PLAN_L[k]} plan.`:`Masuk atau buat akun dulu untuk memilih paket ${PLAN_L[k]}.`);
 location.hash=k==='free'?'daftar':'masuk'});
/* Harga: bulanan/tahunan + mata uang (kurs otomatis) */
const FX0={USD:1,IDR:16500,KRW:1400,JPY:150};
let PRICE={cyc:'monthly',cur:'USD'},FX={r:{...FX0},at:null,live:false};
try{const v=JSON.parse(localStorage.getItem('tethreal-price')||'null');if(v){if(v.cyc==='yearly')PRICE.cyc='yearly';if(FX0[v.cur])PRICE.cur=v.cur}else{const l=(navigator.language||'').toLowerCase();PRICE.cur=l.startsWith('id')?'IDR':l.startsWith('ko')?'KRW':l.startsWith('ja')?'JPY':'USD'}}catch(e){}
const savePrice=()=>{try{localStorage.setItem('tethreal-price',JSON.stringify(PRICE))}catch(e){}};
async function loadFx(){try{const c=JSON.parse(localStorage.getItem('tethreal-fx')||'null');if(c&&Date.now()-c.t<12*3600e3&&c.r){FX={r:c.r,at:c.at,live:true};applyPrices();return}}catch(e){}
 try{const r=await fetch('https://open.er-api.com/v6/latest/USD');const j=await r.json();if(j&&j.rates&&j.rates.IDR){const rr={USD:1,IDR:j.rates.IDR,KRW:j.rates.KRW,JPY:j.rates.JPY};const at=j.time_last_update_utc?new Date(j.time_last_update_utc).toISOString():new Date().toISOString();FX={r:rr,at,live:true};try{localStorage.setItem('tethreal-fx',JSON.stringify({r:rr,at,t:Date.now()}))}catch(e){}applyPrices()}}catch(e){}}
function money(usd,cur,exact){const rate=cur==='IDR'&&PUBP&&+PUBP.idr_rate?+PUBP.idr_rate:(FX.r[cur]||FX0[cur]||1);let v=usd*rate;const step=cur==='IDR'?(v>=100000?1000:100):cur==='KRW'?100:cur==='JPY'?10:(exact?0.01:1);v=cur==='IDR'&&PUBP&&+PUBP.idr_rate&&step===1000?Math.ceil(Math.round(v)/1000)*1000:Math.round(v/step)*step;
 const loc=cur==='IDR'?'id-ID':cur==='KRW'?'ko-KR':cur==='JPY'?'ja-JP':'en-US';const frac=cur==='USD'&&exact&&v%1?2:0;
 return new Intl.NumberFormat(loc,{style:'currency',currency:cur,minimumFractionDigits:frac,maximumFractionDigits:frac}).format(v)}
function applyPrices(){const en=LANG==='en',y=PRICE.cyc==='yearly',cur=PRICE.cur;
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;const swap=!still&&applyPrices._k!==undefined&&applyPrices._k!==PRICE.cyc+cur;applyPrices._k=PRICE.cyc+cur;
 if(swap)document.querySelectorAll('.pcard').forEach((c,i)=>{c.classList.remove('swap');void c.offsetWidth;c.style.setProperty('--sd',(i%3)*90+'ms');c.classList.add('swap')});
 document.querySelectorAll('.pprice[data-m]').forEach(el=>{const m=+el.dataset.m,yy=+el.dataset.y,usd=y?yy:m;const bEl=el.querySelector('b'),sp=el.querySelector('span');
  let o=el.querySelector('.porig');if(!o){o=document.createElement('s');o.className='porig';o.setAttribute('data-nt','');el.prepend(o)}
  o.textContent=m?money(m*12,cur):'';el.classList.toggle('yr',y&&!!m);
  sp.textContent=!m?(en?'forever':'selamanya'):y?(en?'/ year':'/ tahun'):(en?'/ month':'/ bulan');
  const fin=money(usd,cur);el.classList.toggle('long',fin.length>8);el.classList.toggle('xlong',fin.length>11);
  const from=y&&m&&!(el._v===usd&&el._cur===cur)?m*12:usd;el._v=usd;el._cur=cur;cancelAnimationFrame(el._raf);
  if(still||from===usd||!m){bEl.textContent=fin}else{const t0=performance.now()+250,D=900;bEl.textContent=money(from,cur);const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/D)),e=1-Math.pow(1-k,3);bEl.textContent=money(from+(usd-from)*e,cur);if(k<1)el._raf=requestAnimationFrame(step);else bEl.textContent=fin};el._raf=requestAnimationFrame(step)}
  const sub=el.nextElementSibling;if(sub&&sub.classList.contains('psub'))sub.innerHTML=!m?'':y?esc(en?`≈ ${money(yy/12,cur,true)} / month`:`≈ ${money(yy/12,cur,true)} / bulan`)+`<span class="psave">${esc(en?`Save ${money(m*12-yy,cur)}`:`Hemat ${money(m*12-yy,cur)}`)}</span>`:esc(en?`or ${money(yy,cur)} / year, 2 months free`:`atau ${money(yy,cur)} / tahun, gratis 2 bulan`)});
 if(y&&!still)document.querySelectorAll('.seg em').forEach(x=>{x.classList.remove('pop');void x.offsetWidth;x.classList.add('pop')});
 document.querySelectorAll('.seg [data-cyc]').forEach(b=>{const on=b.dataset.cyc===PRICE.cyc;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});
 document.querySelectorAll('select[data-cur]').forEach(s=>s.value=cur);
 const d=FX.at?new Date(FX.at).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'}):'';
 document.querySelectorAll('.rateNote').forEach(n=>{n.textContent=cur==='USD'?(en?'Prices in US dollars.':'Harga dalam dolar AS (USD).'):cur==='IDR'&&PUBP&&PUBP.idr_rate?(()=>{const t=PUBP.rate_updated_at?new Date(PUBP.rate_updated_at).toLocaleString(LOC(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';const r='Rp'+(+PUBP.idr_rate).toLocaleString('id-ID');return en?`Converted at ${r} per US$1${PUBP.rate_source?' ('+PUBP.rate_source+(t?', '+t:'')+')':''}. This is the amount you pay with QRIS.`:`Kurs ${r} per US$1${PUBP.rate_source?' ('+PUBP.rate_source+(t?', '+t:'')+')':''}. Ini nominal yang dibayar lewat QRIS.`})():FX.live?(en?`Converted automatically from USD at the ${d} exchange rate. Final payment may differ slightly.`:`Dikonversi otomatis dari USD dengan kurs ${d}. Nominal akhir saat pembayaran bisa sedikit berbeda.`):(en?'Approximate conversion from USD.':'Perkiraan konversi dari USD.')})}
document.addEventListener('click',e=>{const b=e.target.closest('.seg [data-cyc]');if(!b)return;PRICE.cyc=b.dataset.cyc;savePrice();applyPrices();if(view==='langganan'&&gated)renderSub()});
document.addEventListener('change',e=>{const s=e.target.closest('select[data-cur]');if(!s)return;PRICE.cur=s.value;savePrice();applyPrices()});
/* Harga & kurs IDR dari pengaturan admin (sama dengan yang dipakai saat checkout) */
let PUBP=null;try{PUBP=JSON.parse(localStorage.getItem('tethreal-pubp')||'null')}catch(e){}
function pubpApply(){if(!PUBP||!PUBP.prices)return;['standard','pro'].forEach(k=>{const p=PUBP.prices[k];if(!p)return;document.querySelectorAll(`[data-plancard="${k}"] .pprice`).forEach(el=>{if(isFinite(+p.monthly))el.dataset.m=+p.monthly;if(isFinite(+p.yearly))el.dataset.y=+p.yearly})})}
async function loadPubPrices(){if(!sb)return;try{const {data,error}=await sb.rpc('public_prices');if(!error&&data){PUBP=data;try{localStorage.setItem('tethreal-pubp',JSON.stringify(data))}catch(e){}pubpApply();applyPrices();if($('subGrid')&&$('subGrid').children.length&&typeof renderSub==='function'&&view==='langganan')renderSub()}}catch(e){}}
pubpApply();applyPrices();loadFx();loadPubPrices();
/* Pembatasan fitur sesuai paket (admin selalu Pro; anggota ikut paket pemilik workspace) */
var PLAN_EFF=null,PLAN_BEST=null;
const RANK={free:0,standard:1,pro:2};
const VIEW_MIN={chat:1,igreport:2,ttreport:2,streport:2,live:2,performa:2,bulanan:2,poster:2,adreceipt:2,adreport:2,adpromo:2};
const myRank=()=>profile&&profile.is_admin||PLAN_EFF===null?2:RANK[PLAN_EFF]||0;
const bestRank=()=>profile&&profile.is_admin||PLAN_BEST===null?2:Math.max(RANK[PLAN_BEST]||0,myRank());
const viewRank=v=>v==='chat'?bestRank():myRank();
const needName=r=>r===2?'Pro':'Standard';
function upsell(r,what){const en=LANG==='en';toast(en?`${what} is available on the ${needName(r)} plan.`:`${what} ada di paket ${needName(r)}.`);setTimeout(()=>{location.hash='langganan'},900)}
function planGate(r,what){if((what==='chat'||what==='push'?bestRank():myRank())>=r)return true;upsell(r,{chat:LANG==='en'?'Chat':'Chat',push:LANG==='en'?'Push notifications':'Notifikasi push',google:'Google Drive & Calendar',iginsight:LANG==='en'?'Automatic Instagram insights':'Insight Instagram otomatis',approval:LANG==='en'?'Client approval links':'Link approval klien'}[what]||what);return false}
async function loadPlan(){if(!sb||!me)return;try{if(WS){const {data,error}=await sb.rpc('effective_plan',{p_ws:WS.id});if(!error)PLAN_EFF=data||'free'}const {data:b,error:be}=await sb.rpc('best_plan');if(!be)PLAN_BEST=b||'free'}catch(e){}renderPlanTags();if(gated&&VIEW_MIN[view])route()}
function renderPlanTags(){document.querySelectorAll('.side [data-v]').forEach(b=>{const need=VIEW_MIN[b.dataset.v];let t=b.querySelector('.ptag');const lock=need&&viewRank(b.dataset.v)<need;
 if(lock){if(!t){t=document.createElement('span');t.className='ptag';t.setAttribute('data-nt','');b.appendChild(t)}t.textContent=need===2?'PRO':'STD';t.classList.toggle('pro',need===2)}else if(t)t.remove()})}
function showLocked(h){const en=LANG==='en',need=VIEW_MIN[h];const names={chat:'Chat',igreport:en?'Instagram Report':'Report Instagram',ttreport:en?'TikTok Report':'Report TikTok',streport:en?'Story Report':'Report Story',live:en?'Live Report':'Report Live',performa:en?'Content Performance':'Performa Konten',bulanan:en?'Monthly Report':'Report Bulanan',poster:en?'Canva Posters':'Poster Canva',adreceipt:en?'Ad receipts':'Receipt Iklan',adreport:'Report Ads',adpromo:'Paid Promote'};
 $('lockTitle').textContent=en?`${names[h]} is on the ${needName(need)} plan`:`${names[h]} ada di paket ${needName(need)}`;
 $('lockText').textContent=en?`Your current plan is ${PLAN_L[PLAN_EFF]||'Free'}. Upgrade to ${needName(need)} to use this feature${need===2?' and everything else in te.threal':''}. Members of a workspace whose owner is on ${needName(need)} get it too.`:`Paket kamu sekarang ${PLAN_L[PLAN_EFF]||'Free'}. Upgrade ke ${needName(need)} untuk memakai fitur ini${need===2?' dan semua fitur te.threal lainnya':''}. Anggota workspace yang pemiliknya berlangganan ${needName(need)} juga ikut bisa memakainya.`;
 $('lockBtn').textContent=en?'See plans':'Lihat paket'}
VIEWS.push('langganan');
function renderSub(){if(!$('subGrid')||!profile)return;const en=LANG==='en';const cur=profile.plan||'free',req=profile.plan_requested;
 $('subCur').innerHTML=`<span class="subtag">${en?'Current plan':'Paket sekarang'}</span><b>${PLAN_L[cur]}${cur!=='free'&&profile.plan_cycle?` <small class="note">(${profile.plan_cycle==='yearly'?(en?'yearly':'tahunan'):(en?'monthly':'bulanan')})</small>`:''}</b>${req?`<span class="st" style="background:#e8a31722;color:#b77a00">${en?'Waiting for activation:':'Menunggu aktivasi:'} ${PLAN_L[req]}</span>`:''}`;
 const untilTxt=cur!=='free'?(profile.plan_until?(()=>{const d=new Date(profile.plan_until),left=Math.ceil((d-Date.now())/864e5);return (en?'Active until ':'Aktif sampai ')+d.toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'})+(left>0?(en?` (${left} days left)`:` (${left} hari lagi)`):'')})():(en?'Active with no end date.':'Aktif tanpa batas waktu.')):'';
 $('subInfo').textContent=req?(en?`You asked for ${PLAN_L[req]}. The te.threal team will email ${me.email} with payment details.`:`Kamu memilih paket ${PLAN_L[req]}. Tim te.threal akan mengirim detail pembayaran ke ${me.email}.`):untilTxt;
 const src=document.querySelector('#harga .pgrid');$('subGrid').innerHTML=src?src.innerHTML:'';const curCyc=profile.plan_cycle||'monthly',y=PRICE.cyc==='yearly';
 $('subGrid').querySelectorAll('[data-plan]').forEach(b=>{const k=b.dataset.plan;b.dataset.subplan=k;b.removeAttribute('data-plan');
  if(k===req&&(k===cur||curCyc===PRICE.cyc)){b.disabled=true;b.textContent=en?'Waiting for activation':'Menunggu aktivasi'}else if(k===cur&&k!=='free'&&profile.plan_until){b.textContent=en?'Renew':'Perpanjang'}else if(k===cur&&(k==='free'||curCyc===PRICE.cyc)){b.disabled=true;b.textContent=en?'Your current plan':'Paket kamu sekarang'}else if(k===cur){b.textContent=y?(en?'Switch to yearly':'Ganti ke tahunan'):(en?'Switch to monthly':'Ganti ke bulanan')}
  else if(k==='free'){b.textContent=en?'Switch to Free':'Pindah ke Free'}else b.textContent=(['free','standard','pro'].indexOf(k)>['free','standard','pro'].indexOf(cur)?(en?'Upgrade to ':'Upgrade ke '):(en?'Switch to ':'Pindah ke '))+PLAN_L[k]});
 try{payLoadMine()}catch(e){}applyPrices();$('subGrid').querySelectorAll('.pcard').forEach(c=>{c.classList.add('on');c.style.outline=c.dataset.plancard===PLAN_PICK&&PLAN_PICK!==cur?'3px solid var(--red)':'';c.style.outlineOffset='3px'})}
$('subGrid').addEventListener('click',async e=>{const b=e.target.closest('[data-subplan]');if(!b||b.disabled)return;const k=b.dataset.subplan,en=LANG==='en';
 if(k!=='free'){payOpen(k,PRICE.cyc);return}
 const msg=k==='free'?(en?'Switch to the Free plan? Paid features stop working.':'Pindah ke paket Free? Fitur berbayar tidak bisa dipakai lagi.'):(()=>{const yy=PRICE.cyc==='yearly',usd=k==='pro'?(yy?800:80):(yy?200:20),pr=money(usd,PRICE.cur)+(yy?(en?'/year':'/tahun'):(en?'/month':'/bulan'));return en?`Choose the ${PLAN_L[k]} plan, ${yy?'yearly':'monthly'} (${pr})? The te.threal team will email you about payment.`:`Pilih paket ${PLAN_L[k]} ${yy?'tahunan':'bulanan'} (${pr})? Tim te.threal akan menghubungi email kamu untuk pembayaran.`})();
 if(!confirm(msg))return;b.disabled=true;
 const {data,error}=await sb.rpc('request_plan',{p_plan:k,p_cycle:PRICE.cyc});if(error){b.disabled=false;toast(en?'Could not save. Try again.':'Gagal menyimpan. Coba lagi.');return}
 profile.plan=data.plan;profile.plan_requested=data.requested;profile.plan_cycle=data.cycle;loadPlan();if(k==='free')profile.plan_since=new Date().toISOString();PLAN_PICK=null;renderSub();
 toast(k==='free'?(en?'Switched to Free':'Sekarang paket Free'):(en?'Request sent. We will contact you soon.':'Permintaan terkirim. Kami akan segera menghubungi kamu.'))});
function planCell(u){const en=LANG==='en';if(u.is_admin)return `<span class="tag">Pro</span> <small class="note">${en?'admin, all features':'admin, semua fitur'}</small>`;const plan=u.plan||'free';const def=u.plan_requested?(u.plan_cycle||'monthly'):(plan!=='free'&&!u.plan_until?'unl':(u.plan_cycle||'monthly'));
 const sel=u.plan_requested||plan;let h=`<div class="plc"><select data-plset="${esc(u.id)}" aria-label="Paket ${esc(u.name||u.email)}">${['free','standard','pro'].map(k=>`<option value="${k}"${sel===k?' selected':''}>${PLAN_L[k]}</option>`).join('')}</select><select data-plcyc="${esc(u.id)}" aria-label="${en?'Duration':'Durasi'}">${[['monthly',en?'1 month':'1 bulan'],['yearly',en?'1 year':'1 tahun'],['unl',en?'No end date':'Tanpa batas']].map(([k,l])=>`<option value="${k}"${def===k?' selected':''}>${l}</option>`).join('')}</select><button type="button" class="btn sm" data-plsave="${esc(u.id)}">${en?'Save':'Simpan'}</button></div>`;
 if(plan!=='free'){if(u.plan_until){const d=new Date(u.plan_until),left=Math.ceil((d-Date.now())/864e5);h+=`<small class="note" style="${left<=7?'color:var(--red);font-weight:700':''}">${en?'Active until':'Aktif sampai'} ${d.toLocaleDateString(LOC(),{day:'numeric',month:'short',year:'numeric'})} · ${left>0?(en?`${left} days left`:`${left} hari lagi`):(en?'expired':'habis')}</small> <button type="button" class="lnk" data-plext="${esc(u.id)}">${en?'Extend':'Perpanjang'} ${u.plan_cycle==='yearly'?(en?'1 year':'1 tahun'):(en?'1 month':'1 bulan')}</button>`}
  else h+=`<small class="note">${en?'No end date':'Tanpa batas waktu'}</small>`}
 if(u.plan_requested)h+=`<br><span class="st" style="background:#e8a31722;color:#b77a00;margin-top:4px;display:inline-block">${en?'Wants':'Minta'} ${PLAN_L[u.plan_requested]} (${u.plan_cycle==='yearly'?(en?'yearly':'tahunan'):(en?'monthly':'bulanan')})</span>`;
 return h}
$('admBody').addEventListener('click',async e=>{const en=LANG==='en';const sv=e.target.closest('[data-plsave]'),ex=e.target.closest('[data-plext]');if(!sv&&!ex)return;
 const id=(sv||ex).dataset.plsave||(sv||ex).dataset.plext;const u=ADM.list.find(x=>x.id===id);if(!u)return;let plan,cyc,unl;
 if(sv){plan=document.querySelector(`[data-plset="${CSS.escape(id)}"]`).value;const c=document.querySelector(`[data-plcyc="${CSS.escape(id)}"]`).value;unl=c==='unl';cyc=unl?'monthly':c}
 else{plan=u.plan;cyc=u.plan_cycle==='yearly'?'yearly':'monthly';unl=false}
 const nm=u.name||u.email;const dur=unl?(en?'with no end date':'tanpa batas waktu'):cyc==='yearly'?(en?'for 1 year':'selama 1 tahun'):(en?'for 1 month':'selama 1 bulan');
 const msg=plan==='free'?(en?`Switch ${nm} to Free?`:`Ubah ${nm} ke paket Free?`):ex?(en?`Extend ${PLAN_L[plan]} for ${nm} ${dur}? It continues from the current end date.`:`Perpanjang ${PLAN_L[plan]} untuk ${nm} ${dur}? Dihitung dari tanggal habis yang sekarang.`):(en?`Activate ${PLAN_L[plan]} for ${nm} ${dur}?`:`Aktifkan ${PLAN_L[plan]} untuk ${nm} ${dur}?`);
 if(!confirm(msg))return;(sv||ex).disabled=true;
 const {data,error}=await sb.rpc('admin_set_plan',{p_user:id,p_plan:plan,p_cycle:cyc,p_unlimited:unl});
 toast(error?(en?'Could not change the plan':'Gagal mengubah paket'):plan==='free'?(en?'Switched to Free':'Diubah ke Free'):data&&data.until?(en?'Active until ':'Aktif sampai ')+new Date(data.until).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'}):(en?'Active with no end date':'Aktif tanpa batas waktu'));loadUsers()});

/* ---------- routing ---------- */
VIEWS.push('pengguna');
let lastCm='';
const route=()=>{if(!gated){document.body.classList.remove('inapp');showPublic();return}let h=location.hash.slice(1);if(h.startsWith('call/')){const cid=h.slice(5);history.replaceState(null,'','#chat');h='chat';setTimeout(()=>{if(typeof callOpenById==='function')callOpenById(cid)},800)}if(HOME_H.includes(h)){showHomeMember(h);return}if(!VIEWS.includes(h)||(h==='pengguna'&&!(profile&&profile.is_admin)))h='dashboard';
 document.body.classList.add('inapp');view=h;document.body.classList.toggle('vchat',h==='chat');document.querySelectorAll('.side [data-v]').forEach(x=>x.classList.toggle('on',x.dataset.v===h));navGroups();navSet(false);setTimeout(updMView,0);const LOCKED=typeof VIEW_MIN!=='undefined'&&VIEW_MIN[h]&&viewRank(h)<VIEW_MIN[h];VIEWS.forEach(v=>{const el=$('v-'+v);if(el)el.hidden=LOCKED||v!==h});if((h==='ttreport'||h==='streport')&&!LOCKED)$('v-igreport').hidden=false;$('v-locked').hidden=!LOCKED;if(LOCKED){showLocked(h);$('pfFilter').hidden=$('newBtn').hidden=true;lastRV=h;return}$('pfFilter').hidden=$('newBtn').hidden=h==='live'||h==='lowongan'||h==='pengguna'||h==='pengaturan'||h==='tim'||h==='feed'||h==='idebank'||h==='template'||h==='igreport'||h==='ttreport'||h==='streport'||h==='bulanan'||h==='performa'||h==='chat'||h==='langganan'||h==='adreceipt'||h==='adreport'||h==='adpromo';
 render();renderG();window.scrollTo(0,0);if(h==='lowongan'){try{vacLoad()}catch(e){}}if(h==='pengguna'){loadUsers();try{mtAdmRender()}catch(e){}try{payAdmLoad()}catch(e){}}if(h==='pengaturan')renderSettings(lastRV!=='pengaturan');if(h==='tim'&&lastRV!=='tim')renderTeam();if(/^(ig|tt|st)report$/.test(h)){const np=h==='ttreport'?'tt':h==='streport'?'st':'ig';if(np!==RP||lastRV!==h){RP=np;renderIG()}}if(h==='bulanan'&&lastRV!=='bulanan'){if(MB&&!MB.id&&!mbDirty)MB=null;renderMB();if(!$('mbMail').hidden)arLoad()}if(h==='performa')renderPerf();if(h==='poster'&&lastRV!=='poster')renderPoster();if(h==='chat')chatEnter();if(h==='adreceipt'&&lastRV!=='adreceipt')renderRC();if(h==='adreport'&&lastRV!=='adreport')renderAX();if(h==='adpromo'&&lastRV!=='adpromo')renderPP();chatBadge();if(h==='langganan')renderSub();lastRV=h;if(h==='kalender'&&lastCm!==iso(cm)){lastCm=iso(cm);loadGEvents()}};
window.addEventListener('hashchange',route);
/* Sidebar: grup menu bisa dibuka-tutup (dropdown) */
let NAVG={};try{const v=JSON.parse(localStorage.getItem('tt-navl')||'null');if(v&&typeof v==='object')NAVG=v}catch(e){}
const navGrpOf=v=>{const b=document.querySelector('.side .ngb [data-v="'+v+'"]');return b?b.closest('.ngrp').dataset.g:''};
const navViews=g=>[...document.querySelectorAll('.side .ngrp[data-g="'+g+'"] .ngb [data-v]')].filter(b=>!b.hidden);
const navLbl=b=>[...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();
function navGroups(){const cur=typeof view!=='undefined'?view:'';const cg=navGrpOf(cur);
 document.querySelectorAll('.side .ngrp').forEach(g=>{const k=g.dataset.g,act=k===cg,vs=navViews(k);g.classList.toggle('nact',act);g.classList.toggle('single',vs.length<2);const h=g.querySelector('.ngh'),b=g.querySelector('.ngb');h.setAttribute('aria-expanded',String(act&&vs.length>1));b.hidden=!act;if(act)h.setAttribute('aria-current','page');else h.removeAttribute('aria-current')});
 document.querySelectorAll('#bnav [data-go]').forEach(b=>{const on=b.dataset.go===cg;b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 if(cg&&cur){NAVG[cg]=cur;try{localStorage.setItem('tt-navl',JSON.stringify(NAVG))}catch(e){}}
 const sn=$('subnav');if(sn){const vs=cg&&cg!=='set'?navViews(cg):[];sn.hidden=vs.length<2;sn.innerHTML=vs.length<2?'':vs.map(b=>'<button type="button" data-sv="'+b.dataset.v+'"'+(b.dataset.v===cur?' class="on" aria-current="page"':'')+'>'+esc(navLbl(b))+'</button>').join('');const on=sn.querySelector('.on');if(on)try{on.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}}}
const navGo=g=>{const vs=navViews(g);if(!vs.length)return;const last=NAVG[g];const t=vs.find(b=>b.dataset.v===last)||vs[0];if(location.hash==='#'+t.dataset.v){navGroups();navSet(false)}else location.hash=t.dataset.v};
document.querySelectorAll('[data-go]').forEach(h=>h.addEventListener('click',()=>navGo(h.dataset.go)));
$('subnav').addEventListener('click',e=>{const b=e.target.closest('[data-sv]');if(b)location.hash=b.dataset.sv});
const navNew=()=>{if(typeof view!=='undefined'&&view!=='dashboard'&&view!=='kalender'&&view!=='konten'&&view!=='kanban')location.hash='konten';setTimeout(()=>openDlg(null),0)};
$('sideNew').addEventListener('click',()=>{navSet(false);navNew()});$('bfab').addEventListener('click',navNew);
$('prevM').addEventListener('click',()=>{lastCm=iso(cm);loadGEvents()});$('nextM').addEventListener('click',()=>{lastCm=iso(cm);loadGEvents()});
function drawWeek(){const wk=$('lgWeek');if(wk){const d0=new Date(today);d0.setDate(today.getDate()-today.getDay());const cols=['#d62976','#111111','#e62117','#1877f2'];
 wk.innerHTML=[0,1,2,3,4,5,6].map(i=>{const d=new Date(d0);d.setDate(d0.getDate()+i);const on=iso(d)===T;return `<div class="d${on?' on':''}">${DAYS[d.getDay()]}<b>${d.getDate()}</b>${i%2===0||on?`<s style="background:${on?'#fff':cols[i%4]}"></s>`:''}</div>`}).join('')}}
/* Lowongan aktif: upload PDF lowongan, terisi otomatis, dikelompokkan per negara. */
// vacParse(lines) -> vacancy object. lines: array of strings, '\f' = page break.
const VAC_C=[['Bulgaria','🇧🇬',['bulgaria','bulgaria']],['Bosnia','🇧🇦',['bosnia','bosnia and herzegovina','bosnia & herzegovina','bosnia-herzegovina','sarajevo','mostar']],['Serbia','🇷🇸',['serbia']],['Montenegro','🇲🇪',['montenegro']],['Croatia','🇭🇷',['croatia','kroasia']],['Slovenia','🇸🇮',['slovenia']],['North Macedonia','🇲🇰',['north macedonia','macedonia','makedonia']],['Albania','🇦🇱',['albania']],['Kosovo','🇽🇰',['kosovo']],['Romania','🇷🇴',['romania','rumania']],['Greece','🇬🇷',['greece','yunani']],['Cyprus','🇨🇾',['cyprus','siprus']],['Turkey','🇹🇷',['turkey','türkiye','turkiye','turki']],['Poland','🇵🇱',['poland','polandia']],['Czech Republic','🇨🇿',['czech republic','czechia','ceko']],['Slovakia','🇸🇰',['slovakia']],['Hungary','🇭🇺',['hungary','hungaria']],['Austria','🇦🇹',['austria']],['Germany','🇩🇪',['germany','jerman']],['Netherlands','🇳🇱',['netherlands','belanda']],['Belgium','🇧🇪',['belgium','belgia']],['France','🇫🇷',['france','prancis','perancis']],['Spain','🇪🇸',['spain','spanyol']],['Portugal','🇵🇹',['portugal']],['Italy','🇮🇹',['italy','italia']],['Malta','🇲🇹',['malta']],['Switzerland','🇨🇭',['switzerland','swiss']],['Norway','🇳🇴',['norway','norwegia']],['Sweden','🇸🇪',['sweden','swedia']],['Finland','🇫🇮',['finland','finlandia']],['Denmark','🇩🇰',['denmark','denmark']],['Iceland','🇮🇸',['iceland','islandia']],['Ireland','🇮🇪',['ireland','irlandia']],['United Kingdom','🇬🇧',['united kingdom','england','inggris','uk']],['Estonia','🇪🇪',['estonia']],['Latvia','🇱🇻',['latvia']],['Lithuania','🇱🇹',['lithuania','lituania']],['Georgia','🇬🇪',['georgia']],['Russia','🇷🇺',['russia','rusia']],['Belarus','🇧🇾',['belarus']],['Ukraine','🇺🇦',['ukraine','ukraina']],['Moldova','🇲🇩',['moldova']],['Luxembourg','🇱🇺',['luxembourg']],['Mongolia','🇲🇳',['mongolia','mongol']],['Saudi Arabia','🇸🇦',['saudi arabia','saudi','ksa','arab saudi','red sea','jeddah','riyadh','neom']],['United Arab Emirates','🇦🇪',['united arab emirates','uae','dubai','abu dhabi']],['Qatar','🇶🇦',['qatar']],['Kuwait','🇰🇼',['kuwait']],['Bahrain','🇧🇭',['bahrain']],['Oman','🇴🇲',['oman']],['Japan','🇯🇵',['japan','jepang']],['South Korea','🇰🇷',['south korea','korea selatan','korea']],['Taiwan','🇹🇼',['taiwan']],['Hong Kong','🇭🇰',['hong kong']],['Singapore','🇸🇬',['singapore','singapura']],['Malaysia','🇲🇾',['malaysia']],['Australia','🇦🇺',['australia']],['New Zealand','🇳🇿',['new zealand','selandia baru']],['Canada','🇨🇦',['canada','kanada']],['United States','🇺🇸',['united states','usa','amerika serikat']],['Maldives','🇲🇻',['maldives','maladewa']]];
const vacFlag=c=>{const x=VAC_C.find(k=>k[0]===c);return x?x[1]:'🌍'};
function vacCountry(t){t=' '+String(t||'').toLowerCase().replace(/[^a-zà-ž\s&-]/g,' ')+' ';let best=null,bi=1e9;for(const [n,,al] of VAC_C)for(const a of al){const i=t.indexOf(' '+a+' ');if(i>=0&&i<bi){bi=i;best=n}}return best}
const VAC_SEC=[['Hotel',/\b(?:hotel|resort|residence|spa|housekeep|room attendant|receptionist|front office|concierge|bellboy|masseuse|therapist)\w*/i],['Restoran',/\b(?:resto|restaurant|restoran|bar|caf[eé]|coffee|bistro|kitchen|pizz|bakery|baker|grill|steakhouse|cuisine|chef|commis|cdp|cook|waiter|waitress|barista|bartender|dishwasher|steward|busboy|pastry|fine dining)\w*/i],['Pengolahan makanan',/\b(?:meat|butcher|poultry|fish process|seafood process|food process|slaughter|deboning|sausage)\w*/i],['Pabrik',/\b(?:factory|pabrik|manufactur|production|operator|assembly|assembler|packing|packag|cnc|machin|quality control|qc|warehouse worker|metal|plastic|textile|sewing|garment|furniture|wood|lathe|press)\w*/i],['Konstruksi',/\b(?:construction|konstruksi|welder|carpenter|mason|plumber|electrician|scaffold|tukang)\w*/i],['Logistik',/\b(?:logistic|warehouse|gudang|driver|forklift|courier)\w*/i],['Pertanian',/\b(?:farm|agri|greenhouse|harvest|pertanian|perkebunan|gardener)\w*/i],['Perawatan',/\b(?:care ?giver|nurs|elderly|perawat)\w*/i],['Kebersihan',/\b(?:clean|janitor)\w*/i]];
function vacSector(emp,pos){for(const [n,r] of VAC_SEC)if(r.test(emp))return n;const t=(pos||[]).map(p=>p.title).join(' ');for(const [n,r] of VAC_SEC)if(r.test(t))return n;return 'Lainnya'}
const VAC_H=[['pos',/^(available\s+)?(positions?|posisi|vacanc(y|ies)|job titles?)\b[^:]{0,40}:?\s*/i],['hours',/^(working hours?|jam kerja)\s*:?\s*/i],['req',/^(requirements?|persyaratan|syarat|qualifications?|kualifikasi)\s*:?\s*/i],['ben',/^(offer includes?|benefits?|salary\s*&\s*benefits?|fasilitas|what we offer)\s*:?\s*/i],['cond',/^(conditions?|ketentuan)\s*:?\s*/i],['jd',/^(job description|deskripsi pekerjaan|duties)\s*:?\s*/i],['contract',/^(contract( period| duration)?|kontrak|minimum contract duration)\s*:\s*/i],['salary',/^((starting )?(net )?salary|gaji( pokok| bersih)?)\s*:\s*/i],['fee',/^(agency fee|biaya agency|biaya agensi)\s*:?\s*/i],['note',/^(important note|catatan( penting)?|note)\s*:\s*/i],['opts',/^(employment options[^:]*|pilihan setelah kontrak)\s*:?\s*/i],['pay',/^(full payment breakdown|payment breakdown|rincian pembayaran|skema pembayaran)\s*:?\s*/i],['bank',/^(payment details|bank details|rekening)\s*:?\s*/i],['docs',/^(documents? required|dokumen( yang)? (diperlukan|dibutuhkan))/i],['excl',/^\*?(biaya agency tidak termasuk|agency fee (does not|excludes))\s*:?\s*/i]];
function vacFee(s){const m=/(IDR|Rp)\.?\s*([\d.,]+)\s*(million|juta|jt)?/i.exec(s||'');if(!m)return null;let n=m[2];if(m[3]){n=parseFloat(n.replace(/\.(?=\d{3}\b)/g,'').replace(',','.'));return Math.round(n*1e6)}n=n.replace(/[.,](?=\d{3}\b)/g,'');return parseInt(n,10)||null}
const VAC_MONEY=/(€|EUR|USD|SAR|AED|\$)\s*[\d.,]+|[\d.,]+\s*(€|EUR|USD|SAR|AED)\b/i;
function vacPosLine(l){let q=1,t=l.trim();const qm=/^(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?\s*(?:x\s+|×\s*)?(?=[A-Za-zÀ-ž(])(.+)$/.exec(t);if(qm){q=+(qm[2]||qm[1]);t=qm[3]}
 let sal='';const pm=/\(([^()]*(?:salary|gaji|€|EUR|USD)[^()]*)\)\s*$/i.exec(t);if(pm){sal=pm[1].replace(/^(starting\s+)?(net\s+)?(salary|gaji)\s*:?\s*/i,'').trim();t=t.slice(0,pm.index)}
 else{const parts=t.split(/\s+[–—-]\s+/);if(parts.length>1&&(VAC_MONEY.test(parts[parts.length-1])||/^[\d.,]{3,}$/.test(parts[parts.length-1]))){sal=parts.pop();t=parts.join(' – ')}}
 t=t.replace(/\s*[–—-]\s*$/,'').trim();if(!t||t.length>140||q>300||/^(nett?|net per month|per month|eur|usd|sar|aed|€)\.?$/i.test(t))return null;if(!qm&&!sal)return null;return {qty:q,title:t,salary:sal.replace(/^\(|\)$/g,'').trim()}}
function vacDocGroup(g){g=String(g||'').trim();const m=/within\s+(?:max\.?\s*)?(\d+)\s*(day|week|month)s?/i.exec(g);if(m)return 'Selesaikan maks. '+m[1]+' '+({day:'hari',week:'minggu',month:'bulan'}[m[2].toLowerCase()])+' setelah Job Offer';return g.replace(/\([^)]*\)?/g,'').replace(/^(for|untuk)\s+/i,'').replace(/[:\s]+$/,'').trim()||'Dokumen'}
function vacSplitPos(l){const toks=String(l).split(/\s+(?=\d{1,3}(?:\s*[-–]\s*\d{1,3})?\s+[A-Z][A-Za-z])/);const out=[];let acc='';for(const t of toks){if(acc&&(VAC_MONEY.test(acc)||/[–-]\s*[\d.,]{3,}\s*$/.test(acc))){out.push(acc);acc=t}else acc=acc?acc+' '+t:t}if(acc)out.push(acc);return out}
function vacTitleSplit(title,country){let t=title.trim(),contract='';
 const cm=/^((?:long|seasonal|full|short)?\s*contract\s*[\d–\-]*\s*(?:years?|months?)?|[\d–\-]+\s*(?:years?|months?)\s*(?:hospitality\s+)?contracts?(?:\s+\d+\s*(?:years?|months?))?|seasonal contract[^,]*?\d+\s*months?)\s+in\s+/i.exec(t);
 if(cm){contract=cm[1].trim();t=t.slice(cm[0].length)}
 const parts=t.split(/\s+in\s+/i);let emp=parts[0].trim();const loc=parts.slice(1).join(' in ');
 if(!emp||vacCountry(emp)===country&&emp.split(/[ ,]/).length<=4&&!loc){emp=t}
 let city='';const lm=/^([A-ZÀ-Ž][^,]{1,40}),\s*(.+)$/.exec(loc||'');if(lm&&vacCountry(lm[2]))city=lm[1].trim();
 if(!loc){const cm2=/^(.+?),\s*([A-Za-zÀ-ž .&-]+)$/.exec(emp);if(cm2&&vacCountry(cm2[2])){emp=cm2[1].trim()}}
 if(vacCountry(emp)&&emp.toLowerCase().replace(/[^a-z]/g,'')===String(vacCountry(emp)).toLowerCase().replace(/[^a-z]/g,'')&&city)emp=city;
 const pre=t.split(',')[0].trim();let noName=!!contract&&!loc&&!!vacCountry(t)&&(/,/.test(t)?!/\s/.test(pre):vacCountry(pre)&&pre.toLowerCase().replace(/[^a-z]/g,'')===String(vacCountry(pre)).toLowerCase().replace(/[^a-z]/g,''));
 if(contract&&!loc&&!/,/.test(t)&&country){const al=(VAC_C.find(c=>c[0]===country)||[,,[]])[2].concat([country.toLowerCase()]).filter(x=>!/^(red sea|jeddah|riyadh|neom|sarajevo|mostar|dubai|abu dhabi)$/.test(x));for(const x of al.sort((p,q)=>q.length-p.length)){const re=new RegExp('\\s+'+x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$','i');if(re.test(emp)){emp=emp.replace(re,'');break}}}
 {const segs=emp.split(/,\s*/);if(segs.length>=3&&!city){emp=segs[0];city=segs[segs.length-1]}}{const cm3=/^(.{6,}),\s*([A-ZÀ-Ž][\wÀ-ž'-]+)$/.exec(emp);if(cm3&&!city&&!vacCountry(cm3[2])){emp=cm3[1];city=cm3[2]}}
 return {emp:emp.replace(/\s+/g,' ').replace(/[\s,;:–-]+$/,'').trim(),city,contract,noName}}
function vacParse(lines){
 const L=lines.map(s=>s==='\f'?'\f':String(s||'').replace(/\s+/g,' ').trim());const pages=[];let cur=[];for(const l of L){if(l==='\f'){pages.push(cur);cur=[];continue}if(l)cur.push(l)}if(cur.length)pages.push(cur);
 const first=pages[0]||[];const all=[];const head=new Set();
 let hi=first.findIndex(l=>VAC_H.some(h=>h[1].test(l)));if(hi<0)hi=Math.min(3,first.length);hi=Math.min(hi,4);const header=first.slice(0,hi);header.forEach(h=>head.add(h));
 pages.forEach((p,i)=>p.forEach(l=>{if(i>0&&head.has(l))return;all.push(l)}));
 const body=all.slice(header.length);
 const title=(header[0]||'').replace(/^urgent\W*/i,'');const url=(header.join(' ').match(/https?:\/\/\S+|www\.\S+/i)||[''])[0].replace(/[–—]/g,'-');
 const htxt=header.join(' ');let country=vacCountry(title)||vacCountry(htxt)||vacCountry(all.slice(0,40).join(' '));
 const ts=vacTitleSplit(title,country);let employer=ts.emp||'Tanpa nama';let city=ts.city;if(ts.noName){if(!city&&!vacCountry(ts.emp))city=ts.emp;employer=(ts.contract?ts.contract+' – ':'')+(city||country||ts.emp)}
 if(!city)for(const h of header.slice(1)){const m=/\b(?:in|di)\s+([A-ZÀ-Ž][\wÀ-ž .'-]{1,40}?),\s*([A-Za-zÀ-ž .&-]+)$/.exec(h);if(m){city=m[1].trim();if(!country)country=vacCountry(m[2]);break}}
 const S={};let sec='intro';const push=(k,t)=>{(S[k]=S[k]||[]).push(t)};
 let openHead=false;for(const l of body){if(openHead){const d=S.docs;d[d.length-1]+=' '+l;if(/\)/.test(l))openHead=false;continue}let h=VAC_H.find(h=>h[1].test(l));if(h&&sec==='opts'&&h[0]!=='docs'&&h[0]!=='excl')h=null;if(h&&h[0]==='fee'&&S.fee&&S.fee.length)h=null;if(h){sec=h[0];const rest=l.replace(h[1],'').replace(/^[:\s]+/,'').trim();if(sec==='docs'){push('docs','##'+rest.replace(/^(for|untuk)\s+/i,''));openHead=/\([^)]*$/.test(rest)}else if(rest)push(sec,rest);continue}if(sec==='pay'&&/^(bank|account|no\.? rek|nomor rek|atas nama)\b/i.test(l)){sec='bank'}push(sec,l)}
 const list=k=>{const out=[];for(let l of (S[k]||[])){l=l.replace(/^[●•▪◦\-–*·]\s*/,'');const cont=out.length&&(/^[a-z(]/.test(l)||/^[\d.,]+\s*(EUR|USD|SAR|AED|€|Nett?|net)\b/i.test(l)||/^(EUR|USD|SAR|AED|€|Nett?|net|per)\b/i.test(l));if(cont)out[out.length-1]+=' '+l;else out.push(l)}return out.filter(Boolean)};
 const para=k=>(S[k]||[]).join(' ').replace(/\s+/g,' ').trim();
 const positions=[];for(const l0 of list('pos'))for(const l of vacSplitPos(l0)){const p=vacPosLine(l);if(p)positions.push(p)}
 if(!positions.length)for(const k of ['intro','ben','cond'])for(const l of list(k)){const p=/^\d/.test(l)&&vacPosLine(l);if(p&&p.salary)positions.push(p)}
 const pays=[];for(const l of (S.pay||[])){const mm=/^([A-Za-zÀ-ž][^:–—]{2,40}?)\s*(?::|\s[–—-])\s+((?:IDR|Rp|EUR|USD|€)\.?\s*[\d.,]+.*|[\d.,]+\s*(?:EUR|USD|IDR|€).*)$/i.exec(l)||/^(.+?)\s+[–—-]\s+(.+)$/.exec(l);if(mm&&!/^paid\b|^dibayar/i.test(l))pays.push({label:mm[1].trim(),amount:mm[2].trim(),when:''});else if(pays.length)pays[pays.length-1].when=(pays[pays.length-1].when+' '+l).trim()}
 const cl=list('contract');let benefits=[...list('ben'),...cl.slice(1)];let contract=(cl[0]||'')||ts.contract;let site=url;{const um=/(https?:\/\/\S+|www\.\S+)/i.exec(contract);if(um){if(!site)site=um[1].replace(/[–—]/g,'-');contract=contract.replace(um[1],'').trim()}if(!site){const ul=all.slice(0,8).join(' ').match(/https?:\/\/\S+|www\.\S+/i);if(ul)site=ul[0].replace(/[–—]/g,'-')}}if(ts.noName&&site){const lab=(site.replace(/^https?:\/\/(www\.|m\.)?/i,'').split(/[./]/)[0]||'');if(lab.length>2)employer=lab[0].toUpperCase()+lab.slice(1)+(city?' – '+city:'')}let salary=para('salary');
 benefits=benefits.filter(b=>{let m;if((m=/^contract\s*:\s*(.+)$/i.exec(b))){if(!contract)contract=m[1];return false}if((m=/^(starting\s+)?(net\s+)?salary\s*:\s*(.+)$/i.exec(b))){if(!salary)salary=m[3];return false}return true});
 if(!salary)salary=(positions[0]&&positions[0].salary)||'';if(salary.length>90){const sm=/^.*?\b(?:per month|\/\s*month|month|bulan|per day|hari)\b\.?/i.exec(salary);salary=sm?sm[0]:salary.slice(0,90)}
 const fl0=list('fee');let fee=(fl0[0]||'');const feeMore=fl0.slice(1).join(' ');if(!fee){const fl=all.find(l=>/agency fee/i.test(l));if(fl)fee=fl.replace(/^.*agency fee\s*:?\s*/i,'')}
 const notes=[para('note'),feeMore,para('opts')?'Pilihan setelah kontrak:\n'+list('opts').map(x=>'• '+x).join('\n'):'',para('cond')?'Ketentuan: '+list('cond').join('; '):'',para('excl')?'Biaya agency tidak termasuk: '+para('excl').replace(/^\*?\s*/,''):''];
 const docs=[],dnotes=[];let grp='',lastT=null;for(const raw of (S.docs||[])){if(raw.startsWith('##')){grp=raw.slice(2).trim();lastT=null;continue}const bullet=/^[●•▪◦\-–·]\s*/.test(raw);const star=/^\*/.test(raw);const t=raw.replace(/^[●•▪◦\-–*·]\s*/,'').trim();if(!t)continue;
  if(star){dnotes.push(t);lastT='n';continue}if(!bullet&&lastT&&/^[a-z(]/.test(t)){if(lastT==='n')dnotes[dnotes.length-1]+=' '+t;else docs[docs.length-1].t+=' '+t;continue}docs.push({g:grp,t});lastT='d'}
 const v={employer,country:country||'',city,website:site,positions,hours:para('hours'),requirements:list('req'),benefits,contract,salary,fee,fee_idr:vacFee(fee),payments:pays,docs:docs.map(d=>(d.g?vacDocGroup(d.g)+' ▸ ':'')+d.t),notes:[/^urgent/i.test(header[0]||'')?'URGENT':'',...notes,...dnotes].filter(Boolean).join('\n\n'),title:header[0]||''};
 v.sector=vacSector(employer+' '+title,positions);return v}
/* PDF satu dokumen berisi banyak tab: halaman dengan judul (baris pertama) yang sama = satu lowongan. */
function vacSplitDoc(lines){const pages=[];let cur=[];for(const l of lines){if(l==='\f'){pages.push(cur);cur=[];continue}if(String(l).trim())cur.push(l)}if(cur.length)pages.push(cur);
 const groups=[];for(const p of pages){const t=(p[0]||'').trim();const g=groups[groups.length-1];if(g&&g.title===t){g.pages.push(p)}else groups.push({title:t,pages:[p]})}
 return groups.map(g=>g.pages.flatMap(p=>[...p,'\f']))}
VIEWS.push('lowongan');
let VAC={ws:null,srcs:[],cat:(()=>{try{return localStorage.getItem('tt-vcat')==='manufacture'?'manufacture':'hospitality'}catch(e){return 'hospitality'}})(),syncing:false,list:[],busy:false,arc:false,c:'',q:'',queue:[],ed:null};
const vE=()=>LANG==='en',vT=(id,en)=>vE()?en:id;
const VAC_SECTORS=['Restoran','Hotel','Pabrik','Pengolahan makanan','Konstruksi','Logistik','Pertanian','Perawatan','Kebersihan','Lainnya'];
const VAC_CATS={hospitality:{n:'Hospitality',ic:'🛎️',sec:['Restoran','Hotel','Perawatan','Kebersihan','Lainnya']},manufacture:{n:'Manufacture',ic:'🏭',sec:['Pabrik','Pengolahan makanan','Konstruksi','Logistik','Pertanian','Kebersihan','Lainnya']}};
const vacCatOf=v=>v&&v.category==='manufacture'?'manufacture':'hospitality';
function vacSectorCat(emp,pos,cat){const s=vacSector(emp,pos);return VAC_CATS[cat].sec.includes(s)?s:(cat==='manufacture'?'Pabrik':'Lainnya')}
const vacCur=()=>(VAC.srcs||[]).find(s=>(s.category||'hospitality')===VAC.cat)||null;
const VAC_SEC_EN={Restoran:'Restaurant',Hotel:'Hotel',Pabrik:'Factory',Konstruksi:'Construction',Logistik:'Logistics',Pertanian:'Agriculture','Pengolahan makanan':'Food processing',Perawatan:'Care',Kebersihan:'Cleaning',Lainnya:'Other'};
const vSec=s=>vE()?(VAC_SEC_EN[s]||s):s;
const vQty=v=>(v.positions||[]).reduce((a,p)=>a+(+p.qty||1),0);
function vEur(s){s=String(s||'');const m=/(?:€|EUR)\s*([\d.,]+)|([\d.,]+)\s*(?:€|EUR)/i.exec(s);if(!m)return 0;let n=(m[1]||m[2]).replace(/[.,](?=\d{3}\b)/g,'').replace(',','.');n=parseFloat(n)||0;if(/per\s*(day|hari)/i.test(s)&&!/month|bulan/i.test(s))n*=22;if(/per\s*(hour|jam)/i.test(s))n*=176;return n}
const vPay=v=>{const xs=(v.positions||[]).map(p=>vEur(p.salary)).filter(Boolean);if(!xs.length&&v.salary)xs.push(vEur(v.salary));return xs};
const vMoney=n=>'€'+Math.round(n).toLocaleString(LOC());
let PDFJS=null;
async function vacPdfLib(){if(PDFJS)return PDFJS;const base='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';const m=await import(base+'pdf.min.mjs');m.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.mjs';PDFJS=m;return m}
async function vacLines(file){return vacLinesBuf(await file.arrayBuffer(),20)}
async function vacLinesBuf(buf,maxPages){const lib=await vacPdfLib();const doc=await lib.getDocument({data:new Uint8Array(buf)}).promise;const out=[];
 for(let i=1;i<=Math.min(doc.numPages,maxPages||20);i++){const pg=await doc.getPage(i);const tc=await pg.getTextContent();const rows=[];
  for(const it of tc.items){if(!it.str||!it.transform)continue;const y=it.transform[5],x=it.transform[4];let r=rows.find(r=>Math.abs(r.y-y)<2.5);if(!r){r={y,items:[]};rows.push(r)}r.items.push({x,s:it.str})}
  rows.sort((a,b)=>b.y-a.y);for(const r of rows){r.items.sort((a,b)=>a.x-b.x);const t=r.items.map(i=>i.s).join(' ').replace(/\s+/g,' ').trim();if(t)out.push(t)}out.push('\f')}
 return out}
async function vacLoad(force){if(!WS||!sb)return;if(VAC.busy)return;if(!force&&VAC.ws===WS.id){vacRender();return}VAC.busy=true;$('vacMsg').textContent=vT('Memuat lowongan…','Loading vacancies…');
 const {data,error}=await sb.from('vacancies').select('*').eq('workspace_id',WS.id).order('created_at',{ascending:false});VAC.busy=false;
 if(error){$('vacMsg').textContent=vT('Gagal memuat lowongan.','Could not load vacancies.');return}VAC.ws=WS.id;VAC.list=data||[];$('vacMsg').textContent='';{const s=await sb.from('vacancy_sources').select('*').eq('workspace_id',WS.id).order('created_at');VAC.srcs=s.data||[]}vacRender();(async()=>{for(const s of VAC.srcs)if(!s.last_synced_at||Date.now()-Date.parse(s.last_synced_at)>30*60e3)await vacSync(false,true,s)})()}
function vacFiltered(){const q=VAC.q.trim().toLowerCase();return VAC.list.filter(v=>vacCatOf(v)===VAC.cat&&(!!v.active)!==VAC.arc&&(!q||[v.employer,v.country,v.city,v.sector,...(v.positions||[]).map(p=>p.title)].join(' ').toLowerCase().includes(q)))}
function vacRender(){if(!$('vacList'))return;const E=vE();vacCatRender();vacSrcRender();const inCat=VAC.list.filter(v=>vacCatOf(v)===VAC.cat);const act=inCat.filter(v=>v.active);
 $('vacArc').innerHTML=`<button type="button" class="chip${!VAC.arc?' on':''}" data-varc="0">${vT('Aktif','Active')} · ${act.length}</button><button type="button" class="chip${VAC.arc?' on':''}" data-varc="1">${vT('Arsip','Archived')} · ${inCat.length-act.length}</button>`;
 const pays=act.flatMap(vPay);const ctrs=new Set(act.map(v=>v.country||'?'));
 $('vacStats').innerHTML=[[vT('Lowongan aktif','Active Vacancies'),act.length],[vT('Total kandidat dibutuhkan','Candidates needed'),act.reduce((a,v)=>a+vQty(v),0)],[vT('Negara','Countries'),act.length?ctrs.size:0],[vT('Gaji tertinggi / bulan','Top salary / month'),pays.length?vMoney(Math.max(...pays)):'–']].map(k=>`<div class="kpi"><small>${k[0]}</small><b>${k[1]}</b></div>`).join('');
 const L=vacFiltered();const groups={};L.forEach(v=>{const c=v.country||vT('Negara belum diisi','No country');(groups[c]=groups[c]||[]).push(v)});
 const order=Object.keys(groups).sort((a,b)=>groups[b].reduce((s,v)=>s+vQty(v),0)-groups[a].reduce((s,v)=>s+vQty(v),0)||a.localeCompare(b));
 if(VAC.c&&!groups[VAC.c])VAC.c='';
 $('vacChips').innerHTML=order.length>1?`<button type="button" data-vc=""${!VAC.c?' class="on"':''}>${vT('Semua negara','All countries')} <small>${L.length}</small></button>`+order.map(c=>`<button type="button" data-vc="${esc(c)}"${VAC.c===c?' class="on"':''}>${vacFlag(c)} ${esc(c)} <small>${groups[c].length}</small></button>`).join(''):'';
 if(!L.length){$('vacList').innerHTML=`<div class="panel vempty"><b>${inCat.length?(VAC.q?vT('Tidak ada yang cocok','No matches'):VAC.arc?vT('Belum ada lowongan di arsip','No archived vacancies'):vT('Semua lowongan sudah diarsipkan','Every vacancy is archived')):vT('Belum ada lowongan','No vacancies yet')}</b><span class="note">${inCat.length?'':vT('Klik "Upload PDF" lalu pilih satu atau beberapa PDF lowongan. Posisi, gaji, negara, dan biaya terisi sendiri.','Click "Upload PDF" and pick one or more vacancy PDFs. Positions, salary, country and fees fill in automatically.')}</span></div>`;return}
 $('vacList').innerHTML=order.filter(c=>!VAC.c||VAC.c===c).map(c=>{const vs=groups[c];const qty=vs.reduce((s,v)=>s+vQty(v),0);
  const roles={};vs.forEach(v=>(v.positions||[]).forEach(p=>{const r=vRole(p.title);if(r)roles[r]=(roles[r]||0)+(+p.qty||1)}));
  const top=Object.entries(roles).sort((a,b)=>b[1]-a[1]);const rng=vSalRange(vs.flatMap(v=>v.positions||[]));
  return `<section class="panel vcountry"><div class="vch"><span class="fl" aria-hidden="true">${vacFlag(c)}</span><div class="vchm"><h3>${esc(c)}</h3><p class="note">${vs.length} ${E?'vacanc'+(vs.length>1?'ies':'y'):'lowongan'} · ${qty} ${E?'people needed':'orang dibutuhkan'}${rng?' · '+esc(rng)+(E?'/mo':'/bln'):''}</p></div></div>
   ${top.length?`<p class="vtop"><span>${vT('Paling dibutuhkan','Most needed')}</span>${top.slice(0,4).map(([r,n])=>`<b>${esc(r)} <i>${n}</i></b>`).join('')}${top.length>4?`<em>+${top.length-4} ${vT('posisi lain','more')}</em>`:''}</p>`:''}
   <div class="vrows">${vs.map(v=>{const ps=v.positions||[];const names=[...new Set(ps.map(p=>vRole(p.title)||p.title))].filter(n=>ps.length>1||vacNrm(n)!==vacNrm(vRole(v.employer)||v.employer)&&vacNrm(n)!==vacNrm(v.employer));if(!names.length){const gq=(v.requirements||[]).find(x=>/^Gender: /.test(x));if(gq)names.push(gq.slice(8))}const sal=vSalRange(ps);const urg=/(^|\n)URGENT/.test(v.notes||'');
    return `<button type="button" class="vrow${v.active?'':' off'}" data-vid="${esc(v.id)}"><span class="vr1"><b>${esc(v.employer)}${urg?' <span class="vurgd">URGENT</span>':''}</b><small>${esc(v.city||vSec(v.sector||'Lainnya'))}</small></span><span class="vr2"><b>${vQty(v)} ${vT('orang','people')}</b><small>${esc(names.slice(0,2).join(', '))}${names.length>2?` +${names.length-2}`:''}</small></span><span class="vr3"><b>${sal?esc(sal):'–'}</b><small>${v.fee_idr?'Fee Rp'+(v.fee_idr/1e6).toLocaleString(LOC(),{maximumFractionDigits:1})+(E?' M':' jt'):'&nbsp;'}</small></span><svg class="vchev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>`}).join('')}</div></section>`}).join('')}
function vacCatRender(){const el=$('vacCat');if(!el)return;el.innerHTML=Object.entries(VAC_CATS).map(([k,c])=>{const n=VAC.list.filter(v=>v.active&&vacCatOf(v)===k).length;return `<button type="button" role="tab" aria-selected="${k===VAC.cat}" data-vcat="${k}"${k===VAC.cat?' class="on"':''}><span aria-hidden="true">${c.ic}</span>${c.n}<small>${n}</small></button>`}).join('')}

function vRole(t){let s=String(t||'').replace(/\([^)]*\)/g,' ').replace(/\b(male|female|men|women|pria|wanita)\b/gi,' ').split(/\s+[–—-]\s+|\s*\/\s*/)[0].replace(/\s+/g,' ').trim();s=s.replace(/\bwaitress(es)?\b/i,'Waiter').replace(/\bAsst\.?\b/i,'Assistant').replace(/\bHK\b/,'Housekeeping').replace(/\bFO\b/,'Front Office');
 s=s.split(' ').map(w=>/(ss|us|is)$/i.test(w)?w:w.replace(/(ie)s$/i,'y').replace(/([^s])s$/i,'$1')).join(' ');return s?s[0].toUpperCase()+s.slice(1):''}
function vSalRange(ps){const xs=[];for(const p of ps||[]){const s=String(p.salary||'');const m=/(€|EUR|USD|\$|SAR|AED|PLN)\s*([\d.,]+)|([\d.,]+)\s*(€|EUR|USD|SAR|AED|PLN)\b/i.exec(s);if(!m)continue;let cur=(m[1]||m[4]).toUpperCase();cur=cur==='EUR'||cur==='€'?'€':cur==='$'?'USD':cur;const n=parseFloat((m[2]||m[3]).replace(/[.,](?=\d{3}\b)/g,'').replace(',','.'));if(!(n>=50))continue;xs.push({cur,n})}
 if(!xs.length)return '';const cur=xs[0].cur;const ns=xs.filter(x=>x.cur===cur).map(x=>x.n);const f=n=>Math.round(n).toLocaleString(LOC());const lo=Math.min(...ns),hi=Math.max(...ns);const pre=cur==='€'?'€':cur+' ';return lo===hi?pre+f(lo):pre+f(lo)+'–'+f(hi)}
function vFeeExtra(f){const m=/\+\s*([^()]*?(?:deduction|potong)[^()]*?)(?=\s*\(|$)/i.exec(String(f||''));return m?'+ '+m[1].trim():''}
function vDocsHTML(ds){const g=[];for(const d of ds){const i=d.indexOf(' ▸ ');const k=i>=0?d.slice(0,i):'',t=i>=0?d.slice(i+3):d;let x=g.find(y=>y.k===k);if(!x){x={k,t:[]};g.push(x)}x.t.push(t)}return g.map(x=>`${x.k?`<p class="vdg">${esc(x.k)}</p>`:''}${vList(x.t)}`).join('')}
const vList=a=>(a||[]).length?`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
function vacShow(id){const v=VAC.list.find(x=>x.id===id);if(!v)return;const E=vE();
 $('vacDlgB').innerHTML=`<div class="vdh"><span class="fl" aria-hidden="true">${vacFlag(v.country)}</span><div><h3>${esc(v.employer)}</h3><p class="note" style="margin:4px 0 0">${esc([v.city,v.country].filter(Boolean).join(', '))}${v.website?` · <a href="${esc(/^https?:/i.test(v.website)?v.website:'https://'+v.website)}" target="_blank" rel="noopener">${vT('Website','Website')}</a>`:''}</p></div><button type="button" class="btn ghost sm x" data-vx>${vT('Tutup','Close')}</button></div>
 <div class="vdkv"><div><small>${vT('Sektor','Sector')}</small><b>${esc(vSec(v.sector||'Lainnya'))}</b></div>${v.salary?`<div><small>${vT('Gaji','Salary')}</small><b>${esc(v.salary)}</b></div>`:''}${v.contract?`<div><small>${vT('Kontrak','Contract')}</small><b>${esc(v.contract)}</b></div>`:''}${v.fee||v.fee_idr?`<div class="vfee"><small>${vT('Biaya agency','Agency fee')}</small><b>${v.fee_idr?'Rp'+(v.fee_idr/1e6).toLocaleString(LOC(),{maximumFractionDigits:1})+' '+vT('juta','million'):esc(String(v.fee).slice(0,40))}</b>${vFeeExtra(v.fee)?`<em>${esc(vFeeExtra(v.fee))}</em>`:''}</div>`:''}</div>
 <div class="vdsec"><h4>${vT('Posisi','Positions')}</h4><div class="vpay">${(v.positions||[]).map(p=>`<div><b>${+p.qty||1}× ${esc(p.title)}</b><span>${esc(p.salary||'')}</span></div>`).join('')||'–'}</div></div>
 ${v.hours?`<div class="vdsec"><h4>${vT('Jam kerja','Working hours')}</h4><p style="margin:0">${esc(v.hours)}</p></div>`:''}
 ${(v.requirements||[]).length?`<div class="vdsec"><h4>${vT('Persyaratan','Requirements')}</h4>${vList(v.requirements)}</div>`:''}
 ${(v.benefits||[]).length?`<div class="vdsec"><h4>${vT('Fasilitas','Benefits')}</h4>${vList(v.benefits)}</div>`:''}
 ${v.fee||(v.payments||[]).length?`<div class="vdsec"><h4>${vT('Rincian biaya agency','Agency fee breakdown')}</h4>${v.fee?`<p class="vfeetx">${esc(v.fee)}</p>`:''}${(v.payments||[]).length?`<div class="vpay">${v.payments.map((p,i)=>`<div><b><span class="vstep">${i+1}</span>${esc(p.label)}</b><span>${esc(p.amount)}</span>${p.when?`<small>${esc(p.when)}</small>`:''}</div>`).join('')}</div>`:''}</div>`:''}
 ${(v.docs||[]).length?`<div class="vdsec"><h4>${vT('Dokumen','Documents')}</h4>${vDocsHTML(v.docs)}</div>`:''}
 ${v.notes?`<div class="vdsec"><h4>${vT('Catatan penting','Important notes')}</h4><div class="vnote">${esc(v.notes)}</div></div>`:''}
 <div class="vacts"><button type="button" class="btn" data-vcopy="${esc(v.id)}">${vT('Salin ringkasan','Copy summary')}</button><button type="button" class="btn ghost" data-vedit="${esc(v.id)}">Edit</button>${v.pdf_path?`<button type="button" class="btn ghost" data-vpdf="${esc(v.id)}">${vT('Buka PDF','Open PDF')}</button>`:''}<button type="button" class="btn ghost" data-vact="${esc(v.id)}">${v.active?vT('Arsipkan','Archive'):vT('Aktifkan lagi','Reactivate')}</button><button type="button" class="btn ghost" data-vdel="${esc(v.id)}" style="color:var(--red)">${vT('Hapus','Delete')}</button></div>`;
 const d=$('vacDlg');if(!d.open)d.showModal()}
function vacText(v){const E=vE();return [`${vacFlag(v.country)} ${v.employer}${v.city||v.country?' – '+[v.city,v.country].filter(Boolean).join(', '):''}`,'',`${vT('Posisi','Positions')}:`,...(v.positions||[]).map(p=>`• ${+p.qty||1}× ${p.title}${p.salary?' ('+p.salary+')':''}`),v.hours?`\n${vT('Jam kerja','Working hours')}: ${v.hours}`:'',v.contract?`${vT('Kontrak','Contract')}: ${v.contract}`:'',(v.benefits||[]).length?`\n${vT('Fasilitas','Benefits')}:\n`+v.benefits.map(b=>'• '+b).join('\n'):'',(v.requirements||[]).length?`\n${vT('Persyaratan','Requirements')}:\n`+v.requirements.map(b=>'• '+b).join('\n'):'',v.fee?`\n${vT('Biaya agency','Agency fee')}: ${v.fee}`:''].filter(x=>x!=='').join('\n').replace(/\n{3,}/g,'\n\n')}
/* review & edit form */
function vacForm(v,info){VAC.ed=v;const E=vE();const ta=a=>esc((a||[]).join('\n'));
 const cs=[...new Set([...VAC_C.map(c=>c[0]),v.country].filter(Boolean))].sort();
 $('vacFrm').innerHTML=`<div class="vdh"><div><h3>${v.id?vT('Edit lowongan','Edit vacancy'):vT('Cek hasil baca PDF','Check the PDF result')}</h3><p class="note" style="margin:4px 0 0">${info?esc(info)+' · ':''}${vT('Perbaiki kalau ada yang kurang pas, lalu simpan.','Fix anything that looks off, then save.')}</p>${v.source_id?`<p class="vnote" style="margin:8px 0 0">${vT('Lowongan ini dari Google Docs. Perubahan di sini akan tertimpa saat sinkron berikutnya, jadi sebaiknya ubah langsung di dokumennya.','This vacancy comes from Google Docs. Changes here are overwritten on the next sync, so edit the document instead.')}</p>`:''}</div></div>
 <div class="vform"><label>${vT('Perusahaan','Employer')}<input data-k="employer" maxlength="160" required value="${esc(v.employer||'')}"></label>
  <div class="f2"><label>${vT('Negara','Country')}<select data-k="country"><option value="">${vT('Pilih negara','Choose country')}</option>${cs.map(c=>`<option${c===v.country?' selected':''}>${esc(c)}</option>`).join('')}</select></label><label>${vT('Kota','City')}<input data-k="city" maxlength="80" value="${esc(v.city||'')}"></label><label>${vT('Sektor','Sector')}<select data-k="sector">${[...new Set([...VAC_CATS[vacCatOf(v)].sec,v.sector||'Lainnya'])].map(s=>`<option value="${s}"${s===(v.sector||'Lainnya')?' selected':''}>${esc(vSec(s))}</option>`).join('')}</select></label><label>${vT('Kategori','Category')}<select data-k="category">${Object.entries(VAC_CATS).map(([k,c])=>`<option value="${k}"${k===vacCatOf(v)?' selected':''}>${c.ic} ${c.n}</option>`).join('')}</select></label></div>
  <div><b style="font-size:14px">${vT('Posisi','Positions')}</b><div id="vacPos" style="display:grid;gap:8px;margin-top:8px">${(v.positions&&v.positions.length?v.positions:[{qty:1,title:'',salary:''}]).map(vacPosRow).join('')}</div><button type="button" class="btn ghost sm" data-vpadd style="margin-top:8px">+ ${vT('Tambah posisi','Add position')}</button></div>
  <div class="f2"><label>${vT('Gaji','Salary')}<input data-k="salary" maxlength="300" value="${esc(v.salary||'')}"></label><label>${vT('Kontrak','Contract')}<input data-k="contract" maxlength="200" value="${esc(v.contract||'')}"></label></div>
  <div class="f2"><label>${vT('Biaya agency','Agency fee')}<input data-k="fee" maxlength="300" value="${esc(v.fee||'')}"></label><label>Website<input data-k="website" maxlength="300" value="${esc(v.website||'')}"></label></div>
  <label>${vT('Jam kerja','Working hours')}<input data-k="hours" maxlength="600" value="${esc(v.hours||'')}"></label>
  <label>${vT('Persyaratan (satu per baris)','Requirements (one per line)')}<textarea data-k="requirements">${ta(v.requirements)}</textarea></label>
  <label>${vT('Fasilitas (satu per baris)','Benefits (one per line)')}<textarea data-k="benefits">${ta(v.benefits)}</textarea></label>
  <label>${vT('Tahap pembayaran (nama | jumlah | kapan)','Payment steps (name | amount | when)')}<textarea data-k="payments">${esc((v.payments||[]).map(p=>[p.label,p.amount,p.when].join(' | ')).join('\n'))}</textarea></label>
  <label>${vT('Dokumen (satu per baris)','Documents (one per line)')}<textarea data-k="docs">${ta(v.docs)}</textarea></label>
  <label>${vT('Catatan penting','Important notes')}<textarea data-k="notes" maxlength="3000">${esc(v.notes||'')}</textarea></label></div>
 <p class="note" id="vacEdMsg" style="margin:0"></p>
 <div class="vacts"><button type="submit" class="btn">${vT('Simpan lowongan','Save vacancy')}</button><button type="button" class="btn ghost" data-vcancel>${VAC.queue.length?vT('Lewati PDF ini','Skip this PDF'):vT('Batal','Cancel')}</button>${VAC.queue.length?`<span class="vqueue">${VAC.queue.length} ${vT('PDF lagi menunggu','more PDFs waiting')}</span>`:''}</div>`;
 const d=$('vacEd');if(!d.open)d.showModal();d.scrollTop=0}
const vacPosRow=p=>`<div class="vprow"><input data-k="qty" type="number" min="1" max="999" value="${+p.qty||1}" aria-label="${vT('Jumlah','Quantity')}"><input data-k="title" maxlength="160" placeholder="${vT('Nama posisi','Position')}" value="${esc(p.title||'')}" aria-label="${vT('Nama posisi','Position')}"><input data-k="salary" maxlength="160" placeholder="${vT('Gaji','Salary')}" value="${esc(p.salary||'')}" aria-label="${vT('Gaji','Salary')}"><button type="button" class="btn ghost sm" data-vpdel aria-label="${vT('Hapus posisi','Remove position')}">×</button></div>`;
async function vacNext(){const it=VAC.queue.shift();if(!it){VAC.ed=null;closeD($('vacEd'));return}vacForm(it.v,it.info)}
$('vacFile').addEventListener('change',async e=>{const files=[...e.target.files].filter(f=>/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name));e.target.value='';if(!files.length)return;if(!WS){toast(vT('Pilih workspace dulu','Pick a workspace first'));return}
 const msg=$('vacMsg');const items=[];for(const [i,f] of files.entries()){msg.textContent=vT('Membaca PDF','Reading PDF')+` ${i+1}/${files.length}: ${f.name}`;
  if(f.size>10485760){toast(f.name+': '+vT('lebih dari 10 MB, dilewati','over 10 MB, skipped'));continue}
  try{const lines=await vacLines(f);const v=vacParse(lines);v.active=true;v.category=VAC.cat;v.sector=vacSectorCat(v.employer+' '+(v.title||''),v.positions,VAC.cat);v._file=f;const ok=v.positions.length||v.country;items.push({v,info:f.name+(ok?'':' · '+vT('formatnya belum dikenali, isi manual ya','format not recognised, fill it in manually'))})}catch(err){console.warn(err);items.push({v:{employer:f.name.replace(/\.pdf$/i,''),positions:[],active:true,category:VAC.cat,_file:f},info:f.name+' · '+vT('PDF tidak bisa dibaca otomatis, isi manual ya','could not read the PDF, fill it in manually')})}}
 msg.textContent='';VAC.queue=items;vacNext()});
$('vacFrm').addEventListener('click',e=>{if(e.target.closest('[data-vpadd]')){$('vacPos').insertAdjacentHTML('beforeend',vacPosRow({qty:1}));return}const d=e.target.closest('[data-vpdel]');if(d){const rows=$('vacPos').children;if(rows.length>1)d.closest('.vprow').remove();else d.closest('.vprow').querySelectorAll('input').forEach(i=>i.value=i.dataset.k==='qty'?1:'');return}
 if(e.target.closest('[data-vcancel]'))vacNext()});
$('vacEd').addEventListener('cancel',e=>{e.preventDefault();VAC.queue=[];VAC.ed=null;closeD($('vacEd'))});
$('vacFrm').addEventListener('submit',async e=>{e.preventDefault();const f=$('vacFrm'),v=VAC.ed;if(!v||!WS)return;const g=k=>(f.querySelector(`[data-k="${k}"]`)||{}).value||'';const lines=k=>g(k).split('\n').map(s=>s.trim()).filter(Boolean);
 const positions=[...$('vacPos').children].map(r=>({qty:Math.max(1,Math.min(999,parseInt(r.querySelector('[data-k=qty]').value,10)||1)),title:r.querySelector('[data-k=title]').value.trim(),salary:r.querySelector('[data-k=salary]').value.trim()})).filter(p=>p.title).slice(0,40);
 const row={workspace_id:WS.id,category:g('category')==='manufacture'?'manufacture':'hospitality',employer:g('employer').trim().slice(0,160),country:g('country')||null,city:g('city').trim()||null,sector:g('sector')||'Lainnya',website:g('website').trim()||null,positions,salary:g('salary').trim()||null,contract:g('contract').trim()||null,fee:g('fee').trim()||null,fee_idr:vacFee(g('fee')),hours:g('hours').trim()||null,requirements:lines('requirements').slice(0,60),benefits:lines('benefits').slice(0,60),payments:lines('payments').slice(0,20).map(l=>{const [a,b,c]=l.split('|').map(s=>(s||'').trim());return {label:a,amount:b||'',when:c||''}}),docs:lines('docs').slice(0,40),notes:g('notes').trim()||null,updated_at:new Date().toISOString()};
 if(!row.employer){$('vacEdMsg').textContent=vT('Nama perusahaan wajib diisi.','Employer name is required.');return}
 const btn=f.querySelector('[type=submit]');btn.disabled=true;$('vacEdMsg').textContent=vT('Menyimpan…','Saving…');
 try{if(v._file){const id=crypto.randomUUID();const path=WS.id+'/'+id+'.pdf';const up=await sb.storage.from('vacancies').upload(path,v._file,{contentType:'application/pdf'});if(!up.error){row.pdf_path=path;row.pdf_name=v._file.name.slice(0,200)}}
  const res=v.id?await sb.from('vacancies').update(row).eq('id',v.id).select().single():await sb.from('vacancies').insert(row).select().single();
  if(res.error)throw res.error;const i=VAC.list.findIndex(x=>x.id===res.data.id);if(i>=0)VAC.list[i]=res.data;else VAC.list.unshift(res.data);toast(vT('Lowongan tersimpan','Vacancy saved'));btn.disabled=false;vacRender();if($('vacDlg').open&&v.id)vacShow(v.id);vacNext()}
 catch(err){console.warn(err);btn.disabled=false;$('vacEdMsg').textContent=vT('Gagal menyimpan. Coba lagi.','Could not save. Try again.')}});
$('vacList').addEventListener('click',e=>{const c=e.target.closest('[data-vid]');if(c)vacShow(c.dataset.vid)});
$('vacCat').addEventListener('click',e=>{const b=e.target.closest('[data-vcat]');if(!b||b.dataset.vcat===VAC.cat)return;VAC.cat=b.dataset.vcat;VAC.c='';VAC.arc=false;try{localStorage.setItem('tt-vcat',VAC.cat)}catch(x){}vacRender()});
$('vacChips').addEventListener('click',e=>{const b=e.target.closest('[data-vc]');if(b){VAC.c=b.dataset.vc;vacRender()}});
$('vacArc').addEventListener('click',e=>{const b=e.target.closest('[data-varc]');if(b){VAC.arc=b.dataset.varc==='1';VAC.c='';vacRender()}});
$('vacQ').addEventListener('input',e=>{VAC.q=e.target.value;vacRender()});
$('vacDlg').addEventListener('click',async e=>{const d=$('vacDlg');if(e.target===d||e.target.closest('[data-vx]')){closeD(d);return}
 let b;if((b=e.target.closest('[data-vcopy]'))){const v=VAC.list.find(x=>x.id===b.dataset.vcopy);try{await navigator.clipboard.writeText(vacText(v));toast(vT('Ringkasan tersalin, tinggal tempel','Summary copied, ready to paste'))}catch(err){toast(vT('Gagal menyalin','Could not copy'))}return}
 if((b=e.target.closest('[data-vedit]'))){const v=VAC.list.find(x=>x.id===b.dataset.vedit);VAC.queue=[];vacForm({...v});return}
 if((b=e.target.closest('[data-vpdf]'))){const v=VAC.list.find(x=>x.id===b.dataset.vpdf);const w=window.open('','_blank');const {data,error}=await sb.storage.from('vacancies').createSignedUrl(v.pdf_path,600);if(error||!data){if(w)w.close();toast(vT('PDF tidak bisa dibuka','Could not open the PDF'));return}if(w)w.location=data.signedUrl;else location.href=data.signedUrl;return}
 if((b=e.target.closest('[data-vact]'))){const v=VAC.list.find(x=>x.id===b.dataset.vact);const {data,error}=await sb.from('vacancies').update({active:!v.active,updated_at:new Date().toISOString()}).eq('id',v.id).select().single();if(error){toast(vT('Gagal mengubah status','Could not change status'));return}Object.assign(v,data);toast(v.active?vT('Lowongan aktif lagi','Vacancy reactivated'):vT('Lowongan diarsipkan','Vacancy archived'));vacRender();vacShow(v.id);return}
 if((b=e.target.closest('[data-vdel]'))){const v=VAC.list.find(x=>x.id===b.dataset.vdel);if(!confirm(vT('Hapus lowongan "'+v.employer+'" dan PDF-nya? Tidak bisa dibatalkan.','Delete "'+v.employer+'" and its PDF? This cannot be undone.')))return;const {error}=await sb.from('vacancies').delete().eq('id',v.id);if(error){toast(vT('Gagal menghapus','Could not delete'));return}if(v.pdf_path)sb.storage.from('vacancies').remove([v.pdf_path]).catch(()=>{});VAC.list=VAC.list.filter(x=>x.id!==v.id);closeD(d);vacRender();toast(vT('Lowongan dihapus','Vacancy deleted'))}});

/* Google Sheets: setiap baris = satu posisi, dikelompokkan per negara + perusahaan */
let XLSXLIB=null;
function vacXlsxLib(){if(XLSXLIB)return XLSXLIB;XLSXLIB=new Promise((res,rej)=>{if(window.XLSX)return res(window.XLSX);const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';s.onload=()=>window.XLSX?res(window.XLSX):rej(new Error('xlsx'));s.onerror=()=>{XLSXLIB=null;rej(new Error('xlsx'))};document.head.appendChild(s)});return XLSXLIB}
async function vacSheetTabs(buf){const X=await vacXlsxLib();const wb=X.read(new Uint8Array(buf),{type:'array',cellStyles:true});const meta=(wb.Workbook&&wb.Workbook.Sheets)||[];
 /* Baris dan tab yang di-hide di Google Sheets tidak ikut disinkron. */
 return wb.SheetNames.map((n,i)=>{const ws=wb.Sheets[n];if(meta[i]&&meta[i].Hidden)return null;if(!ws||!ws['!ref'])return {name:n,rows:[]};const r0=X.utils.decode_range(ws['!ref']).s.r;const hid=ws['!rows']||[];
  const rows=X.utils.sheet_to_json(ws,{header:1,defval:'',raw:false,blankrows:true}).filter((r,j)=>!(hid[r0+j]&&hid[r0+j].hidden)&&r.some(c=>String(c==null?'':c).trim()));return {name:n,rows}}).filter(Boolean)}
const VAC_COLS=[['country',/^(country|negara|destination|tujuan|lokasi negara)\b/i],['employer',/(company|employer|perusahaan|client|klien|nama (usaha|hotel|restoran)|^hotel$|^restaurant$|^user$|sponsor)/i],['position',/(position|posisi|job|jabatan|role|lowongan|vacanc)/i],['qty',/^(qty|quantity|jumlah|kuota|quota|pax|needed|slot|total|kebutuhan|demand)\b/i],['salary',/(salary|gaji|wage|upah)/i],['fee',/(fee|biaya|cost|harga)/i],['city',/^(city|kota|location|lokasi|area|region)\b/i],['contract',/(contract|kontrak|duration|durasi)/i],['req',/(requirement|syarat|kualifikasi|qualification|kriteria)/i],['ben',/(benefit|fasilitas|facilit|offer|tunjangan)/i],['status',/^(status|ket(erangan)? status|availability)\b/i],['notes',/(note|catatan|remark|keterangan)/i],['gender',/^(gender|jenis kelamin|sex)\b/i],['age',/^(age|usia|umur)\b/i],['hours',/(working hours|jam kerja)/i],['deploy',/(deploy|keberangkatan|start date|mulai)/i]];
const vacNum=s=>parseFloat(String(s||'').replace(/[.,](?=\d{3}\b)/g,'').replace(',','.'))||0;
const vacCurOf=s=>{s=String(s||'').toLowerCase();return /^(€|eur)/.test(s)?'€':/^(usd|\$)/.test(s)?'USD':/^(pln|zlot|zł)/.test(s)?'PLN':/^bam/.test(s)?'BAM':s.toUpperCase()};
/* Gaji dari teks bebas seperti "Basic Salary:\n1,135 BAM (520 Euro) Net\n…Food allowance (92 EUR)". Ambil baris gaji pokok, utamakan Euro, abaikan tunjangan. */
function vacSalPick(t){const L=String(t||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(!L.length)return '';
 let i=L.findIndex(x=>/(salary|gaji|wage|upah)/i.test(x)&&!/allowance|tunjangan|naik gaji/i.test(x));if(i<0)i=0;
 const CR='(€|euro?s?|usd|\\$|sar|pln|zlot[iy]|zł|aed|bam)';const re=new RegExp(CR+'\\s*(\\d[\\d.,]*)(?:\\s*[-–]\\s*(\\d[\\d.,]*))?|(\\d[\\d.,]*)(?:\\s*[-–]\\s*(\\d[\\d.,]*))?\\s*'+CR+'(?![a-z])','gi');
 for(let j=i;j<Math.min(L.length,i+3);j++){const x=L[j];if(j>i&&/^(benefits?|fasilitas|kontrak|contract|probation|working)/i.test(x))break;if(/allowance|tunjangan/i.test(x))continue;
  const ms=[...x.matchAll(re)].map(m=>({cur:vacCurOf(m[1]||m[6]),a:vacNum(m[2]||m[4]),b:vacNum(m[3]||m[5])})).filter(m=>m.a>=50);if(!ms.length)continue;
  const p=ms.find(m=>m.cur==='€')||ms[0];const f=n=>Math.round(n).toLocaleString('en-US');const pre=p.cur==='€'?'€':p.cur+' ';
  const tx=L.slice(i,j+1).join(' ');const other=ms.find(m=>m!==p);
  return pre+f(p.a)+(p.b>p.a?'–'+f(p.b):/start(ing)? from|mulai/i.test(tx)?'+':'')+(/gross|bruto/i.test(tx)?' gross':/\bnett?\b/i.test(tx)?' net':'')+(other?` (${other.cur==='€'?'€':other.cur+' '}${f(other.a)})`:'')}
 return ''}
/* Kontrak, masa percobaan, jam kerja, dan fasilitas dari kolom gabungan "Benefit & Salary". */
function vacBenSplit(t){let contract='',hours='',prob='',inBen=false;const ben=[],misc=[];const salLine=/(salary|gaji|wage|upah)\b/i;
 for(let x of String(t||'').split(/\r?\n/)){x=x.trim();if(!x)continue;let m;
  if(/^(benefits?|fasilitas)\s*:?\s*$/i.test(x)){inBen=true;continue}
  if((m=/^(benefits?|fasilitas)\s*:\s*(.+)$/i.exec(x))){inBen=true;x=m[2].trim()}
  if((m=/^(kontrak|contract)\s*[:=]?\s*(.*)$/i.exec(x))){if(m[2].trim())contract=m[2].trim();continue}
  if((m=/^probation\s*[:=]?\s*(.*)$/i.exec(x))){prob=m[1].trim();continue}
  if((m=/^(working\s*days?\s*\/?\s*hours?|working hours|jam kerja)\s*[:=]?\s*(.*)$/i.exec(x))){hours=m[2].trim();if(/^\d+$/.test(hours))hours+=' h/week';continue}
  if(!inBen){if(salLine.test(x)&&!/naik gaji/i.test(x))continue;if(/\d/.test(x)&&/(€|euro?|usd|sar|pln|zlot|bam)\b/i.test(x)){if(x.replace(/\b(euro?s?|eur|usd|sar|pln|zlot[iy]|bam|nett?|gross|month|bulan|per|start(ing)?|from|mulai)\b/gi,'').split(/\s+/).filter(w=>/[a-z]{2}/i.test(w)).length>=3)misc.push(x);continue}}
  x=x.replace(/^[-*•●▪]+\s*|^\d{1,2}[.)]\s+/,'').trim();if(x&&!ben.includes(x))ben.push(x)}
 if(prob)contract=(contract?contract+' · ':'')+'Probation '+prob;return {contract,hours,ben,misc}}
/* Kolom biaya: baris pertama = total, sisanya tahapan pembayaran (opsi 1). Opsi 2 masuk catatan. */
function vacSheetFee(t){const L=String(t||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);const head=L[0]||'';
 let m=/([\d][\d.,]*)\s*(juta|jt)\b/i.exec(head),idr=null;if(m)idr=Math.round(vacNum(m[1].replace(/\.(?=\d{3}\b)/g,''))*1e6);
 else if((m=/(?:Rp\.?|IDR|cost|biaya)\s*[:=]?\s*(?:Rp\.?\s*)?(\d[\d.,]*)/i.exec(head)||/^(\d[\d.,]{5,})/.exec(head))){const n=parseInt(m[1].replace(/[.,]/g,''),10);idr=n>=100000?n:null}
 const pay=[],alt=[];let opt2=false;
 for(const x0 of L.slice(1)){const x=x0.replace(/^[-*•]+\s*/,'');if(opt2){alt.push(x0);continue}
  if(/^(b\.\s*)?(opsi|option)\s*2\b/i.test(x)){opt2=true;alt.push(x0);continue}
  if(/^(a\.\s*)?(opsi|option)\s*1\b|^terdapat\s+\d|^detail/i.test(x))continue;
  const mm=/^([^:]{3,70}?)\s*:\s*(.+)$/.exec(x);if(!mm){if(pay.length)pay[pay.length-1].when=(pay[pay.length-1].when+' '+x).trim().slice(0,160);continue}
  const am=/^((?:Rp\.?\s*)?\d[\d.,]*\s*(?:rb|ribu|juta|jt|euro?|eur)?(?:\s*cash)?)\s*(.*)$/i.exec(mm[2].trim());
  pay.push({label:mm[1].trim().slice(0,80),amount:(am?am[1]:mm[2]).trim().slice(0,60),when:(am?am[2]:'').replace(/^[,(\s]+|[)\s]+$/g,'').trim().slice(0,160)})}
 return {head:head.replace(/(\s+(dengan|tersedia|with)\b|,\s).*$/i,'').trim()||head,idr,pay:pay.slice(0,12),alt:alt.join('\n')}}
const vacTitle=s=>s.split(/\r?\n/).map(x=>x.replace(/^[-*•]+\s*/,'').trim()).filter(Boolean).join(' / ').replace(/\s*\((on hold|closed)\)\s*/ig,' ').replace(/\s+/g,' ').replace(/\s*\/\s*$/,'').trim();
function vacParseSheet(tab,cat){const rows=tab.rows.map(r=>r.map(c=>String(c==null?'':c).trim()));let hi=-1,map=null;
 for(let i=0;i<Math.min(rows.length,12);i++){const m={};rows[i].forEach((h,j)=>{if(!h||h.length>60)return;const c=VAC_COLS.find(([k,re])=>re.test(h)&&m[k]==null);if(c)m[c[0]]=j});if(m.position!=null&&Object.keys(m).length>=2){hi=i;map=m;break}}
 if(hi<0)return [];const g=(r,k)=>map[k]!=null?(r[map[k]]||'').trim():'';const lines=t=>String(t||'').split(/\r?\n|•|·(?=\s)/).map(x=>x.replace(/^[-–*●▪\d.)\s]+(?=\D)/,'').trim()).filter(Boolean);
 const perRow=map.employer==null;const sheetCountry=vacCountry(tab.name);let lastC=sheetCountry||'',lastE='',lastCity='';const groups=new Map();const sheetNotes=[];let nIdx=0;
 for(const r of rows.slice(hi+1)){if(!r.some(Boolean))continue;const pos=vacTitle(g(r,'position'));let c=g(r,'country').replace(/\s+/g,' ').trim(),e=g(r,'employer'),city=g(r,'city');
  if(!pos){const t=r.filter(Boolean).join(' ').trim();if(/^notes?\s*:?$/i.test(t))continue;if(t&&!vacCountry(t)&&t.length>12){if(!sheetNotes.includes(t))sheetNotes.push(t)}else if(c)lastC=c;continue}
  if(c)lastC=c;else c=lastC;if(e){lastE=e;lastCity=city||''}else{e=lastE;if(!city)city=lastCity}
  const st=g(r,'status').replace(/\s+/g,' ').trim();if(/(closed|filled|full|penuh|tutup|cancel|batal|done|selesai|hold)/i.test(st)||/\(\s*(on hold|closed)\s*\)/i.test(g(r,'position')))continue;
  const country=vacCountry(c)||(c?c.replace(/[^\p{L}\s&-]/gu,' ').replace(/\s+/g,' ').trim().toLowerCase().replace(/\b\p{L}/gu,x=>x.toUpperCase()):'');
  const emp=perRow?pos.slice(0,90):e||tab.name;const key=perRow?'r'+(nIdx++):(country+'|'+emp+'|'+city).toLowerCase();let v=groups.get(key);
  if(!v){v={employer:emp.slice(0,160),country,city,positions:[],requirements:[],benefits:[],payments:[],docs:[],hours:'',contract:'',salary:'',fee:'',notes:'',website:'',title:emp};groups.set(key,v)}
  const salTx=[g(r,'salary'),map.ben!=null&&map.ben!==map.salary?g(r,'ben'):''].filter(Boolean).join('\n');const sal=vacSalPick(salTx)||g(r,'salary').split(/\r?\n/)[0].slice(0,80);
  const qs=(g(r,'qty').match(/\d+/g)||[]).map(Number).filter(n=>n>0&&n<=300);const qn=qs.reduce((a,b)=>a+b,0);
  v.positions.push({qty:qn>0&&qn<=600?qn:1,title:pos.slice(0,140),salary:sal.slice(0,160)});
  const add=(arr,t)=>(Array.isArray(t)?t:lines(t)).forEach(x=>{if(x&&!arr.includes(x))arr.push(x)});
  const gd=g(r,'gender').replace(/\s+/g,' ').trim(),ag=g(r,'age');if(gd)add(v.requirements,['Gender: '+gd]);if(ag)add(v.requirements,[(LANG==='en'?'Age: ':'Usia: ')+ag]);
  add(v.requirements,g(r,'req'));
  const bs=vacBenSplit(salTx);add(v.benefits,bs.ben);if(!v.contract)v.contract=g(r,'contract')||bs.contract;if(!v.hours)v.hours=g(r,'hours')||bs.hours;if(!v.salary)v.salary=sal;
  const fr=g(r,'fee');if(fr&&!v.fee){const F=vacSheetFee(fr);v.fee=F.head;v.fee_idr=F.idr;v.payments=F.pay;if(F.alt)bs.misc.push(F.alt)}
  const urg=/urgent/i.test(st);const nt=[urg?'URGENT':st?'Status: '+st.toLowerCase().replace(/^\p{L}/u,x=>x.toUpperCase()):'',...bs.misc,g(r,'notes'),g(r,'deploy')?(LANG==='en'?'Deployment: ':'Keberangkatan: ')+g(r,'deploy'):''].filter(Boolean);
  for(const x of nt)if(!v.notes.includes(x))v.notes=(v.notes?v.notes+'\n':'')+x}
 return [...groups.values()].map(v=>{if(sheetNotes.length)v.notes=(v.notes?v.notes+'\n\n':'')+sheetNotes.join('\n');if(v.fee_idr==null)v.fee_idr=vacFee(v.fee);v.category=cat;v.sector=vacSectorCat(v.employer,v.positions,cat);return v})}

/* Sinkron Google Docs */
const vacDocId=u=>{const m=/\/document\/d\/([A-Za-z0-9_-]{20,80})/.exec(u||'');return m?m[1]:(/^[A-Za-z0-9_-]{20,80}$/.test((u||'').trim())?u.trim():'')};
const vacSrcOf=u=>{const s=/\/spreadsheets\/d\/([A-Za-z0-9_-]{20,80})/.exec(u||'');if(s)return {id:s[1],kind:'sheet'};const d=vacDocId(u);return d?{id:d,kind:'doc'}:null};
const vacNrm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const vacHash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)+':'+s.length};
async function vacDocFetch(doc,fmt,kind){const {data:{session}}=await sb.auth.getSession();if(!session)throw {error:'unauthorized'};let r;
 try{r=await fetch(CFG.SUPABASE_URL.replace(/\/$/,'')+'/functions/v1/vacancy-doc',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token,apikey:CFG.SUPABASE_ANON_KEY},body:JSON.stringify({doc,format:fmt,kind:kind||'doc'})})}catch(e){throw {error:'server_unreachable'}}
 if(!r.ok){const j=await r.json().catch(()=>({}));throw {error:j.error||'http',status:r.status}}return fmt==='md'?await r.text():await r.arrayBuffer()}
const vacSrcErr=e=>{const k=e&&e.error;return k==='not_public'?vT('Dokumen belum bisa dibaca. Di Google Docs klik Bagikan → Akses umum → "Siapa saja yang memiliki link" (Viewer).','The document cannot be read yet. In Google Docs click Share → General access → "Anyone with the link" (Viewer).'):k==='not_found'?vT('Dokumen tidak ditemukan. Cek lagi link-nya.','Document not found. Check the link.'):k==='server_unreachable'||e&&e.status===404&&!k?vT('Server sinkron belum terpasang atau tidak terjangkau.','The sync server is not reachable.'):vT('Sinkron gagal. Coba lagi sebentar lagi.','Sync failed. Try again shortly.')};
async function vacSync(force,quiet,src){src=src||vacCur();if(!src||VAC.syncing||!WS)return;VAC.syncing=src.id;vacSrcRender();
 try{let groups=[],md='',sheetVacs=null;if(src.kind==='sheet'){const buf=await vacDocFetch(src.doc_id,'xlsx','sheet');const tabs0=await vacSheetTabs(buf);const tn=new Set(tabs0.map(t=>t.name.trim().toLowerCase()));const tabs=tabs0.filter(t=>{const m=/^(copy of|salinan(?: dari)?)\s+(.+)$/i.exec(t.name.trim());return !(m&&tn.has(m[2].toLowerCase()))});sheetVacs=[];const sigs=new Set();for(const t of tabs){const vs=vacParseSheet(t,src.category||'hospitality');const sig=vs.map(v=>v.country+'|'+v.positions.map(p=>p.title).join(',')).sort().join(';');if(!vs.length||sigs.has(sig))continue;sigs.add(sig);sheetVacs.push(...vs)}groups=tabs}else{const [pdf,m]=await Promise.all([vacDocFetch(src.doc_id,'pdf'),vacDocFetch(src.doc_id,'md').catch(()=>'')]);md=m;
  const lines=await vacLinesBuf(pdf,150);groups=vacSplitDoc(lines)}
  const struck=[...String(md).matchAll(/~~([\s\S]*?)~~/g)].map(m=>vacNrm(m[1].replace(/\\(.)/g,'$1')));
  const seen={};const parsed=[];
  if(sheetVacs)for(const v of sheetVacs){if(!v.positions.length)continue;const k0=vacNrm((v.country||'')+' '+v.employer+' '+(v.city||'')).slice(0,240);seen[k0]=(seen[k0]||0)+1;v.key=k0+'#'+seen[k0];parsed.push(v)}
  else for(const g of groups){if(g.some(l=>/^country\s*(\/|&)?\s*fee\b/i.test(l))||/^(pt\.?\s*)?tenriawaru/i.test(g[0]||''))continue;let v;try{v=vacParse(g)}catch(e){continue}if(!v.positions.length||/^(dokumen|documents?)\b/i.test(v.title||v.employer))continue;v.category=src.category||'hospitality';v.sector=vacSectorCat(v.employer+' '+(v.title||''),v.positions,v.category);
   v.positions=v.positions.filter(p=>{const t=vacNrm(p.title);return !struck.some(s=>s.includes(t)&&s.includes(String(p.qty)))});if(!v.positions.length)continue;
   const k0=vacNrm((v.country||'')+' '+v.employer).slice(0,240);seen[k0]=(seen[k0]||0)+1;v.key=k0+'#'+seen[k0];parsed.push(v)}
  const hash=vacHash(JSON.stringify(parsed.map(({key,title,...r})=>[key,r])));
  let added=0,updated=0,archived=0;
  if(force||hash!==src.last_hash){if(!groups.length||(sheetVacs&&!parsed.length))throw {error:sheetVacs?'sheet_cols':'empty'};
   if(!VAC.srcs.some(x=>x.id===src.id))throw {error:'gone'};const mine=VAC.list.filter(v=>v.source_id===src.id);const byKey=new Map(mine.map(v=>[v.source_key,v]));const ins=[];
   const F=['category','employer','country','city','sector','website','positions','hours','requirements','benefits','contract','salary','fee','fee_idr','payments','docs','notes'];
   for(const v of parsed){const row={};F.forEach(f=>{let x=v[f];if(typeof x==='string'){x=x.trim()||null}row[f]=x});row.employer=String(row.employer||'Tanpa nama').slice(0,160);['country','city','sector'].forEach(f=>{if(row[f])row[f]=String(row[f]).slice(0,f==='city'?80:f==='sector'?40:60)});
    row.positions=row.positions.slice(0,40);row.requirements=(row.requirements||[]).slice(0,60);row.benefits=(row.benefits||[]).slice(0,60);row.payments=(row.payments||[]).slice(0,20);row.docs=(row.docs||[]).slice(0,40);
    ['hours','contract','salary','fee','website'].forEach(f=>{if(row[f])row[f]=String(row[f]).slice(0,f==='hours'?600:300)});if(row.notes)row.notes=row.notes.slice(0,3000);
    const ex=byKey.get(v.key);if(ex){byKey.delete(v.key);const changed=!ex.active||F.some(f=>JSON.stringify(ex[f]??null)!==JSON.stringify(row[f]??null));if(changed){const {data,error}=await sb.from('vacancies').update({...row,active:true,updated_at:new Date().toISOString()}).eq('id',ex.id).select().single();if(!error&&data){Object.assign(ex,data);updated++}}}
    else ins.push({...row,workspace_id:WS.id,source_id:src.id,source_key:v.key,active:true})}
   if(ins.length){const {data,error}=await sb.from('vacancies').insert(ins).select();if(error)throw error;VAC.list.unshift(...(data||[]));added=(data||[]).length}
   for(const ex of byKey.values())if(ex.active){const {error}=await sb.from('vacancies').update({active:false,updated_at:new Date().toISOString()}).eq('id',ex.id);if(!error){ex.active=false;archived++}}}
  const upd={last_synced_at:new Date().toISOString(),last_hash:hash,last_count:parsed.length,last_status:'ok'};await sb.from('vacancy_sources').update(upd).eq('id',src.id);Object.assign(src,upd);
  if(!quiet)toast(added||updated||archived?vT(`Sinkron selesai: ${added} baru, ${updated} diperbarui, ${archived} diarsipkan`,`Synced: ${added} new, ${updated} updated, ${archived} archived`):vT('Sinkron selesai, tidak ada perubahan','Synced, nothing changed'))}
 catch(e){if(e&&e.error==='gone'){VAC.syncing=false;vacRender();return}console.warn(e);const msg=e&&e.error==='empty'?vT('Isi dokumen kosong atau tidak terbaca.','The document looks empty or unreadable.'):e&&e.error==='sheet_cols'?vT('Kolom sheet belum dikenali. Pastikan ada judul kolom seperti Negara, Perusahaan, Posisi, Jumlah, Gaji.','Sheet columns were not recognised. Make sure there are headers like Country, Company, Position, Quantity, Salary.'):e&&e.message==='xlsx'?vT('Pembaca Excel gagal dimuat. Coba lagi.','The spreadsheet reader failed to load. Try again.'):vacSrcErr(e);src.last_status=msg;sb.from('vacancy_sources').update({last_status:msg.slice(0,300)}).eq('id',src.id).then(()=>{},()=>{});if(!quiet)toast(msg)}
 VAC.syncing=false;vacRender()}
function vacSrcRender(){const box=$('vacSrc');if(!box)return;const s=vacCur();const syncing=VAC.syncing&&s&&VAC.syncing===s.id;
 if(!s){box.innerHTML=`<div class="vsrcin"><div><b>${vT('Sinkron otomatis dari Google Docs atau Sheets','Auto-sync from Google Docs or Sheets')} · ${VAC_CATS[VAC.cat].n}</b><span class="note">${vT('Tempel link Google Docs (setiap tab jadi satu lowongan) atau Google Sheets (setiap baris jadi satu posisi). Ter-update sendiri saat isinya diubah.','Paste a Google Docs link (every tab becomes a vacancy) or a Google Sheets link (every row becomes a position). It updates when the file changes.')}</span></div><form id="vacSrcF" class="vsrcf"><input id="vacSrcU" type="url" required placeholder="https://docs.google.com/document/… atau /spreadsheets/…" aria-label="${vT('Link Google Docs','Google Docs link')}"><button class="btn" type="submit">${vT('Sambungkan','Connect')}</button></form></div>`;return}
 const t=s.last_synced_at?new Date(s.last_synced_at).toLocaleString(LOC(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';const err=s.last_status&&s.last_status!=='ok';
 box.innerHTML=`<div class="vsrcon${err?' err':''}"><span class="vdoc" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span><div class="vsrct"><b>${s.kind==='sheet'?vT('Tersambung ke Google Sheets','Connected to Google Sheets'):vT('Tersambung ke Google Docs','Connected to Google Docs')}</b><span class="note">${syncing?vT('Sedang sinkron…','Syncing…'):t?vT('Terakhir sinkron ','Last synced ')+esc(t)+(s.last_count!=null?' · '+s.last_count+' '+vT('lowongan terbaca','vacancies read'):''):vT('Belum pernah sinkron','Never synced')}</span>${err?`<span class="verr">${esc(s.last_status)}</span>`:''}</div>
  <div class="vacts"><button type="button" class="btn sm" data-vsync ${syncing?'disabled':''}>${syncing?vT('Menyinkron…','Syncing…'):vT('Sinkron sekarang','Sync now')}</button><a class="btn ghost sm" href="${esc(s.url)}" target="_blank" rel="noopener">${vT('Buka dokumen','Open document')}</a><button type="button" class="btn ghost sm" data-vsoff>${vT('Putuskan','Disconnect')}</button></div></div>`}
$('vacSrc').addEventListener('submit',async e=>{if(e.target.id!=='vacSrcF')return;e.preventDefault();const u=$('vacSrcU').value.trim();const so=vacSrcOf(u);if(!so){toast(vT('Itu bukan link Google Docs atau Google Sheets.','That is not a Google Docs or Google Sheets link.'));return}
 const {data,error}=await sb.from('vacancy_sources').insert({workspace_id:WS.id,doc_id:so.id,url:u.slice(0,500),category:VAC.cat,kind:so.kind}).select().single();if(error){toast(vT('Gagal menyambungkan dokumen.','Could not connect the document.'));return}VAC.srcs.push(data);vacSrcRender();vacSync(true,false,data)});
$('vacSrc').addEventListener('click',async e=>{if(e.target.closest('[data-vsync]')){vacSync(true,false,vacCur());return}
 if(e.target.closest('[data-vsoff]')){const cs=vacCur();const n=VAC.list.filter(v=>v.source_id===cs.id).length;if(!confirm(n?vT(`Putuskan link ini? ${n} lowongan dari link ini juga ikut dihapus dari te.threal (aktif dan arsip). File Google-nya tidak berubah.`,`Disconnect this link? ${n} vacancies from it will also be deleted from te.threal (active and archived). The Google file is not changed.`):vT('Putuskan link ini?','Disconnect this link?')))return;
  const d1=await sb.from('vacancies').delete().eq('source_id',cs.id);if(d1.error){toast(vT('Gagal menghapus lowongan dari link ini','Could not delete the vacancies from this link'));return}
  const {error}=await sb.from('vacancy_sources').delete().eq('id',cs.id);if(error){toast(vT('Gagal memutuskan','Could not disconnect'));return}VAC.list=VAC.list.filter(v=>v.source_id!==cs.id);VAC.srcs=VAC.srcs.filter(s=>s.id!==cs.id);vacRender();toast(vT(`Link diputus, ${n} lowongan dihapus`,`Disconnected, ${n} vacancies deleted`))}});
setInterval(async()=>{if(typeof view!=='undefined'&&view==='lowongan'&&!document.hidden)for(const s of VAC.srcs)await vacSync(false,true,s)},30*60e3);

/* Maintenance mode: admin can lock the app now or on a schedule; users see a countdown. */
let MT=null,MT_PREV=false,MT_SKIP=false,MT_T=null,MT_DG={},MT_LAST='';
const mtAdmin=()=>!!(profile&&profile.is_admin);
function mtState(){if(!MT||!MT.is_on)return 'off';const n=Date.now(),s=MT.starts_at?Date.parse(MT.starts_at):0,e=MT.ends_at?Date.parse(MT.ends_at):Infinity;if(n>=e)return 'off';return n<s?'soon':'on'}
const mtWhen=t=>new Date(t).toLocaleString(LOC(),{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
const mtLeft=ms=>{const E=LANG==='en';ms=Math.max(0,ms);const d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60;return d?(E?d+'d '+h+'h':d+' hari '+h+' jam'):h?(E?h+'h '+m+'m':h+' jam '+m+' menit'):(E?Math.max(1,m)+' min':Math.max(1,m)+' menit')};
async function mtLoad(){if(!sb)return;try{const {data,error}=await sb.from('app_maintenance').select('*').eq('id',1).maybeSingle();if(!error&&data&&!MT_PREV){MT=data;mtRender();if(typeof view!=='undefined'&&view==='pengguna'&&!mtAdmDirty)mtAdmRender()}}catch(e){}}
function mtDigits(el,key,val){let b=MT_DG[key];if(!b||!el.contains(b.el)){b=MT_DG[key]={el:null,v:''}}
 if(!b.el){b.el=el}
 const str=String(val).padStart(2,'0');const cells=el.querySelectorAll('.dg');if(cells.length!==str.length){el.innerHTML=[...str].map(c=>`<span class="dg"><span>${c}</span></span>`).join('');b.v=str;return}
 [...str].forEach((c,i)=>{if(b.v[i]===c)return;const cell=cells[i];const old=cell.querySelector('span:not(.out)');if(old){old.className='out';setTimeout(()=>old.remove(),520)}const n=document.createElement('span');n.className='in';n.textContent=c;cell.appendChild(n)});b.v=str}
function mtRender(){const st=mtState(),E=LANG==='en',adm=mtAdmin();
 const landing=!gated&&!document.body.classList.contains('inapp')&&$('landing')&&!$('landing').hidden;
 const show=MT_PREV||(st==='on'&&!adm&&!landing&&(gated||!MT_SKIP));
 const ov=$('mtOv');const was=!ov.hidden;ov.hidden=!show;document.body.classList.toggle('mtlock',show);
 if(show){const sig=[MT.message,MT.ends_at,LANG,gated].join('|');if(!was||sig!==MT_LAST){MT_LAST=sig;MT_DG={};
   $('mtH').textContent=E?'We are upgrading te.threal':'te.threal lagi di-upgrade';
   $('mtMsg').textContent=(MT.message||'').trim()||(E?'We are making things faster and better. Your data is safe, hang tight.':'Kami sedang merapikan dan mempercepat aplikasi. Data kamu aman, tunggu sebentar ya.');
   $('mtCd').innerHTML=MT.ends_at?`<div class="mtcd" role="timer" aria-live="off">${[['d',E?'Days':'Hari'],['h',E?'Hours':'Jam'],['m',E?'Minutes':'Menit'],['s',E?'Seconds':'Detik']].map((u,i)=>`${i?'<span class="mtsep" data-u="'+u[0]+'s">:</span>':''}<div class="mtu" data-u="${u[0]}"><div class="mtd" id="mtD${u[0]}"></div><small>${u[1]}</small></div>`).join('')}</div><div class="mtbar2"><i id="mtProg"></i></div><p class="mtwhen">${E?'Back around':'Kembali sekitar'} ${esc(mtWhen(MT.ends_at))}</p>`:`<div class="mtwait" aria-hidden="true"><i></i><i></i><i></i></div><p class="mtwhen">${E?'We will be back as soon as possible.':'Kami kembali secepatnya.'}</p>`;
   $('mtLinks').innerHTML=MT_PREV?'':gated?`<button type="button" data-mt="out">${E?'Sign out':'Keluar'}</button>`:`<button type="button" data-mt="adm">${E?'Admin sign in':'Masuk sebagai admin'}</button>`}
  mtTick()}
 const bar=$('mtBar');if(bar){let h='';
  if(gated&&st==='on'&&adm)h=`<span class="mtdt"></span><span>${E?'Maintenance is on. Other users see the maintenance screen':'Mode maintenance aktif. Pengguna lain melihat layar maintenance'}${MT.ends_at?(E?' until ':' sampai ')+esc(mtWhen(MT.ends_at)):''}.</span><a href="#pengguna" class="lnk">${E?'Manage':'Atur'}</a>`;
  else if(gated&&st==='soon'){const s=Date.parse(MT.starts_at);if(adm||s-Date.now()<864e5*2)h=`<span class="mtdt"></span><span>${E?'Scheduled maintenance':'Maintenance terjadwal'} ${esc(mtWhen(MT.starts_at))} (${E?'in':'dalam'} ${mtLeft(s-Date.now())}). ${E?'Save your work before then.':'Simpan pekerjaanmu sebelum itu.'}</span>${adm?`<a href="#pengguna" class="lnk">${E?'Manage':'Atur'}</a>`:''}`}
  bar.hidden=!h;bar.className='mtbar'+(st==='on'?' on':'');if(bar.dataset.h!==h){bar.innerHTML=h;bar.dataset.h=h}}
 clearTimeout(MT_T);if(st!=='off'||show)MT_T=setTimeout(()=>{if(show)mtTick();mtRender()},show?1000:30000)}
function mtTick(){if(!MT||!MT.ends_at)return;const e=Date.parse(MT.ends_at),left=Math.max(0,e-Date.now());const sec=Math.floor(left/1000);
 const d=Math.floor(sec/86400),h=Math.floor(sec/3600)%24,m=Math.floor(sec/60)%60,s=sec%60;
 const dEl=$('mtDd');if(!dEl)return;const dU=dEl.closest('.mtu'),dS=$('mtCd').querySelector('[data-u="hs"]');dU.hidden=!d;if(dS)dS.hidden=!d;
 if(d)mtDigits(dEl,'d',d);mtDigits($('mtDh'),'h',h);mtDigits($('mtDm'),'m',m);mtDigits($('mtDs'),'s',s);
 const st=MT.starts_at?Date.parse(MT.starts_at):Date.parse(MT.updated_at);const tot=Math.max(1,e-st);const pr=$('mtProg');if(pr)pr.style.width=Math.min(100,Math.max(2,(1-left/tot)*100)).toFixed(2)+'%';
 if(left<=0&&!mtTick.busy){mtTick.busy=true;$('mtCd').innerHTML=`<div class="mtdone">${LANG==='en'?'Done! Opening te.threal…':'Selesai! Membuka te.threal…'}</div>`;setTimeout(async()=>{await mtLoad();mtTick.busy=false;if(mtState()==='off'&&gated)route()},1800)}}
$('mtLinks').addEventListener('click',e=>{const b=e.target.closest('[data-mt]');if(!b)return;if(b.dataset.mt==='out'){const lo=$('logout');if(lo)lo.click()}else{MT_SKIP=true;mtRender();location.hash='masuk'}});
/* Admin panel */
let mtAdmDirty=false,MTA={mode:'now'};
const mtLocal=t=>{if(!t)return '';const d=new Date(t);const z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'T'+z(d.getHours())+':'+z(d.getMinutes())};
function mtAdmRender(){const box=$('mtAdm');if(!box)return;if(!mtAdmin()){box.hidden=true;return}box.hidden=false;const E=LANG==='en',st=mtState();
 const stl=st==='on'?(E?'On now':'Sedang aktif')+(MT.ends_at?(E?' · ends ':' · selesai ')+mtWhen(MT.ends_at):(E?' · until turned off':' · sampai dimatikan')):st==='soon'?(E?'Scheduled ':'Terjadwal ')+mtWhen(MT.starts_at)+(MT.ends_at?' → '+mtWhen(MT.ends_at):''):(E?'Off · app is open for everyone':'Mati · aplikasi bisa dipakai semua orang');
 box.innerHTML=`<div class="mhead" style="margin-bottom:6px"><h3 style="margin:0">${E?'Maintenance mode':'Mode maintenance'}</h3><span class="mtst ${st}" data-nt><i></i>${esc(stl)}</span></div>
 <p class="note" style="margin:0">${E?'While it is on, every user except admins sees a countdown screen and cannot use the app.':'Selama aktif, semua pengguna selain admin melihat layar countdown dan belum bisa memakai aplikasi.'}</p>
 <div class="mtmode chips" role="group"><button type="button" class="chip${MTA.mode==='now'?' on':''}" data-mtm="now">${E?'Turn on now':'Nyalakan sekarang'}</button><button type="button" class="chip${MTA.mode==='plan'?' on':''}" data-mtm="plan">${E?'Schedule':'Jadwalkan'}</button></div>
 <div class="mtg">${MTA.mode==='now'?`<label>${E?'Duration':'Lama maintenance'}<select id="mtDur"><option value="0">${E?'Until I turn it off':'Sampai dimatikan manual'}</option><option value="15">15 ${E?'minutes':'menit'}</option><option value="30">30 ${E?'minutes':'menit'}</option><option value="60" selected>1 ${E?'hour':'jam'}</option><option value="120">2 ${E?'hours':'jam'}</option><option value="240">4 ${E?'hours':'jam'}</option><option value="c">${E?'Pick end time':'Pilih jam selesai'}</option></select></label><label id="mtEndW" hidden>${E?'Ends at':'Selesai'}<input type="datetime-local" id="mtEnd"></label>`
  :`<label>${E?'Starts at':'Mulai'}<input type="datetime-local" id="mtS" value="${st==='soon'?mtLocal(MT.starts_at):''}"></label><label>${E?'Ends at (optional)':'Selesai (boleh kosong)'}<input type="datetime-local" id="mtE" value="${st==='soon'&&MT.ends_at?mtLocal(MT.ends_at):''}"></label>`}</div>
 <label style="display:block;margin-top:12px">${E?'Message for users (optional)':'Pesan untuk pengguna (boleh kosong)'}<textarea id="mtMsgIn" maxlength="300" placeholder="${E?'We are making things faster and better. Your data is safe, hang tight.':'Kami sedang merapikan dan mempercepat aplikasi. Data kamu aman, tunggu sebentar ya.'}">${esc(MT&&MT.message||'')}</textarea></label>
 <div class="mtbtns"><button type="button" class="btn" data-mta="save">${MTA.mode==='now'?(st==='on'?(E?'Update':'Perbarui'):(E?'Turn on maintenance':'Nyalakan maintenance')):(E?'Save schedule':'Simpan jadwal')}</button>${st!=='off'?`<button type="button" class="btn ghost" data-mta="off" style="color:var(--red)">${E?'Turn off now':'Matikan sekarang'}</button>`:''}<button type="button" class="btn ghost" data-mta="prev">${E?'Preview screen':'Lihat tampilan'}</button></div>
 <p class="note" id="mtAMsg" style="margin:8px 0 0" data-nt></p>`;mtAdmDirty=false}
$('mtAdm').addEventListener('input',()=>{mtAdmDirty=true});
$('mtAdm').addEventListener('change',e=>{if(e.target.id==='mtDur')$('mtEndW').hidden=e.target.value!=='c'});
$('mtAdm').addEventListener('click',async e=>{const m=e.target.closest('[data-mtm]');if(m){MTA.mode=m.dataset.mtm;mtAdmRender();return}
 const b=e.target.closest('[data-mta]');if(!b)return;const E=LANG==='en',msgEl=$('mtAMsg'),a=b.dataset.mta;
 if(a==='prev'){const keep=MT;MT={...(MT||{}),is_on:true,starts_at:null,ends_at:new Date(Date.now()+3725e3).toISOString(),updated_at:new Date().toISOString(),message:($('mtMsgIn').value||'').trim()};const ov=$('mtOv');MT_LAST='';MT_PREV=true;mtRender();
  const close=()=>{MT=keep;MT_PREV=false;ov.hidden=true;document.body.classList.remove('mtlock');MT_LAST='';removeEventListener('keydown',kd);ov.removeEventListener('click',close);mtRender()};const kd=ev=>{if(ev.key==='Escape')close()};setTimeout(()=>{addEventListener('keydown',kd);ov.addEventListener('click',close)},50);toast(E?'Preview. Click anywhere or press Esc to close.':'Ini cuma pratinjau. Klik di mana saja atau tekan Esc untuk menutup.');return}
 let row;const msg=($('mtMsgIn').value||'').trim()||null;
 if(a==='off')row={is_on:false};
 else if(MTA.mode==='now'){const v=$('mtDur').value;let end=null;if(v==='c'){const x=$('mtEnd').value;if(!x){msgEl.textContent=E?'Pick the end time first.':'Pilih jam selesai dulu.';return}end=new Date(x);if(end<=new Date()){msgEl.textContent=E?'End time must be in the future.':'Jam selesai harus nanti, bukan yang sudah lewat.';return}}else if(+v)end=new Date(Date.now()+(+v)*6e4);
  if(mtState()!=='on'&&!confirm(E?'Turn on maintenance now? Every user except admins will be locked out right away.':'Nyalakan maintenance sekarang? Semua pengguna selain admin langsung tidak bisa memakai aplikasi.'))return;
  row={is_on:true,starts_at:null,ends_at:end?end.toISOString():null,message:msg}}
 else{const sv=$('mtS').value,ev=$('mtE').value;if(!sv){msgEl.textContent=E?'Pick the start time.':'Pilih waktu mulai.';return}const s=new Date(sv),en=ev?new Date(ev):null;if(s<=new Date()){msgEl.textContent=E?'Start time must be in the future. Use "Turn on now" to start right away.':'Waktu mulai harus nanti. Pakai "Nyalakan sekarang" kalau mau langsung.';return}if(en&&en<=s){msgEl.textContent=E?'End time must be after the start.':'Waktu selesai harus setelah waktu mulai.';return}
  row={is_on:true,starts_at:s.toISOString(),ends_at:en?en.toISOString():null,message:msg}}
 b.disabled=true;msgEl.textContent=E?'Saving…':'Menyimpan…';row.updated_at=new Date().toISOString();row.updated_by=me.id;
 const {error}=await sb.from('app_maintenance').update(row).eq('id',1);b.disabled=false;
 if(error){msgEl.textContent=E?'Could not save. Make sure your account is an admin.':'Gagal menyimpan. Pastikan akunmu admin.';return}
 toast(a==='off'?(E?'Maintenance turned off':'Maintenance dimatikan'):row.starts_at?(E?'Maintenance scheduled':'Maintenance dijadwalkan'):(E?'Maintenance is on':'Maintenance menyala'));mtAdmDirty=false;await mtLoad();mtAdmRender()});
setInterval(mtLoad,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)mtLoad()});addEventListener('hashchange',()=>setTimeout(mtRender,0));
mtLoad();

/* Auto-update: tab yang sudah terbuka ikut memuat versi terbaru setelah update di-upload. */
(function(){const cur=(document.querySelector('script[src*="app.js?v="]')||{}).src||'';const mv=(cur.match(/app\.js\?v=(\d+)/)||[])[1];if(!mv)return;let pend=false;
 const idle=()=>!document.querySelector('dialog[open]')&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'')&&!(typeof igDirty!=='undefined'&&igDirty);
 const go=()=>{if(!idle())return;toast(LANG==='en'?'A new version is ready. Reloading…':'Ada versi baru. Memuat ulang…');setTimeout(()=>location.reload(),1200)};
 async function chk(){if(pend){go();return}try{const r=await fetch('./index.html?_='+Date.now(),{cache:'no-store'});if(!r.ok)return;const t=await r.text();const nv=(t.match(/app\.js\?v=(\d+)/)||[])[1];if(nv&&nv!==mv){pend=true;go()}}catch(e){}}
 setInterval(chk,120000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk()});setTimeout(chk,20000)})();
/* ===== motion ===== */
(function(){const RM=matchMedia('(prefers-reduced-motion: reduce)');const off=()=>RM.matches;
 const SEL='button,.btn,.chip,[data-v],.vrow,.vcard,.up,.mo,.ngh,.bnav button,.bfab,.drow .tx';
 document.addEventListener('pointerdown',e=>{if(off()||e.button>0)return;const el=e.target.closest(SEL);if(!el||el.disabled||el.closest('#landing,.mtov,.pfdd'))return;
  const r=el.getBoundingClientRect();if(r.width<8||r.height<8)return;const cs=getComputedStyle(el);const w=document.createElement('span');w.className='fxrip';
  Object.assign(w.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:cs.borderRadius,color:/rgb\(255, 255, 255\)|#fff/.test(cs.color)?'#fff':cs.color});
  const d=Math.hypot(Math.max(e.clientX-r.left,r.right-e.clientX),Math.max(e.clientY-r.top,r.bottom-e.clientY))*2;const i=document.createElement('i');Object.assign(i.style,{left:(e.clientX-r.left)+'px',top:(e.clientY-r.top)+'px',width:d+'px',height:d+'px'});
  w.appendChild(i);document.body.appendChild(w);setTimeout(()=>w.remove(),650)},{passive:true});
 document.addEventListener('click',e=>{if(off())return;const el=e.target.closest('.chip,[aria-pressed]:not(.pfd-i),.vcat button,.vchips button,.subnav button');if(el&&!el.disabled&&!el.closest('.pfdd')){el.classList.remove('fxpop');void el.offsetWidth;el.classList.add('fxpop');setTimeout(()=>el.classList.remove('fxpop'),450)}
  const ok=e.target.closest('[data-done],#fSave,[data-mta="save"],#vacFrm [type=submit]');if(ok&&!ok.disabled)burst(e.clientX||ok.getBoundingClientRect().left+ok.offsetWidth/2,e.clientY||ok.getBoundingClientRect().top)},true);
 function burst(x,y){const C=['#2E4BFF','#FF3D55','#7C8CFF','#22C55E','#FFB020'];for(let k=0;k<14;k++){const d=document.createElement('span');d.className='fxdot';d.style.background=C[k%C.length];d.style.left=x+'px';d.style.top=y+'px';document.body.appendChild(d);
  const a=Math.PI*2*k/14+Math.random()*.4,dist=40+Math.random()*46;d.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*dist}px),calc(-50% + ${Math.sin(a)*dist}px)) scale(.3)`,opacity:0}],{duration:620+Math.random()*200,easing:'cubic-bezier(.16,1,.3,1)'}).onfinish=()=>d.remove()}}
 window.fxBurst=burst;
 let lastV='';addEventListener('hashchange',()=>setTimeout(()=>{if(off())return;const v=typeof view!=='undefined'?view:'';if(v===lastV)return;lastV=v;const s=$('v-'+v);if(!s||s.hidden)return;s.classList.remove('fxin');void s.offsetWidth;s.classList.add('fxin');setTimeout(()=>s.classList.remove('fxin'),900)},0));
})();

/* Tema terang/gelap */
(function(){const K='planner-theme';const get=()=>{try{return localStorage.getItem(K)==='dark'?'dark':'light'}catch(e){return 'light'}};
 const apply=t=>{document.documentElement.dataset.theme=t;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#090E2C':'#2E4BFF';draw()};
 const draw=()=>{const box=$('thm');if(!box)return;const t=document.documentElement.dataset.theme,E=LANG==='en';
  box.innerHTML=`<button type="button" data-thm="light" aria-pressed="${t!=='dark'}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>${E?'Light':'Terang'}</button><button type="button" data-thm="dark" aria-pressed="${t==='dark'}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>${E?'Dark':'Gelap'}</button>`};
 apply(get());$('thm').addEventListener('click',e=>{const b=e.target.closest('[data-thm]');if(!b)return;try{localStorage.setItem(K,b.dataset.thm)}catch(x){}apply(b.dataset.thm)});
 window.thmDraw=draw})();
setLang(LANG);
gate();


/* ===== Telepon & video call (WebRTC, langsung antar-perangkat) =====
   Sinyal lewat channel Realtime privat "call:<id>", ICE dari fungsi turn-cred (STUN/TURN Cloudflare).
   Grup memakai mesh: setiap peserta tersambung langsung ke peserta lain (maks. 6 orang). */
const cT=(id,en)=>LANG==='en'?en:id;
let CALL=null,CALL_ICE=null,CALL_RING=null;
const callMe=()=>me&&me.id;
const callName=uid=>{const c=cardOf(uid)||{};return c.name||cT('Anggota','Member')};
async function callIceServers(){if(CALL_ICE&&Date.now()-CALL_ICE.t<6*36e5)return CALL_ICE.list;let list=[{urls:['stun:stun.cloudflare.com:3478']}];
 try{const {data:{session}}=await sb.auth.getSession();if(session){const r=await fetch(CFG.SUPABASE_URL.replace(/\/$/,'')+'/functions/v1/turn-cred',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token,apikey:CFG.SUPABASE_ANON_KEY},body:'{}'});if(r.ok){const j=await r.json();if(Array.isArray(j.iceServers)&&j.iceServers.length)list=j.iceServers}}}catch(e){}
 CALL_ICE={t:Date.now(),list};return list}
/* Nada dering & nada sambung, dibuat dengan Web Audio */
function callTone(kind){callToneStop();const play=()=>{try{acUnlock();if(!AC||AC.state!=='running')return;const t=AC.currentTime;const seq=kind==='in'?[[784,0],[988,.18],[784,.5],[988,.68]]:[[440,0],[480,0]];
  seq.forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;const len=kind==='in'?.16:1.2;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(kind==='in'?.16:.05,t+d+.02);g.gain.setValueAtTime(kind==='in'?.16:.05,t+d+len-.05);g.gain.linearRampToValueAtTime(0,t+d+len);o.connect(g).connect(AC.destination);o.start(t+d);o.stop(t+d+len+.02)})}catch(e){}
  if(kind==='in')try{if(navigator.vibrate)navigator.vibrate([400,200,400])}catch(e){}};
 play();CALL_RING=setInterval(play,kind==='in'?2200:3000)}
function callToneStop(){if(CALL_RING){clearInterval(CALL_RING);CALL_RING=null}try{if(navigator.vibrate)navigator.vibrate(0)}catch(e){}}
async function callMedia(video){const c={audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:video?{facingMode:'user',width:{ideal:640},height:{ideal:480}}:false};
 try{return await navigator.mediaDevices.getUserMedia(c)}catch(e){if(video){try{const s=await navigator.mediaDevices.getUserMedia({audio:c.audio});toast(cT('Kamera tidak bisa dipakai, lanjut dengan suara saja.','The camera is unavailable, continuing with audio only.'));return s}catch(e2){}}throw e}}
function callMediaErr(e){const n=e&&e.name;toast(n==='NotAllowedError'?cT('Izinkan akses mikrofon (dan kamera) di browser untuk menelepon.','Allow microphone (and camera) access in your browser to call.'):n==='NotFoundError'?cT('Mikrofon tidak ditemukan di perangkat ini.','No microphone was found on this device.'):cT('Mikrofon tidak bisa dibuka.','Could not open the microphone.'))}
/* ---- channel sinyal ---- */
function callJoin(c,watchOnly){const ch=sb.channel('call:'+c.id,{config:{private:true,broadcast:{self:false},presence:{key:callMe()}}});
 ch.on('broadcast',{event:'sig'},({payload:p})=>{if(!p||p.to&&p.to!==callMe())return;callSig(p)});
 ch.on('presence',{event:'sync'},()=>callPresence());
 return new Promise(res=>{ch.subscribe(async st=>{if(st==='SUBSCRIBED'){if(!watchOnly)await ch.track({at:Date.now()});res(ch)}else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT')res(ch)})})}
function callSend(p){if(CALL&&CALL.chan)CALL.chan.send({type:'broadcast',event:'sig',payload:{...p,from:callMe()}})}
/* ---- mulai panggilan ---- */
async function callStart(video){if(CALL){toast(cT('Kamu masih di panggilan lain.','You are already in a call.'));return}
 if(!(CUR.t==='dm'||CUR.t==='grp')){toast(cT('Panggilan tersedia di chat pribadi dan grup.','Calls are available in private and group chats.'));return}
 if(!navigator.mediaDevices||!window.RTCPeerConnection){toast(cT('Browser ini belum mendukung panggilan.','This browser does not support calls.'));return}
 let local;try{local=await callMedia(video)}catch(e){callMediaErr(e);return}
 const {data,error}=await sb.rpc('call_start',{p_conv_type:CUR.t,p_conv_id:CUR.id,p_video:!!video});
 if(error||!data){local.getTracks().forEach(t=>t.stop());toast(cT('Panggilan gagal dimulai.','Could not start the call.'));return}
 const title=CUR.t==='grp'?((GR.list.find(g=>g.id===CUR.id)||{}).name||cT('Grup','Group')):callName((data.members||[]).find(u=>u!==callMe()));
 CALL={id:data.id,row:data,title,video:!!video,local,pcs:new Map(),mic:true,cam:!!local.getVideoTracks().length,mine:true,state:'ringing',t0:0,peers:{},timer:null};
 callUI();callTone('out');CALL.chan=await callJoin(data,false);
 CALL.noAns=setTimeout(()=>{if(CALL&&CALL.id===data.id&&CALL.state==='ringing'){toast(cT('Tidak ada yang menjawab.','No one answered.'));callHangup(true)}},45000)}
/* ---- panggilan masuk ---- */
async function callIncoming(n,force){const id=n.ref||String(n.link||'').replace(/^#call\//,'');if(!id||CALL&&CALL.id===id)return;
 if(!force&&n.created_at&&Date.now()-Date.parse(n.created_at)>50000)return;
 const {data}=await sb.from('calls').select('*').eq('id',id).maybeSingle();if(!data||data.status==='ended')return;
 if(!force&&Date.now()-Date.parse(data.created_at)>50000)return;
 if(CALL){callSendBusy(data);return}
 await loadCards(data.members||[]);
 const title=data.conv_type==='grp'?((GR.list.find(g=>g.id===data.conv_id)||{}).name||n.body||cT('Grup','Group')):callName(data.created_by);
 CALL={id:data.id,row:data,title,video:data.video,local:null,pcs:new Map(),mic:true,cam:false,mine:false,state:'incoming',t0:0,peers:{},timer:null,from:data.created_by};
 callUI();callTone('in');CALL.chan=await callJoin(data,true);
 CALL.noAns=setTimeout(()=>{if(CALL&&CALL.id===data.id&&CALL.state==='incoming')callClose(cT('Panggilan tak terjawab','Missed call'))},45000);
 CALL.poll=setInterval(async()=>{if(!CALL||CALL.id!==data.id||CALL.state!=='incoming')return;const r=await sb.from('calls').select('status').eq('id',data.id).maybeSingle();if(r.data&&r.data.status==='ended')callClose(cT('Panggilan berakhir','Call ended'))},4000)}
async function callSendBusy(row){try{const ch=sb.channel('call:'+row.id,{config:{private:true}});ch.subscribe(st=>{if(st==='SUBSCRIBED'){ch.send({type:'broadcast',event:'sig',payload:{t:'busy',from:callMe()}});setTimeout(()=>sb.removeChannel(ch),1500)}})}catch(e){}}
async function callOpenById(id){if(!id||!sb||!me)return;if(CALL&&CALL.id===id){callUI();return}const n=NT.list.find(x=>x.kind==='call'&&x.ref===id)||{ref:id};
 const {data}=await sb.from('calls').select('*').eq('id',id).maybeSingle();if(!data||data.status==='ended'||Date.now()-Date.parse(data.created_at)>50000&&!(data.status==='active'&&data.conv_type==='grp')){toast(cT('Panggilan ini sudah berakhir.','This call has ended.'));return}
 await callIncoming({...n,ref:id},true)}
async function callAccept(video){if(!CALL||CALL.state!=='incoming')return;callToneStop();let local;try{local=await callMedia(video)}catch(e){callMediaErr(e);return}
 const {error}=await sb.rpc('call_answer',{p_id:CALL.id});if(error){local.getTracks().forEach(t=>t.stop());callClose(cT('Panggilan sudah berakhir','The call has ended'));return}
 clearTimeout(CALL.noAns);clearInterval(CALL.poll);CALL.local=local;CALL.cam=!!local.getVideoTracks().length;CALL.state='connecting';
 try{await CALL.chan.track({at:Date.now()})}catch(e){}callUI();callPresence()}
function callDecline(){if(!CALL)return;callSend({t:'decline'});if(CALL.row.conv_type==='dm')sb.rpc('call_end',{p_id:CALL.id,p_missed:false,p_reason:'declined'}).then(()=>{},()=>{});callClose()}
/* ---- koneksi antar-peserta (mesh) ---- */
function callPresence(){if(!CALL||!CALL.chan)return;const st=CALL.chan.presenceState();const ids=Object.keys(st).filter(k=>k!==callMe());
 if(CALL.state==='incoming'){if(st[callMe()]){callClose(cT('Dijawab di perangkat lain','Answered on another device'))}return}
 for(const uid of ids)if(!CALL.pcs.has(uid))callPeer(uid,callMe()<uid);
 for(const uid of [...CALL.pcs.keys()])if(!ids.includes(uid))callDrop(uid);
 if(ids.length&&CALL.state==='ringing'){CALL.state='connecting';callToneStop();clearTimeout(CALL.noAns)}
 if(!ids.length&&CALL.everyone&&CALL.state!=='ringing'){callHangup(false,cT('Panggilan selesai','Call ended'));return}
 if(ids.length)CALL.everyone=true;callUI()}
async function callPeer(uid,offerer){const ice=await callIceServers();if(!CALL||CALL.pcs.has(uid))return;const pc=new RTCPeerConnection({iceServers:ice,bundlePolicy:'max-bundle'});
 const P={pc,uid,stream:new MediaStream(),queue:[],remoteSet:false,cam:CALL.row.video,mic:true};CALL.pcs.set(uid,P);
 pc.onicecandidate=e=>{if(e.candidate)callSend({t:'ice',to:uid,c:e.candidate.toJSON()})};
 pc.ontrack=e=>{if(!P.stream.getTracks().includes(e.track))P.stream.addTrack(e.track);e.track.onunmute=()=>callUI();e.track.onmute=()=>callUI();callUI()};
 pc.onconnectionstatechange=()=>{const s=pc.connectionState;if(s==='connected'){if(CALL&&CALL.state!=='live'){CALL.state='live';CALL.t0=CALL.t0||Date.now();callTick()}if(CALL&&!CALL.ping){const cid=CALL.id;const pg=()=>sb.rpc('call_ping',{p_id:cid}).then(()=>{},()=>{});pg();CALL.ping=setInterval(pg,15000)}callSend({t:'state',to:uid,cam:CALL.cam,mic:CALL.mic})}
  if(s==='failed'&&offerer){pc.restartIce&&pc.restartIce();callOffer(P,true)}callUI()};
 if(offerer){const a=CALL.local.getAudioTracks()[0],v=CALL.local.getVideoTracks()[0];pc.addTransceiver(a||'audio',{direction:'sendrecv',streams:[CALL.local]});pc.addTransceiver(v||'video',{direction:'sendrecv',streams:[CALL.local]});callOffer(P)}
 callUI()}
async function callOffer(P,restart){try{const o=await P.pc.createOffer(restart?{iceRestart:true}:undefined);await P.pc.setLocalDescription(o);callSend({t:'offer',to:P.uid,sdp:{type:P.pc.localDescription.type,sdp:P.pc.localDescription.sdp}})}catch(e){console.warn(e)}}
async function callSig(p){if(!CALL)return;const t=p.t;
 if(t==='decline'||t==='busy'){if(CALL.mine&&CALL.state==='ringing'&&CALL.row.conv_type==='dm'){callToneStop();toast(t==='busy'?cT('Sedang di panggilan lain.','They are on another call.'):cT('Panggilan ditolak.','Call declined.'));callHangup(false)}return}
 if(t==='cancel'){if(CALL.state==='incoming')callClose(cT('Panggilan tak terjawab','Missed call'));return}
 if(t==='msg'){callMsgAdd(p.from,p.text,p.at);return}
 if(t==='state'){const P=CALL.pcs.get(p.from);if(P){P.cam=!!p.cam;P.mic=p.mic!==false;callUI()}return}
 if(CALL.state==='incoming')return;
 let P=CALL.pcs.get(p.from);
 if(t==='offer'){if(!P){await callPeer(p.from,false);P=CALL&&CALL.pcs.get(p.from)}if(!P)return;
  try{await P.pc.setRemoteDescription(p.sdp);P.remoteSet=true;const a=CALL.local.getAudioTracks()[0],v=CALL.local.getVideoTracks()[0];
   for(const tr of P.pc.getTransceivers()){const k=tr.receiver.track&&tr.receiver.track.kind;if(!tr.sender.track&&(k==='audio'||k==='video')){await tr.sender.replaceTrack(k==='audio'?a||null:v||null);tr.direction='sendrecv';try{tr.sender.setStreams&&tr.sender.setStreams(CALL.local)}catch(e){}}}
   const ans=await P.pc.createAnswer();await P.pc.setLocalDescription(ans);callSend({t:'answer',to:p.from,sdp:{type:P.pc.localDescription.type,sdp:P.pc.localDescription.sdp}});for(const c of P.queue.splice(0))try{await P.pc.addIceCandidate(c)}catch(e){}}catch(e){console.warn(e)}return}
 if(!P)return;
 if(t==='answer'){try{await P.pc.setRemoteDescription(p.sdp);P.remoteSet=true;for(const c of P.queue.splice(0))try{await P.pc.addIceCandidate(c)}catch(e){}}catch(e){console.warn(e)}return}
 if(t==='ice'){if(!P.remoteSet){P.queue.push(p.c);return}try{await P.pc.addIceCandidate(p.c)}catch(e){}}}
function callDrop(uid){const P=CALL&&CALL.pcs.get(uid);if(!P)return;try{P.pc.close()}catch(e){}CALL.pcs.delete(uid);callUI()}
/* ---- kontrol ---- */
function callSenders(kind){return [...CALL.pcs.values()].map(P=>P.pc.getTransceivers().find(tr=>(tr.sender.track&&tr.sender.track.kind===kind)||(tr.receiver.track&&tr.receiver.track.kind===kind))).filter(Boolean).map(tr=>tr.sender)}
function callBroadcastState(){callSend({t:'state',cam:CALL.cam&&!CALL.screen||!!CALL.screen,mic:CALL.mic})}
function callMic(){if(!CALL||!CALL.local)return;CALL.mic=!CALL.mic;CALL.local.getAudioTracks().forEach(t=>t.enabled=CALL.mic);callBroadcastState();callUI()}
async function callCam(){if(!CALL||!CALL.local)return;let v=CALL.local.getVideoTracks()[0];
 if(CALL.cam){if(v){v.stop();CALL.local.removeTrack(v)}for(const s of callSenders('video'))await s.replaceTrack(null).catch(()=>{});CALL.cam=false}
 else{try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:CALL.facing||'user',width:{ideal:640},height:{ideal:480}}});v=s.getVideoTracks()[0];CALL.local.addTrack(v);if(!CALL.screen)for(const sn of callSenders('video'))await sn.replaceTrack(v).catch(()=>{});CALL.cam=true}catch(e){callMediaErr(e);return}}
 callBroadcastState();callUI()}
async function callFlip(){if(!CALL||!CALL.cam)return;CALL.facing=CALL.facing==='environment'?'user':'environment';const old=CALL.local.getVideoTracks()[0];
 try{if(old)old.stop();const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{exact:CALL.facing}}}).catch(()=>navigator.mediaDevices.getUserMedia({video:{facingMode:CALL.facing}}));const v=s.getVideoTracks()[0];if(old)CALL.local.removeTrack(old);CALL.local.addTrack(v);for(const sn of callSenders('video'))await sn.replaceTrack(v).catch(()=>{})}catch(e){toast(cT('Kamera belakang tidak tersedia.','The rear camera is unavailable.'))}callUI()}
async function callShare(){if(!CALL||!CALL.local)return;
 if(CALL.screen){CALL.screen.getTracks().forEach(t=>t.stop());CALL.screen=null;const v=CALL.local.getVideoTracks()[0]||null;for(const s of callSenders('video'))await s.replaceTrack(v).catch(()=>{});callBroadcastState();callUI();return}
 try{const s=await navigator.mediaDevices.getDisplayMedia({video:true,audio:false});CALL.screen=s;const v=s.getVideoTracks()[0];v.onended=()=>{if(CALL&&CALL.screen===s)callShare()};for(const sn of callSenders('video'))await sn.replaceTrack(v).catch(()=>{});callBroadcastState();callUI()}catch(e){}}
async function callHangup(missed,msg){if(!CALL)return;const c=CALL;if(c.state==='ringing'&&c.mine)callSend({t:'cancel'});
 const alone=!c.chan||Object.keys(c.chan.presenceState()).filter(k=>k!==callMe()).length===0;
 if(c.mine&&c.state==='ringing'||c.row.conv_type==='dm'||alone)sb.rpc('call_end',{p_id:c.id,p_missed:!!missed}).then(()=>{},()=>{});
 callClose(msg)}
function callClose(msg){const c=CALL;if(!c)return;CALL=null;callToneStop();clearTimeout(c.noAns);clearInterval(c.poll);clearInterval(c.timer);clearInterval(c.ping);
 for(const P of c.pcs.values())try{P.pc.close()}catch(e){}
 if(c.local)c.local.getTracks().forEach(t=>t.stop());if(c.screen)c.screen.getTracks().forEach(t=>t.stop());
 if(c.chan){try{c.chan.untrack()}catch(e){}setTimeout(()=>{try{sb.removeChannel(c.chan)}catch(e){}},300)}
 const ov=$('callOv');if(ov){ov.classList.add('out');setTimeout(()=>{ov.hidden=true;ov.classList.remove('out');ov.innerHTML=''},220)}
 document.body.classList.remove('incall');try{if(document.pictureInPictureElement)document.exitPictureInPicture()}catch(e){}if(ov){ov.classList.remove('mini','chaton');ov.style.left=ov.style.top=ov.style.right=ov.style.bottom=''}if(msg)toast(msg)}
function callTick(){if(!CALL)return;clearInterval(CALL.timer);CALL.timer=setInterval(()=>{const el=$('callTm');if(!CALL||!el)return;el.textContent=callDur(Date.now()-CALL.t0)},1000)}
const callDur=ms=>{const s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s/60)%60,x=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
/* ---- tampilan ---- */
const CI={mic:'<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v3"/>',micOff:'<path d="M3 3l18 18M9 9v3a3 3 0 0 0 5.1 2.1M15 9.3V6a3 3 0 0 0-5.9-.8"/><path d="M19 11a7 7 0 0 1-1.2 3.9M5 11a7 7 0 0 0 10.7 5.9M12 18v3"/>',
 cam:'<path d="M15 10l5-3v10l-5-3z"/><rect x="3" y="6" width="12" height="12" rx="2"/>',camOff:'<path d="M3 3l18 18M15 10l5-3v10l-2.5-1.5M15 15v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1M9 6h4a2 2 0 0 1 2 2v2"/>',
 end:'<path d="M3 15.5c5-4.7 13-4.7 18 0l-2.3 2.3a1 1 0 0 1-1.3.1l-2.2-1.6a1 1 0 0 1-.4-.9l.2-1.9a11 11 0 0 0-6 0l.2 1.9a1 1 0 0 1-.4.9l-2.2 1.6a1 1 0 0 1-1.3-.1z"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',flip:'<path d="M20 7h-3l-2-3H9L7 7H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1z"/><path d="M9 13a3 3 0 0 1 5.2-2M15 13a3 3 0 0 1-5.2 2M14 9v2h-2M10 17v-2h2"/>',
 share:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M9 10l3-3 3 3M12 7v7"/>',chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',min:'<path d="M6 9l6 6 6-6"/>',max:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',pip:'<rect x="2" y="4" width="20" height="15" rx="2"/><rect x="12" y="11" width="8" height="6" rx="1"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>'};
const cIco=(k,s)=>`<svg width="${s||22}" height="${s||22}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CI[k]}</svg>`;
function callUI(){const ov=$('callOv');if(!ov)return;if(!CALL){ov.hidden=true;return}const c=CALL,en=LANG==='en';ov.hidden=false;document.body.classList.add('incall');
 if(c.state==='incoming'){const who=c.row.conv_type==='grp'?callName(c.from)+' · '+c.title:c.title;const cf=cardOf(c.from)||{};
  ov.innerHTML=`<div class="cin"><div class="cav">${avHTML(cf.name||c.title,cf.avatar_url,96)}<i></i><i></i></div><p class="ckind">${c.video?cT('Video call masuk','Incoming video call'):cT('Panggilan suara masuk','Incoming voice call')}</p><h2>${esc(who)}</h2>
   <div class="cinb"><button type="button" class="cbtn red" data-call="decline" aria-label="${cT('Tolak','Decline')}">${cIco('end',26)}<span>${cT('Tolak','Decline')}</span></button>${c.video?`<button type="button" class="cbtn ghost" data-call="acceptA" aria-label="${cT('Jawab dengan suara','Answer with audio')}">${cIco('phone',24)}<span>${cT('Suara saja','Audio only')}</span></button>`:''}<button type="button" class="cbtn green" data-call="${c.video?'acceptV':'acceptA'}" aria-label="${cT('Jawab','Answer')}">${cIco(c.video?'cam':'phone',26)}<span>${cT('Jawab','Answer')}</span></button></div></div>`;return}
 const peers=[...c.pcs.values()];const status=c.state==='ringing'?cT('Memanggil…','Calling…'):c.state==='connecting'?cT('Menyambungkan…','Connecting…'):'';
 let stage=ov.querySelector('.cstage');
 if(!stage){ov.innerHTML=`<div class="cmain"><div class="ctop"><button type="button" class="cic" data-call="min" aria-label="${cT('Kecilkan','Minimise')}">${cIco('min')}</button><div class="ctt"><b>${esc(c.title)}</b><span id="callSt"></span></div><button type="button" class="cic cmaxb" data-call="max" aria-label="${cT('Perbesar','Expand')}">${cIco('max',18)}</button></div><div class="cstage"></div><div class="cself" title="${cT('Geser untuk memindahkan','Drag to move')}"><video id="callSelf" autoplay playsinline muted></video></div><div class="cbar"></div></div><aside class="cchat" hidden><div class="cch"><b>${cT('Chat panggilan','In-call chat')}</b><button type="button" class="cic" data-call="chat" aria-label="${cT('Tutup','Close')}">${cIco('x',18)}</button></div><div class="ccl" id="callMsgs"></div><form class="ccf" id="callMsgF"><input id="callMsgIn" autocomplete="off" maxlength="500" placeholder="${cT('Kirim pesan ke semua…','Message everyone…')}"><button type="submit" class="cic" aria-label="${cT('Kirim','Send')}">${cIco('send',18)}</button></form></aside>`;stage=ov.querySelector('.cstage');callDragInit(ov)}
 ov.classList.toggle('mini',!!c.min);ov.classList.toggle('chaton',!!c.chat&&!c.min);ov.querySelector('.cchat').hidden=!c.chat||!!c.min;document.body.classList.toggle('incall',!c.min);if(c.min&&c.mpos){ov.style.left=c.mpos.x+'px';ov.style.top=c.mpos.y+'px';ov.style.right='auto';ov.style.bottom='auto'}else{ov.style.left=ov.style.top=ov.style.right=ov.style.bottom=''}
 const sp=ov.querySelector('.cself');if(c.spos&&!c.min){sp.dataset.corner=c.spos}
 ov.querySelector('.ctop b').textContent=c.title;$('callSt').innerHTML=status?esc(status):`<span id="callTm">${c.t0?callDur(Date.now()-c.t0):'0:00'}</span>`;
 const self=$('callSelf');const selfStream=c.screen||c.local;if(self&&self.srcObject!==selfStream)self.srcObject=selfStream||null;const showSelf=!!(c.screen||c.cam&&c.local&&c.local.getVideoTracks().length);ov.querySelector('.cself').hidden=!showSelf;ov.querySelector('.cself').classList.toggle('scr',!!c.screen);
 /* kartu peserta */
 const want=peers.length?peers.map(P=>P.uid):(c.row.members||[]).filter(u=>u!==callMe()).slice(0,c.row.conv_type==='dm'?1:5);
 [...stage.children].forEach(el=>{if(!want.includes(el.dataset.uid))el.remove()});
 want.forEach(uid=>{let el=stage.querySelector(`[data-uid="${uid}"]`);const P=c.pcs.get(uid);const cd=cardOf(uid)||{};
  if(!el){el=document.createElement('div');el.className='ctile';el.dataset.uid=uid;el.innerHTML=`<video autoplay playsinline></video><div class="cph">${avHTML(cd.name||'?',cd.avatar_url,84)}</div><span class="cnm"></span>`;stage.appendChild(el)}
  const v=el.querySelector('video');if(P&&v.srcObject!==P.stream){v.srcObject=P.stream;v.play&&v.play().catch(()=>{})}
  const vt=P&&P.stream.getVideoTracks()[0];const hasV=!!(P&&vt&&!vt.muted&&vt.readyState==='live'&&P.cam!==false);el.classList.toggle('hasv',hasV);el.classList.toggle('wait',!P||P.pc.connectionState!=='connected');
  el.querySelector('.cnm').innerHTML=esc(cd.name||cT('Anggota','Member'))+(P&&P.mic===false?' '+cIco('micOff',14):'')});
 stage.dataset.n=String(Math.min(want.length,6));
 const mob=matchMedia('(pointer:coarse)').matches;const canShare=!mob&&navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia;
 ov.querySelector('.cbar').innerHTML=`<button type="button" class="cbtn${c.mic?'':' off'}" data-call="mic" aria-pressed="${!c.mic}" aria-label="${c.mic?cT('Matikan mikrofon','Mute'):cT('Nyalakan mikrofon','Unmute')}">${cIco(c.mic?'mic':'micOff')}</button><button type="button" class="cbtn${c.cam?'':' off'}" data-call="cam" aria-pressed="${!c.cam}" aria-label="${c.cam?cT('Matikan kamera','Turn camera off'):cT('Nyalakan kamera','Turn camera on')}">${cIco(c.cam?'cam':'camOff')}</button>${mob&&c.cam?`<button type="button" class="cbtn" data-call="flip" aria-label="${cT('Ganti kamera','Switch camera')}">${cIco('flip')}</button>`:''}${canShare?`<button type="button" class="cbtn${c.screen?' on':''}" data-call="share" aria-pressed="${!!c.screen}" aria-label="${c.screen?cT('Berhenti berbagi layar','Stop sharing'):cT('Bagikan layar','Share screen')}">${cIco('share')}</button>`:''}<button type="button" class="cbtn cchatb${c.chat?' on':''}" data-call="chat" aria-pressed="${!!c.chat}" aria-label="${cT('Chat panggilan','In-call chat')}">${cIco('chat')}${c.unread?`<i class="cun">${c.unread>9?'9+':c.unread}</i>`:''}</button>${document.pictureInPictureEnabled?`<button type="button" class="cbtn cpipb" data-call="pip" aria-label="${cT('Jendela mengambang','Picture in picture')}">${cIco('pip')}</button>`:''}<button type="button" class="cbtn red" data-call="end" aria-label="${cT('Akhiri panggilan','End call')}">${cIco('end',26)}</button>`;callMsgDraw()}
$('callOv').addEventListener('click',e=>{const b=e.target.closest('[data-call]');if(!b)return;const a=b.dataset.call;
 if(a==='decline')callDecline();else if(a==='acceptA')callAccept(false);else if(a==='acceptV')callAccept(true);else if(a==='mic')callMic();else if(a==='cam')callCam();else if(a==='flip')callFlip();else if(a==='share')callShare();else if(a==='end')callHangup(false);else if(a==='chat'){CALL.chat=!CALL.chat;if(CALL.chat){CALL.unread=0;CALL.min=false}callUI();if(CALL.chat)setTimeout(()=>{const i=$('callMsgIn');if(i&&matchMedia('(pointer:fine)').matches)i.focus()},50)}else if(a==='min'){CALL.min=true;callUI()}else if(a==='max'){CALL.min=false;callUI()}else if(a==='pip')callPip()});

/* Chat selama panggilan (sementara, hanya untuk peserta yang sedang di panggilan) */
function callMsgAdd(from,text,at){if(!CALL||!text)return;CALL.msgs=CALL.msgs||[];CALL.msgs.push({from,text:String(text).slice(0,500),at:at||Date.now()});if(!CALL.chat||CALL.min){CALL.unread=(CALL.unread||0)+1;if(from!==callMe())callBubble(from,text)}callUI()}
function callMsgDraw(){const box=$('callMsgs');if(!box||!CALL)return;const L=CALL.msgs||[];
 box.innerHTML=L.length?L.map(m=>{const mine=m.from===callMe();return `<div class="ccm${mine?' me':''}">${mine?'':`<small>${esc(callName(m.from))}</small>`}<p>${esc(m.text)}</p><time>${new Date(m.at).toLocaleTimeString(LOC(),{hour:'2-digit',minute:'2-digit'})}</time></div>`}).join(''):`<p class="cce">${cT('Pesan di sini hanya terlihat oleh peserta selama panggilan.','Messages here are only visible to people in the call.')}</p>`;box.scrollTop=box.scrollHeight}
function callBubble(from,text){const ov=$('callOv');if(!ov)return;const b=document.createElement('div');b.className='cbub';b.innerHTML=`<b>${esc(callName(from))}</b>${esc(String(text).slice(0,120))}`;ov.appendChild(b);setTimeout(()=>b.classList.add('out'),3600);setTimeout(()=>b.remove(),4000)}
$('callOv').addEventListener('submit',e=>{if(e.target.id!=='callMsgF')return;e.preventDefault();const i=$('callMsgIn');const t=i.value.trim();if(!t||!CALL)return;const at=Date.now();callSend({t:'msg',text:t,at});callMsgAdd(callMe(),t,at);i.value=''});
/* Picture in picture: video lawan bicara tetap tampil saat pindah aplikasi/tab */
async function callPip(){try{if(document.pictureInPictureElement){await document.exitPictureInPicture();return}const v=[...document.querySelectorAll('#callOv .ctile.hasv video')][0]||document.querySelector('#callOv .ctile video');if(!v||!v.srcObject){toast(cT('Belum ada video untuk ditampilkan.','No video to show yet.'));return}await v.requestPictureInPicture();CALL.min=true;callUI()}catch(e){toast(cT('Jendela mengambang tidak didukung di browser ini.','Picture in picture is not supported in this browser.'))}}
/* Geser: video diri sendiri menempel ke sudut terdekat; jendela kecil bisa digeser bebas */
function callDragInit(ov){const drag=(el,onEnd,isMini)=>{let sx,sy,ox,oy,moved=false,id=null;
  el.addEventListener('pointerdown',e=>{if(e.target.closest('button,input,a'))return;if(isMini&&!CALL?.min)return;id=e.pointerId;moved=false;const r=el.getBoundingClientRect();sx=e.clientX;sy=e.clientY;ox=r.left;oy=r.top;el.setPointerCapture(id)});
  el.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!moved&&Math.hypot(dx,dy)<5)return;moved=true;el.classList.add('dragging');const r=el.getBoundingClientRect();const host=isMini?{left:0,top:0,width:innerWidth,height:innerHeight}:ov.querySelector('.cmain').getBoundingClientRect();
   const x=Math.max(host.left+8,Math.min(host.left+host.width-r.width-8,ox+dx)),y=Math.max(host.top+8,Math.min(host.top+host.height-r.height-8,oy+dy));el.style.position='fixed';el.style.left=x+'px';el.style.top=y+'px';el.style.right='auto';el.style.bottom='auto'});
  const up=e=>{if(e.pointerId!==id)return;id=null;el.classList.remove('dragging');if(moved)onEnd(el)};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)};
 drag(ov.querySelector('.cself'),el=>{const r=el.getBoundingClientRect(),h=ov.querySelector('.cmain').getBoundingClientRect();const cx=r.left+r.width/2<h.left+h.width/2?'l':'r',cy=r.top+r.height/2<h.top+h.height/2?'t':'b';el.style.position=el.style.left=el.style.top=el.style.right=el.style.bottom='';el.dataset.corner=cy+cx;if(CALL)CALL.spos=cy+cx});
 drag(ov,el=>{const r=el.getBoundingClientRect();if(CALL)CALL.mpos={x:r.left,y:r.top}},true);
 ov.addEventListener('dblclick',e=>{if(CALL&&CALL.min&&!e.target.closest('button')){CALL.min=false;callUI()}})}
$('chCall').onclick=()=>callStart(false);$('chVid').onclick=()=>callStart(true);
addEventListener('beforeunload',()=>{if(CALL)try{if(CALL.state==='ringing'&&CALL.mine)callSend({t:'cancel'})}catch(e){}});


/* Catatan panggilan di chat: "[call]{...}" dikirim server saat panggilan berakhir */
function callLog(b){if(typeof b!=='string'||!b.startsWith('[call]'))return null;try{const j=JSON.parse(b.slice(6));return j&&j.r?j:null}catch(e){return null}}
function callDurTxt(d){const en=LANG==='en';d=Math.max(0,+d||0);if(d<60)return d+(en?' sec':' dtk');const h=Math.floor(d/3600),m=Math.floor(d/60)%60,s=d%60;
 return h?h+(en?' hr ':' jam ')+m+(en?' min':' mnt'):m+(en?' min':' mnt')+(s?' '+s+(en?' sec':' dtk'):'')}
function callLogText(j,mine){const en=LANG==='en',kind=j.g?(en?'Group call':'Panggilan grup'):j.v?(en?'Video call':'Video call'):(en?'Voice call':'Panggilan suara');
 if(j.r==='done')return {t:kind,s:callDurTxt(j.d),bad:false};
 if(j.g)return {t:en?'Missed group call':'Panggilan grup tak terjawab',s:'',bad:true};
 if(j.r==='declined')return mine?{t:en?'Call declined':'Panggilan ditolak',s:kind,bad:true}:{t:en?'You declined the call':'Kamu menolak panggilan',s:kind,bad:false};
 if(mine)return {t:j.r==='missed'?(en?'No answer':'Tidak dijawab'):(en?'Cancelled':'Dibatalkan'),s:kind,bad:false};
 return {t:en?'Missed call':'Panggilan tak terjawab',s:kind,bad:true}}
function callPreview(b,mine){const j=callLog(b);if(!j)return b;const x=callLogText(j,mine);return (x.bad?'📵 ':j.v?'📹 ':'📞 ')+x.t+(j.r==='done'?' · '+x.s:'')}
function callLogHTML(j,mine){const x=callLogText(j,mine);const en=LANG==='en';const ic=j.v?'<path d="M15 10l5-3v10l-5-3z"/><rect x="3" y="6" width="12" height="12" rx="2"/>':'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>';
 return `<span class="clg${x.bad?' bad':''}"><span class="clgi"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic}${x.bad?'<path d="M3 3l18 18"/>':''}</svg></span><span class="clgt"><b>${esc(x.t)}</b>${x.s?`<small>${esc(x.s)}</small>`:''}</span><button type="button" class="clgb" data-recall="${j.v?1:0}">${en?'Call back':'Telepon lagi'}</button></span>`}
$('chatList').addEventListener('click',e=>{const b=e.target.closest('[data-recall]');if(!b)return;e.stopPropagation();if(typeof callStart==='function')callStart(b.dataset.recall==='1')},true);
/* Panggilan grup yang sedang berlangsung: bar "Gabung" di atas chat */
let CBAR={k:'',t:0,row:null};
async function callBarCheck(force){const bar=$('callBar');if(!bar)return;if(!(CUR.t==='grp'||CUR.t==='dm')||!viewingChat()){bar.hidden=true;return}
 const k=CUR.t+':'+CUR.id;if(!force&&CBAR.k===k&&Date.now()-CBAR.t<12000){callBarDraw();return}CBAR.k=k;CBAR.t=Date.now();
 try{const {data}=await sb.from('calls').select('*').eq('conv_type',CUR.t).eq('conv_id',CUR.id).neq('status','ended').gte('created_at',new Date(Date.now()-3*36e5).toISOString()).order('created_at',{ascending:false}).limit(1);
  CBAR.row=(data&&data[0])||null;const r0=CBAR.row;if(r0&&(r0.status==='ringing'&&Date.now()-Date.parse(r0.created_at)>50000||r0.status==='active'&&Date.now()-Date.parse(r0.alive_at||r0.answered_at||r0.created_at)>80000))CBAR.row=null}catch(e){CBAR.row=null}callBarDraw()}
function callBarDraw(){const bar=$('callBar');if(!bar)return;const r=CBAR.row;const en=LANG==='en';if(!r||CBAR.k!==CUR.t+':'+CUR.id||CALL&&CALL.id===r.id){bar.hidden=true;return}
 const t0=r.answered_at?Date.parse(r.answered_at):0;bar.hidden=false;bar.innerHTML=`<span class="cbdot"></span><span>${r.video?(en?'Video call in progress':'Video call sedang berlangsung'):(en?'Call in progress':'Panggilan sedang berlangsung')}${t0?' · '+callDur(Date.now()-t0):''}</span><button type="button" class="btn sm" data-cbjoin="${esc(r.id)}">${en?'Join':'Gabung'}</button>`}
$('callBar').addEventListener('click',e=>{const b=e.target.closest('[data-cbjoin]');if(!b)return;callOpenById(b.dataset.cbjoin)});
setInterval(()=>{if(typeof view!=='undefined'&&view==='chat'&&!document.hidden)callBarCheck()},4000);


/* ===== Pembayaran langganan: QRIS & PayPal manual + kupon diskon =====
   Harga & kupon dihitung di server (payment_quote/payment_create). Kupon 100% langsung mengaktifkan paket.
   Pengguna mengunggah bukti bayar, admin menyetujui di menu Pengguna. */
const pT=(id,en)=>LANG==='en'?en:id;
const PAY={mine:[],q:null,p:null,plan:null,cyc:'monthly',method:null,coupon:'',busy:false,adm:{tab:'pay',filter:'review',list:[],coupons:[],set:null}};
const payIDR=n=>'Rp'+Math.round(+n||0).toLocaleString('id-ID');
const payUSD=n=>'$'+(+n||0).toLocaleString('en-US',{minimumFractionDigits:(+n%1?2:0),maximumFractionDigits:2});
const payCyc=c=>c==='yearly'?pT('tahunan','yearly'):pT('bulanan','monthly');
const PAY_ST={pending:['Menunggu pembayaran','Awaiting payment','#b77a00'],review:['Menunggu verifikasi','Being verified','#2E4BFF'],approved:['Disetujui','Approved','#16a34a'],rejected:['Ditolak','Rejected','#FF3D55'],cancelled:['Dibatalkan','Cancelled','#64748b']};
const payStTag=s=>{const x=PAY_ST[s]||PAY_ST.pending;return `<span class="paytag" style="--c:${x[2]}">${esc(pT(x[0],x[1]))}</span>`};
const COUP_ERR={not_found:['Kode kupon tidak ditemukan atau sudah tidak aktif.','Coupon code not found or no longer active.'],expired:['Kupon sudah kedaluwarsa.','This coupon has expired.'],used_up:['Kuota kupon sudah habis.','This coupon has been used up.'],wrong_plan:['Kupon ini tidak berlaku untuk paket ini.','This coupon is not valid for this plan.'],wrong_cycle:['Kupon ini tidak berlaku untuk periode ini.','This coupon is not valid for this billing period.'],qris_only:['Pembayaran dengan kupon hanya bisa lewat QRIS.','Payments with a coupon can only use QRIS.']};
const FN_PP=(CFG.SUPABASE_URL||'').replace(/\/$/,'')+'/functions/v1/pay-proof';
async function ppAuth(){const {data:{session}}=await sb.auth.getSession();return {Authorization:'Bearer '+(session&&session.access_token||''),apikey:CFG.SUPABASE_ANON_KEY}}
/* Perkecil screenshot sebelum upload: sisi terpanjang maks. 1280 px, JPEG target < 120 KB. PDF dikirim apa adanya (maks. 2 MB). */
async function payShrink(f){if(!/^image\//.test(f.type)||f.size<120*1024&&f.type==='image/jpeg')return f;try{const bmp=await createImageBitmap(f);const sc=Math.min(1,1280/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bmp,0,0,c.width,c.height);
 let q=.7,b=null;for(let i=0;i<5;i++){b=await new Promise(r=>c.toBlob(r,'image/jpeg',q));if(!b||b.size<120*1024)break;q-=.08}return b&&b.size<f.size?b:f}catch(e){return f}}
async function payProofUrl(pay){if(!pay)return '';try{const r=await fetch(FN_PP+'?op=get&pay='+encodeURIComponent(pay),{headers:await ppAuth()});if(!r.ok)return r.status===404?'gone':'';return URL.createObjectURL(await r.blob())}catch(e){return ''}}
async function paySigned(path){if(!path)return '';try{const {data}=await sb.storage.from('payments').createSignedUrl(path,3600);return data&&data.signedUrl||''}catch(e){return ''}}
async function payLoadMine(){if(!sb||!me)return;try{const {data}=await sb.from('payments').select('*').eq('user_id',me.id).order('created_at',{ascending:false}).limit(6);PAY.mine=data||[]}catch(e){PAY.mine=[]}payMineDraw()}
function payMineDraw(){const box=$('subPay');if(!box)return;const open=PAY.mine.find(p=>p.status==='pending'||p.status==='review');const last=PAY.mine.find(p=>p.status==='rejected'&&(!open)&&Date.now()-Date.parse(p.updated_at)<14*864e5);
 const p=open||last;if(!p){box.hidden=true;box.innerHTML='';return}box.hidden=false;
 box.innerHTML=`<div class="payrow"><div><b>${esc(PLAN_L[p.plan])} ${esc(payCyc(p.cycle))}</b> ${payStTag(p.status)}<div class="note">${p.method==='qris'?'QRIS · '+payIDR(p.amount_idr):'PayPal · '+payUSD(p.amount_usd)}${p.coupon?` · ${pT('kupon','coupon')} ${esc(p.coupon)} (−${p.percent}%)`:''}</div>${p.status==='rejected'&&p.admin_note?`<div class="note" style="color:var(--red)">${esc(p.admin_note)}</div>`:''}</div>
  <div class="bpbtns">${p.status==='pending'?`<button type="button" class="btn sm" data-paycont="${esc(p.id)}">${pT('Lanjutkan bayar','Continue payment')}</button>`:p.status==='review'?`<button type="button" class="btn ghost sm" data-paycont="${esc(p.id)}">${pT('Ganti bukti','Replace proof')}</button>`:''}${p.status!=='rejected'?`<button type="button" class="lnk" data-paycancel="${esc(p.id)}">${pT('Batalkan','Cancel')}</button>`:''}</div></div>`}
$('subPay').addEventListener('click',async e=>{const c=e.target.closest('[data-paycont]'),x=e.target.closest('[data-paycancel]');
 if(c){const p=PAY.mine.find(r=>r.id===c.dataset.paycont);if(!p)return;PAY.p=p;PAY.plan=p.plan;PAY.cyc=p.cycle;PAY.method=p.method;PAY.coupon=p.coupon||'';PAY.q=await payQuote();payShow('pay')}
 if(x){if(!confirm(pT('Batalkan tagihan ini?','Cancel this payment?')))return;await sb.rpc('payment_cancel',{p_id:x.dataset.paycancel});payLoadMine()}});
async function payQuote(){const {data,error}=await sb.rpc('payment_quote',{p_plan:PAY.plan,p_cycle:PAY.cyc,p_coupon:PAY.coupon||null});if(error){toast(pT('Gagal memuat harga.','Could not load the price.'));return null}return data}
async function payOpen(plan,cyc){PAY.plan=plan;PAY.cyc=cyc;PAY.coupon='';PAY.p=null;PAY.method=null;PAY.q=await payQuote();if(!PAY.q)return;
 PAY.method=PAY.q.qris?'qris':(!PAY.q.percent&&(PAY.q.paypal_link||PAY.q.paypal_button))?'paypal':null;payShow('quote');if(!$('payDlg').open)$('payDlg').showModal()}
async function payShow(step){const d=$('payDlgB'),q=PAY.q;if(!q)return;if(!$('payDlg').open)$('payDlg').showModal();
 const head=`<div class="payhd"><div><small class="note">${pT('Langganan','Subscription')}</small><h3>${esc(PLAN_L[PAY.plan])} · ${esc(payCyc(PAY.cyc))}</h3></div><button type="button" class="cic2" data-payx aria-label="${pT('Tutup','Close')}">✕</button></div>`;
 if(step==='quote'){const free=+q.amount_usd<=0;const ppOK=!q.percent&&!!(q.paypal_link||q.paypal_button);if(PAY.method==='paypal'&&!ppOK)PAY.method=q.qris?'qris':null;const mOK=!!(q.qris||ppOK);
  d.innerHTML=head+`<div class="paysum"><div><span>${pT('Harga','Price')}</span><b>${payUSD(q.base_usd)}</b></div>${q.percent?`<div class="disc"><span>${pT('Diskon','Discount')} ${esc(q.coupon||'')} (${q.percent}%)</span><b>−${payUSD(q.base_usd-q.amount_usd)}</b></div>`:''}<div class="tot"><span>${pT('Total','Total')}</span><b>${free?pT('Gratis','Free'):payUSD(q.amount_usd)}</b></div>${!free?`<small class="note">≈ ${payIDR(q.amount_idr)} ${pT('kalau bayar pakai QRIS','if you pay with QRIS')}</small>`:''}</div>
   <form class="paycp" id="payCpF"><label class="flbl" for="payCp">${pT('Kode kupon','Coupon code')}</label><div class="payin"><input id="payCp" autocomplete="off" maxlength="32" placeholder="${pT('mis. HEMAT50','e.g. SAVE50')}" value="${esc(PAY.coupon)}"><button class="btn ghost sm" type="submit">${PAY.coupon&&q.coupon?pT('Ganti','Change'):pT('Pakai','Apply')}</button>${q.coupon?`<button class="lnk" type="button" data-cprm>${pT('Hapus','Remove')}</button>`:''}</div><p class="lmsg" id="payCpMsg" role="status">${q.coupon_error?esc(pT(...(COUP_ERR[q.coupon_error]||COUP_ERR.not_found))):q.coupon?`✓ ${pT('Kupon dipakai','Coupon applied')}: −${q.percent}%`:''}</p></form>
   ${free?`<p class="note">${pT('Kupon menanggung seluruh biaya. Paket langsung aktif tanpa pembayaran.','The coupon covers the full price. The plan activates right away with no payment.')}</p>`:mOK?`<fieldset class="paymeth"><legend class="flbl">${pT('Metode pembayaran','Payment method')}</legend>
     ${q.qris?`<label class="pm${PAY.method==='qris'?' on':''}"><input type="radio" name="paym" value="qris"${PAY.method==='qris'?' checked':''}><span><b>QRIS</b><small>${pT('Bank, GoPay, OVO, DANA, ShopeePay','Any Indonesian bank or e-wallet')}</small></span><em>${payIDR(q.amount_idr)}</em></label>`:''}${q.percent&&(q.paypal_link||q.paypal_button)?`<p class="note" style="margin:0">${pT('Pembayaran dengan kupon hanya bisa lewat QRIS.','Payments with a coupon can only use QRIS.')}</p>`:''}
     ${ppOK?`<label class="pm${PAY.method==='paypal'?' on':''}"><input type="radio" name="paym" value="paypal"${PAY.method==='paypal'?' checked':''}><span><b>PayPal</b><small>${q.paypal_button?pT('Langganan otomatis tiap '+(PAY.cyc==='yearly'?'tahun':'bulan')+', kartu atau saldo PayPal','Auto-renews every '+(PAY.cyc==='yearly'?'year':'month')+', card or PayPal balance'):pT('Kartu kredit/debit atau saldo PayPal','Card or PayPal balance')}</small></span><em>${payUSD(q.amount_usd)}</em></label>`:''}</fieldset>`:`<p class="note" style="color:var(--red)">${pT('Metode pembayaran belum diatur admin. Coba lagi nanti.','Payment methods are not set up yet. Please try again later.')}</p>`}
   <div class="payact"><button type="button" class="btn" id="payGo"${!free&&(!mOK||!PAY.method)?' disabled':''}>${free?pT('Aktifkan paket','Activate plan'):pT('Lanjut ke pembayaran','Continue to payment')}</button></div>`;
  return}
 if(step==='pay'){const p=PAY.p;if(!p)return;const isQ=p.method==='qris';let qr='';if(isQ)qr=await paySigned(q.qris_path);
  let pp=q.paypal_link||'';if(pp&&!/^https?:\/\//i.test(pp))pp='https://'+pp;if(/paypal\.me\/[^/?#]+\/?$/i.test(pp))pp=pp.replace(/\/?$/,'/'+(+p.amount_usd).toFixed(2)+'USD');
  d.innerHTML=head+`<div class="payamt"><small class="note">${pT('Jumlah yang harus dibayar','Amount to pay')}</small><b>${isQ?payIDR(p.amount_idr):payUSD(p.amount_usd)}</b>${p.coupon?`<small class="note">${pT('termasuk diskon','includes')} ${esc(p.coupon)} (−${p.percent}%)</small>`:''}</div>
   ${isQ?`<div class="payqr">${qr?`<img src="${esc(qr)}" alt="QRIS ${esc(q.qris_name||'te.threal')}">`:`<p class="note">${pT('Gambar QRIS belum tersedia.','QRIS image unavailable.')}</p>`}${q.qris_name?`<b>${esc(q.qris_name)}</b>`:''}<p class="note">${pT('Scan pakai aplikasi bank atau e-wallet, lalu bayar tepat sesuai jumlah di atas.','Scan with your bank or e-wallet app and pay the exact amount above.')}</p></div>`
   :q.paypal_button&&!p.percent?`<form class="payqr" action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_blank"><input type="hidden" name="cmd" value="_s-xclick"><input type="hidden" name="hosted_button_id" value="${esc(q.paypal_button)}"><input type="hidden" name="currency_code" value="USD"><input type="hidden" name="custom" value="${esc(p.id)}"><button class="btn" type="submit">${pT('Langganan via PayPal','Subscribe with PayPal')} ↗</button><p class="note">${pT(`Kamu berlangganan ${payUSD(p.amount_usd)} per ${p.cycle==='yearly'?'tahun':'bulan'}, ditagih otomatis oleh PayPal. Bisa berhenti kapan saja dari akun PayPal kamu. Setelah selesai, simpan screenshot bukti pembayaran.`,`You subscribe for ${payUSD(p.amount_usd)} per ${p.cycle==='yearly'?'year':'month'}, billed automatically by PayPal. You can cancel any time in your PayPal account. When done, take a screenshot of the receipt.`)}</p></form>`
   :pp?`<div class="payqr"><a class="btn" href="${esc(pp)}" target="_blank" rel="noopener noreferrer">${pT('Bayar di PayPal','Pay on PayPal')} ↗</a><p class="note">${pT('Bayar tepat','Pay exactly')} ${payUSD(p.amount_usd)}. ${pT('Setelah selesai, simpan screenshot bukti pembayaran.','When done, take a screenshot of the receipt.')}</p></div>`:`<p class="note" style="color:var(--red)">${pT('Pembayaran PayPal untuk harga diskon belum tersedia. Batalkan tagihan ini lalu pilih QRIS.','PayPal is not available for discounted prices yet. Cancel this payment and choose QRIS.')}</p>`}
   ${q.note?`<p class="note">${esc(q.note)}</p>`:''}
   <form class="payup" id="payUpF"><label class="flbl" for="payFile">${pT('Upload bukti pembayaran','Upload payment proof')}</label><input type="file" id="payFile" accept="image/png,image/jpeg,image/webp,application/pdf" required><input id="payNote" maxlength="300" placeholder="${pT('Catatan (opsional), mis. nama pengirim','Note (optional), e.g. sender name')}"><div class="payact"><button type="button" class="lnk" data-paycancel2>${pT('Batalkan tagihan','Cancel payment')}</button><button class="btn" type="submit" id="payUpBtn">${pT('Kirim bukti','Send proof')}</button></div><p class="lmsg" id="payUpMsg" role="status"></p></form>`;
  return}
 if(step==='done'){d.innerHTML=head+`<div class="paydone"><div class="pdic">✓</div><h3>${pT('Bukti terkirim','Proof sent')}</h3><p class="note">${pT('Admin akan memeriksa pembayaran kamu. Paket langsung aktif setelah disetujui, dan kamu dapat notifikasi.','An admin will check your payment. The plan activates once approved, and you will get a notification.')}</p><button type="button" class="btn" data-payx>${pT('Selesai','Done')}</button></div>`;return}
 if(step==='active'){d.innerHTML=head+`<div class="paydone"><div class="pdic">🎉</div><h3>${pT('Paket aktif!','Plan activated!')}</h3><p class="note">${esc(PLAN_L[PAY.plan])} ${esc(payCyc(PAY.cyc))} ${pT('sudah bisa dipakai sekarang.','is ready to use now.')}</p><button type="button" class="btn" data-payx>${pT('Mulai pakai','Start using it')}</button></div>`}}
$('payDlg').addEventListener('click',async e=>{const d=$('payDlgB');
 if(e.target===$('payDlg')||e.target.closest('[data-payx]')){$('payDlg').close();return}
 if(e.target.closest('[data-cprm]')){PAY.coupon='';PAY.q=await payQuote();payShow('quote');return}
 const r=e.target.closest('input[name="paym"]');if(r){PAY.method=r.value;d.querySelectorAll('.pm').forEach(l=>l.classList.toggle('on',l.contains(r)));$('payGo').disabled=false;return}
 if(e.target.closest('[data-paycancel2]')){if(!confirm(pT('Batalkan tagihan ini?','Cancel this payment?')))return;await sb.rpc('payment_cancel',{p_id:PAY.p.id});$('payDlg').close();payLoadMine();return}
 if(e.target.closest('#payGo')){if(PAY.busy)return;PAY.busy=true;const b=$('payGo');b.disabled=true;
  const {data,error}=await sb.rpc('payment_create',{p_plan:PAY.plan,p_cycle:PAY.cyc,p_method:PAY.method||'qris',p_coupon:PAY.coupon||null});PAY.busy=false;
  if(error){b.disabled=false;const m=String(error.message||'');const k=(m.match(/coupon_(\w+)/)||[])[1];toast(k&&COUP_ERR[k]?pT(...COUP_ERR[k]):pT('Gagal membuat tagihan. Coba lagi.','Could not create the payment. Try again.'));return}
  PAY.p=data;payLoadMine();if(data.status==='approved'){try{const {data:pr}=await sb.from('profiles').select('*').eq('id',me.id).single();if(pr)Object.assign(profile,pr)}catch(x){}if(typeof loadPlan==='function')loadPlan();renderSub();payShow('active')}else payShow('pay')}});
$('payDlg').addEventListener('submit',async e=>{if(e.target.id!=='payCpF'&&e.target.id!=='payUpF')return;e.preventDefault();
 if(e.target.id==='payCpF'){PAY.coupon=$('payCp').value.trim().toUpperCase();PAY.q=await payQuote();payShow('quote');return}
 if(e.target.id==='payUpF'){const f=$('payFile').files[0];const msg=$('payUpMsg');if(!f)return;if(f.size>15*1024*1024){msg.textContent=pT('File terlalu besar.','File is too large.');return}
  const btn=$('payUpBtn');btn.disabled=true;msg.textContent=pT('Mengunggah…','Uploading…');
  const blob=await payShrink(f);if(blob.size>2*1024*1024){btn.disabled=false;msg.textContent=pT('File terlalu besar (maks. 2 MB).','File is too large (max 2 MB).');return}
  let path='';try{const r=await fetch(FN_PP+'?op=put&pay='+encodeURIComponent(PAY.p.id),{method:'POST',headers:{...(await ppAuth()),'Content-Type':blob.type||f.type},body:blob});const j=await r.json().catch(()=>({}));
   if(!r.ok){btn.disabled=false;msg.textContent=j.error==='too_large'?pT('File terlalu besar (maks. 2 MB).','File is too large (max 2 MB).'):j.error==='bad_type'?pT('Format harus JPG, PNG, WEBP, atau PDF.','Use JPG, PNG, WEBP or PDF.'):pT('Upload gagal. Coba lagi.','Upload failed. Try again.');return}path=j.path}
  catch(e){btn.disabled=false;msg.textContent=pT('Upload gagal. Periksa koneksi lalu coba lagi.','Upload failed. Check your connection and try again.');return}
  const {data,error}=await sb.rpc('payment_submit',{p_id:PAY.p.id,p_path:path,p_note:$('payNote').value.trim()||null});if(error){btn.disabled=false;msg.textContent=pT('Gagal mengirim bukti.','Could not send the proof.');return}
  PAY.p=data;payLoadMine();payShow('done')}});
/* ---- Admin: pembayaran, kupon, pengaturan ---- */
function coupLeft(t){const ms=Date.parse(t)-Date.now();if(ms<=0)return pT('sudah lewat','expired');const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);return pT('sisa ','')+(d?d+pT(' hari ','d '):'')+(d<3&&h?h+pT(' jam ','h '):'')+(!d&&!h?m+pT(' menit','m'):'')+pT('',' left')}
async function payAdmLoad(){const box=$('payAdm');if(!box)return;if(!(profile&&profile.is_admin)){box.hidden=true;return}box.hidden=false;const A=PAY.adm;
 try{if(A.tab==='pay'){let q=sb.from('payments').select('*, profiles:user_id(name,email)').order('created_at',{ascending:false}).limit(100);if(A.filter==='review')q=q.in('status',['review','pending']);const {data}=await q;A.list=data||[]}
  if(A.tab==='coupon'){const {data}=await sb.from('coupons').select('*').order('created_at',{ascending:false});A.coupons=data||[]}
  if(A.tab==='set'){const {data}=await sb.from('pay_settings').select('*').eq('id',1).single();A.set=data}}catch(e){}payAdmDraw()}
async function payAdmDraw(){const box=$('payAdm');const A=PAY.adm;const en=LANG==='en';
 const tabs=`<div class="mhead" style="margin-bottom:10px"><h3 style="margin:0">${pT('Pembayaran','Payments')}</h3></div><div class="chips" role="tablist" style="margin-bottom:12px">${[['pay',pT('Tagihan','Payments')],['coupon',pT('Kupon','Coupons')],['set',pT('Pengaturan','Settings')]].map(([k,l])=>`<button type="button" class="chip${A.tab===k?' on':''}" data-patab="${k}" role="tab" aria-selected="${A.tab===k}">${l}${k==='pay'&&A.list.filter(p=>p.status==='review').length?` <i class="pcnt">${A.list.filter(p=>p.status==='review').length}</i>`:''}</button>`).join('')}</div>`;
 let body='';
 if(A.tab==='pay'){body=`<div class="chips" style="margin-bottom:10px">${[['review',pT('Perlu dicek','To review')],['all',pT('Semua','All')]].map(([k,l])=>`<button type="button" class="chip sm${A.filter===k?' on':''}" data-pafil="${k}">${l}</button>`).join('')}</div>`+
  (A.list.length?`<div class="scroll"><table class="stack"><thead><tr><th>${pT('Pengguna','User')}</th><th>${pT('Paket','Plan')}</th><th>${pT('Jumlah','Amount')}</th><th>Status</th><th>${pT('Bukti','Proof')}</th><th>${pT('Aksi','Actions')}</th></tr></thead><tbody>${A.list.map(p=>{const u=p.profiles||{};return `<tr><td data-l="${pT('Pengguna','User')}"><b>${esc(u.name||'—')}</b><br><small class="note">${esc(u.email||'')}</small></td><td data-l="${pT('Paket','Plan')}">${esc(PLAN_L[p.plan])} ${esc(payCyc(p.cycle))}<br><small class="note">${new Date(p.created_at).toLocaleString(LOC(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</small></td><td data-l="${pT('Jumlah','Amount')}">${p.method==='qris'?'QRIS '+payIDR(p.amount_idr):p.method==='paypal'?'PayPal '+payUSD(p.amount_usd):pT('Kupon','Coupon')}${p.coupon?`<br><small class="note">${esc(p.coupon)} −${p.percent}%</small>`:''}</td><td data-l="Status">${payStTag(p.status)}${p.user_note?`<br><small class="note">“${esc(p.user_note)}”</small>`:''}</td><td data-l="${pT('Bukti','Proof')}">${p.proof_path?`<button type="button" class="lnk" data-paproof="${esc(p.id)}">${pT('Lihat bukti','View proof')}</button>`:p.proof_deleted_at?`<small class="note">${pT('Dihapus otomatis (30 hari)','Auto-deleted (30 days)')}</small>`:'—'}</td><td data-l="${pT('Aksi','Actions')}">${p.status==='review'||p.status==='pending'?`<div class="bpbtns"><button type="button" class="btn sm" data-paok="${esc(p.id)}">${pT('Setujui','Approve')}</button><button type="button" class="btn ghost sm" data-pano="${esc(p.id)}">${pT('Tolak','Reject')}</button></div>`:p.admin_note?`<small class="note">${esc(p.admin_note)}</small>`:''}</td></tr>`}).join('')}</tbody></table></div>`:`<p class="note">${A.filter==='review'?pT('Belum ada pembayaran yang perlu dicek.','No payments to review.'):pT('Belum ada pembayaran.','No payments yet.')}</p>`)}
 if(A.tab==='coupon'){body=`<form class="coupf" id="coupF"><div class="coupg"><label>${pT('Kode','Code')}<input name="code" required maxlength="32" pattern="[A-Za-z0-9_\\-]{3,32}" placeholder="HEMAT50" autocomplete="off"></label><label>${pT('Diskon (%)','Discount (%)')}<input name="percent" type="number" min="1" max="100" step="1" required placeholder="50"></label><label>${pT('Batas pemakaian','Max uses')}<input name="max" type="number" min="1" step="1" placeholder="${pT('tanpa batas','unlimited')}"></label><label>${pT('Berlaku selama (hari)','Valid for (days)')}<input name="days" type="number" min="0" max="3650" step="1" placeholder="${pT('tanpa batas','no limit')}"></label><label>${pT('+ jam','+ hours')}<input name="hours" type="number" min="0" max="23" step="1" placeholder="0"></label></div><p class="note" id="coupExp" style="margin:0" data-nt>${pT('Tanpa tanggal kedaluwarsa.','No expiry.')}</p>
  <div class="coupg2"><fieldset><legend class="flbl">${pT('Berlaku untuk paket','Plans')}</legend><label class="ck"><input type="checkbox" name="plans" value="standard" checked> Standard</label><label class="ck"><input type="checkbox" name="plans" value="pro" checked> Pro</label></fieldset><fieldset><legend class="flbl">${pT('Periode','Billing period')}</legend><label class="ck"><input type="checkbox" name="cycles" value="monthly" checked> ${pT('Bulanan','Monthly')}</label><label class="ck"><input type="checkbox" name="cycles" value="yearly" checked> ${pT('Tahunan','Yearly')}</label></fieldset><label style="flex:1">${pT('Catatan (internal)','Note (internal)')}<input name="note" maxlength="120" placeholder="${pT('mis. promo Ramadan','e.g. launch promo')}"></label></div>
  <div class="bpbtns"><button class="btn sm" type="submit">${pT('Buat kupon','Create coupon')}</button><span class="lmsg" id="coupMsg" role="status"></span></div></form>`+
  (A.coupons.length?`<div class="scroll" style="margin-top:14px"><table class="stack"><thead><tr><th>${pT('Kode','Code')}</th><th>${pT('Diskon','Discount')}</th><th>${pT('Dipakai','Used')}</th><th>${pT('Berlaku','Valid')}</th><th>${pT('Untuk','For')}</th><th>Status</th><th></th></tr></thead><tbody>${A.coupons.map(c=>{const exp=c.expires_at&&Date.parse(c.expires_at)<Date.now(),full=c.max_uses&&c.used>=c.max_uses;const st=!c.active?pT('Nonaktif','Off'):exp?pT('Kedaluwarsa','Expired'):full?pT('Habis','Used up'):pT('Aktif','Active');
   return `<tr><td data-l="${pT('Kode','Code')}"><b class="mono">${esc(c.code)}</b>${c.note?`<br><small class="note">${esc(c.note)}</small>`:''}</td><td data-l="${pT('Diskon','Discount')}"><b>${c.percent}%</b>${c.percent===100?` <small class="note">${pT('gratis','free')}</small>`:''}</td><td data-l="${pT('Dipakai','Used')}">${c.used}${c.max_uses?' / '+c.max_uses:''}</td><td data-l="${pT('Berlaku','Valid')}">${c.expires_at?`${new Date(c.expires_at).toLocaleString(LOC(),{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}<br><small class="note">${coupLeft(c.expires_at)}</small>`:pT('Tanpa batas','No end')}</td><td data-l="${pT('Untuk','For')}">${(c.plans&&c.plans.length?c.plans.map(k=>PLAN_L[k]).join(', '):pT('Semua paket','All plans'))} · ${(c.cycles&&c.cycles.length===1?payCyc(c.cycles[0]):pT('semua periode','any period'))}</td><td data-l="Status">${esc(st)}</td><td><div class="bpbtns"><button type="button" class="lnk" data-cptog="${esc(c.code)}">${c.active?pT('Matikan','Turn off'):pT('Aktifkan','Turn on')}</button><button type="button" class="lnk" style="color:var(--red)" data-cpdel="${esc(c.code)}">${pT('Hapus','Delete')}</button></div></td></tr>`}).join('')}</tbody></table></div>`:`<p class="note" style="margin-top:12px">${pT('Belum ada kupon.','No coupons yet.')}</p>`)}
 if(A.tab==='set'){const s=A.set||{prices:{standard:{},pro:{}}};const qr=s.qris_path?await paySigned(s.qris_path):'';const pr=s.prices||{standard:{},pro:{}};
  body=`<form class="payset" id="paySetF"><div class="psg"><div class="psqr">${qr?`<img src="${esc(qr)}" alt="QRIS">`:`<div class="psqr0">${pT('Belum ada QRIS','No QRIS yet')}</div>`}<label class="btn ghost sm" for="paySetQr">${pT('Upload gambar QRIS','Upload QRIS image')}</label><input type="file" id="paySetQr" accept="image/png,image/jpeg,image/webp" hidden></div>
   <div class="psf"><label>${pT('Nama merchant QRIS','QRIS merchant name')}<input name="qris_name" maxlength="80" value="${esc(s.qris_name||'')}" placeholder="te.threal"></label><label>${pT('Link PayPal','PayPal link')}<input name="paypal_link" maxlength="200" value="${esc(s.paypal_link||'')}" placeholder="https://paypal.me/namakamu"></label><div class="psp"><span class="flbl">${pT('ID tombol langganan PayPal','PayPal subscription button IDs')}</span>${[['standard','monthly'],['standard','yearly'],['pro','monthly'],['pro','yearly']].map(([p,c])=>`<label>${PLAN_L[p]} ${payCyc(c)}<input name="bt_${p}_${c}" maxlength="20" autocomplete="off" value="${esc(((s.paypal_buttons||{})[p]||{})[c]||'')}" placeholder="hosted_button_id"></label>`).join('')}<small class="note" style="grid-column:1/-1;margin:0">${pT('PayPal hanya untuk pembelian tanpa kupon. Pembeli yang pakai kupon bayar lewat QRIS.','PayPal is only for purchases without a coupon. Buyers with a coupon pay by QRIS.')}</small></div>
   <div class="psrate"><label>${pT('Kurs QRIS (Rp per 1 USD)','QRIS rate (IDR per 1 USD)')}<input name="idr_rate" type="number" min="1000" step="1" value="${esc(String(s.idr_rate||16500))}"${s.rate_auto!==false?' readonly':''}></label><button type="button" class="btn ghost sm" id="payRateNow">${pT('Update kurs sekarang','Update rate now')}</button></div>
   <label class="ck"><input type="checkbox" name="rate_auto"${s.rate_auto!==false?' checked':''}> ${pT('Kurs otomatis dari Wise (diperbarui tiap jam)','Automatic rate from Wise (updated hourly)')}</label>
   <small class="note" id="payRateInfo" style="margin:-4px 0 0">${s.rate_updated_at?pT('Terakhir diperbarui','Last updated')+' '+new Date(s.rate_updated_at).toLocaleString(LOC(),{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})+(s.rate_source?' · '+esc(s.rate_source):''):pT('Belum pernah diperbarui otomatis.','Not updated automatically yet.')}</small>
   <div class="psp"><span class="flbl">${pT('Harga (USD)','Prices (USD)')}</span>${[['standard','monthly'],['standard','yearly'],['pro','monthly'],['pro','yearly']].map(([p,c])=>`<label>${PLAN_L[p]} ${payCyc(c)}<input name="pr_${p}_${c}" type="number" min="0" step="0.01" value="${esc(String((pr[p]||{})[c]??''))}"></label>`).join('')}</div>
   <label>${pT('Catatan untuk pembeli (opsional)','Note for buyers (optional)')}<input name="note" maxlength="200" value="${esc(s.note||'')}" placeholder="${pT('mis. verifikasi maks. 1x24 jam','e.g. verified within 24 hours')}"></label></div></div>
   <div class="bpbtns"><button class="btn sm" type="submit">${pT('Simpan pengaturan','Save settings')}</button><span class="lmsg" id="paySetMsg" role="status"></span></div><p class="note">${pT('Harga dan kurs di sini otomatis dipakai di halaman paket website dan saat checkout.','Prices and the rate here are used on the website pricing page and at checkout.')} ${pT('Bukti pembayaran dikompres otomatis (sekitar 100 KB) dan disimpan di Google Drive admin, folder “te.threal – Bukti Pembayaran”.','Payment proofs are compressed (about 100 KB) and saved to the admin’s Google Drive, folder “te.threal – Bukti Pembayaran”.')}</p></form>`}
 box.innerHTML=tabs+body}
$('payAdm').addEventListener('click',async e=>{const A=PAY.adm;const t=e.target.closest('[data-patab]'),f=e.target.closest('[data-pafil]');
 if(t){A.tab=t.dataset.patab;payAdmLoad();return}if(f){A.filter=f.dataset.pafil;payAdmLoad();return}
 const pv=e.target.closest('[data-paproof]');if(pv){const w=window.open('','_blank');const u=await payProofUrl(pv.dataset.paproof);if(u==='gone'||!u){if(w)w.close();toast(u==='gone'?pT('Bukti tidak ditemukan di Drive.','Proof not found in Drive.'):pT('Gagal membuka bukti.','Could not open the proof.'));return}if(w)w.location=u;else window.open(u,'_blank');return}
 const ok=e.target.closest('[data-paok]'),no=e.target.closest('[data-pano]');
 if(ok||no){const id=(ok||no).dataset.paok||(ok||no).dataset.pano;let note=null;if(ok){if(!confirm(pT('Setujui pembayaran ini dan aktifkan paketnya?','Approve this payment and activate the plan?')))return}else{note=prompt(pT('Alasan ditolak (dikirim ke pengguna):','Reason (sent to the user):'),pT('Nominal atau bukti pembayaran belum sesuai.','The amount or proof does not match.'));if(note===null)return}
  const {error}=await sb.rpc('payment_decide',{p_id:id,p_approve:!!ok,p_note:note});if(error){toast(pT('Gagal menyimpan.','Could not save.'));return}toast(ok?pT('Pembayaran disetujui, paket aktif','Approved, plan activated'):pT('Pembayaran ditolak','Payment rejected'));payAdmLoad();if(typeof loadUsers==='function')loadUsers();return}
 const tg=e.target.closest('[data-cptog]');if(tg){const c=A.coupons.find(x=>x.code===tg.dataset.cptog);if(!c)return;await sb.from('coupons').update({active:!c.active}).eq('code',c.code);payAdmLoad();return}
 const dl=e.target.closest('[data-cpdel]');if(dl){if(!confirm(pT(`Hapus kupon ${dl.dataset.cpdel}?`,`Delete coupon ${dl.dataset.cpdel}?`)))return;await sb.from('coupons').delete().eq('code',dl.dataset.cpdel);payAdmLoad()}});
$('payAdm').addEventListener('input',e=>{const fm=e.target.form;if(!fm||fm.id!=='coupF'||!/^(days|hours)$/.test(e.target.name))return;const dd=Math.max(0,+fm.elements.days.value||0),hh=Math.max(0,+fm.elements.hours.value||0);$('coupExp').textContent=dd||hh?pT('Kedaluwarsa: ','Expires: ')+new Date(Date.now()+(dd*24+hh)*36e5).toLocaleString(LOC(),{weekday:'short',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):pT('Tanpa tanggal kedaluwarsa.','No expiry.')});
$('payAdm').addEventListener('change',e=>{if(e.target.name==='rate_auto'){const i=e.target.form.elements.idr_rate;i.readOnly=e.target.checked}});
$('payAdm').addEventListener('click',async e=>{if(e.target.id!=='payRateNow')return;const b=e.target,info=$('payRateInfo');b.disabled=true;info.textContent=pT('Mengambil kurs…','Fetching rate…');
 try{const {data:{session}}=await sb.auth.getSession();const r=await fetch((CFG.SUPABASE_URL||'').replace(/\/$/,'')+'/functions/v1/pay-rate',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+(session&&session.access_token||''),apikey:CFG.SUPABASE_ANON_KEY},body:'{}'});const j=await r.json().catch(()=>({}));
  if(!r.ok||!j.idr_rate)throw 0;const f=$('paySetF');if(f)f.elements.idr_rate.value=j.idr_rate;info.textContent=pT('Kurs baru','New rate')+': Rp'+j.idr_rate.toLocaleString('id-ID')+' ('+j.rate_source+', '+new Date(j.rate_updated_at).toLocaleTimeString(LOC(),{hour:'2-digit',minute:'2-digit'})+')';if(PAY.adm.set)Object.assign(PAY.adm.set,j);loadPubPrices()}
 catch(x){info.textContent=pT('Gagal mengambil kurs. Coba lagi nanti.','Could not fetch the rate. Try again later.')}b.disabled=false});
$('payAdm').addEventListener('change',async e=>{if(e.target.id!=='paySetQr')return;const f=e.target.files[0];if(!f)return;const msg=$('paySetMsg');if(f.size>5*1024*1024){msg.textContent=pT('Maks. 5 MB.','Max 5 MB.');return}
 msg.textContent=pT('Mengunggah…','Uploading…');const path=`settings/qris-${Date.now()}.${f.type==='image/png'?'png':f.type==='image/webp'?'webp':'jpg'}`;const up=await sb.storage.from('payments').upload(path,f,{contentType:f.type});
 if(up.error){msg.textContent=pT('Upload gagal.','Upload failed.');return}const {error}=await sb.from('pay_settings').update({qris_path:path,updated_at:new Date().toISOString()}).eq('id',1);msg.textContent=error?pT('Gagal menyimpan.','Could not save.'):pT('QRIS tersimpan.','QRIS saved.');payAdmLoad()});
$('payAdm').addEventListener('submit',async e=>{e.preventDefault();const fm=e.target;
 if(fm.id==='coupF'){const g=n=>fm.elements[n].value.trim();const msg=$('coupMsg');const code=g('code').toUpperCase();const pct=Math.round(+g('percent'));
  if(!/^[A-Z0-9_-]{3,32}$/.test(code)){msg.textContent=pT('Kode 3–32 huruf/angka.','Code must be 3–32 letters/numbers.');return}if(!(pct>=1&&pct<=100)){msg.textContent=pT('Diskon 1–100%.','Discount must be 1–100%.');return}
  const plans=[...fm.querySelectorAll('input[name="plans"]:checked')].map(x=>x.value),cycles=[...fm.querySelectorAll('input[name="cycles"]:checked')].map(x=>x.value);
  if(!plans.length||!cycles.length){msg.textContent=pT('Pilih minimal satu paket dan satu periode.','Pick at least one plan and one period.');return}
  const dd=Math.max(0,Math.round(+g('days')||0)),hh=Math.max(0,Math.round(+g('hours')||0));const exp=dd||hh?new Date(Date.now()+(dd*24+hh)*36e5).toISOString():null;const row={code,percent:pct,max_uses:g('max')?Math.max(1,Math.round(+g('max'))):null,expires_at:exp,plans:plans.length===2?null:plans,cycles:cycles.length===2?null:cycles,note:g('note')||null,active:true};
  const {error}=await sb.from('coupons').insert(row);if(error){msg.textContent=/duplicate|unique/i.test(error.message)?pT('Kode sudah dipakai.','That code already exists.'):pT('Gagal membuat kupon.','Could not create the coupon.');return}
  toast(pT(`Kupon ${code} dibuat`,`Coupon ${code} created`));payAdmLoad();return}
 if(fm.id==='paySetF'){const g=n=>fm.elements[n].value.trim();const msg=$('paySetMsg');const num=n=>{const v=parseFloat(g(n));return isFinite(v)&&v>=0?v:null};
  const prices={standard:{monthly:num('pr_standard_monthly'),yearly:num('pr_standard_yearly')},pro:{monthly:num('pr_pro_monthly'),yearly:num('pr_pro_yearly')}};
  if([prices.standard.monthly,prices.standard.yearly,prices.pro.monthly,prices.pro.yearly].some(v=>v===null)){msg.textContent=pT('Isi semua harga.','Fill in all prices.');return}
  let link=g('paypal_link');if(link&&!/^https:\/\/(www\.)?(paypal\.me|paypal\.com)\//i.test(link.startsWith('http')?link:'https://'+link)){msg.textContent=pT('Link PayPal harus paypal.me atau paypal.com.','The PayPal link must be paypal.me or paypal.com.');return}
  const bt=n=>{const v=g(n).replace(/\s/g,'').toUpperCase();return v||null};const buttons={standard:{monthly:bt('bt_standard_monthly'),yearly:bt('bt_standard_yearly')},pro:{monthly:bt('bt_pro_monthly'),yearly:bt('bt_pro_yearly')}};
  if(Object.values(buttons).some(o=>Object.values(o).some(v=>v&&!/^[A-Z0-9]{6,20}$/.test(v)))){msg.textContent=pT('ID tombol PayPal hanya huruf dan angka.','PayPal button IDs are letters and numbers only.');return}
  const {error}=await sb.from('pay_settings').update({paypal_buttons:buttons,qris_name:g('qris_name')||null,paypal_link:link||null,idr_rate:Math.max(1000,Math.round(+g('idr_rate')||16500)),rate_auto:fm.elements.rate_auto.checked,prices,note:g('note')||null,updated_at:new Date().toISOString()}).eq('id',1);
  const old=(A0=>A0&&A0.prices)(PAY.adm.set),chg=old&&['standard','pro'].some(k=>['monthly','yearly'].some(c=>+((old[k]||{})[c])!==+prices[k][c]));
  msg.textContent=error?pT('Gagal menyimpan.','Could not save.'):pT('Tersimpan. Harga di website ikut berubah.','Saved. Website prices are updated.')+(chg?pT(' Jangan lupa ubah juga harga tombol langganan di PayPal.',' Remember to update the PayPal subscription button prices too.'):'');if(!error){PAY.adm.set={...PAY.adm.set,prices};loadPubPrices()}}});

})();
