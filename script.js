(function () {
  const POSTS_KEY = "band-home-posts-v2";
  const SITE_KEY = "band-home-site-v2";
  const COUNTER_KEY = "band-home-counter";
  const AUTH_KEY = "band-home-auth";
  const ADMIN_PASSWORD_KEY = "band-home-admin-password";
  const ADMIN_ID = "admin";
  const ADMIN_PASSWORD = "guraband1234";

  const app = document.getElementById("app");
  const footerCounter = document.getElementById("footer-counter");
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const adminTrigger = document.getElementById("admin-trigger");

  let aboutIndex = 0;
  let aboutEditingSectionId = null;
  let adminSection = "story";
  let adminEditingId = null;
  let editorBlocks = [];
  let travelEditingSeriesId = null;
  let travelEditingEntryId = null;
  let travelEditorBlocks = [];

  const defaultPosts = [
    {
      id: "story-20260322-yongmasan",
      section: "story",
      category: "일상",
      title: "용마산 스카이워크",
      date: "2026-03-22",
      summary: "오픈클로 재밌음",
      thumbnail: "https://image.guraband.com/2026/IMG_8659-7d7e7f51.jpeg",
      bodyHtml: "<p>사가정역 부근에 볼일이 있어서 외출하는 김에 얼마 전 용마산에 새로 생긴 스카이워크에 가보기로 했다.</p><p>아느덧 3월 하순으로 접어들면서 그늘진 곳과 바람부는 곳은 아직 서늘했지만, 햇살이 따뜻한 봄날씨였다. 그리고 봄답게 미세먼지도 심했다. ㅠㅠ</p><img src=\"https://image.guraband.com/2026/IMG_8659-7d7e7f51.jpeg\" alt=\"본문 이미지\"><p>사가정공원으로 가서 거기서부터 1시간 정도 걸어가니 용마산 스카이워크가 나왔다. 가는 길은 경사가 비교적 완만했고 계단이 없어서(?) 전동휠체어를 탄 사람도 충분히 올라갈 수 있을 것 같았다. 중간중간 지름길처럼 계단으로 이어진 길도 있었다.</p><p>특이하게도 군데군데 묘지가 많았다.</p><img src=\"https://image.guraband.com/2026/IMG_8660-df7172f2.jpeg\" alt=\"본문 이미지\"><p>전망이 좋았지만 미세먼지 때문에 시정이 좋지는 않아서 아쉬웠다. 다음에 화창하고 나무들이 푸릇푸릇해지면 다시 한 번 가봐야겠다.</p><p>내려올 때는 다른 방향의 계단으로 내려왔는데 간격이 일정하지 않아서 그런지, 생각 없이 크록스를 신고 나와서 그런지 무릎이 털린 것 같다. ㅠㅠ</p>",
      blocks: [
        { type: "text", value: "사가정역 부근에 볼일이 있어서 외출하는 김에 얼마 전 용마산에 새로 생긴 스카이워크에 가보기로 했다." },
        { type: "text", value: "아느덧 3월 하순으로 접어들면서 그늘진 곳과 바람부는 곳은 아직 서늘했지만, 햇살이 따뜻한 봄날씨였다. 그리고 봄답게 미세먼지도 심했다. ㅠㅠ" },
        { type: "image", value: "https://image.guraband.com/2026/IMG_8659-7d7e7f51.jpeg" },
        { type: "text", value: "사가정공원으로 가서 거기서부터 1시간 정도 걸어가니 용마산 스카이워크가 나왔다. 가는 길은 경사가 비교적 완만했고 계단이 없어서(?) 전동휠체어를 탄 사람도 충분히 올라갈 수 있을 것 같았다. 중간중간 지름길처럼 계단으로 이어진 길도 있었다." },
        { type: "text", value: "특이하게도 군데군데 묘지가 많았다." },
        { type: "image", value: "https://image.guraband.com/2026/IMG_8660-df7172f2.jpeg" },
        { type: "text", value: "전망이 좋았지만 미세먼지 때문에 시정이 좋지는 않아서 아쉬웠다. 다음에 화창하고 나무들이 푸릇푸릇해지면 다시 한 번 가봐야겠다." },
        { type: "text", value: "내려올 때는 다른 방향의 계단으로 내려왔는데 간격이 일정하지 않아서 그런지, 생각 없이 크록스를 신고 나와서 그런지 무릎이 털린 것 같다. ㅠㅠ" }
      ],
      tags: ["용마산_스카이워크", "봄날", "미세먼지", "전망", "일상"],
      views: 21,
      createdAt: "2026-03-23 09:15",
      updatedAt: "2026-03-23 09:15",
      comments: []
    },
    {
      id: "story-20260321-project-hail-mary",
      section: "story",
      category: "영화 후기",
      title: "프로젝트 헤일메리",
      date: "2026-03-21",
      summary: "간만에 끝까지 몰입한 SF",
      thumbnail: "https://image.guraband.com/2026/IMG_8656-4c07344c.jpeg",
      bodyHtml: "<p>원작 소설의 설정을 잘 살리면서도 화면으로 보는 재미를 챙긴 작품이었다.</p><p>무거운 이야기인데도 중간중간 유머가 있어서 템포가 좋았고, 후반부 감정선도 괜찮았다.</p><img src=\"https://image.guraband.com/2026/IMG_8656-4c07344c.jpeg\" alt=\"본문 이미지\">",
      blocks: [
        { type: "text", value: "원작 소설의 설정을 잘 살리면서도 화면으로 보는 재미를 챙긴 작품이었다." },
        { type: "text", value: "무거운 이야기인데도 중간중간 유머가 있어서 템포가 좋았고, 후반부 감정선도 괜찮았다." },
        { type: "image", value: "https://image.guraband.com/2026/IMG_8656-4c07344c.jpeg" }
      ],
      tags: ["프로젝트헤일메리", "영화후기", "SF"],
      views: 18,
      createdAt: "2026-03-21 21:05",
      updatedAt: "2026-03-21 21:05",
      comments: []
    },
    {
      id: "story-20260320-mock-invest",
      section: "story",
      category: "일상",
      title: "모의투자 [1]",
      date: "2026-03-20",
      summary: "숫자만 봐도 정신없다",
      thumbnail: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=900&q=80",
      bodyHtml: "<p>새로 시작한 모의투자 기록.</p>",
      blocks: [{ type: "text", value: "새로 시작한 모의투자 기록." }],
      tags: ["투자", "일상"],
      views: 12,
      createdAt: "2026-03-20 20:10",
      updatedAt: "2026-03-20 20:10",
      comments: []
    }
  ];

  const defaultSite = {
    home: { dailyTitle: ',·´""\'°³oO♡ 오늘의 이야기 ♡Oo³°\'""´·,', recentTitle: "최근 글들", featuredPostId: "story-20260322-yongmasan" },
    about: {
      sections: [
        {
          id: "about-section-1",
          title: "1. 남궁영환",
          rows: [["이름", "김영환"], ["남궁영환", "만화 '란마1/2' 한국판의 주인공 이름, '남궁란마'에서 따온 닉네임"], ["NG", "남궁영환의 이니셜에서 따온 닉네임"], ["Instagram", "guraband"], ["요약", "여행 다니고 사진 찍는 프로그래머"]],
          image: "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=500&q=80",
          intro: "여행 다니고 사진 찍는 프로그래머."
        }
      ]
    },
    travel: {
      title: "Travel",
      series: [
        {
          id: "chiangmai-2025",
          title: "크리스마스 in 치앙마이",
          dateRange: "2025-12-23 ~ 2025-12-27",
          cover: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=900&q=80",
          entries: [
            {
              id: "cost",
              title: "[여행 에피소드] 치앙마이 3박 4일 여행 경비",
              date: "2026-01-10",
              thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
              blocks: [
                { type: "image", value: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80" },
                { type: "text", value: "치앙마이 3박 4일(실제로는 3박 5일) 여행 경비를 정리해봤다. 누락된 것이 있을 수 있지만 대략 맞을 거다. 환율은 1바트에 47원으로 계산했다." },
                { type: "text", value: "왕복항공권(2인, 진에어) : 93만원\n먹거리(식비 + 카페 + 바) : 18만원\n액티비티(투어 + 요가 + 입장료) : 11만원\n숙소(창푸악호텔) : 9.3만원\n교통비 : 4.3만원\n여행자보험 * 2인 : 7500원\nesim 매일 1기가 무제한 * 2인 : 6800원\n기념품 : 3.7만원" },
                { type: "text", value: "생각보다 지출이 좀 있었네. 숙소와 식비, 교통비가 저렴해서 여행기간이 길었다면 일 지출 비용이 많이 줄어들었을 것 같다." }
              ],
              tags: ["치앙마이", "여행경비", "일상"],
              views: 261,
              createdAt: "2026-01-10 20:40",
              updatedAt: "2026-01-10 20:40",
              comments: []
            },
            {
              id: "arrival",
              title: "[여행 일기] 치앙마이 도착",
              date: "2025-12-24",
              thumbnail: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80",
              blocks: [
                { type: "image", value: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80" },
                { type: "text", value: "도착하자마자 공기부터 다르게 느껴졌다. 숙소 체크인 후 야시장 쪽으로 천천히 걸어다녔다." }
              ],
              tags: ["치앙마이", "여행일기"],
              views: 198,
              createdAt: "2025-12-24 23:10",
              updatedAt: "2025-12-24 23:10",
              comments: []
            }
          ]
        },
        {
          id: "norway-2025",
          title: "오로라 극대기의 노르웨이",
          dateRange: "2025-09-27 ~ 2025-10-07",
          cover: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=900&q=80",
          entries: []
        },
        {
          id: "maldives-2025",
          title: "몰디브",
          dateRange: "2025-04-30 ~ 2025-05-07",
          cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
          entries: []
        }
      ]
    },
    gallery: {
      title: "Gallery",
      categories: ["전체"]
    }
  };

  const storyCategories = ["전체", "일상", "일기", "맛집", "요리", "생각", "준비", "여행", "쇼핑", "리뷰", "잡담", "후기", "지름", "공부", "꿀팁", "독서", "운동", "정보"];
  const archiveItems = [];

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function nowStamp() { const d = new Date(); const pad = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`; }
  function getCounter() { const saved = Number(localStorage.getItem(COUNTER_KEY) || "2156211"); return Number.isFinite(saved) ? saved : 2156211; }
  function bumpCounter() { localStorage.setItem(COUNTER_KEY, String(getCounter() + 1)); }
  function normalizePost(post) {
    const blocks = Array.isArray(post.blocks) ? post.blocks : [];
    return {
      ...post,
      bodyHtml: post.bodyHtml || renderBlocks(blocks),
      blocks,
      tags: Array.isArray(post.tags) ? post.tags : [],
      comments: Array.isArray(post.comments) ? post.comments : [],
      createdAt: post.createdAt || `${post.date} 00:00`,
      updatedAt: post.updatedAt || `${post.date} 00:00`
    };
  }
  function getPosts() {
    const saved = localStorage.getItem(POSTS_KEY);
    if (!saved) { const seed = clone(defaultPosts); localStorage.setItem(POSTS_KEY, JSON.stringify(seed)); return seed; }
    try { return JSON.parse(saved).map(normalizePost); }
    catch (e) { const seed = clone(defaultPosts); localStorage.setItem(POSTS_KEY, JSON.stringify(seed)); return seed; }
  }
  function savePosts(posts) { localStorage.setItem(POSTS_KEY, JSON.stringify(posts)); }
  function getAdminPassword() { return localStorage.getItem(ADMIN_PASSWORD_KEY) || ADMIN_PASSWORD; }
  function getSite() {
    const saved = localStorage.getItem(SITE_KEY);
    if (!saved) { const seed = clone(defaultSite); localStorage.setItem(SITE_KEY, JSON.stringify(seed)); return seed; }
    try {
      const parsed = JSON.parse(saved);
      if (!parsed.travel || !Array.isArray(parsed.travel.series)) {
        parsed.travel = clone(defaultSite.travel);
        localStorage.setItem(SITE_KEY, JSON.stringify(parsed));
      }
      if (!parsed.gallery || typeof parsed.gallery !== "object") {
        parsed.gallery = clone(defaultSite.gallery);
        localStorage.setItem(SITE_KEY, JSON.stringify(parsed));
      }
      parsed.gallery = { ...clone(defaultSite.gallery), ...parsed.gallery };
      const rawAbout = parsed.about || {};
      if (!Array.isArray(rawAbout.sections)) {
        rawAbout.sections = [
          {
            id: "about-section-1",
            title: rawAbout.title1 || "1. 남궁영환",
            rows: Array.isArray(rawAbout.profileRows) ? rawAbout.profileRows : clone(defaultSite.about.sections[0].rows),
            image: rawAbout.profileImage || defaultSite.about.sections[0].image,
            intro: rawAbout.profileText || defaultSite.about.sections[0].intro
          }
        ];
      }
      rawAbout.sections = rawAbout.sections.map((section, index) => ({
        id: section.id || `about-section-${index + 1}`,
        title: section.title || `${index + 1}. 새 섹션`,
        rows: Array.isArray(section.rows) ? section.rows : [],
        image: section.image || "",
        intro: section.intro || ""
      }));
      parsed.about = rawAbout;
      return parsed;
    }
    catch (e) { const seed = clone(defaultSite); localStorage.setItem(SITE_KEY, JSON.stringify(seed)); return seed; }
  }
  function saveSite(site) { localStorage.setItem(SITE_KEY, JSON.stringify(site)); }
  function sortedPosts() { return getPosts().sort((a, b) => b.date.localeCompare(a.date)); }
  function findPost(id) { return getPosts().find((post) => post.id === id); }
  function getTravelSeries() { return getSite().travel.series || []; }
  function findTravelSeries(id) { return getTravelSeries().find((item) => item.id === id); }
  function findTravelEntry(seriesId, entryId) {
    const series = findTravelSeries(seriesId);
    return series ? (series.entries || []).find((item) => item.id === entryId) : null;
  }
  function collectImagesFromHtml(html) {
    const wrap = document.createElement("div");
    wrap.innerHTML = html || "";
    return Array.from(wrap.querySelectorAll("img")).map((img) => String(img.getAttribute("src") || "").trim()).filter(Boolean);
  }
  function getGalleryItems() {
    const site = getSite();
    const items = [];
    const seen = new Set();
    const pushItem = (item) => {
      if (!item.image || seen.has(item.image)) return;
      seen.add(item.image);
      items.push(item);
    };
    (site.about.sections || []).forEach((section, index) => {
      pushItem({
        id: `gallery-about-${section.id}`,
        image: section.image,
        caption: "",
        title: section.title || `About ${index + 1}`,
        body: section.intro || "",
        date: "2026-03-24",
        views: 0,
        category: "About"
      });
    });
    sortedPosts().forEach((post) => {
      const images = [post.thumbnail, ...collectImagesFromHtml(renderPostBody(post))].filter(Boolean);
      images.forEach((image, index) => pushItem({
        id: `gallery-story-${post.id}-${index}`,
        image,
        caption: "",
        title: `[${post.category}] ${post.title}`,
        body: "",
        date: post.date,
        views: 0,
        category: "Story"
      }));
    });
    getTravelSeries().forEach((series) => {
      pushItem({
        id: `gallery-travel-series-${series.id}`,
        image: series.cover,
        caption: "",
        title: series.title,
        body: "",
        date: (series.entries && series.entries[0] ? series.entries[0].date : "2026-03-24"),
        views: 0,
        category: "Travel"
      });
      (series.entries || []).forEach((entry) => {
        const images = [entry.thumbnail, ...collectImagesFromHtml(renderPostBody(entry))].filter(Boolean);
        images.forEach((image, index) => pushItem({
          id: `gallery-travel-${series.id}-${entry.id}-${index}`,
          image,
          caption: "",
          title: entry.title,
          body: "",
          date: entry.date,
          views: 0,
          category: "Travel"
        }));
      });
    });
    return items.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  }
  function findGalleryItem(id) {
    return getGalleryItems().find((item) => item.id === id);
  }
  function getHomeFeatureItems() {
    const storyItems = sortedPosts().map((post) => ({
      key: `story:${post.id}`,
      type: "story",
      id: post.id,
      date: post.date,
      title: post.title,
      image: post.thumbnail,
      tags: post.tags || [],
      href: `#/story/${post.id}`
    }));
    const travelItems = getTravelSeries().flatMap((series) => (series.entries || []).map((entry) => ({
      key: `travel:${series.id}:${entry.id}`,
      type: "travel",
      id: entry.id,
      seriesId: series.id,
      date: entry.date,
      title: entry.title,
      image: entry.thumbnail || extractFirstImageFromHtml(renderPostBody(entry)) || series.cover,
      tags: entry.tags || [],
      href: `#/travel/${series.id}/${entry.id}`
    })));
    return [...storyItems, ...travelItems]
      .filter((item) => item.image)
      .sort((a, b) => b.date.localeCompare(a.date));
  }
  function getRandomPostId(excludeId) {
    const posts = sortedPosts();
    const pool = posts.filter((item) => item.id !== excludeId);
    const target = pool.length ? pool[Math.floor(Math.random() * pool.length)] : posts[0];
    return target ? target.id : "";
  }
  function slugify(text) { return String(text).toLowerCase().replace(/[^a-z0-9가-힣]+/g, "-").replace(/^-+|-+$/g, ""); }
  function isAdmin() { return localStorage.getItem(AUTH_KEY) === "true"; }
  function setActiveNav(section) { document.querySelectorAll(".main-nav a").forEach((link) => link.classList.toggle("is-active", link.dataset.nav === section)); }
  function renderFooter() { footerCounter.textContent = `You're ${getCounter()}th Visitor. Copyright 1999~2026 Guraband.com All right reserved.`; }
  function renderBlocks(blocks) { return blocks.map((block) => block.type === "image" ? `<img src="${block.value}" alt="본문 이미지">` : `<p>${block.value}</p>`).join(""); }
  function renderPostBody(item) { return item.bodyHtml || renderBlocks(item.blocks || []); }
  function extractFirstTextFromHtml(html) {
    const wrap = document.createElement("div");
    wrap.innerHTML = html || "";
    const text = String(wrap.textContent || "").replace(/\s+/g, " ").trim();
    return text;
  }
  function extractFirstImageFromHtml(html) {
    const wrap = document.createElement("div");
    wrap.innerHTML = html || "";
    const image = wrap.querySelector("img");
    return image ? String(image.getAttribute("src") || "").trim() : "";
  }
  function bindEditorImageInput(editor, fileInput) {
    let lastRange = null;
    const saveRange = () => {
      const selection = window.getSelection();
      if (!selection || !selection.rangeCount) return;
      if (!editor.contains(selection.anchorNode)) return;
      lastRange = selection.getRangeAt(0).cloneRange();
    };
    ["keyup", "mouseup", "focusin"].forEach((eventName) => editor.addEventListener(eventName, saveRange));
    editor.addEventListener("paste", async (event) => {
      const clipboard = event.clipboardData;
      if (!clipboard || !clipboard.items || !clipboard.items.length) return;
      const imageItem = Array.from(clipboard.items).find((item) => item.type && item.type.startsWith("image/"));
      if (!imageItem) return;
      const file = imageItem.getAsFile();
      if (!file) return;
      event.preventDefault();
      const dataUrl = await readFileAsDataUrl(file);
      editor.focus();
      if (lastRange) {
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(lastRange);
      }
      insertImageAtCursor(editor, dataUrl);
      saveRange();
    });
    fileInput.addEventListener("change", async (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const dataUrl = await readFileAsDataUrl(file);
      editor.focus();
      if (lastRange) {
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(lastRange);
      }
      insertImageAtCursor(editor, dataUrl);
      saveRange();
      fileInput.value = "";
    });
  }
  function parseLines(text, parts) { return String(text).split("\n").map((line) => line.trim()).filter(Boolean).map((line) => { const cols = line.split("|").map((item) => item.trim()); while (cols.length < parts) cols.push(""); return cols.slice(0, parts); }); }
  function parseAboutRows(text) {
    return String(text).split("\n").map((line) => line.trim()).filter(Boolean).map((line) => {
      const parts = line.split("/").map((item) => item.trim());
      return [parts[0] || "", parts.slice(1).join(" / ") || ""];
    });
  }
  function adminToolsMarkup(section, canEditStory) {
    if (!isAdmin() || section === "gallery") return "";
    return `<div class="admin-inline-tools"><a class="ghost-button" href="#/admin/${section}">${section === "story" ? "글쓰기" : "이 메뉴 편집"}</a>${canEditStory ? '<button class="ghost-button" id="edit-current-post" type="button">이 글 수정</button>' : ""}</div>`;
  }
  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
  function insertImageAtCursor(editor, src) {
    editor.focus();
    const selection = window.getSelection();
    if (!selection || !selection.rangeCount) {
      editor.insertAdjacentHTML("beforeend", `<p></p><img src="${src}" alt="본문 이미지"><p></p>`);
      return;
    }
    const range = selection.getRangeAt(0);
    const img = document.createElement("img");
    img.src = src;
    img.alt = "본문 이미지";
    range.deleteContents();
    range.insertNode(img);
    range.setStartAfter(img);
    range.setEndAfter(img);
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function renderHome(selectedKey) {
    setActiveNav("");
    const site = getSite();
    const posts = sortedPosts();
    const featureItems = getHomeFeatureItems();
    const featured = featureItems.find((item) => item.key === selectedKey) || featureItems[0];
    const currentIndex = featureItems.findIndex((item) => item.key === featured.key);
    const prevItem = currentIndex >= 0 && currentIndex < featureItems.length - 1 ? featureItems[currentIndex + 1] : null;
    const nextItem = currentIndex > 0 ? featureItems[currentIndex - 1] : null;
    app.innerHTML = `<section class="home-view"><div class="daily-wrap"><h2 class="daily-title">${site.home.dailyTitle}</h2><p class="daily-date">(${featured ? featured.date : ""})</p>${featured ? `<a href="${featured.href}"><img class="daily-image" src="${featured.image}" alt="${featured.title}"></a>` : ""}${featured && featured.tags && featured.tags.length ? `<p class="daily-tags">${featured.tags.map((tag) => `#${tag}`).join(" ")}</p>` : ""}<div class="daily-actions">${prevItem ? `<a class="plain-button" href="#/home/${encodeURIComponent(prevItem.key)}">이전</a>` : '<span class="plain-button is-disabled">이전</span>'}<button class="plain-button" id="home-random-button" type="button">랜덤</button>${nextItem ? `<a class="plain-button" href="#/home/${encodeURIComponent(nextItem.key)}">다음</a>` : '<span class="plain-button is-disabled">다음</span>'}</div></div><section><div class="section-bar">${site.home.recentTitle}</div><div class="recent-grid">${posts.slice(0,4).map((post) => `<a class="recent-card" href="#/story/${post.id}"><img src="${post.thumbnail}" alt="${post.title}"><span>[${post.category}] ${post.title}</span></a>`).join("")}</div></section></section>`;
    const randomButton = document.getElementById("home-random-button");
    if (randomButton) randomButton.addEventListener("click", () => {
      const pool = featureItems.filter((item) => !featured || item.key !== featured.key);
      const target = pool.length ? pool[Math.floor(Math.random() * pool.length)] : featured;
      if (target) location.hash = `#/home/${encodeURIComponent(target.key)}`;
    });
  }
  function renderStoryList() { const posts = sortedPosts(); location.hash = `#/story/${posts[0].id}`; }
  function renderStoryDetail(id) {
    setActiveNav("story");
    const posts = sortedPosts();
    const post = posts.find((item) => item.id === id) || posts[0];
    const [year, month, day] = post.date.split("-");
    const cutoff = new Date();
    cutoff.setFullYear(cutoff.getFullYear() - 1);
    const pad = (value) => String(value).padStart(2, "0");
    const cutoffDate = `${cutoff.getFullYear()}-${pad(cutoff.getMonth() + 1)}-${pad(cutoff.getDate())}`;
    const recentPosts = posts.filter((item) => item.date > cutoffDate);
    const archivedPosts = posts.filter((item) => item.date <= cutoffDate);
    const yearOptions = [...new Set(posts.map((item) => item.date.slice(0, 4)))].sort((a, b) => b.localeCompare(a));
    const monthOptions = [...new Set(posts.filter((item) => item.date.slice(0, 4) === year).map((item) => item.date.slice(5, 7)))].sort((a, b) => b.localeCompare(a));
    const filteredPosts = posts.filter((item) => item.date.slice(0, 4) === year && item.date.slice(5, 7) === month);
    const commentItems = (post.comments || []).map((comment, index) => `<li class="comment-item"><div class="comment-head"><strong>${comment.author}</strong><span>${comment.createdAt}</span></div><div class="comment-body">${comment.body}</div>${isAdmin() ? `<div class="comment-actions"><button class="ghost-button delete-story-comment" data-index="${index}" type="button">댓글 삭제</button></div>` : ""}</li>`).join("");
    app.innerHTML = `<section class="detail-view"><div class="story-wrap">${adminToolsMarkup("story", true)}<div class="story-toolbar"><select id="story-year-select">${yearOptions.map((item) => `<option value="${item}" ${item === year ? "selected" : ""}>${item}년</option>`).join("")}</select><select id="story-month-select">${monthOptions.map((item) => `<option value="${item}" ${item === month ? "selected" : ""}>${Number(item)}월</option>`).join("")}</select><select id="story-post-select">${filteredPosts.map((item) => `<option value="${item.id}" ${item.id === post.id ? "selected" : ""}>${Number(item.date.slice(5, 7))}월 ${Number(item.date.slice(8, 10))}일 - ${item.title}</option>`).join("")}</select></div><h1 class="story-title">[${post.category}] ${post.title}</h1><div class="story-body">${renderPostBody(post)}</div><p class="story-tags">${post.tags.map((tag) => `#${tag}`).join(" ")}</p><p class="story-meta">작성일 : ${post.date} / 조회수 : ${post.views}</p><div class="comment-box"><div class="comment-label">- 댓글</div><textarea id="comment-body" placeholder="댓글 본문"></textarea><div class="comment-row"><input id="comment-author" type="text" placeholder="이름"><button type="button" id="save-comment-button">저장</button></div><ul class="comment-list">${commentItems}</ul></div></div><div class="story-lists"><div class="story-list-grid"><section class="story-list-panel"><div class="story-list-head"><div class="bar-select"><select class="archive-select" id="story-category-filter">${storyCategories.map((item) => `<option value="${item}">${item}</option>`).join("")}</select></div><div class="bar-title">글 목록</div></div><ul class="story-list" id="recent-story-list">${(recentPosts.length ? recentPosts : posts).map((item) => `<li><a href="#/story/${item.id}"><strong>${item.date}</strong> [${item.category}] ${item.title}</a></li>`).join("")}</ul></section><section class="story-list-panel"><div class="story-list-head single"><div class="bar-title">과거의 흔적</div></div><ul class="story-list">${archivedPosts.map((item) => `<li><a href="#/story/${item.id}"><strong>${item.date}</strong> [${item.category}] ${item.title}</a></li>`).join("") || "<li>표시할 글이 없습니다.</li>"}</ul></section></div><div class="pagination"><span class="page-link">이전</span><span class="page-link is-current">1</span><span class="page-link">2</span><span class="page-link">3</span><span class="page-link">4</span><span class="page-link">5</span><span class="page-link">다음</span></div></div></section>`;
    if (isAdmin()) document.getElementById("edit-current-post").addEventListener("click", () => { adminSection = "story"; adminEditingId = post.id; location.hash = "#/admin/story"; });
    document.getElementById("story-year-select").addEventListener("change", () => {
      const selectedYear = document.getElementById("story-year-select").value;
      const firstPost = posts.find((item) => item.date.slice(0, 4) === selectedYear);
      if (firstPost) location.hash = `#/story/${firstPost.id}`;
    });
    document.getElementById("story-month-select").addEventListener("change", () => {
      const selectedYear = document.getElementById("story-year-select").value;
      const selectedMonth = document.getElementById("story-month-select").value;
      const firstPost = posts.find((item) => item.date.slice(0, 4) === selectedYear && item.date.slice(5, 7) === selectedMonth);
      if (firstPost) location.hash = `#/story/${firstPost.id}`;
    });
    document.getElementById("story-post-select").addEventListener("change", () => {
      location.hash = `#/story/${document.getElementById("story-post-select").value}`;
    });
    const categoryFilter = document.getElementById("story-category-filter");
    const recentStoryList = document.getElementById("recent-story-list");
    const renderRecentList = (category) => {
      const source = recentPosts.length ? recentPosts : posts;
      const filtered = category === "전체" ? source : source.filter((item) => item.category === category);
      recentStoryList.innerHTML = filtered.map((item) => `<li><a href="#/story/${item.id}"><strong>${item.date}</strong> [${item.category}] ${item.title}</a></li>`).join("") || "<li>표시할 글이 없습니다.</li>";
    };
    categoryFilter.addEventListener("change", () => renderRecentList(categoryFilter.value));
    document.getElementById("save-comment-button").addEventListener("click", () => {
      const author = document.getElementById("comment-author").value.trim() || "익명";
      const body = document.getElementById("comment-body").value.trim();
      if (!body) return;
      const postsData = getPosts();
      const index = postsData.findIndex((item) => item.id === post.id);
      postsData[index].comments.push({ author, body, createdAt: nowStamp() });
      savePosts(postsData);
      renderStoryDetail(post.id);
    });
    document.querySelectorAll(".delete-story-comment").forEach((button) => button.addEventListener("click", () => {
      if (!window.confirm("댓글을 삭제하시겠습니까?")) return;
      const postsData = getPosts();
      const index = postsData.findIndex((item) => item.id === post.id);
      postsData[index].comments.splice(Number(button.dataset.index), 1);
      savePosts(postsData);
      renderStoryDetail(post.id);
    }));
  }
  function renderTravel() {
    setActiveNav("travel");
    const travel = getSite().travel;
    app.innerHTML = `<section class="list-view">${adminToolsMarkup("travel", false)}<h1 class="page-title">${travel.title}</h1><div class="travel-grid">${travel.series.map((item) => `<a class="travel-card" href="#/travel/${item.id}"><img src="${item.cover}" alt="${item.title}"><span><strong>${item.title}</strong>(${item.dateRange})</span></a>`).join("")}</div></section>`;
  }
  function renderTravelSeries(seriesId) {
    setActiveNav("travel");
    const series = findTravelSeries(seriesId) || getTravelSeries()[0];
    if (!series) return renderTravel();
    app.innerHTML = `<section class="detail-view"><div class="travel-series-wrap">${adminToolsMarkup("travel", false)}${isAdmin() ? '<div class="admin-inline-tools"><button class="ghost-button" id="edit-travel-series" type="button">이 시리즈 수정</button><button class="ghost-button" id="new-travel-entry-from-series" type="button">여행기 추가</button></div>' : ""}<h1 class="page-title">Travel</h1><div class="travel-card" style="aspect-ratio:2.3/1;"><img src="${series.cover}" alt="${series.title}"><span><strong>${series.title}</strong>(${series.dateRange})</span></div><div class="travel-series-bar">${series.title} (${series.dateRange})</div><ol class="travel-entry-list">${(series.entries || []).map((entry) => `<li><a href="#/travel/${series.id}/${entry.id}">${entry.title}</a></li>`).join("")}</ol><div class="travel-nav"><a class="plain-button" href="#/travel">목록</a></div></div></section>`;
    if (isAdmin()) {
      document.getElementById("edit-travel-series").addEventListener("click", () => {
        adminSection = "travel";
        travelEditingSeriesId = series.id;
        travelEditingEntryId = null;
        location.hash = "#/admin/travel";
      });
      document.getElementById("new-travel-entry-from-series").addEventListener("click", () => {
        adminSection = "travel";
        travelEditingSeriesId = series.id;
        travelEditingEntryId = "__new__";
        location.hash = "#/admin/travel";
      });
    }
  }
  function renderTravelDetail(seriesId, entryId) {
    setActiveNav("travel");
    const series = findTravelSeries(seriesId);
    const entry = findTravelEntry(seriesId, entryId);
    if (!series || !entry) return renderTravel();
    const entries = series.entries || [];
    const currentIndex = entries.findIndex((item) => item.id === entry.id);
    const prevEntry = currentIndex > 0 ? entries[currentIndex - 1] : null;
    const nextEntry = currentIndex >= 0 && currentIndex < entries.length - 1 ? entries[currentIndex + 1] : null;
    const commentItems = (entry.comments || []).map((comment, index) => `<li class="comment-item"><div class="comment-head"><strong>${comment.author}</strong><span>${comment.createdAt}</span></div><div class="comment-body">${comment.body}</div>${isAdmin() ? `<div class="comment-actions"><button class="ghost-button delete-travel-comment" data-index="${index}" type="button">댓글 삭제</button></div>` : ""}</li>`).join("");
    app.innerHTML = `<section class="detail-view"><div class="story-wrap">${adminToolsMarkup("travel", false)}${isAdmin() ? '<div class="admin-inline-tools"><button class="ghost-button" id="edit-travel-entry" type="button">이 여행기 수정</button><button class="ghost-button" id="edit-travel-series-from-detail" type="button">시리즈 수정</button></div>' : ""}<h1 class="story-title" style="font-size:1.1rem; margin-top:10px;">${entry.title}</h1><div class="story-body">${renderPostBody(entry)}</div><p class="story-tags">${(entry.tags || []).map((tag) => `#${tag}`).join(" ")}</p><p class="story-meta">작성일 : ${entry.date} / 조회수 : ${entry.views}</p><div class="comment-box"><div class="comment-label">- 댓글</div><textarea id="travel-comment-body" placeholder="댓글 본문"></textarea><div class="comment-row"><input id="travel-comment-author" type="text" placeholder="이름"><button type="button" id="save-travel-comment-button">저장</button></div><ul class="comment-list">${commentItems}</ul></div></div><div class="travel-series-wrap"><div class="travel-series-bar">${series.title} (${series.dateRange})</div><ol class="travel-entry-list">${entries.map((item) => `<li><a class="${item.id === entry.id ? "is-current" : ""}" href="#/travel/${series.id}/${item.id}">${item.title}</a></li>`).join("")}</ol><div class="travel-nav">${prevEntry ? `<a class="plain-button" href="#/travel/${series.id}/${prevEntry.id}">이전</a>` : ""}${nextEntry ? `<a class="plain-button" href="#/travel/${series.id}/${nextEntry.id}">다음</a>` : ""}<a class="plain-button" href="#/travel/${series.id}">목록</a><a class="plain-button" href="#/travel">Travel</a></div></div></section>`;
    if (isAdmin()) document.getElementById("edit-travel-entry").addEventListener("click", () => { adminSection = "travel"; travelEditingSeriesId = series.id; travelEditingEntryId = entry.id; location.hash = "#/admin/travel"; });
    if (isAdmin()) document.getElementById("edit-travel-series-from-detail").addEventListener("click", () => { adminSection = "travel"; travelEditingSeriesId = series.id; travelEditingEntryId = entry.id; location.hash = "#/admin/travel"; });
    document.getElementById("save-travel-comment-button").addEventListener("click", () => {
      const author = document.getElementById("travel-comment-author").value.trim() || "익명";
      const body = document.getElementById("travel-comment-body").value.trim();
      if (!body) return;
      const site = getSite();
      const sIdx = site.travel.series.findIndex((item) => item.id === series.id);
      const eIdx = site.travel.series[sIdx].entries.findIndex((item) => item.id === entry.id);
      site.travel.series[sIdx].entries[eIdx].comments = site.travel.series[sIdx].entries[eIdx].comments || [];
      site.travel.series[sIdx].entries[eIdx].comments.push({ author, body, createdAt: nowStamp() });
      saveSite(site);
      renderTravelDetail(series.id, entry.id);
    });
    document.querySelectorAll(".delete-travel-comment").forEach((button) => button.addEventListener("click", () => {
      if (!window.confirm("댓글을 삭제하시겠습니까?")) return;
      const site = getSite();
      const sIdx = site.travel.series.findIndex((item) => item.id === series.id);
      const eIdx = site.travel.series[sIdx].entries.findIndex((item) => item.id === entry.id);
      site.travel.series[sIdx].entries[eIdx].comments.splice(Number(button.dataset.index), 1);
      saveSite(site);
      renderTravelDetail(series.id, entry.id);
    }));
  }
  function renderGallery() {
    setActiveNav("gallery");
    const gallery = getSite().gallery;
    const items = getGalleryItems();
    app.innerHTML = `<section class="list-view"><div class="list-toolbar"><select><option>전체</option></select></div><h1 class="page-title">${gallery.title}</h1><div class="gallery-grid">${items.map((item) => `<a class="gallery-card gallery-card-plain" href="#/gallery/${item.id}"><img src="${item.image}" alt="${item.title}"></a>`).join("")}</div><div class="pagination"><span class="page-link">이전</span><span class="page-link is-current">1</span><span class="page-link">2</span><span class="page-link">3</span><span class="page-link">4</span><span class="page-link">다음</span></div></section>`;
  }
  function renderGalleryDetail(id) {
    setActiveNav("gallery");
    const gallery = getSite().gallery;
    const items = getGalleryItems();
    const item = findGalleryItem(id) || items[0];
    if (!item) return renderGallery();
    app.innerHTML = `<section class="detail-view"><div class="story-wrap"><h1 class="story-title" style="font-size:1.1rem; margin-top:10px;">${item.title}</h1><div class="story-body"><img src="${item.image}" alt="${item.title}">${item.body ? `<p>${item.body}</p>` : ""}</div><p class="story-meta">작성일 : ${item.date}</p></div><div class="travel-series-wrap"><div class="travel-series-bar">다른 사진들</div><div class="sub-gallery-grid">${items.map((entry) => `<a class="gallery-card gallery-card-plain" href="#/gallery/${entry.id}"><img src="${entry.image}" alt="${entry.title}"></a>`).join("")}</div><div class="travel-nav"><a class="plain-button" href="#/gallery">목록</a></div></div></section>`;
  }
  function renderAbout() {
    setActiveNav("about");
    const about = getSite().about;
    const sections = about.sections || [];
    app.innerHTML = `<section class="about-view">${adminToolsMarkup("about", false)}${sections.map((section) => `<div class="about-section-block"><div class="about-top profile-only"><div class="about-figure static"><img src="${section.image}" alt="프로필 이미지"></div><div class="about-copy"><h2 class="about-section-title">${section.title}</h2><table class="profile-table">${(section.rows || []).map((row) => `<tr><th>${row[0]}</th><td>${row[1]}</td></tr>`).join("")}</table><div class="about-intro-row"><div class="about-intro-spacer"></div><div class="about-intro story-body"><p>${section.intro || ""}</p></div></div></div></div></div>`).join("")}</section>`;
  }
  function renderSearch(query) {
    setActiveNav("");
    const q = query.trim().toLowerCase();
    const posts = getPosts().filter((post) => [post.title, post.category, post.summary, post.tags.join(" ")].join(" ").toLowerCase().includes(q));
    app.innerHTML = `<section class="list-view"><h1 class="page-title">Search</h1><div class="story-wrap"><p>"${query}" 검색 결과 ${posts.length}건</p><ul class="story-list">${posts.length ? posts.map((post) => `<li><a href="#/story/${post.id}"><strong>${post.date}</strong> [${post.category}] ${post.title}</a></li>`).join("") : "<li>검색 결과가 없습니다.</li>"}</ul></div></section>`;
  }
  function renderAdminTabs() {
    return `<div class="admin-subactions"><button class="ghost-button admin-tab" data-section="home" type="button">Home</button><button class="ghost-button admin-tab" data-section="about" type="button">About</button><button class="ghost-button admin-tab" data-section="story" type="button">Story</button><button class="ghost-button admin-tab" data-section="travel" type="button">Travel</button><button class="ghost-button admin-tab" data-section="password" type="button">비밀번호</button><button class="ghost-button" id="logout-button" type="button">로그아웃</button></div>`;
  }
  function bindAdminTabs() {
    document.querySelectorAll(".admin-tab").forEach((button) => button.addEventListener("click", () => { adminSection = button.dataset.section; adminEditingId = null; renderAdmin(adminSection); }));
    document.getElementById("logout-button").addEventListener("click", () => { localStorage.removeItem(AUTH_KEY); adminEditingId = null; renderRoute(); });
  }
  function renderStoryAdmin() {
    const posts = sortedPosts();
    const current = adminEditingId ? findPost(adminEditingId) : null;
    app.innerHTML = `<section class="admin-view"><div class="admin-panel"><h1 class="admin-title">관리자모드</h1>${renderAdminTabs()}<p class="status-text">Story 글은 첫 번째 사진이 대표 이미지로 자동 사용됩니다.</p><div class="admin-subactions"><button class="ghost-button" id="new-post-button" type="button">새 글 작성</button></div><div class="editor-grid"><form id="editor-form"><div class="admin-row"><label>작성일</label><input id="post-date" type="date" value="${current ? current.date : "2026-03-23"}"></div><div class="admin-row"><label>카테고리</label><select id="post-category">${storyCategories.filter((item) => item !== "전체").map((item) => `<option ${current && current.category === item ? "selected" : ""}>${item}</option>`).join("")}</select></div><div class="admin-row"><label>제목</label><input id="post-title" type="text" value="${current ? current.title : ""}"></div><div class="admin-row"><label>본문편집기</label><div class="simple-editor"><div id="story-editor-surface" class="editor-surface" contenteditable="true">${current ? renderPostBody(current) : "<p><br></p>"}</div><p class="status-text">사진이나 문단은 선택 후 Ctrl+X, Ctrl+V로 위치를 옮길 수 있습니다.</p></div></div><div class="admin-row"><label>이미지삽입 (파일 업로드)</label><div><button class="ghost-button" id="story-insert-image-button" type="button">파일 선택</button><input id="story-editor-image" type="file" accept="image/*" hidden></div></div><div class="admin-row"><label>이미지삽입 (링크)</label><div class="inline-insert-row"><input id="story-editor-image-link" type="text" placeholder="https://"><button class="ghost-button" id="story-insert-link-button" type="button">링크 삽입</button></div></div><div class="admin-row"><label>태그</label><input id="post-tags" type="text" value="${current ? current.tags.join(", ") : ""}" placeholder="쉼표로 구분"></div><div class="admin-actions"><button class="dark-button" type="submit">저장</button>${current ? '<button class="ghost-button" id="delete-post-button" type="button">삭제</button>' : ""}</div></form><aside class="admin-list"><ul>${posts.map((post) => `<li><button class="edit-post-button" data-id="${post.id}" type="button">${post.date} [${post.category}] ${post.title}</button></li>`).join("")}</ul></aside></div></div></section>`;
    bindAdminTabs();
    const surface = document.getElementById("story-editor-surface");
    bindEditorImageInput(surface, document.getElementById("story-editor-image"));
    document.getElementById("story-insert-image-button").addEventListener("click", () => document.getElementById("story-editor-image").click());
    document.getElementById("story-insert-link-button").addEventListener("click", () => {
      const url = document.getElementById("story-editor-image-link").value.trim();
      if (!url) return;
      insertImageAtCursor(surface, url);
      document.getElementById("story-editor-image-link").value = "";
    });
    document.getElementById("new-post-button").addEventListener("click", () => { adminEditingId = null; renderStoryAdmin(); });
    document.querySelectorAll(".edit-post-button").forEach((button) => button.addEventListener("click", () => { adminEditingId = button.dataset.id; renderStoryAdmin(); }));
    document.getElementById("editor-form").addEventListener("submit", (event) => {
      event.preventDefault();
      if (!window.confirm("저장하시겠습니까?")) return;
      const postsData = getPosts();
      const title = document.getElementById("post-title").value.trim();
      const date = document.getElementById("post-date").value;
      const bodyHtml = surface.innerHTML.trim();
      const existing = adminEditingId ? findPost(adminEditingId) : null;
      const post = {
        id: adminEditingId || `story-${date.replaceAll("-", "")}-${slugify(title)}`,
        section: "story",
        category: document.getElementById("post-category").value,
        title,
        date,
        summary: existing ? (existing.summary || "") : "",
        thumbnail: extractFirstImageFromHtml(bodyHtml) || "",
        bodyHtml,
        blocks: existing ? (existing.blocks || []) : [],
        tags: document.getElementById("post-tags").value.split(",").map((item) => item.trim()).filter(Boolean),
        views: existing ? existing.views : 0,
        createdAt: existing ? existing.createdAt : nowStamp(),
        updatedAt: nowStamp(),
        comments: existing ? existing.comments : []
      };
      const idx = postsData.findIndex((item) => item.id === post.id);
      if (idx >= 0) postsData[idx] = post; else postsData.push(post);
      savePosts(postsData);
      adminEditingId = post.id;
      location.hash = `#/story/${post.id}`;
    });
    const deleteButton = document.getElementById("delete-post-button");
    if (deleteButton) deleteButton.addEventListener("click", () => {
      if (!window.confirm("삭제하시겠습니까?")) return;
      savePosts(getPosts().filter((item) => item.id !== adminEditingId));
      adminEditingId = null;
      renderStoryAdmin();
    });
  }
  function renderHomeAdmin() {
    const site = getSite();
    const featureItems = getHomeFeatureItems();
    app.innerHTML = `<section class="admin-view"><div class="admin-panel"><h1 class="admin-title">관리자모드</h1>${renderAdminTabs()}<p class="status-text">메인 홈의 제목과 대표 글을 수정할 수 있습니다.</p><form id="home-form"><div class="admin-row"><label>오늘의 이야기 제목</label><input id="home-daily-title" type="text" value="${site.home.dailyTitle}"></div><div class="admin-row"><label>최근 글 섹션 제목</label><input id="home-recent-title" type="text" value="${site.home.recentTitle}"></div><div class="admin-row"><label>대표 글</label><select id="home-featured-post">${featureItems.map((item) => `<option value="${item.key}" ${(site.home.featuredPostId === item.key || site.home.featuredPostId === item.id) ? "selected" : ""}>${item.date} [${item.type === "story" ? "Story" : "Travel"}] ${item.title}</option>`).join("")}</select></div><div class="admin-actions"><button class="dark-button" type="submit">저장</button></div></form></div></section>`;
    bindAdminTabs();
    document.getElementById("home-form").addEventListener("submit", (event) => { event.preventDefault(); const next = getSite(); next.home.dailyTitle = document.getElementById("home-daily-title").value.trim(); next.home.recentTitle = document.getElementById("home-recent-title").value.trim(); next.home.featuredPostId = document.getElementById("home-featured-post").value; saveSite(next); alert("저장되었습니다."); });
  }
  function renderAboutAdmin() {
    const about = getSite().about;
    const sections = about.sections || [];
    const activeSection = sections.find((section) => section.id === aboutEditingSectionId) || sections[0] || null;
    if (activeSection && !aboutEditingSectionId) aboutEditingSectionId = activeSection.id;
    app.innerHTML = `<section class="admin-view"><div class="admin-panel"><h1 class="admin-title">관리자모드</h1>${renderAdminTabs()}<p class="status-text">About 프로필 섹션을 추가하고 수정할 수 있습니다.</p><div class="editor-grid"><form id="about-form"><div class="admin-row"><label>섹션명</label><input id="about-section-title" type="text" value="${activeSection ? activeSection.title : ""}"></div><div class="admin-row"><label>항목/내용</label><textarea id="about-profile-rows" placeholder="이름 / 김영환&#10;Instagram / guraband">${activeSection ? (activeSection.rows || []).map((row) => `${row[0]} / ${row[1]}`).join("\n") : ""}</textarea></div><div class="admin-row"><label>이미지 파일</label><input id="about-profile-image-file" type="file" accept="image/*"></div><div class="admin-row"><label>이미지 링크</label><input id="about-profile-image" type="text" value="${activeSection ? activeSection.image : ""}" placeholder="https://"></div><div class="admin-row"><label>소개문구</label><textarea id="about-profile-text">${activeSection ? (activeSection.intro || "") : ""}</textarea></div><div class="admin-actions"><button class="dark-button" type="submit">저장</button><button class="ghost-button" id="new-about-section" type="button">섹션 추가</button>${activeSection ? '<button class="ghost-button" id="delete-about-section" type="button">섹션 삭제</button>' : ""}</div></form><aside class="admin-list"><strong>섹션 목록</strong><ul>${sections.map((section) => `<li><button class="about-section-button" data-id="${section.id}" type="button">${section.title}</button></li>`).join("")}</ul></aside></div></div></section>`;
    bindAdminTabs();
    document.getElementById("about-profile-image-file").addEventListener("change", async (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      document.getElementById("about-profile-image").value = await readFileAsDataUrl(file);
    });
    document.querySelectorAll(".about-section-button").forEach((button) => button.addEventListener("click", () => {
      aboutEditingSectionId = button.dataset.id;
      renderAboutAdmin();
    }));
    document.getElementById("new-about-section").addEventListener("click", () => {
      const next = getSite();
      const id = `about-section-${Date.now()}`;
      next.about.sections.push({ id, title: `${next.about.sections.length + 1}. 새 섹션`, rows: [], image: "", intro: "" });
      saveSite(next);
      aboutEditingSectionId = id;
      renderAboutAdmin();
    });
    const deleteButton = document.getElementById("delete-about-section");
    if (deleteButton) deleteButton.addEventListener("click", () => {
      if (!window.confirm("삭제하시겠습니까?")) return;
      const next = getSite();
      next.about.sections = (next.about.sections || []).filter((section) => section.id !== aboutEditingSectionId);
      saveSite(next);
      aboutEditingSectionId = next.about.sections[0] ? next.about.sections[0].id : null;
      renderAboutAdmin();
    });
    document.getElementById("about-form").addEventListener("submit", (event) => {
      event.preventDefault();
      if (!window.confirm("저장하시겠습니까?")) return;
      const next = getSite();
      next.about.sections = next.about.sections || [];
      const section = {
        id: aboutEditingSectionId || `about-section-${Date.now()}`,
        title: document.getElementById("about-section-title").value.trim(),
        rows: parseAboutRows(document.getElementById("about-profile-rows").value),
        image: document.getElementById("about-profile-image").value.trim(),
        intro: document.getElementById("about-profile-text").value.trim()
      };
      const index = next.about.sections.findIndex((item) => item.id === section.id);
      if (index >= 0) next.about.sections[index] = section;
      else next.about.sections.push(section);
      saveSite(next);
      aboutEditingSectionId = section.id;
      location.hash = "#/about";
    });
  }
  function renderTravelAdmin() {
    const site = getSite();
    const travel = site.travel;
    const seriesList = travel.series || [];
    const activeSeries = seriesList.find((item) => item.id === travelEditingSeriesId) || seriesList[0] || null;
    if (!travelEditingSeriesId && activeSeries) travelEditingSeriesId = activeSeries.id;
    const activeEntry = activeSeries
      ? (travelEditingEntryId === "__new__"
        ? null
        : ((activeSeries.entries || []).find((item) => item.id === travelEditingEntryId) || (activeSeries.entries || [])[0] || null))
      : null;
    if (!travelEditingEntryId && activeEntry) travelEditingEntryId = activeEntry.id;

    app.innerHTML = `<section class="admin-view"><div class="admin-panel"><h1 class="admin-title">관리자모드</h1>${renderAdminTabs()}<p class="status-text">Travel은 시리즈와 여행기를 각각 관리합니다. 여행기 본문은 하나의 편집 영역에서 작성합니다.</p><div class="editor-grid"><div><form id="travel-series-form"><div class="admin-row"><label>페이지 제목</label><input id="travel-title" type="text" value="${travel.title}"></div><div class="admin-row"><label>시리즈 제목</label><input id="travel-series-title" type="text" value="${activeSeries ? activeSeries.title : ""}"></div><div class="admin-row"><label>여행 기간</label><input id="travel-series-range" type="text" value="${activeSeries ? activeSeries.dateRange : ""}"></div><div class="admin-row"><label>커버 이미지</label><div><input id="travel-series-cover" type="text" value="${activeSeries ? activeSeries.cover : ""}"><input id="travel-series-cover-file" type="file" accept="image/*"></div></div><div class="admin-actions"><button class="dark-button" type="submit">시리즈 저장</button><button class="ghost-button" id="new-travel-series" type="button">새 시리즈</button>${activeSeries ? '<button class="ghost-button" id="delete-travel-series" type="button">시리즈 삭제</button>' : ""}</div></form><hr><form id="travel-entry-form"><div class="admin-row"><label>여행기 제목</label><input id="travel-entry-title" type="text" value="${activeEntry ? activeEntry.title : ""}"></div><div class="admin-row"><label>작성일</label><input id="travel-entry-date" type="date" value="${activeEntry ? activeEntry.date : "2026-01-10"}"></div><div class="admin-row"><label>대표 이미지</label><div><input id="travel-entry-thumb" type="text" value="${activeEntry ? activeEntry.thumbnail : ""}" placeholder="비워두면 본문 첫 이미지를 사용"><input id="travel-entry-thumb-file" type="file" accept="image/*"></div></div><div class="admin-row"><label>태그</label><input id="travel-entry-tags" type="text" value="${activeEntry ? (activeEntry.tags || []).join(", ") : ""}"></div><div class="simple-editor"><div class="simple-editor-head"><strong>여행기 본문 편집기</strong><div class="block-controls"><button class="ghost-button" id="travel-insert-image-button" type="button">사진 삽입</button><input id="travel-editor-image" type="file" accept="image/*" hidden></div></div><div id="travel-editor-surface" class="editor-surface" contenteditable="true">${activeEntry ? renderPostBody(activeEntry) : "<p><br></p>"}</div><p class="status-text">사진을 넣고 Ctrl+X, Ctrl+V로 원하는 위치에 다시 붙여넣을 수 있습니다.</p></div><div class="admin-actions"><button class="dark-button" type="submit">여행기 저장</button><button class="ghost-button" id="new-travel-entry" type="button">새 여행기</button>${activeEntry ? '<button class="ghost-button" id="delete-travel-entry" type="button">여행기 삭제</button>' : ""}</div></form></div><aside class="admin-list"><strong>여행 시리즈</strong><ul>${seriesList.map((item) => `<li><button class="travel-series-button" data-id="${item.id}" type="button">${item.title}</button></li>`).join("")}</ul><hr><strong>여행기 목록</strong><ul>${activeSeries ? (activeSeries.entries || []).map((item) => `<li><button class="travel-entry-button" data-id="${item.id}" type="button">${item.date} ${item.title}</button></li>`).join("") : ""}</ul></aside></div></div></section>`;
    bindAdminTabs();

    document.getElementById("travel-series-cover-file").addEventListener("change", async (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      document.getElementById("travel-series-cover").value = await readFileAsDataUrl(file);
    });
    document.getElementById("travel-entry-thumb-file").addEventListener("change", async (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      document.getElementById("travel-entry-thumb").value = await readFileAsDataUrl(file);
    });
    const travelSurface = document.getElementById("travel-editor-surface");
    bindEditorImageInput(travelSurface, document.getElementById("travel-editor-image"));
    document.getElementById("travel-insert-image-button").addEventListener("click", () => document.getElementById("travel-editor-image").click());

    document.querySelectorAll(".travel-series-button").forEach((button) => button.addEventListener("click", () => {
      travelEditingSeriesId = button.dataset.id;
      travelEditingEntryId = null;
      renderTravelAdmin();
    }));
    document.querySelectorAll(".travel-entry-button").forEach((button) => button.addEventListener("click", () => {
      travelEditingEntryId = button.dataset.id;
      renderTravelAdmin();
    }));
    document.getElementById("new-travel-series").addEventListener("click", () => {
      const next = getSite();
      const id = `travel-${Date.now()}`;
      next.travel.series.push({ id, title: "새 여행", dateRange: "2026-01-01 ~ 2026-01-02", cover: "", entries: [] });
      saveSite(next);
      travelEditingSeriesId = id;
      travelEditingEntryId = null;
      renderTravelAdmin();
    });
    const deleteSeriesButton = document.getElementById("delete-travel-series");
    if (deleteSeriesButton) deleteSeriesButton.addEventListener("click", () => {
      if (!window.confirm("삭제하시겠습니까?")) return;
      const next = getSite();
      next.travel.series = next.travel.series.filter((item) => item.id !== travelEditingSeriesId);
      saveSite(next);
      travelEditingSeriesId = null;
      travelEditingEntryId = null;
      location.hash = "#/travel";
    });
    document.getElementById("travel-series-form").addEventListener("submit", (event) => {
      event.preventDefault();
      if (!window.confirm("저장하시겠습니까?")) return;
      const next = getSite();
      next.travel.title = document.getElementById("travel-title").value.trim();
      const sIdx = next.travel.series.findIndex((item) => item.id === travelEditingSeriesId);
      if (sIdx >= 0) {
        next.travel.series[sIdx].title = document.getElementById("travel-series-title").value.trim();
        next.travel.series[sIdx].dateRange = document.getElementById("travel-series-range").value.trim();
        next.travel.series[sIdx].cover = document.getElementById("travel-series-cover").value.trim();
      }
      saveSite(next);
      if (travelEditingSeriesId) location.hash = `#/travel/${travelEditingSeriesId}`;
      else location.hash = "#/travel";
    });
    document.getElementById("new-travel-entry").addEventListener("click", (event) => {
      event.preventDefault();
      travelEditingEntryId = "__new__";
      renderTravelAdmin();
    });
    document.getElementById("travel-entry-form").addEventListener("submit", (event) => {
      event.preventDefault();
      if (!window.confirm("저장하시겠습니까?")) return;
      if (!travelEditingSeriesId) return;
      const next = getSite();
      const sIdx = next.travel.series.findIndex((item) => item.id === travelEditingSeriesId);
      const entries = next.travel.series[sIdx].entries || [];
      const existing = travelEditingEntryId === "__new__" ? null : activeEntry;
      const bodyHtml = travelSurface.innerHTML.trim();
      const entry = {
        id: existing ? existing.id : `entry-${Date.now()}`,
        title: document.getElementById("travel-entry-title").value.trim(),
        date: document.getElementById("travel-entry-date").value,
        thumbnail: document.getElementById("travel-entry-thumb").value.trim() || extractFirstImageFromHtml(bodyHtml) || "",
        bodyHtml,
        blocks: existing ? (existing.blocks || []) : [],
        tags: document.getElementById("travel-entry-tags").value.split(",").map((item) => item.trim()).filter(Boolean),
        views: existing ? existing.views : 0,
        createdAt: existing ? existing.createdAt : nowStamp(),
        updatedAt: nowStamp(),
        comments: existing ? existing.comments : []
      };
      const eIdx = entries.findIndex((item) => item.id === entry.id);
      if (eIdx >= 0) entries[eIdx] = entry;
      else entries.push(entry);
      next.travel.series[sIdx].entries = entries;
      saveSite(next);
      travelEditingEntryId = entry.id;
      location.hash = `#/travel/${travelEditingSeriesId}/${entry.id}`;
    });
    const deleteEntryButton = document.getElementById("delete-travel-entry");
    if (deleteEntryButton) deleteEntryButton.addEventListener("click", (event) => {
      event.preventDefault();
      if (!window.confirm("삭제하시겠습니까?")) return;
      const next = getSite();
      const sIdx = next.travel.series.findIndex((item) => item.id === travelEditingSeriesId);
      next.travel.series[sIdx].entries = (next.travel.series[sIdx].entries || []).filter((item) => item.id !== travelEditingEntryId);
      saveSite(next);
      travelEditingEntryId = null;
      location.hash = `#/travel/${travelEditingSeriesId}`;
    });
  }
  function renderPasswordAdmin() {
    app.innerHTML = `<section class="admin-view"><div class="admin-panel"><h1 class="admin-title">관리자모드</h1>${renderAdminTabs()}<p class="status-text">관리자 비밀번호를 변경할 수 있습니다.</p><form id="password-form"><div class="admin-row"><label>현재 비밀번호</label><input id="current-admin-password" type="password"></div><div class="admin-row"><label>새 비밀번호</label><input id="new-admin-password" type="password"></div><div class="admin-row"><label>새 비밀번호 확인</label><input id="confirm-admin-password" type="password"></div><div class="admin-actions"><button class="dark-button" type="submit">변경</button></div></form></div></section>`;
    bindAdminTabs();
    document.getElementById("password-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const currentPassword = document.getElementById("current-admin-password").value;
      const nextPassword = document.getElementById("new-admin-password").value;
      const confirmPassword = document.getElementById("confirm-admin-password").value;
      if (currentPassword !== getAdminPassword()) return alert("현재 비밀번호가 맞지 않습니다.");
      if (!nextPassword) return alert("새 비밀번호를 입력해주세요.");
      if (nextPassword !== confirmPassword) return alert("새 비밀번호 확인이 일치하지 않습니다.");
      if (!window.confirm("비밀번호를 변경하시겠습니까?")) return;
      localStorage.setItem(ADMIN_PASSWORD_KEY, nextPassword);
      alert("변경되었습니다.");
      location.hash = "#/";
    });
  }
  function renderAdmin(sectionFromRoute) {
    adminSection = sectionFromRoute || adminSection || "story";
    setActiveNav("");
    if (!isAdmin()) {
      app.innerHTML = `<section class="admin-view"><div class="admin-panel"><h1 class="admin-title">관리자모드 로그인</h1><div class="admin-row"><label>아이디</label><input id="admin-id" type="text"></div><div class="admin-row"><label>비밀번호</label><input id="admin-password" type="password"></div><div class="admin-actions"><button class="dark-button" id="login-button" type="button">로그인</button><a class="ghost-button" href="#/">홈으로</a></div><p class="status-text">기본 로그인 정보: admin / guraband1234</p></div></section>`;
      document.getElementById("login-button").addEventListener("click", () => {
        if (document.getElementById("admin-id").value.trim() === ADMIN_ID && document.getElementById("admin-password").value === getAdminPassword()) {
          localStorage.setItem(AUTH_KEY, "true");
          renderAdmin(adminSection);
        } else {
          alert("아이디 또는 비밀번호가 맞지 않습니다.");
        }
      });
      return;
    }
    if (adminSection === "home") return renderHomeAdmin();
    if (adminSection === "about") return renderAboutAdmin();
    if (adminSection === "travel") return renderTravelAdmin();
    if (adminSection === "password") return renderPasswordAdmin();
    return renderStoryAdmin();
  }
  function renderRoute() {
    renderFooter();
    const route = location.hash.replace(/^#\/?/, "");
    const parts = route.split("/");
    const section = parts[0];
    const sub = parts[1];
    const third = parts[2];
    if (!route) return renderHome();
    if (section === "home") return renderHome(decodeURIComponent(sub || ""));
    if (section === "about") return renderAbout();
    if (section === "story" && sub) return renderStoryDetail(sub);
    if (section === "story") return renderStoryList();
    if (section === "travel" && sub && third) return renderTravelDetail(sub, third);
    if (section === "travel" && sub) return renderTravelSeries(sub);
    if (section === "travel") return renderTravel();
    if (section === "gallery" && sub) return renderGalleryDetail(sub);
    if (section === "gallery") return renderGallery();
    if (section === "search") return renderSearch(decodeURIComponent(sub || ""));
    if (section === "admin") return renderAdmin(sub);
    return renderHome();
  }
  searchForm.addEventListener("submit", (event) => { event.preventDefault(); const query = searchInput.value.trim(); if (query) location.hash = `#/search/${encodeURIComponent(query)}`; });
  if (adminTrigger) adminTrigger.addEventListener("click", () => { location.hash = "#/admin"; });
  window.addEventListener("hashchange", renderRoute);
  bumpCounter();
  renderRoute();
})();
