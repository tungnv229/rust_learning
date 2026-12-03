//! Bài học Ngày 1: Đối chiếu trực quan Tư duy Python sang Rust
//! Chạy bằng lệnh: `cargo run -p day01_python_to_rust`

fn main() {
    println!("=== 1. BIẾN BẤT BIẾN, MUTABILITY & SHADOWING ===");
    demo_variables_and_shadowing();

    println!("\n=== 2. EXPRESSION-ORIENTED (MỌI KHỐI ĐỀU TRẢ VỀ GIÁ TRỊ) ===");
    demo_expressions();

    println!("\n=== 3. OWNERSHIP: MOVE VS COPY (KHÁC BIỆT LỚN NHẤT VỚI PYTHON) ===");
    demo_ownership_and_borrowing();

    println!("\n=== 4. ZERO-COPY SLICE (&str) KHI PARSE LOG API / DATA ===");
    demo_zero_copy_slices();
}

fn demo_variables_and_shadowing() {
    // Trong Python: raw_limit = " 500 " -> raw_limit = int(raw_limit.strip())
    // Biến Python đổi kiểu thoải mái lúc runtime -> dễ nhầm kiểu ở hàm dài.
    // Trong Rust: Biến mặc định BẤT BIẾN (immutable). Ta dùng "Shadowing" (`let` lại cùng tên)
    // để chuyển đổi kiểu dữ liệu từng bước sạch sẽ mà vẫn giữ tính bất biến sau khi parse!
    let raw_limit = " 500 ";
    let raw_limit = raw_limit.trim();
    let max_batch_size: usize = raw_limit.parse().expect("Chuỗi phải là số nguyên dương");

    // Khi thực sự cần thay đổi giá trị liên tục (ví dụ biến đếm), khai báo rõ `let mut`
    let mut processed_rows: usize = 0;
    processed_rows += 120;

    println!("max_batch_size = {max_batch_size}, processed_rows = {processed_rows}");
}

fn demo_expressions() {
    let status_code: u16 = 201;

    // Không cần toán tử 3 ngôi `a if cond else b` như Python.
    // Khối `if` hoặc `match` trong Rust chính là một biểu thức (lưu ý KHÔNG có dấu `;` ở giá trị trả về).
    let category = match status_code {
        200..=299 => "SUCCESS",
        400..=499 => "CLIENT_ERROR",
        500..=599 => "SERVER_ERROR",
        _ => "OTHER",
    };

    println!("HTTP {status_code} -> {category}");
}

fn demo_ownership_and_borrowing() {
    // 1) Kiểu nhỏ cố định trên Stack (i32, f64, bool...) cài đặt sẵn `Copy` trait:
    let port_a: u16 = 8080;
    let port_b = port_a; // Copy cực rẻ trên Stack, cả port_a và port_b đều dùng tiếp được!
    println!("Stack Copy: port_a = {port_a}, port_b = {port_b}");

    // 2) Kiểu cấp phát động trên Heap (`String`, `Vec<T>`, `HashMap`...):
    // Trong Python:
    //   batch_a = [10, 20, 30]
    //   batch_b = batch_a        # Cả hai CÙNG trỏ vào 1 list! Sửa batch_b làm hỏng batch_a!
    // Trong Rust:
    let batch_a = vec![10_i64, 20, 30];
    let mut batch_b = batch_a; // Quyền sở hữu MOVE sang `batch_b`. `batch_a` không còn dùng được nữa!

    // (Thử bỏ comment dòng dưới để xem `rustc` bảo vệ bạn như thế nào):
    // println!("{batch_a:?}");

    // Cho hàm khác "mượn chỉ đọc" (&[i64]) -> Không copy dữ liệu, `batch_b` vẫn thuộc về hàm hiện tại:
    let sum = sum_slice(&batch_b);

    // Cho hàm khác "mượn để ghi" (&mut Vec<i64>) -> Độc quyền sửa đổi tại thời điểm gọi:
    append_checksum(&mut batch_b, sum);

    println!("Sau khi mượn đọc & mượn ghi: batch_b = {batch_b:?}");
}

/// Nhận slice `&[i64]` thay vì `&Vec<i64>` để dùng được cho cả Vec, Array cố định, hoặc 1 đoạn cắt của Vec!
fn sum_slice(values: &[i64]) -> i64 {
    let mut total = 0;
    for &v in values {
        total += v;
    }
    total // Không có dấu `;` -> tương đương `return total;`
}

fn append_checksum(buffer: &mut Vec<i64>, checksum: i64) {
    buffer.push(checksum);
}

fn demo_zero_copy_slices() {
    // Giả sử ta đọc 1 dòng log API từ mạng hoặc file lớn:
    let log_line = String::from("2026-12-03T09:00:00Z POST /api/v1/events 200 14ms");

    // Hàm dưới đây bóc tách method và path dưới dạng `&str` (chỉ gồm con trỏ + độ dài chỉ thẳng vào `log_line`),
    // KHÔNG cấp phát thêm bất kỳ `String` mới nào trên Heap (khác hẳn `line.split()` tạo chuỗi mới trong Python)!
    if let Some((method, path)) = extract_method_and_path(&log_line) {
        println!("Zero-copy parsed -> method: {method}, path: {path}");
    }
}

fn extract_method_and_path(line: &str) -> Option<(&str, &str)> {
    let mut parts = line.split_whitespace();
    let _timestamp = parts.next()?;
    let method = parts.next()?;
    let path = parts.next()?;
    Some((method, path))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_sum_slice() {
        let data = [5, 15, 20];
        assert_eq!(sum_slice(&data), 40);
    }

    #[test]
    fn test_extract_method_and_path() {
        let row = "2026-12-03T09:00:00Z GET /healthz 200 1ms";
        assert_eq!(extract_method_and_path(row), Some(("GET", "/healthz")));
    }
}
