//! Mini-Project Tuần 1: Phân tích dữ liệu API Metrics CSV (Zero-Copy)
//!
//! Trong Python (`csv.DictReader` hoặc `pandas`), mỗi ô chuỗi tạo một Python `str` object mới trên Heap.
//! Ở đây, `MetricRecord<'a>` mượn trực tiếp lát cắt `&'a str` từ nội dung file gốc trên RAM (Zero-Copy)!

#[derive(Debug, Clone, PartialEq)]
pub struct MetricRecord<'a> {
    pub timestamp: &'a str,
    pub endpoint: &'a str,
    pub status_code: u16,
    pub latency_ms: f64,
    pub payload_bytes: u64,
}

#[derive(Debug, Clone, PartialEq)]
pub struct LatencySummary {
    pub count: usize,
    pub min_ms: f64,
    pub max_ms: f64,
    pub mean_ms: f64,
}

/// Phân tích 1 dòng CSV thành `MetricRecord` mà KHÔNG cấp phát thêm `String` mới.
pub fn parse_line(line: &str) -> Result<MetricRecord<'_>, String> {
    let mut cols = line.trim().split(',');

    let timestamp = cols
        .next()
        .filter(|s| !s.is_empty())
        .ok_or_else(|| "Thiếu cột timestamp".to_string())?;
    let endpoint = cols
        .next()
        .filter(|s| !s.is_empty())
        .ok_or_else(|| "Thiếu cột endpoint".to_string())?;
    let status_raw = cols
        .next()
        .ok_or_else(|| "Thiếu cột status_code".to_string())?;
    let latency_raw = cols
        .next()
        .ok_or_else(|| "Thiếu cột latency_ms".to_string())?;
    let payload_raw = cols
        .next()
        .ok_or_else(|| "Thiếu cột payload_bytes".to_string())?;

    let status_code: u16 = status_raw
        .parse()
        .map_err(|e| format!("status_code không hợp lệ '{status_raw}': {e}"))?;
    let latency_ms: f64 = latency_raw
        .parse()
        .map_err(|e| format!("latency_ms không hợp lệ '{latency_raw}': {e}"))?;
    let payload_bytes: u64 = payload_raw
        .parse()
        .map_err(|e| format!("payload_bytes không hợp lệ '{payload_raw}': {e}"))?;

    Ok(MetricRecord {
        timestamp,
        endpoint,
        status_code,
        latency_ms,
        payload_bytes,
    })
}

/// Phân tích toàn bộ nội dung CSV (bỏ qua dòng tiêu đề đầu tiên và các dòng trống).
pub fn parse_csv(content: &str) -> Result<Vec<MetricRecord<'_>>, String> {
    let mut records = Vec::new();

    for (idx, line) in content.lines().enumerate() {
        let trimmed = line.trim();
        if idx == 0 || trimmed.is_empty() {
            continue;
        }
        let record = parse_line(trimmed).map_err(|err| format!("Dòng {}: {err}", idx + 1))?;
        records.push(record);
    }

    Ok(records)
}

/// Tính thống kê độ trễ (count, min, max, mean). Trả về `None` nếu danh sách rỗng.
pub fn summarize_latency(records: &[MetricRecord<'_>]) -> Option<LatencySummary> {
    if records.is_empty() {
        return None;
    }

    let mut min_ms = f64::INFINITY;
    let mut max_ms = f64::NEG_INFINITY;
    let mut sum_ms = 0.0;

    for rec in records {
        if rec.latency_ms < min_ms {
            min_ms = rec.latency_ms;
        }
        if rec.latency_ms > max_ms {
            max_ms = rec.latency_ms;
        }
        sum_ms += rec.latency_ms;
    }

    let count = records.len();
    Some(LatencySummary {
        count,
        min_ms,
        max_ms,
        mean_ms: sum_ms / (count as f64),
    })
}

// ============================================================================
// PHẦN BÀI TẬP CUỐI TUẦN 1 DÀNH CHO BẠN
// Hãy tự viết thân hàm thay cho `todo!(...)` rồi chạy:
//   cargo test -p mini_csv_stats -- --include-ignored
// ============================================================================

/// BÀI TẬP 1: Trả về danh sách các bản ghi có `latency_ms >= threshold_ms`.
pub fn filter_slow_requests<'a>(
    _records: &[MetricRecord<'a>],
    _threshold_ms: f64,
) -> Vec<MetricRecord<'a>> {
    todo!("Gợi ý: Duyệt qua `_records` (mượn `&MetricRecord`), nếu `rec.latency_ms >= _threshold_ms` thì `.clone()` đẩy vào Vec kết quả")
}

