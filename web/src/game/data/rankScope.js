// Scope comes from the authoritative board, never from the event's marketing
// description (which may refer to a cross-server public competition).
export function rankScopeNotice(board, phase) {
  if (board?.scope !== "local") return "";
  const scope = "Bảng xếp hạng trên máy chủ này, không phải liên máy chủ.";
  if (board.recorded === false && phase === "done") {
    return `${scope} Chưa có bản ghi trong thời gian sự kiện; không suy lại kết quả hay phát thưởng từ chỉ số hiện tại.`;
  }
  return scope;
}
