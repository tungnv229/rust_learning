# Rust Learning Workspace (Python → High-Performance API & Data)

Không gian học tập thực chiến theo lộ trình **Rust Zero to Hero** được thiết kế riêng cho lập trình viên có nền tảng **Python** hướng tới xây dựng **API hiệu năng cao** và **Data Processing / Data Engineering**.

- Lộ trình 16 tuần chi tiết: Xem [SYLLABUS.md](SYLLABUS.md)
- Kế hoạch học chi tiết Tuần 1: Xem [week01/GUIDE.md](week01/GUIDE.md)
- Web tra cứu tương tác Python ↔ Rust: Mở [python_to_rust_rosetta.html](python_to_rust_rosetta.html) trên trình duyệt

## Cấu trúc Thư mục

```text
rust_learning/
├── Cargo.toml                  # Cargo Workspace quản lý các dự án theo từng tuần
├── SYLLABUS.md                 # Lộ trình Zero to Hero (Python -> API & Data)
├── python_to_rust_rosetta.html # Sổ tay Web 16 chương (73 chủ đề Python ↔ Rust)
├── pages/                      # Chi tiết 16 chương cú pháp, OOP, DB, CLI, Deploy & Hero
├── rustlings/                  # Bộ ~95 bài tập tương tác chính thức của Rust
└── week01/
    ├── GUIDE.md                # Lịch học từng ngày trong Tuần 1
    ├── day01_python_to_rust/   # Code mẫu đối chiếu tư duy Python vs Rust (Ownership, Slice...)
    └── mini_csv_stats/         # Mini-project Tuần 1: Phân tích dữ liệu API Metrics CSV (Zero-copy)
```

## Các lệnh sử dụng hàng ngày

### 1. Luyện bài tập tương tác với Rustlings
```bash
cd rustlings
rustlings
```
*(Nhấn `h` để xem gợi ý, `n` để sang bài tiếp theo khi đã giải xong, `q` để thoát).*

### 2. Chạy bài học & Mini-project của Tuần 1 (từ thư mục gốc `rust_learning`)
```bash
# Chạy bài minh họa tư duy Python sang Rust
cargo run -p day01_python_to_rust

# Chạy công cụ phân tích dữ liệu CSV mẫu
cargo run -p mini_csv_stats

# Chạy toàn bộ Unit Tests
cargo test --workspace

# Chạy Linter chuẩn của Rust (tương tự ruff/mypy nhưng sâu hơn nhiều)
cargo clippy --workspace
```
