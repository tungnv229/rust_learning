(function () {
  const PAGES = [
    { id: "home", num: "00", title: "Tổng quan & Mục lục", file: "python_to_rust_rosetta.html", totalLessons: 0 },
    { id: "ch01", num: "01", title: "Biến, Hàm & Luồng điều khiển", file: "pages/01-basics.html", totalLessons: 4 },
    { id: "ch02", num: "02", title: "Ownership, Borrowing & Slice", file: "pages/02-ownership.html", totalLessons: 4 },
    { id: "ch03", num: "03", title: "String, Vec & HashMap", file: "pages/03-collections.html", totalLessons: 4 },
    { id: "ch04", num: "04", title: "Struct, Enum & Trait cơ bản", file: "pages/04-structs-traits.html", totalLessons: 4 },
    { id: "ch05", num: "05", title: "Closure & Iterator (Comprehension)", file: "pages/05-iterators.html", totalLessons: 3 },
    { id: "ch06", num: "06", title: "Option, Result (?) & Modules", file: "pages/06-errors-modules.html", totalLessons: 4 },
    { id: "ch07", num: "07", title: "Thực chiến Data, Async & API", file: "pages/07-api-data.html", totalLessons: 5 },
    { id: "ch08", num: "08", title: "Hướng Đối Tượng Chuyên sâu (OOP)", file: "pages/08-oop-patterns.html", totalLessons: 5 },
    { id: "ch09", num: "09", title: "Kết nối Database Toàn diện", file: "pages/09-database.html", totalLessons: 5 },
    { id: "ch10", num: "10", title: "HTTP, Config, Log, DateTime & Test", file: "pages/10-production-essentials.html", totalLessons: 4 },
    { id: "ch11", num: "11", title: "Khởi tạo Project & Kiến trúc Service", file: "pages/11-project-setup-architecture.html", totalLessons: 5 },
    { id: "ch12", num: "12", title: "Build & Deploy lên Server Thực tế", file: "pages/12-build-and-deploy.html", totalLessons: 5 },
    { id: "ch13", num: "13", title: "Cú pháp Sử dụng & Xây dựng CLI", file: "pages/13-cli-mastery.html", totalLessons: 6 },
    { id: "ch14", num: "14", title: "Lifetimes 'a, Smart Pointers & Concurrency", file: "pages/14-lifetimes-concurrency.html", totalLessons: 5 },
    { id: "ch15", num: "15", title: "API Auth (JWT), Streaming, S3 & Kafka", file: "pages/15-api-security-streaming.html", totalLessons: 5 },
    { id: "ch16", num: "16", title: "Sửa lỗi Compiler, Benchmark & Chuẩn Hero", file: "pages/16-compiler-errors-hero.html", totalLessons: 5 }
  ];

  const SEARCH_INDEX = [
    { ch: "Chương 01", title: "let, let mut, const & Shadowing", url: "pages/01-basics.html#variables-shadowing", kw: "let mut const bien shadowing immutable" },
    { ch: "Chương 01", title: "Kiểu số i64, usize, f64 & ép kiểu as", url: "pages/01-basics.html#numeric-types", kw: "int float i32 i64 usize f64 parse cast as" },
    { ch: "Chương 01", title: "Hàm fn & trả về biểu thức không dấu ;", url: "pages/01-basics.html#functions-expressions", kw: "def fn return semicolon expression" },
    { ch: "Chương 01", title: "if, for range, while & loop", url: "pages/01-basics.html#control-flow", kw: "if else for range while loop break" },
    { ch: "Chương 02", title: "Move vs Copy & .clone()", url: "pages/02-ownership.html#move-vs-copy", kw: "ownership move copy clone stack heap" },
    { ch: "Chương 02", title: "Borrowing: &T (đọc) vs &mut T (ghi)", url: "pages/02-ownership.html#borrowing-rules", kw: "borrow reference &mut dereference *" },
    { ch: "Chương 02", title: "String vs &str (Zero-copy slice)", url: "pages/02-ownership.html#string-vs-str", kw: "string &str slice zero-copy" },
    { ch: "Chương 02", title: "Lát cắt mảng &[T] slicing", url: "pages/02-ownership.html#array-slices", kw: "slice array vec window get" },
    { ch: "Chương 03", title: "Hàm chuỗi: trim, split, split_once, UTF-8", url: "pages/03-collections.html#string-methods", kw: "strip trim split join replace format chars utf8" },
    { ch: "Chương 03", title: "list vs Vec<T>, push, pop, with_capacity", url: "pages/03-collections.html#vec-operations", kw: "list vec append push pop len get capacity" },
    { ch: "Chương 03", title: "dict vs HashMap & entry() Group-By", url: "pages/03-collections.html#hashmap-entry", kw: "dict hashmap defaultdict setdefault entry group by" },
    { ch: "Chương 03", title: "set vs HashSet & Tuple", url: "pages/03-collections.html#hashset-tuples", kw: "set hashset unique dedup tuple" },
    { ch: "Chương 04", title: "dataclass / class sang struct + impl", url: "pages/04-structs-traits.html#struct-and-impl", kw: "class dataclass struct impl self method" },
    { ch: "Chương 04", title: "Algebraic enum mang dữ liệu", url: "pages/04-structs-traits.html#algebraic-enums", kw: "enum union variant state" },
    { ch: "Chương 04", title: "Pattern Matching: match, if let, let...else", url: "pages/04-structs-traits.html#pattern-matching", kw: "match case if let else destructuring" },
    { ch: "Chương 04", title: "Protocol / ABC sang trait & Generics", url: "pages/04-structs-traits.html#traits-generics", kw: "protocol abc interface trait generic derive" },
    { ch: "Chương 05", title: ".iter() vs .iter_mut() vs .into_iter()", url: "pages/05-iterators.html#three-iter-flavors", kw: "iter iter_mut into_iter for loop" },
    { ch: "Chương 05", title: "List Comprehension sang filter_map & collect", url: "pages/05-iterators.html#comprehension-pipeline", kw: "comprehension lambda closure map filter filter_map collect" },
    { ch: "Chương 05", title: "Sắp xếp sort_by_key & f64::total_cmp", url: "pages/05-iterators.html#sorting-and-fold", kw: "sort sorted reverse fold sum enumerate zip" },
    { ch: "Chương 06", title: "Xử lý None với Option<T>", url: "pages/06-errors-modules.html#option-handling", kw: "none null option some unwrap_or and_then" },
    { ch: "Chương 06", title: "Thay try/except bằng Result<T, E> & dấu ?", url: "pages/06-errors-modules.html#result-question-mark", kw: "try except raise error result question mark ?" },
    { ch: "Chương 06", title: "anyhow & thiserror chuẩn công nghiệp", url: "pages/06-errors-modules.html#anyhow-thiserror", kw: "anyhow thiserror custom error exception" },
    { ch: "Chương 06", title: "Tách file: import sang mod, pub, use", url: "pages/06-errors-modules.html#modules-cargo", kw: "import from module mod pub use cargo add" },
    { ch: "Chương 07", title: "Pydantic / json sang serde & serde_json", url: "pages/07-api-data.html#serde-json", kw: "json pydantic serialize deserialize serde" },
    { ch: "Chương 07", title: "multiprocessing sang rayon .par_iter()", url: "pages/07-api-data.html#rayon-parallel", kw: "gil multiprocessing thread parallel rayon par_iter" },
    { ch: "Chương 07", title: "Pandas / Polars & Parquet trên Rust", url: "pages/07-api-data.html#polars-data", kw: "pandas polars dataframe parquet csv lazyframe" },
    { ch: "Chương 07", title: "FastAPI sang Axum + Tokio + SQLx", url: "pages/07-api-data.html#axum-tokio-sqlx", kw: "fastapi web rest api async await tokio axum" },
    { ch: "Chương 07", title: "Nhúng hàm Rust vào Python với PyO3", url: "pages/07-api-data.html#pyo3-extension", kw: "pyo3 maturin python extension cffi" },
    { ch: "Chương 08 (OOP)", title: "Private, @property & @classmethod constructors", url: "pages/08-oop-patterns.html#encapsulation-constructors", kw: "oop encapsulation private property getter classmethod init" },
    { ch: "Chương 08 (OOP)", title: "Tham số mặc định sang Default & Builder Pattern", url: "pages/08-oop-patterns.html#builder-pattern", kw: "oop default arguments kwargs builder pattern" },
    { ch: "Chương 08 (OOP)", title: "Thay kế thừa Inheritance bằng Composition & Trait", url: "pages/08-oop-patterns.html#inheritance-to-composition", kw: "oop inheritance super subclass ke thua composition trait" },
    { ch: "Chương 08 (OOP)", title: "Dependency Injection với Arc<dyn Trait>", url: "pages/08-oop-patterns.html#dependency-injection-dyn", kw: "oop polymorphism dyn trait arc dependency injection clean architecture mock" },
    { ch: "Chương 08 (OOP)", title: "Context Manager with/__exit__ & __str__ sang Drop & Display", url: "pages/08-oop-patterns.html#raii-drop-display", kw: "oop dunder magic __str__ __repr__ __enter__ __exit__ with drop display raii" },
    { ch: "Chương 09 (DB)", title: "Connection Pool Postgres/SQLite & Migration", url: "pages/09-database.html#db-pool-migrations", kw: "db database connect postgres sqlite pool migration alembic sqlx" },
    { ch: "Chương 09 (DB)", title: "CRUD INSERT/SELECT & Mapping vào Struct (FromRow)", url: "pages/09-database.html#crud-fromrow", kw: "db crud select insert update delete fetch_one fetch_optional fetch_all fromrow" },
    { ch: "Chương 09 (DB)", title: "Transaction tự Rollback & Bulk Insert (QueryBuilder)", url: "pages/09-database.html#transactions-bulk-insert", kw: "db transaction begin commit rollback bulk batch insert executemany" },
    { ch: "Chương 09 (DB)", title: "Streaming triệu dòng chống OOM & SeaORM", url: "pages/09-database.html#streaming-and-seaorm", kw: "db cursor stream orm sqlalchemy django sea-orm seaorm diesel" },
    { ch: "Chương 09 (DB)", title: "Kết nối Redis Cache & DuckDB phân tích Parquet", url: "pages/09-database.html#redis-and-duckdb", kw: "db redis cache ttl duckdb olap parquet" },
    { ch: "Chương 10", title: "Gọi HTTP API bên ngoài: requests/httpx sang reqwest", url: "pages/10-production-essentials.html#reqwest-http-client", kw: "http client requests httpx reqwest bearer timeout" },
    { ch: "Chương 10", title: "Đọc .env Config, Ngày giờ chrono & PathBuf", url: "pages/10-production-essentials.html#env-chrono-path", kw: "env dotenv config settings datetime timezone utc chrono pathlib pathbuf" },
    { ch: "Chương 10", title: "Structured Logging: logging sang tracing", url: "pages/10-production-essentials.html#tracing-logging", kw: "log logging loguru tracing instrument span" },
    { ch: "Chương 10", title: "CLI với clap & Unit/Async Test với cargo test", url: "pages/10-production-essentials.html#clap-and-testing", kw: "cli argparse typer click clap pytest test tokio::test release" },
    { ch: "Chương 11 (Setup)", title: "Khởi tạo Project mới: cargo new, Workspace & cargo watch", url: "pages/11-project-setup-architecture.html#cargo-new-workspace", kw: "project new init workspace monorepo cargo watch reload cargo.lock venv" },
    { ch: "Chương 11 (Setup)", title: "Cấu trúc thư mục chuẩn cho Rust API / Data Service", url: "pages/11-project-setup-architecture.html#service-folder-structure", kw: "folder structure architecture clean routes state error lib main" },
    { ch: "Chương 11 (Setup)", title: "Kịch bản khởi động Startup 5 bước & Graceful Shutdown", url: "pages/11-project-setup-architecture.html#startup-lifecycle-graceful", kw: "startup lifespan main healthcheck healthz readyz graceful shutdown sigterm" },
    { ch: "Chương 11 (Setup)", title: "Chạy Background Worker / Cron định kỳ cùng Service", url: "pages/11-project-setup-architecture.html#background-workers", kw: "worker background cron celery interval spawn channel backpressure" },
    { ch: "Chương 11 (Setup)", title: "Tối ưu [profile.release] thu nhỏ file chạy & tăng tốc", url: "pages/11-project-setup-architecture.html#release-profile-tuning", kw: "build release profile lto strip optimize binary size" },
    { ch: "Chương 12 (Deploy)", title: "Mô hình chạy trên Server: Tokio đa nhân (không cần Gunicorn)", url: "pages/12-build-and-deploy.html#process-model-server", kw: "deploy server gunicorn uvicorn workers tokio threads" },
    { ch: "Chương 12 (Deploy)", title: "Multi-stage Dockerfile với cargo-chef & Distroless 25MB", url: "pages/12-build-and-deploy.html#dockerfile-cargo-chef", kw: "deploy docker dockerfile container cargo-chef distroless rustls" },
    { ch: "Chương 12 (Deploy)", title: "Cross-Compile từ máy Mac sang VPS Linux (cargo-zigbuild + scp)", url: "pages/12-build-and-deploy.html#cross-compile-mac-to-linux", kw: "deploy cross compile mac linux vps musl zigbuild scp ssh" },
    { ch: "Chương 12 (Deploy)", title: "Cấu hình systemd + Caddy / Nginx Reverse Proxy trên Linux", url: "pages/12-build-and-deploy.html#systemd-reverse-proxy", kw: "deploy systemd service ubuntu debian linux nginx caddy https journalctl" },
    { ch: "Chương 12 (Deploy)", title: "CI/CD tự động với GitHub Actions & rust-cache", url: "pages/12-build-and-deploy.html#github-actions-cicd", kw: "deploy cicd ci github actions cache fly railway cloud run" },
    { ch: "Chương 13 (CLI)", title: "Cú pháp dấu -- khi chạy cargo run & cargo test", url: "pages/13-cli-mastery.html#cargo-cli-flags", kw: "cli cargo run test nocapture help args --" },
    { ch: "Chương 13 (CLI)", title: "Quản lý Toolchain rustup & các plugin cargo-* (expand, audit)", url: "pages/13-cli-mastery.html#rustup-and-cargo-tools", kw: "cli rustup nightly doc book cargo-expand cargo-audit binstall rustlings" },
    { ch: "Chương 13 (CLI)", title: "Đọc tham số env::args & Nối ống lệnh Unix Pipe (stdin/stdout)", url: "pages/13-cli-mastery.html#stdin-stdout-pipes", kw: "cli sys.argv env::args stdin stdout stderr pipe bufwriter" },
    { ch: "Chương 13 (CLI)", title: "Viết CLI đa lệnh con (Subcommands) với clap Derive", url: "pages/13-cli-mastery.html#clap-subcommands", kw: "cli typer argparse click clap parser subcommand valueenum flags" },
    { ch: "Chương 13 (CLI)", title: "Gọi lệnh Shell con: subprocess.run sang std::process::Command", url: "pages/13-cli-mastery.html#subprocess-command", kw: "cli subprocess shell exec std::process::command output status" },
    { ch: "Chương 13 (CLI)", title: "Thanh tiến trình indicatif (tqdm) & TUI ratatui", url: "pages/13-cli-mastery.html#indicatif-progress-tui", kw: "cli tqdm rich progress bar indicatif dialoguer ratatui tui" },
    { ch: "Chương 14 (Nâng cao)", title: "Giải mã ký hiệu Lifetime 'a trên hàm", url: "pages/14-lifetimes-concurrency.html#lifetimes-explained", kw: "lifetime 'a elision dangling borrow" },
    { ch: "Chương 14 (Nâng cao)", title: "Struct giữ tham chiếu Record<'a> & 'static", url: "pages/14-lifetimes-concurrency.html#struct-lifetimes-static", kw: "lifetime struct 'static spawn" },
    { ch: "Chương 14 (Nâng cao)", title: "Cow<'a, str> Clone-on-Write tối ưu làm sạch Data", url: "pages/14-lifetimes-concurrency.html#cow-clone-on-write", kw: "cow clone on write smart pointer box rc arc" },
    { ch: "Chương 14 (Nâng cao)", title: "Cache đa luồng trong API: Arc<RwLock> & DashMap / Moka", url: "pages/14-lifetimes-concurrency.html#shared-state-dashmap", kw: "concurrency arc mutex rwlock dashmap moka cache" },
    { ch: "Chương 14 (Nâng cao)", title: "Hàng đợi tokio::sync::mpsc & đua tác vụ tokio::select!", url: "pages/14-lifetimes-concurrency.html#channels-and-select", kw: "async channel queue mpsc oneshot broadcast select! timeout" },
    { ch: "Chương 15 (Prod API)", title: "AppError cài IntoResponse trả JSON lỗi chuẩn cho Axum", url: "pages/15-api-security-streaming.html#axum-apperror-intoresponse", kw: "api error intoresponse httpexception status json" },
    { ch: "Chương 15 (Prod API)", title: "Xác thực JWT & Extractor AuthUser (thay FastAPI Depends)", url: "pages/15-api-security-streaming.html#jwt-auth-extractor", kw: "api auth jwt bearer depends fromrequestparts argon2" },
    { ch: "Chương 15 (Prod API)", title: "Middleware CORS, Timeout, Rate Limit & giới hạn Upload", url: "pages/15-api-security-streaming.html#cors-ratelimit-limits", kw: "api middleware cors rate limit timeout multipart upload" },
    { ch: "Chương 15 (Prod API)", title: "Server-Sent Events (SSE Streaming) & S3 Data Lake (object_store)", url: "pages/15-api-security-streaming.html#sse-streaming-and-s3", kw: "stream sse boto3 s3 minio r2 parquet object_store" },
    { ch: "Chương 15 (Prod API)", title: "Tiêu thụ Kafka tốc độ cao (rdkafka) & NATS", url: "pages/15-api-security-streaming.html#kafka-message-queues", kw: "kafka rdkafka consumer queue nats stream micro-batch" },
    { ch: "Chương 16 (Hero)", title: "Hóa giải lỗi E0382, E0502 (vừa đọc vừa ghi) & E0597", url: "pages/16-compiler-errors-hero.html#fix-borrow-errors", kw: "error e0382 e0502 e0597 e0117 compiler borrow checker fix" },
    { ch: "Chương 16 (Hero)", title: "Hóa giải lỗi Async !Send (giữ MutexGuard qua .await)", url: "pages/16-compiler-errors-hero.html#fix-async-send-error", kw: "error async send mutexguard await debug_handler" },
    { ch: "Chương 16 (Hero)", title: "Tự viết Macro macro_rules! & parametrize test với rstest", url: "pages/16-compiler-errors-hero.html#declarative-macros", kw: "macro macro_rules! parametrize rstest dry" },
    { ch: "Chương 16 (Hero)", title: "Đo Benchmark khoa học với criterion & biểu đồ Flamegraph", url: "pages/16-compiler-errors-hero.html#benchmark-profiling", kw: "benchmark criterion black_box profile flamegraph performance" },
    { ch: "Chương 16 (Hero)", title: "Thước đo 4 cấp độ Zero -> Junior -> Mid -> Rust Hero", url: "pages/16-compiler-errors-hero.html#zero-to-hero-checklist", kw: "hero checklist roadmap portfolio level" }
  ];

  const STORAGE_KEY = "py_rs_lessons_done_v2";
  const THEME_KEY = "py_to_rs_theme_v1";

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  function getDoneSet() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
    } catch (_) {
      return new Set();
    }
  }

  function saveDoneSet(set) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  }

  function resolveHref(targetFile, isRoot) {
    if (isRoot) return targetFile;
    if (targetFile === "python_to_rust_rosetta.html") return "../python_to_rust_rosetta.html";
    return targetFile.replace(/^pages\//, "");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const pageId = document.body.dataset.page || "home";
    const isRoot = pageId === "home";
    const doneSet = getDoneSet();

    // Format backticks in headings and note titles into crisp <code> pills
    document.querySelectorAll("h1, h2, .note-title").forEach(el => {
      if (el.innerHTML.includes("`")) {
        el.innerHTML = el.innerHTML.replace(/`([^`]+)`/g, "<code>$1</code>");
      }
    });

    // 1. Inject Sidebar Quick Search across all 10 chapters
    const sidebarEl = document.querySelector(".sidebar");
    if (sidebarEl) {
      let searchMount = document.getElementById("sidebarSearchWrap");
      if (!searchMount) {
        const label = document.createElement("div");
        label.className = "sidebar-label";
        label.textContent = "Tìm nhanh toàn sổ tay";
        searchMount = document.createElement("div");
        sidebarEl.insertBefore(searchMount, sidebarEl.firstChild);
        sidebarEl.insertBefore(label, searchMount);
      }
      searchMount.className = "sidebar-search-box";
      searchMount.innerHTML = `
        <input type="search" id="globalSidebarSearch" class="sidebar-search-input" placeholder="Tìm: oop, db, redis, dict, ?..." autocomplete="off" />
        <div id="globalSearchResults" class="search-results-pop" style="display:none"></div>
      `;

      const sInput = document.getElementById("globalSidebarSearch");
      const sPop = document.getElementById("globalSearchResults");

      sInput.addEventListener("input", () => {
        const q = sInput.value.trim().toLowerCase();
        if (!q) {
          sPop.style.display = "none";
          sPop.innerHTML = "";
          return;
        }
        const tokens = q.split(/\s+/);
        const hits = SEARCH_INDEX.filter(item => {
          const hay = (item.title + " " + item.kw + " " + item.ch).toLowerCase();
          return tokens.every(t => hay.includes(t));
        }).slice(0, 10);

        if (hits.length === 0) {
          sPop.innerHTML = `<div class="search-hit">Không tìm thấy mục khớp "${q}"</div>`;
        } else {
          sPop.innerHTML = hits.map(h => `
            <a class="search-hit" href="${resolveHref(h.url, isRoot)}">
              <span class="search-hit-ch">${h.ch}</span>
              <span>${h.title}</span>
            </a>
          `).join("");
        }
        sPop.style.display = "block";
      });

      document.addEventListener("keydown", e => {
        if (e.key === "/" && document.activeElement !== sInput) {
          e.preventDefault();
          sInput.focus();
        } else if (e.key === "Escape" && document.activeElement === sInput) {
          sInput.value = "";
          sPop.style.display = "none";
          sInput.blur();
        }
      });
    }

    // 2. Render Sidebar Navigation (update label to 10 chapters automatically)
    const navListEl = document.getElementById("sidebarNav");
    if (navListEl) {
      const prevLabel = navListEl.previousElementSibling;
      if (prevLabel && prevLabel.classList.contains("sidebar-label")) {
        prevLabel.textContent = "Lộ trình 16 Chương";
      }
      navListEl.innerHTML = PAGES.map(p => {
        const active = p.id === pageId ? "active" : "";
        const href = resolveHref(p.file, isRoot);
        return `<li>
          <a class="nav-link ${active}" href="${href}">
            <span class="nav-num">${p.num}</span>
            <span>${p.title}</span>
          </a>
        </li>`;
      }).join("");
    }

    // 3. Auto-build "On this page" TOC from .lesson-block[id]
    const tocContainer = document.getElementById("pageTocWrap");
    const tocListEl = document.getElementById("pageToc");
    const lessons = Array.from(document.querySelectorAll(".lesson-block[id]"));
    if (tocContainer && tocListEl) {
      if (lessons.length === 0) {
        tocContainer.style.display = "none";
      } else {
        tocListEl.innerHTML = lessons.map(sec => {
          const h2 = sec.querySelector("h2");
          const label = h2 ? h2.textContent : sec.id;
          return `<li><a href="#${sec.id}">${label}</a></li>`;
        }).join("");
      }
    }

    // 4. Setup Copy Rust buttons
    document.querySelectorAll(".code-col.rs").forEach(col => {
      const header = col.querySelector(".code-header");
      const codeEl = col.querySelector("pre code");
      if (!header || !codeEl) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn";
      btn.textContent = "Copy Rust";
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(codeEl.textContent);
          btn.textContent = "Đã copy ✓";
          setTimeout(() => { btn.textContent = "Copy Rust"; }, 1300);
        } catch (_) {
          btn.textContent = "Lỗi copy";
        }
      });
      header.appendChild(btn);
    });

    // 5. Setup Lesson Completion buttons & global progress bar
    const totalLessonsCount = PAGES.reduce((acc, p) => acc + p.totalLessons, 0);

    function refreshProgressUI() {
      const countEl = document.getElementById("globalProgressText");
      const fillEl = document.getElementById("globalProgressFill");
      const completed = doneSet.size;
      if (countEl) countEl.textContent = `${completed}/${totalLessonsCount} mục`;
      if (fillEl) {
        const pct = totalLessonsCount ? Math.min(100, Math.round((completed / totalLessonsCount) * 100)) : 0;
        fillEl.style.width = `${pct}%`;
      }

      document.querySelectorAll("[data-chapter-progress]").forEach(el => {
        const chPrefix = el.dataset.chapterProgress;
        const pageMeta = PAGES.find(p => p.id === chPrefix);
        if (!pageMeta) return;
        const chDone = [...doneSet].filter(k => k.startsWith(chPrefix + "-")).length;
        el.textContent = `${chDone}/${pageMeta.totalLessons} đã hiểu`;
      });
    }

    lessons.forEach(sec => {
      const lessonKey = `${pageId}-${sec.id}`;
      const top = sec.querySelector(".lesson-top");
      if (!top) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "done-btn";

      function syncBtn() {
        const isDone = doneSet.has(lessonKey);
        sec.classList.toggle("done", isDone);
        btn.textContent = isDone ? "✓ Đã hiểu" : "○ Đánh dấu đã hiểu";
      }

      btn.addEventListener("click", () => {
        if (doneSet.has(lessonKey)) {
          doneSet.delete(lessonKey);
        } else {
          doneSet.add(lessonKey);
        }
        saveDoneSet(doneSet);
        syncBtn();
        refreshProgressUI();
      });

      syncBtn();
      top.appendChild(btn);
    });

    refreshProgressUI();

    // 6. Render Prev / Next Pager automatically
    const pagerEl = document.getElementById("chapterPager");
    if (pagerEl) {
      const idx = PAGES.findIndex(p => p.id === pageId);
      const prev = idx > 0 ? PAGES[idx - 1] : null;
      const next = idx >= 0 && idx < PAGES.length - 1 ? PAGES[idx + 1] : null;

      pagerEl.innerHTML = `
        <div>
          ${prev ? `<a class="pager-card prev" href="${resolveHref(prev.file, isRoot)}">
            <span class="pager-dir">← Trang trước</span>
            <span class="pager-title">${prev.num}. ${prev.title}</span>
          </a>` : ""}
        </div>
        <div>
          ${next ? `<a class="pager-card next" href="${resolveHref(next.file, isRoot)}">
            <span class="pager-dir">Trang tiếp theo →</span>
            <span class="pager-title">${next.num}. ${next.title}</span>
          </a>` : ""}
        </div>
      `;
    }

    // 7. Theme Toggle
    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "dark";
        const next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem(THEME_KEY, next);
      });
    }
  });
})();
