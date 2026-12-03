# Lộ trình Học Rust: Zero to Hero (Chuyên biệt cho Python Dev → API & Data Engineering)

Lộ trình này được cá nhân hóa cho lập trình viên có **nền tảng Python** chuyển sang dùng Rust để xây dựng **High-Performance API** và **Data Processing / Data Engineering** (bao gồm cả việc viết module Rust tăng tốc trực tiếp cho Python với `PyO3`).

---

## Bảng Ánh xạ Tư duy: Từ Python sang Rust

| Khái niệm / Công cụ | Bên Python bạn đã quen | Tương đương bên Rust | Khác biệt cốt lõi cần nhớ |
| :--- | :--- | :--- | :--- |
| **Quản lý dự án & gói** | `uv` / `poetry` / `pip` + `pyproject.toml` | `cargo` + `Cargo.toml` | `cargo` tích hợp sẵn build, test, bench, doc, dependency resolver chuẩn nhất ngành. |
| **Linter & Formatter** | `ruff` / `black` / `mypy` | `cargo clippy` / `cargo fmt` / `rustc` | Kiểu tĩnh kiểm tra 100% lúc compile (không có lỗi `AttributeError` hay `TypeError` lúc đang chạy đêm). |
| **Quản lý bộ nhớ** | Reference Counting + Garbage Collector (GIL) | **Ownership & Borrowing** (Zero GC) | Mọi giá trị có 1 chủ sở hữu; hết phạm vi (`}`) tự giải phóng tức thì; chạy đa luồng thật 100% không vướng GIL. |
| **Giá trị rỗng** | `None` (dễ dính `'NoneType' has no attribute...`) | `enum Option<T>` (`Some(T)` / `None`) | Bắt buộc mở hộp kiểm tra `None` trước khi dùng giá trị bên trong. |
| **Xử lý lỗi** | `try ... except` (ẩn trong hàm, khó biết hàm nào ném lỗi) | `Result<T, E>` + toán tử `?` | Lỗi là **giá trị trả về tường minh** ngay trên chữ ký hàm. |
| **Giao diện / Đa hình** | Duck Typing / `abc.ABC` / `typing.Protocol` | **`trait`** | Gần giống `typing.Protocol` nhưng được trình biên dịch tối ưu thành mã máy tĩnh cực nhanh. |
| **Data Validation / JSON** | `pydantic` / `orjson` *(bản chất lõi viết bằng Rust!)* | **`serde`** + `serde_json` + `validator` | Tự sinh code parse/serialize lúc compile bằng derive macro, tốc độ hàng GB/s. |
| **Async Web API** | `FastAPI` + `uvicorn` + `asyncio` | **`axum`** + **`tokio`** + `tower` | Cú pháp extractor của `axum` rất gần `FastAPI`, nhưng chịu tải cao hơn nhiều lần với RAM chỉ vài chục MB. |
| **Database** | `SQLAlchemy` / `asyncpg` | **`sqlx`** / `sea-orm` | `sqlx` kết nối DB ngay lúc bạn gõ code để báo lỗi cú pháp SQL và kiểu cột trước khi chạy! |
| **Xử lý Data / DataFrame** | `pandas` / `polars` / `pyarrow` | **`polars`** (Rust crate gốc) / `arrow` / `parquet` / `rayon` | Xử lý song song mọi nhân CPU, streaming dữ liệu lớn hơn RAM mà không bị OOM. |
| **Cầu nối Python ↔ Rust** | C-extension / Cython | **`PyO3`** + **`maturin`** | Giữ nguyên hệ thống Python hiện tại, chỉ viết lại nút cổ chai (ETL/API/compute) bằng Rust rồi `import` vào Python! |

---

## Lộ trình 7 Giai đoạn (16 Tuần)

```mermaid
flowchart TD
    P1["Phase 1 (Tuần 1-2): Tooling, Cú pháp & Ownership"] --> P2["Phase 2 (Tuần 3-4): Struct, Enum, Serde & Error Handling"]
    P2 --> P3["Phase 3 (Tuần 5-7): Generics, Traits, Lifetimes & Iterators"]
    P3 --> P4["Phase 4 (Tuần 8-9): Smart Pointers & Đa luồng xử lý Data (Rayon)"]
    P4 --> P5["Phase 5 (Tuần 10-12): Async Tokio & Web API thực chiến (Axum + SQLx)"]
    P5 --> P6["Phase 6 (Tuần 13-14): Data Engineering (Arrow/Parquet/Polars) & PyO3"]
    P6 --> P7["Phase 7 (Tuần 15-16+): Profiling, Unsafe cơ bản & Capstone API + Data"]
```

---

