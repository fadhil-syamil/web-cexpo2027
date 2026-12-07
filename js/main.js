/**
 * Campus Expo 2027 — render & interaksi.
 *
 * Semua isi halaman dibangun dari window.CEXPO_CONFIG (lihat js/config.js).
 * Tidak ada konten yang ditulis langsung di file ini.
 */
(function () {
  "use strict";

  var CFG = window.CEXPO_CONFIG || {};
  var TBA = "Segera diumumkan";
  var WIB = "Asia/Jakarta";

  /* ------------------------------------------------------------ utilitas */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function text(value, fallback) {
    var v = typeof value === "string" ? value.trim() : "";
    if (v !== "") return v;
    return fallback === undefined ? TBA : fallback;
  }

  function initials(name) {
    var parts = String(name || "")
      .replace(/[^A-Za-z0-9\s.-]/g, " ")
      .split(/[\s.-]+/)
      .filter(Boolean);
    if (!parts.length) return "—";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function setHtml(id, html) {
    var node = byId(id);
    if (node) node.innerHTML = html;
  }

  /* --------------------------------------------------------------- ikon */
  var ICONS = {
    calendar:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M8 3v4M16 3v4M3 10h18"></path></svg>',
    mic:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path></svg>',
    campus:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10 12 4l9 6"></path><path d="M5 10v9M10 10v9M14 10v9M19 10v9M3 21h18"></path></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"></path><path d="m7 11 5 5 5-5"></path><path d="M4 20h16"></path></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><path d="M17.5 6.5h.01"></path></svg>',
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>',
  };

  /* --------------------------------------------------- kondisi kosong */
  function emptyState(icon, title, message) {
    return (
      '<div class="empty-state">' +
      '<span class="empty-state__icon">' + icon + "</span>" +
      '<h3 class="empty-state__title">' + esc(title) + "</h3>" +
      '<p class="empty-state__text">' + esc(message) + "</p>" +
      "</div>"
    );
  }

  /* ------------------------------------------------- fallback gambar */
  function markMissing(img) {
    var wrap = img.closest(".media");
    if (!wrap) return;
    wrap.classList.add("is-missing");
    img.setAttribute("aria-hidden", "true");
  }

  function watchImages(root) {
    var images = (root || document).querySelectorAll("img");
    Array.prototype.forEach.call(images, function (img) {
      // Jangan pasang listener dua kali pada gambar yang sama.
      if (img.getAttribute("data-watch") === "1") return;
      img.setAttribute("data-watch", "1");

      // Browser kadang membatalkan pengambilan gambar (mis. elemennya bergeser
      // atau tab ditutup). Coba satu kali lagi sebelum menyatakan file hilang.
      function handleError() {
        if (img.getAttribute("data-retry") !== "1") {
          img.setAttribute("data-retry", "1");
          img.src = img.getAttribute("src");
          return;
        }
        markMissing(img);
      }

      img.addEventListener("error", handleError);

      // Gambar yang berhasil dimuat kembali boleh mencoba satu kali lagi
      // bila nanti dibatalkan browser, dan placeholder-nya dilepas.
      img.addEventListener("load", function () {
        img.removeAttribute("data-retry");
        img.removeAttribute("aria-hidden");
        var wrap = img.closest(".media");
        if (wrap) wrap.classList.remove("is-missing");
      });

      // Gambar "lazy" belum tentu sudah diambil browser: complete=true dengan
      // naturalWidth=0 belum tentu berarti file hilang. Untuk gambar lazy,
      // andalkan event "error" yang pasti keluar saat pengambilan benar-benar
      // gagal. Gambar yang dibuat JS selalu memasang listener di task yang
      // sama, jadi tidak ada yang lolos.
      var isLazy = img.getAttribute("loading") === "lazy";
      if (!isLazy && img.complete && img.naturalWidth === 0) {
        handleError();
      }
    });
  }

  function mediaFigure(src, alt, variant, label, loading) {
    return (
      '<figure class="media media--' + variant + '" data-label="' + esc(label) + '">' +
      '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="' +
      (loading || "lazy") +
      '" decoding="async">' +
      "</figure>"
    );
  }

  function mediaPlaceholder(variant, label) {
    return (
      '<figure class="media media--' + variant + ' is-missing" data-label="' + esc(label) + '"></figure>'
    );
  }

  /* --------------------------------------------------- tombol pendaftaran
   * Satu sumber untuk semua tombol pendaftaran: kalau FORM_URL terisi, tombol
   * membuka Google Form; kalau kosong, tombol tampil nonaktif. */
  function registrationCta(btnClass, label, withIcon) {
    var url = text(CFG.FORM_URL, "");
    var textLabel = label || "Isi formulir pendaftaran";
    var icon = withIcon === false ? "" : ICONS.arrow;

    if (url) {
      return (
        '<a class="btn ' + btnClass + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
        esc(textLabel) +
        icon +
        "</a>"
      );
    }

    return (
      '<button class="btn ' + btnClass + '" type="button" aria-disabled="true">Pendaftaran segera dibuka</button>'
    );
  }

  /* ------------------------------------------------------------- header */
  function renderBrand() {
    var name = text(CFG.EVENT_NAME, "Campus Expo 2027");
    var org = text(CFG.ORGANIZER, "");

    var nameEl = document.querySelector(".brand__name");
    var orgEl = document.querySelector(".brand__org");
    if (nameEl) nameEl.textContent = name;
    if (orgEl) orgEl.textContent = org;

    document.title = org ? name + " — " + org : name;

    var heroTitle = byId("hero-title");
    if (heroTitle) heroTitle.textContent = name;

    applyBrandLogo();
    applyFavicon();
  }

  /* Logo dan favicon bersifat opsional: keduanya baru dipakai kalau file-nya
   * benar-benar ada di assets/, sehingga tidak pernah ada gambar rusak. */
  function applyBrandLogo() {
    var img = byId("brand-logo");
    var mark = byId("brand-mark");
    if (!img || !mark) return;

    function show() {
      mark.classList.add("is-logo");
    }
    if (img.complete && img.naturalWidth > 0) {
      show();
      return;
    }
    img.addEventListener("load", show);
    img.addEventListener("error", function () {
      mark.classList.remove("is-logo");
    });
  }

  function applyFavicon() {
    var probe = new Image();
    probe.onload = function () {
      var link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/png";
      link.href = "assets/favicon.png";
      document.head.appendChild(link);
    };
    probe.src = "assets/favicon.png";
  }

  function renderNav() {
    var items = Array.isArray(CFG.NAV_ITEMS) ? CFG.NAV_ITEMS : [];
    setHtml(
      "nav-list",
      items
        .map(function (item) {
          return '<li><a href="#' + esc(item.id) + '">' + esc(item.label) + "</a></li>";
        })
        .join("")
    );

    // Semua tombol pendaftaran memakai helper yang sama: kalau FORM_URL
    // terisi -> tautan ke Google Form, kalau kosong -> tombol nonaktif
    // dengan label "Pendaftaran segera dibuka".
    setHtml("nav-cta", registrationCta("btn--sm btn--primary", "Pendaftaran", false));
  }

  /* --------------------------------------------------------------- hero */
  function eventDate() {
    if (!CFG.EVENT_DATE) return null;
    var date = new Date(CFG.EVENT_DATE);
    return isNaN(date.getTime()) ? null : date;
  }

  function dateLabel() {
    if (CFG.EVENT_DATE_LABEL) return CFG.EVENT_DATE_LABEL;
    var date = eventDate();
    if (!date) return TBA;
    try {
      return new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: WIB,
      }).format(date);
    } catch (err) {
      return date.toLocaleString("id-ID");
    }
  }

  function locationLine() {
    var loc = CFG.LOCATION || {};
    return [loc.name, loc.address, loc.city].filter(Boolean).join(", ");
  }

  function locationUrl() {
    var loc = CFG.LOCATION || {};
    return text(loc.maps_url, "");
  }

  function renderHero() {
    var kicker = byId("hero-kicker");
    if (kicker) kicker.textContent = text(CFG.HERO_KICKER, "");

    var lead = byId("hero-lead");
    if (lead) lead.textContent = text(CFG.HERO_LEAD, "");

    setHtml(
      "hero-actions",
      registrationCta("btn--primary") +
        '<a class="btn btn--on-dark" href="#rangkaian">Lihat rangkaian acara</a>'
    );

    var email = text(CFG.EMAIL, "");
    var maps = locationUrl();

    var rows = [
      { label: "Tema", value: text(CFG.THEME, TBA), pending: !text(CFG.THEME, "") },
      { label: "Tanggal", value: dateLabel(), pending: !eventDate() },
      {
        label: "Lokasi",
        value: locationLine(),
        href: maps ? maps : "",
        pending: !locationLine(),
      },
      {
        label: "Kontak",
        value: email,
        href: email ? "mailto:" + email : "",
        pending: !email,
      },
    ];

    setHtml(
      "hero-info",
      rows
        .map(function (row) {
          var value =
            '<span class="info-row__value' +
            (row.pending ? " info-row__value--pending" : "") +
            '">';
          if (row.href) {
            value +=
              '<a href="' + esc(row.href) + '"' +
              (row.href.indexOf("mailto:") === 0 ? "" : ' target="_blank" rel="noopener noreferrer"') +
              ">" +
              esc(row.value) +
              "</a>";
          } else {
            value += esc(row.value);
          }
          value += "</span>";

          return (
            '<div class="info-row">' +
            '<span class="info-row__label">' + esc(row.label) + "</span>" +
            value +
            "</div>"
          );
        })
        .join("")
    );

    var media = byId("hero-media");
    if (media) media.setAttribute("data-label", "Foto Campus Expo 2027");
  }

  /* ----------------------------------------------------------- tentang */
  function renderAbout() {
    var about = CFG.ABOUT || {};
    var paragraphs = Array.isArray(about.paragraphs) ? about.paragraphs : [];
    var goals = Array.isArray(about.goals) ? about.goals : [];

    setHtml(
      "about-text",
      paragraphs
        .map(function (p) {
          return "<p>" + esc(p) + "</p>";
        })
        .join("")
    );

    setHtml(
      "about-goals",
      goals
        .map(function (goal) {
          return (
            '<article class="goal">' +
            '<h3 class="goal__title">' + esc(goal.title) + "</h3>" +
            '<p class="goal__body">' + esc(goal.body) + "</p>" +
            "</article>"
          );
        })
        .join("")
    );
  }

  /* -------------------------------------------------------- rangkaian */
  function renderEventSeries() {
    var items = Array.isArray(CFG.EVENT_SERIES) ? CFG.EVENT_SERIES : [];
    if (!items.length) {
      setHtml(
        "rangkaian-list",
        emptyState(
          ICONS.calendar,
          "Rangkaian acara belum diumumkan",
          "Daftar kegiatan dan jam berlangsungnya diumumkan setelah penjadwalan selesai."
        )
      );
      return;
    }
    setHtml(
      "rangkaian-list",
      '<div class="card-grid">' +
        items
          .map(function (item) {
            return (
              '<article class="card">' +
              (item.subtitle ? '<p class="card__subtitle">' + esc(item.subtitle) + "</p>" : "") +
              '<h3 class="card__title">' + esc(item.title) + "</h3>" +
              '<p class="card__text">' + esc(item.description) + "</p>" +
              "</article>"
            );
          })
          .join("") +
        "</div>"
    );
  }

  /* ---------------------------------------------------------- pemateri */
  function renderSpeakers() {
    var items = Array.isArray(CFG.SPEAKERS) ? CFG.SPEAKERS : [];
    if (!items.length) {
      setHtml(
        "pemateri-list",
        emptyState(
          ICONS.mic,
          "Pemateri belum diumumkan",
          "Nama pemateri, sesi yang mereka bawakan, dan ringkasan pengalaman mereka diumumkan menyusul."
        )
      );
      return;
    }
    setHtml(
      "pemateri-list",
      '<div class="card-grid card-grid--people">' +
        items
          .map(function (person) {
            var photo = text(person.photo, "");
            var alt = "Foto " + text(person.name, "pemateri");
            var figure = photo
              ? mediaFigure(photo, alt, "portrait", initials(person.name))
              : mediaPlaceholder("portrait", initials(person.name));
            return (
              '<article class="person">' +
              figure +
              '<div class="person__body">' +
              '<h3 class="person__name">' + esc(text(person.name, "Nama menyusul")) + "</h3>" +
              (person.role ? '<p class="person__role">' + esc(person.role) + "</p>" : "") +
              (person.description ? '<p class="person__desc">' + esc(person.description) + "</p>" : "") +
              "</div>" +
              "</article>"
            );
          })
          .join("") +
        "</div>"
    );
  }

  /* ------------------------------------------------------------ kampus */
  /* Dua baris marquee: kartu diambil dari array CAMPUSES lalu dibagi
   * selang-seling. Tiap baris digandakan sekali supaya translateX -50%
   * mengulang isi tanpa lompatan. Kalau isi satu baris lebih sempit dari
   * lebar tampilan, baris itu diulang lagi supaya tidak ada ruang kosong
   * ketika kartunya bergerak. */
  var PLACEHOLDER_CAMPUS_COUNT = 6;
  var campusRows = [];
  var campusRepeats = [1, 1];
  var marqueePaused = false;

  function marqueeCard(item) {
    var name = text(item.name, "Nama menyusul");
    var figure;

    if (item.placeholder) {
      figure =
        '<span class="media media--marquee media--placeholder">' +
        '<span class="marquee-card__icon">' +
        ICONS.campus +
        "</span>" +
        "</span>";
    } else if (item.logo) {
      // Logo marquee dimuat seketika: gambarnya terus bergerak, dan browser
      // bisa membatalkan pengambilan "lazy" lalu memicu event error palsu.
      figure = mediaFigure(item.logo, name, "marquee", initials(name), "eager");
    } else {
      figure = mediaPlaceholder("marquee", initials(name));
    }

    return (
      '<div class="marquee-card">' +
      figure +
      '<p class="marquee-card__name">' + esc(name) + "</p>" +
      (item.city ? '<p class="marquee-card__city">' + esc(item.city) + "</p>" : "") +
      "</div>"
    );
  }

  /* Satu set = seluruh kartu sebuah baris. Set kedua dan set berikutnya
   * hanya pengisi visual, jadi disembunyikan dari pembaca layar supaya
   * daftar kampus tidak dibacakan berulang kali. */
  function marqueeSets(items, repeats) {
    var cards = items.map(marqueeCard).join("");
    var html = "";

    for (var i = 0; i < repeats; i++) {
      var fill = i > 0;
      html +=
        '<div class="marquee__set' + (fill ? " marquee__set--fill" : "") + '"' +
        (fill ? ' aria-hidden="true"' : "") +
        ">" +
        cards +
        "</div>";
    }

    return html;
  }

  function marqueeRow(items, reverse, repeats, label) {
    var sets = marqueeSets(items, repeats);

    return (
      '<div class="marquee' +
      (reverse ? " marquee--reverse" : "") +
      '" tabindex="0" role="group" aria-label="' + esc(label) + '"' +
      ' style="--marquee-repeats: ' + repeats + '">' +
      '<div class="marquee__track">' +
      '<div class="marquee__group">' +
      sets +
      "</div>" +
      '<div class="marquee__group marquee__group--clone" aria-hidden="true">' +
      sets +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

  function campusData() {
    var items = Array.isArray(CFG.CAMPUSES) ? CFG.CAMPUSES : [];

    if (!items.length) {
      items = [];
      for (var i = 0; i < PLACEHOLDER_CAMPUS_COUNT; i++) {
        items.push({ name: TBA, placeholder: true });
      }
    }

    var top = items.filter(function (_, index) { return index % 2 === 0; });
    var bottom = items.filter(function (_, index) { return index % 2 === 1; });
    if (!top.length) top = items;
    if (!bottom.length) bottom = items;

    return [top, bottom];
  }

  function campusMarkup(rows, repeats) {
    return (
      '<div class="marquee-block' +
      (marqueePaused ? " is-paused" : "") +
      '" id="kampus-marquee">' +
      marqueeRow(rows[0], false, repeats[0], "Daftar kampus, baris pertama") +
      marqueeRow(rows[1], true, repeats[1], "Daftar kampus, baris kedua") +
      '<div class="marquee-controls">' +
      '<button class="marquee-toggle" id="marquee-toggle" type="button" aria-pressed="false">Jeda animasi</button>' +
      '<span class="marquee-status" id="marquee-status" aria-live="polite">Animasi berjalan</span>' +
      "</div>" +
      "</div>"
    );
  }

  function renderCampuses() {
    // Selama daftar kampus belum ada, kalimat pengantar section tidak boleh
    // menjanjikan nama yang belum diumumkan.
    if (!Array.isArray(CFG.CAMPUSES) || !CFG.CAMPUSES.length) {
      var lead = document.querySelector("#kampus .section-lead");
      if (lead) {
        lead.textContent = "Daftar kampus yang hadir diumumkan menjelang hari acara.";
      }
    }

    campusRows = campusData();
    campusRepeats = [1, 1];
    setHtml("kampus-list", campusMarkup(campusRows, campusRepeats));
    initMarqueeToggle();
    fitMarqueeRows();
  }

  /* Berapa kali isi baris perlu diulang supaya baris selalu lebih lebar
   * dari area tampilan. Tanpa ini, baris yang hanya berisi sedikit
   * kampus akan menyisakan ruang kosong saat bergerak. */
  function measureRepeats() {
    var block = byId("kampus-marquee");
    var repeats = [1, 1];
    if (!block) return repeats;

    var marquees = block.querySelectorAll(".marquee");
    Array.prototype.forEach.call(marquees, function (marquee, index) {
      var set = marquee.querySelector(".marquee__set");
      var rowWidth = marquee.clientWidth;
      var setWidth = set ? set.getBoundingClientRect().width : 0;
      if (setWidth > 0 && rowWidth > 0) {
        repeats[index] = Math.max(1, Math.ceil(rowWidth / setWidth));
      }
    });

    return repeats;
  }

  function fitMarqueeRows() {
    var needed = measureRepeats();
    if (needed[0] === campusRepeats[0] && needed[1] === campusRepeats[1]) return;

    campusRepeats = needed;
    setHtml("kampus-list", campusMarkup(campusRows, campusRepeats));
    initMarqueeToggle();
    // Kartu logo baru dibuat, jadi pemantau gambar harus dipasang lagi.
    watchImages(byId("kampus-list"));
  }

  /* Lebar kartu mengecil di layar kecil, jadi jumlah pengulangan dihitung
   * ulang ketika ukuran jendela berubah. */
  function initMarqueeFit() {
    var timer = null;
    window.addEventListener("resize", function () {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(fitMarqueeRows, 150);
    });
  }

  /* Tombol jeda memberi cara menghentikan animasi yang berjalan terus
   * (WCAG 2.2.2), selain jeda otomatis saat kursor di atas baris.
   * Nama tombol tetap sama; statusnya dibaca lewat aria-pressed dan
   * teks status di sebelahnya. */
  function initMarqueeToggle() {
    var block = byId("kampus-marquee");
    var button = byId("marquee-toggle");
    var status = byId("marquee-status");
    if (!block || !button) return;

    function apply(paused) {
      marqueePaused = paused;
      block.classList.toggle("is-paused", paused);
      button.setAttribute("aria-pressed", paused ? "true" : "false");
      if (status) {
        status.textContent = paused ? "Animasi dijeda" : "Animasi berjalan";
      }
    }

    apply(marqueePaused);

    button.addEventListener("click", function () {
      apply(!marqueePaused);
    });
  }

  /* ----------------------------------------------------------- panduan */
  function renderDownloads() {
    var items = Array.isArray(CFG.DOWNLOADS) ? CFG.DOWNLOADS : [];
    if (!items.length) {
      setHtml(
        "panduan-list",
        emptyState(
          ICONS.download,
          "Dokumen belum tersedia",
          "Versi finalnya terbit menjelang hari acara dan bisa diunduh dari sini."
        )
      );
      return;
    }
    setHtml(
      "panduan-list",
      '<div class="download-grid">' +
        items
          .map(function (item) {
            var file = text(item.file, "");
            return (
              '<a class="download" href="' + esc(file) + '" download>' +
              '<span class="download__title">' + esc(text(item.title, "Dokumen")) + "</span>" +
              '<span class="download__desc">' + esc(text(item.description, "")) + "</span>" +
              '<span class="download__meta">' +
              esc(item.size || "PDF") +
              '<span class="download__cta">Unduh</span>' +
              "</span>" +
              "</a>"
            );
          })
          .join("") +
        "</div>"
    );
  }

  /* ---------------------------------------------------------- panitia */
  function renderCommittee() {
    var groups = Array.isArray(CFG.COMMITTEE) ? CFG.COMMITTEE : [];
    setHtml(
      "panitia-list",
      groups
        .map(function (group, index) {
          var lead = index === 0 ? " committee__group--lead" : "";
          var members = Array.isArray(group.members) ? group.members : [];
          return (
            '<article class="committee__group' + lead + '">' +
            '<h3 class="committee__title">' + esc(group.group) + "</h3>" +
            (group.note ? '<p class="committee__note">' + esc(group.note) + "</p>" : "") +
            '<div class="committee__members">' +
            members
              .map(function (member) {
                return (
                  '<div class="committee__member">' +
                  '<span class="committee__role">' + esc(member.role) + "</span>" +
                  '<span class="committee__name">' + esc(text(member.name, "Nama menyusul")) + "</span>" +
                  "</div>"
                );
              })
              .join("") +
            "</div>" +
            "</article>"
          );
        })
        .join("")
    );
  }

  /* --------------------------------------------------------------- CTA */
  function renderCta() {
    var ready = Boolean(text(CFG.FORM_URL, ""));

    setHtml(
      "daftar-lead",
      ready
        ? "Pendaftaran dibuka melalui Google Form resmi Campus Expo 2027."
        : "Pendaftaran belum dibuka. Tanggal pembukaannya akan diumumkan di halaman ini."
    );

    setHtml("daftar-action", registrationCta("btn--primary"));
  }

  /* ------------------------------------------------------------ footer */
  function renderFooter() {
    var email = text(CFG.EMAIL, "");
    var phone = text(CFG.PHONE, "");
    var instagram = text(CFG.INSTAGRAM_URL, "");

    setHtml("footer-name", esc(text(CFG.EVENT_NAME, "")));

    setHtml("footer-desc", esc(text(CFG.FOOTER_DESCRIPTION, "")));

    var contact = '<div class="site-footer__list">';
    if (locationLine()) {
      contact += "<span>" + ICONS.pin + " " + esc(locationLine()) + "</span>";
    }
    if (email) {
      contact += '<a href="mailto:' + esc(email) + '">' + ICONS.mail + " " + esc(email) + "</a>";
    }
    if (phone) {
      contact +=
        '<a href="tel:' + esc(phone.replace(/[^\d+]/g, "")) + '">' + esc(phone) + "</a>";
    }
    contact += "</div>";
    setHtml("footer-contact", '<h2 class="site-footer__heading">Kontak</h2>' + contact);

    var links = '<h2 class="site-footer__heading">Tautan</h2>';
    links +=
      '<div class="site-footer__list">' +
      '<a href="#tentang">Tentang Campus Expo 2027</a>' +
      '<a href="#rangkaian">Rangkaian acara</a>' +
      '<a href="#panduan">Rundown &amp; Guide Book</a>' +
      '<a href="#panitia">Struktur kepanitiaan</a>' +
      "</div>";
    if (instagram) {
      links +=
        '<a class="social-link" href="' +
        esc(instagram) +
        '" target="_blank" rel="noopener noreferrer">' +
        ICONS.instagram +
        "Instagram Campus Expo</a>";
    }
    setHtml("footer-links", links);

    setHtml(
      "footer-copy",
      "&copy; " +
        copyrightYear() +
        " " +
        esc(text(CFG.EVENT_NAME, "")) +
        " — " +
        esc(text(CFG.ORGANIZER, "")) +
        "."
    );
  }

  /* Tahun hak cipta mengikuti tahun pada nama acara, supaya tidak tampil
   * "2026" di halaman acara 2027. Bila nama acara tidak memuat tahun,
   * digunakan tahun berjalan. */
  function copyrightYear() {
    var match = String(text(CFG.EVENT_NAME, "")).match(/\b(20\d{2})\b/);
    return match ? match[1] : String(new Date().getFullYear());
  }

  /* -------------------------------------------------------- countdown */
  function initCountdown() {
    var wrap = byId("countdown");
    var date = eventDate();
    if (!wrap || !date) {
      if (wrap) wrap.hidden = true;
      return;
    }

    wrap.hidden = false;

    function pad(value) {
      return String(value).padStart(2, "0");
    }

    function tick() {
      var diff = date.getTime() - Date.now();

      if (diff <= 0) {
        wrap.innerHTML = '<p class="countdown__note">Acara sudah berlangsung.</p>';
        return;
      }

      var cells = [
        { value: pad(Math.floor(diff / 86400000)), label: "Hari" },
        { value: pad(Math.floor((diff % 86400000) / 3600000)), label: "Jam" },
        { value: pad(Math.floor((diff % 3600000) / 60000)), label: "Menit" },
        { value: pad(Math.floor((diff % 60000) / 1000)), label: "Detik" },
      ];

      wrap.innerHTML =
        cells
          .map(function (cell) {
            return (
              '<div class="countdown__cell">' +
              '<div class="countdown__number">' + cell.value + "</div>" +
              '<div class="countdown__label">' + cell.label + "</div>" +
              "</div>"
            );
          })
          .join("") + '<p class="countdown__note">Menuju hari acara.</p>';
    }

    tick();
    setInterval(tick, 1000);
  }

  /* -------------------------------------------------------- menu mobile */
  function initMenu() {
    var toggle = byId("nav-toggle");
    var nav = byId("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
      nav.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      if (!nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1279) setOpen(false);
    });
  }

  /* --------------------------------------------------------- scrollspy */
  function initScrollSpy() {
    var links = document.querySelectorAll(".site-nav__list a");
    if (!links.length || !("IntersectionObserver" in window)) return;

    var map = {};
    Array.prototype.forEach.call(links, function (link) {
      map[link.getAttribute("href").slice(1)] = link;
    });

    var sections = document.querySelectorAll("main section[id]");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var link = map[entry.target.id];
          if (!link || !entry.isIntersecting) return;
          Array.prototype.forEach.call(links, function (item) {
            item.removeAttribute("aria-current");
          });
          link.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    Array.prototype.forEach.call(sections, function (section) {
      observer.observe(section);
    });
  }

  /* ------------------------------------------------------------- init */
  function init() {
    renderBrand();
    renderNav();
    renderHero();
    renderAbout();
    renderEventSeries();
    renderSpeakers();
    renderCampuses();
    renderDownloads();
    renderCommittee();
    renderCta();
    renderFooter();
    initCountdown();
    initMenu();
    watchImages(document);
    initMarqueeFit();
    initScrollSpy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
