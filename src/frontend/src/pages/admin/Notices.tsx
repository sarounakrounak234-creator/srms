import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Bell, Edit2, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import {
  useCreateNotice,
  useDeleteNotice,
  useNotices,
  useUpdateNotice,
} from "../../hooks/useBackend";
import type { Notice } from "../../types";

const EMPTY = { title: "", content: "" };

export default function AdminNoticesPage() {
  const { data: notices, isLoading } = useNotices();
  const createNotice = useCreateNotice();
  const updateNotice = useUpdateNotice();
  const deleteNotice = useDeleteNotice();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Notice | null>(null);
  const [form, setForm] = useState(EMPTY);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY);
    setDialogOpen(true);
  };

  const openEdit = (n: Notice) => {
    setEditing(n);
    setForm({ title: n.title, content: n.content });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;
    const input = { title: form.title.trim(), content: form.content.trim() };
    try {
      if (editing) {
        await updateNotice.mutateAsync({ id: editing.id, input });
        toast.success("Notice updated");
      } else {
        await createNotice.mutateAsync(input);
        toast.success("Notice posted");
      }
      setDialogOpen(false);
    } catch {
      toast.error("Failed to save notice");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteNotice.mutateAsync(id);
      toast.success("Notice deleted");
    } catch {
      toast.error("Failed to delete notice");
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-3xl" data-ocid="admin.notices.page">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-[oklch(0.92_0.01_250)]">
              Notices
            </h1>
            <p className="text-[oklch(0.5_0.01_250)] text-sm mt-0.5">
              Post and manage announcements
            </p>
          </div>
          <Button
            type="button"
            onClick={openCreate}
            data-ocid="admin.notices.add_button"
            className="bg-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.7_0.18_195)] text-[oklch(0.1_0.01_250)] font-semibold"
          >
            <Plus className="w-4 h-4 mr-1.5" /> Post Notice
          </Button>
        </div>

        {isLoading ? (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((i) => (
              <Skeleton
                key={i}
                className="h-24 bg-[oklch(0.22_0.02_250)] rounded-xl"
              />
            ))}
          </div>
        ) : notices && notices.length > 0 ? (
          <div className="flex flex-col gap-3">
            {notices.map((notice, i) => (
              <div
                key={notice.id.toString()}
                data-ocid={`admin.notices.item.${i + 1}`}
                className="bg-[oklch(0.16_0.015_250)] rounded-xl border border-[oklch(0.28_0.02_250)] p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-8 h-8 bg-[oklch(0.75_0.18_195)]/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      <Bell className="w-4 h-4 text-[oklch(0.75_0.18_195)]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-[oklch(0.92_0.01_250)] text-sm">
                        {notice.title}
                      </h3>
                      <p className="text-[oklch(0.55_0.01_250)] text-sm mt-1 leading-relaxed">
                        {notice.content}
                      </p>
                      <p className="text-xs text-[oklch(0.4_0.01_250)] mt-2">
                        {new Date(
                          Number(notice.createdAt) / 1_000_000,
                        ).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => openEdit(notice)}
                      data-ocid={`admin.notices.edit_button.${i + 1}`}
                      className="h-7 w-7 p-0 text-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.22_0.02_250)]"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDelete(notice.id)}
                      data-ocid={`admin.notices.delete_button.${i + 1}`}
                      className="h-7 w-7 p-0 text-[oklch(0.65_0.19_22)] hover:bg-[oklch(0.22_0.02_250)]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            data-ocid="admin.notices.empty_state"
            className="bg-[oklch(0.16_0.015_250)] rounded-xl border border-[oklch(0.28_0.02_250)] p-12 text-center"
          >
            <Bell className="w-10 h-10 mx-auto mb-4 text-[oklch(0.35_0.01_250)]" />
            <p className="font-display font-semibold text-[oklch(0.65_0.01_250)] mb-1">
              No notices yet
            </p>
            <p className="text-[oklch(0.45_0.01_250)] text-sm">
              Post your first announcement to students.
            </p>
          </div>
        )}

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent
            data-ocid="admin.notices.dialog"
            className="dark bg-[oklch(0.16_0.015_250)] border-[oklch(0.28_0.02_250)] text-[oklch(0.92_0.01_250)]"
          >
            <DialogHeader>
              <DialogTitle className="font-display">
                {editing ? "Edit Notice" : "Post Notice"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
              <div>
                <label
                  htmlFor="notice-title"
                  className="text-xs font-medium text-[oklch(0.6_0.01_250)] mb-1.5 block"
                >
                  Title
                </label>
                <Input
                  id="notice-title"
                  data-ocid="admin.notices.title_input"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Notice title"
                  required
                  className="bg-[oklch(0.22_0.02_250)] border-[oklch(0.28_0.02_250)] text-[oklch(0.92_0.01_250)]"
                />
              </div>
              <div>
                <label
                  htmlFor="notice-content"
                  className="text-xs font-medium text-[oklch(0.6_0.01_250)] mb-1.5 block"
                >
                  Content
                </label>
                <Textarea
                  id="notice-content"
                  data-ocid="admin.notices.content_textarea"
                  value={form.content}
                  onChange={(e) =>
                    setForm({ ...form, content: e.target.value })
                  }
                  placeholder="Write the announcement..."
                  required
                  rows={4}
                  className="bg-[oklch(0.22_0.02_250)] border-[oklch(0.28_0.02_250)] text-[oklch(0.92_0.01_250)] resize-none"
                />
              </div>
              <DialogFooter className="mt-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setDialogOpen(false)}
                  data-ocid="admin.notices.cancel_button"
                  className="text-[oklch(0.55_0.01_250)]"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createNotice.isPending || updateNotice.isPending}
                  data-ocid="admin.notices.submit_button"
                  className="bg-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.7_0.18_195)] text-[oklch(0.1_0.01_250)] font-semibold"
                >
                  {editing ? "Update" : "Post"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
