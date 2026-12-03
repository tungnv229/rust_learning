use std::env;
use std::fs;
use std::path::PathBuf;
use std::process;

use mini_csv_stats::{parse_csv, summarize_latency};

fn main() {
    // Cho phép truyền đường dẫn file CSV qua tham số dòng lệnh, mặc định dùng sample_data/api_metrics.csv
    let csv_path = env::args()
        .nth(1)
        .map(PathBuf::from)
        .unwrap_or_else(|| {
            PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("sample_data/api_metrics.csv")
        });

    let raw_content = match fs::read_to_string(&csv_path) {
        Ok(content) => content,
        Err(err) => {
            eprintln!("Không thể đọc file '{}': {err}", csv_path.display());
            process::exit(1);
        }
    };

    let records = match parse_csv(&raw_content) {
        Ok(rows) => rows,
        Err(err) => {
            eprintln!("Lỗi định dạng CSV: {err}");
            process::exit(1);
        }
    };

    println!("Đã đọc zero-copy {} bản ghi từ '{}'", records.len(), csv_path.display());

    match summarize_latency(&records) {
        Some(stats) => {
            println!("--- Thống kê Độ trễ API (Latency) ---");
            println!("  Tổng số request : {}", stats.count);
            println!("  Nhanh nhất      : {:.2} ms", stats.min_ms);
            println!("  Chậm nhất       : {:.2} ms", stats.max_ms);
            println!("  Trung bình      : {:.2} ms", stats.mean_ms);
        }
        None => println!("File CSV không có dữ liệu bản ghi nào."),
    }
}