### Phase 1: Nền tảng, Tooling & Tư duy Ownership (Tuần 1–2)
- [ ] Làm chủ `rustup`, `cargo` (`new`, `check`, `run`, `test`, `clippy`, `fmt`).
- [ ] Biến bất biến mặc định (`let` vs `let mut`), Shadowing, kiểu dữ liệu số nguyên/thực rõ kích thước (`i32`, `i64`, `usize`, `f64`), biểu thức (`if`, `loop`, `for` trả về giá trị).
- [ ] **Cú sốc văn hóa số 1 từ Python:** Python mọi biến đều là tham chiếu ngầm (`a = b` trỏ cùng list); Rust phân biệt rạch ròi **Move** (`String`, `Vec`), **Copy** (`i32`, `f64`, `bool`), và **Borrow** (`&T` chỉ đọc vs `&mut T` độc quyền ghi).
- [ ] Phân biệt `String` (dữ liệu sở hữu trên Heap) và `&str` (view mượn chuỗi, zero-copy — vũ khí tối thượng khi parse data lớn).
- **Thực hành:** Rustlings (`intro` → `move_semantics`) + **Mini-Project 1 (`week01/mini_csv_stats`)**: Đọc dữ liệu bảng dạng CSV thô, tính thống kê (count, min, max, mean) không cần thư viện ngoài để rèn xử lý chuỗi zero-copy `&str`.

### Phase 2: Mô hình hóa Dữ liệu, Pattern Matching & Xử lý Lỗi (Tuần 3–4)
- [ ] `struct` + `impl` (tương đương `dataclass` / class trong Python nhưng tách dữ liệu khỏi phương thức).
- [ ] `enum` mang dữ liệu + `Option<T>` + Pattern Matching (`match`, `if let`, `let ... else`).
- [ ] Xử lý lỗi chuẩn chỉ với `Result<T, E>` và toán tử `?` (thay thế hoàn toàn `try/except`).
- [ ] Tổ chức dự án nhiều file (`lib.rs`, `mod`, `pub`) & Collections (`Vec<T>`, `HashMap<K, V>` Entry API, `BTreeMap`).
- **Thực hành:** Rustlings (`structs` → `error_handling`) + **Mini-Project 2**: CLI chuyển đổi & làm sạch dữ liệu **CSV ↔ JSON / JSONL** dùng `serde` + `csv` crate với báo cáo dòng lỗi chi tiết.

### Phase 3: Generics, Traits, Lifetimes & Chuỗi xử lý Iterator (Tuần 5–7)
- [ ] Generics `<T>` & `trait` (tương tự `Protocol` trong Python nhưng chạy ở tốc độ C++).
- [ ] Standard traits hay gặp khi làm Data/API: `Debug`, `Display`, `Clone`, `Default`, `From`/`Into`, `TryFrom` (validate dữ liệu đầu vào cực sạch).
- [ ] **Lifetimes (`'a`)**: Hiểu cách giữ tham chiếu zero-copy vào buffer dữ liệu gốc để parse JSON/log nhanh gấp chục lần mà không cấp phát thêm RAM.
- [ ] **Iterators & Closures**: Thay thế list comprehension và vòng lặp Python bằng iterator adapters (`map`, `filter`, `filter_map`, `fold`, `chunks`, `collect::<Result<Vec<_>, _>>()`).
- [ ] Viết Unit Tests & Integration Tests tự động với `cargo test`.
- **Thực hành:** Rustlings (`generics` → `iterators`) + **Mini-Project 3**: Bộ máy lọc & tổng hợp Log (Log Aggregator) streaming từng dòng cho file nhiều GB mà RAM luôn dưới 20MB.

### Phase 4: Smart Pointers & Xử lý Dữ liệu Đa luồng (Tuần 8–9)
- [ ] Smart Pointers: `Box<T>`, `Rc<T>`, `Arc<T>`, Interior Mutability (`RefCell<T>`), và đặc biệt là `Cow<'a, str>` (tránh copy chuỗi khi làm sạch data).
- [ ] Vượt qua nỗi đau GIL của Python: Đa luồng thật với `std::thread`, Channels (`mpsc` / `crossbeam`), Shared state (`Arc<Mutex<T>>`, `Arc<RwLock<T>>`, `DashMap` — concurrent HashMap cho in-memory cache).
- [ ] **Vũ khí tối thượng cho Data Dev — `rayon`**: Đổi `.iter()` thành `.par_iter()` để tự động chia tải xử lý dữ liệu lên toàn bộ nhân CPU trên máy Mac của bạn một cách an toàn tuyệt đối.
- **Thực hành:** Hoàn thành 100% **Rustlings** + **Mini-Project 4**: Multi-threaded Data ETL Pipeline dùng `rayon` + `crossbeam` đọc hàng chục file dữ liệu song song, chuẩn hóa, gộp nhóm (group-by) và xuất kết quả.

