import Swal from "sweetalert2";

export async function confirmDelete(
  title: string,
  description = "Data yang dihapus tidak dapat dikembalikan."
): Promise<boolean> {
  const result = await Swal.fire({
    title,
    text: description,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, hapus",
    cancelButtonText: "Batal",
    confirmButtonColor: "#059669",
    cancelButtonColor: "#64748b",
    reverseButtons: true,
  });

  return result.isConfirmed;
}

export async function showSuccess(
  title: string,
  text?: string
): Promise<void> {
  await Swal.fire({
    title,
    text,
    icon: "success",
    confirmButtonText: "OK",
    confirmButtonColor: "#059669",
  });
}

export async function showError(
  title: string,
  text?: string
): Promise<void> {
  await Swal.fire({
    title,
    text,
    icon: "error",
    confirmButtonText: "OK",
    confirmButtonColor: "#059669",
  });
}