/// BÀI TẬP 2: Tính tỷ lệ phần trăm request lỗi (`status_code >= 400`).
/// Nếu `records` rỗng, trả về `0.0`.
pub fn error_rate_percent(_records: &[MetricRecord<'_>]) -> f64 {
    todo!("Gợi ý: Đếm số bản ghi có `status_code >= 400`, ép kiểu sang `f64` rồi nhân 100.0 / tổng số bản ghi")
}

/// BÀI TẬP 3: Tính tổng `payload_bytes` của riêng một `target_endpoint` (ví dụ `"/api/v1/ingest"`).
pub fn total_payload_for_endpoint(_records: &[MetricRecord<'_>], _target_endpoint: &str) -> u64 {
    todo!("Gợi ý: So sánh chuỗi trong Rust cực dễ, chỉ cần `rec.endpoint == _target_endpoint`!")
}

#[cfg(test)]
mod tests {
    use super::*;

    const SAMPLE_CSV: &str = "\
timestamp,endpoint,status_code,latency_ms,payload_bytes
2026-12-03T09:00:01Z,/api/v1/ingest,200,10.0,1000
2026-12-03T09:00:02Z,/api/v1/query,200,30.0,500
2026-12-03T09:00:03Z,/api/v1/ingest,500,50.0,2000
2026-12-03T09:00:04Z,/api/v1/ingest,400,110.0,1500
";

    #[test]
    fn test_parse_csv_and_summary() {
        let records = parse_csv(SAMPLE_CSV).expect("CSV mẫu phải hợp lệ");
        assert_eq!(records.len(), 4);
        assert_eq!(records[0].endpoint, "/api/v1/ingest");

        let summary = summarize_latency(&records).expect("Danh sách không rỗng");
        assert_eq!(summary.count, 4);
        assert!((summary.min_ms - 10.0).abs() < f64::EPSILON);
        assert!((summary.max_ms - 110.0).abs() < f64::EPSILON);
        assert!((summary.mean_ms - 50.0).abs() < f64::EPSILON);
    }

    #[test]
    fn test_empty_summary_returns_none() {
        assert_eq!(summarize_latency(&[]), None);
    }

    #[test]
    #[ignore = "Bài tập cuối Tuần 1: Hoàn thành filter_slow_requests để mở khóa"]
    fn exercise_1_filter_slow_requests() {
        let records = parse_csv(SAMPLE_CSV).unwrap();
        let slow = filter_slow_requests(&records, 45.0);
        assert_eq!(slow.len(), 2);
        assert_eq!(slow[0].status_code, 500);
        assert_eq!(slow[1].status_code, 400);
    }

    #[test]
    #[ignore = "Bài tập cuối Tuần 1: Hoàn thành error_rate_percent để mở khóa"]
    fn exercise_2_error_rate_percent() {
        let records = parse_csv(SAMPLE_CSV).unwrap();
        let rate = error_rate_percent(&records);
        assert!((rate - 50.0).abs() < 1e-6);
        assert!((error_rate_percent(&[]) - 0.0).abs() < 1e-6);
    }

    #[test]
    #[ignore = "Bài tập cuối Tuần 1: Hoàn thành total_payload_for_endpoint để mở khóa"]
    fn exercise_3_total_payload_for_endpoint() {
        let records = parse_csv(SAMPLE_CSV).unwrap();
        assert_eq!(total_payload_for_endpoint(&records, "/api/v1/ingest"), 4500);
        assert_eq!(total_payload_for_endpoint(&records, "/api/v1/unknown"), 0);
    }
}