### Phase 5: Async Rust & Xây dựng Web API Thực chiến (Tuần 10–12)
- [ ] Hiểu bản chất `async`/`await` trong Rust vs `asyncio` trong Python (`Future` lazy, multi-threaded work-stealing runtime của **Tokio**, `tokio::select!`, `spawn_blocking` cho tác vụ nặng CPU).
- [ ] Xây dựng REST API chuẩn công nghiệp với **`axum`** (cảm giác rất quen thuộc nếu bạn từng dùng FastAPI: Extractors `Json`, `Path`, `Query`, `State`, Router, Middleware với `tower-http`).
- [ ] Quản lý lỗi chuẩn Production: `thiserror` (tầng domain) + `anyhow` + tự động biến lỗi thành HTTP status response (`IntoResponse`).
- [ ] Tích hợp Database với **`sqlx`** (PostgreSQL / SQLite / DuckDB), connection pooling, migrations, kèm tài liệu Swagger/OpenAPI tự động với **`utoipa`** (tương đương Swagger tự sinh của FastAPI!).
- [ ] Quan sát hệ thống (Observability) với `tracing` + `tracing-subscriber`.
- **Thực hành:** **Mini-Project 5**: Xây dựng Data Ingestion & Analytics REST API bằng `axum` + `sqlx` + `utoipa` (nhận batch events tốc độ cao, lưu DB, cung cấp endpoint truy vấn thống kê có cache `DashMap` / Redis).

### Phase 6: Hệ sinh thái Data Rust & Kết hợp Python-Rust (Tuần 13–14)
- [ ] Làm việc trực tiếp với định dạng dữ liệu cột chuẩn ngành: **Apache Arrow** (`arrow`), **Parquet** (`parquet`), **Polars** (`polars` crate gốc trên Rust), và **DuckDB** (`duckdb-rs`) nhúng trực tiếp trong binary Rust.
- [ ] Streaming HTTP / NDJSON / Server-Sent Events (SSE) & gRPC tốc độ cao giữa các microservices với `tonic`.
- [ ] **Siêu năng lực Python + Rust (`PyO3` & `maturin`)**: Đóng gói hàm xử lý data/thuật toán viết bằng Rust thành thư viện Python native (`import my_rust_engine` trong Python/Jupyter/FastAPI), nhả GIL (`py.allow_threads`) để chạy đa nhân thực thụ.
- **Thực hành:** **Mini-Project 6**: Viết một thư viện Python bằng Rust (`PyO3` + `maturin`) xử lý/transform tập dữ liệu lớn hoặc tính toán feature, benchmark so sánh trực tiếp tốc độ với thuần Python/Pandas.

### Phase 7: Tối ưu Hiệu năng chuyên sâu & Capstone Project (Tuần 15–16+)
- [ ] Cargo Workspaces (tách repo thành `api-server`, `data-core`, `python-bindings`), Declarative/Procedural Macros cơ bản, hiểu quy tắc an toàn khi đọc code `unsafe`.
- [ ] Benchmarking với `criterion` & Profiling tìm nút cổ chai CPU/Memory bằng Flamegraph trên macOS.
- [ ] **Đồ án Tốt nghiệp (Capstone "Hero")**:
  - **Đề tài gợi ý đúng chuyên môn của bạn:** **High-Throughput Real-Time Data Pipeline & Query API**
    - Tầng Ingest (`axum` + `tokio`): Nhận hàng chục nghìn JSON events/giây, validate bằng `serde`, đẩy qua bounded channel có cơ chế backpressure.
    - Tầng Storage & Compute (`arrow` / `parquet` / `polars` hoặc `duckdb`): Gom batch ghi xuống file Parquet phân vùng theo thời gian và đánh chỉ mục thống kê nóng.
    - Tầng Query API + OpenAPI (`axum` + `utoipa`) & Python SDK (`PyO3`): Cho phép cả HTTP client lẫn Data Scientist từ Jupyter Notebook truy vấn dữ liệu cực nhanh.

---

## Tài liệu tham khảo chọn lọc cho lộ trình này
1. **Nền tảng:** [The Rust Book (Bản tương tác ĐH Brown)](https://rust-book.cs.brown.edu/) + Bộ bài tập `rustlings` ngay trong thư mục này.
2. **Xây dựng API:** *Zero To Production In Rust* (Luca Palmieri) + [Axum Examples chính thức](https://github.com/tokio-rs/axum/tree/main/examples).
3. **Python sang Rust & PyO3:** [PyO3 User Guide](https://pyo3.rs/) + *Speed Up Your Python with Rust*.
4. **Nâng cao:** *Rust for Rustaceans* (Jon Gjengset).
