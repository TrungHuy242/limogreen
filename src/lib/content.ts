// Danh mục dùng chung cho trang công khai, trang admin và script seed.

export const MEDIA_SLOTS = {
  hero_video: { label: "Video nền đầu trang (quay từ trong xe)", kind: "video" },
  hero_poster: { label: "Ảnh lớn đầu trang (thay ảnh xe mặc định)", kind: "image" },
  route_photo: { label: "Ảnh xe ở mục Lộ trình", kind: "image" },
  interior: { label: "Ảnh bên trong xe (mục Thông số xe)", kind: "image" },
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
  hero_title: "Tuyến xe điện 7 chỗ liên tỉnh miền Trung",
  hero_subtitle: "Xe điện 7 chỗ VinFast Limo Green · Đưa đón tận cửa hai chiều Đà Nẵng – Huế – Quảng Trị 24/7",
  service_note: "Xe ghép chạy 24/24 · có khách là đón",
} as const;

export type SettingKey = keyof typeof SETTING_DEFAULTS;

export const SETTING_LABELS: Record<SettingKey, string> = {
  phone: "Số điện thoại (viết liền, dùng cho nút gọi)",
  phone_display: "Số điện thoại hiển thị",
  zalo_url: "Link Zalo",
  facebook_url: "Link Facebook",
  tiktok_url: "Link TikTok",
  hero_title: "Dòng chữ nhỏ phía trên tên tuyến (đầu trang)",
  hero_subtitle: "Thanh thông báo trên cùng",
  service_note: "Dòng ghi chú dịch vụ (chân trang, mục Giá vé)",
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
