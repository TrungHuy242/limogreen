// Danh mục dùng chung cho trang công khai, trang admin và script seed.

export const MEDIA_SLOTS = {
  hero_video: { label: "Video nền đầu trang (quay từ trong xe)", kind: "video" },
  hero_poster: { label: "Ảnh nền đầu trang (khi video chưa tải xong)", kind: "image" },
  leg_danang: { label: "Chặng Đà Nẵng", kind: "image" },
  leg_haivan: { label: "Chặng Hải Vân – Lăng Cô", kind: "image" },
  leg_hue: { label: "Chặng Huế", kind: "image" },
  leg_quangtri: { label: "Chặng Quảng Trị – Khe Sanh", kind: "image" },
  interior: { label: "Bên trong xe", kind: "image" },
  gallery: { label: "Bộ sưu tập ảnh", kind: "image" },
} as const;

export type MediaSlot = keyof typeof MEDIA_SLOTS;

export const isMediaSlot = (v: string): v is MediaSlot => v in MEDIA_SLOTS;

export const SETTING_DEFAULTS = {
  phone: "0933737474",
  phone_display: "0933 737 474",
  zalo_url: "https://zalo.me/84933737474",
  facebook_url: "https://www.facebook.com/profile.php?id=61593411429103",
  tiktok_url: "https://www.tiktok.com/@limogreen74",
  hero_title: "Đà Nẵng – Huế – Quảng Trị, êm như ngồi nhà.",
  hero_subtitle: "Xe điện VinFast VF8 chạy ghép mỗi ngày. Tài xế đón tận cửa, trả tận nơi.",
  service_note: "Xe ghép chạy 24/24 · có khách là đón",
} as const;

export type SettingKey = keyof typeof SETTING_DEFAULTS;

export const SETTING_LABELS: Record<SettingKey, string> = {
  phone: "Số điện thoại (viết liền, dùng cho nút gọi)",
  phone_display: "Số điện thoại hiển thị",
  zalo_url: "Link Zalo",
  facebook_url: "Link Facebook",
  tiktok_url: "Link TikTok",
  hero_title: "Tiêu đề đầu trang",
  hero_subtitle: "Câu phụ đầu trang",
  service_note: "Dòng ghi chú dịch vụ",
};

export const BOOKING_STATUS_LABELS = {
  new: "Mới",
  called: "Đã gọi",
  done: "Đã chạy",
  cancelled: "Hủy",
} as const;

export function formatVnd(value: number | null | undefined) {
  if (value == null) return null;
  return value.toLocaleString("vi-VN") + "đ";
}
