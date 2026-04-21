import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Edit2, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import {
  useCreateSubject,
  useDeleteSubject,
  useSubjects,
  useUpdateSubject,
} from "../../hooks/useBackend";
import type { Subject } from "../../types";

export default function AdminSubjectsPage() {
  const { data: subjects, isLoading } = useSubjects();
  const createSubject = useCreateSubject();
  const updateSubject = useUpdateSubject();
  const deleteSubject = useDeleteSubject();

  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [editName, setEditName] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    try {
      await createSubject.mutateAsync({ name: newName.trim() });
      setNewName("");
      toast.success("Subject created");
    } catch {
      toast.error("Failed to create subject");
    }
  };

  const handleUpdate = async (subj: Subject) => {
    if (!editName.trim()) return;
    try {
      await updateSubject.mutateAsync({
        id: subj.id,
        input: { name: editName.trim() },
      });
      setEditingId(null);
      toast.success("Subject updated");
    } catch {
      toast.error("Failed to update subject");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteSubject.mutateAsync(id);
      toast.success("Subject deleted");
    } catch {
      toast.error("Failed to delete subject");
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl" data-ocid="admin.subjects.page">
        <h1 className="font-display text-2xl font-bold text-[oklch(0.92_0.01_250)] mb-1">
          Subjects
        </h1>
        <p className="text-[oklch(0.5_0.01_250)] text-sm mb-6">
          Manage academic subjects
        </p>

        <form onSubmit={handleCreate} className="flex gap-2 mb-6">
          <Input
            data-ocid="admin.subjects.name_input"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Subject name (e.g. Mathematics)"
            className="bg-[oklch(0.16_0.015_250)] border-[oklch(0.28_0.02_250)] text-[oklch(0.92_0.01_250)] placeholder:text-[oklch(0.4_0.01_250)]"
          />
          <Button
            type="submit"
            disabled={createSubject.isPending}
            data-ocid="admin.subjects.add_button"
            className="bg-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.7_0.18_195)] text-[oklch(0.1_0.01_250)] font-semibold shrink-0"
          >
            <Plus className="w-4 h-4 mr-1" /> Add
          </Button>
        </form>

        <div className="bg-[oklch(0.16_0.015_250)] rounded-xl border border-[oklch(0.28_0.02_250)] overflow-hidden">
          <table className="w-full" data-ocid="admin.subjects.table">
            <thead>
              <tr className="border-b border-[oklch(0.28_0.02_250)]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[oklch(0.45_0.01_250)] uppercase tracking-wider">
                  ID
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[oklch(0.45_0.01_250)] uppercase tracking-wider">
                  Subject Name
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-[oklch(0.45_0.01_250)] uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? [1, 2, 3].map((i) => (
                    <tr key={i}>
                      <td colSpan={3} className="px-4 py-3">
                        <Skeleton className="h-5 bg-[oklch(0.22_0.02_250)]" />
                      </td>
                    </tr>
                  ))
                : subjects?.map((subj, i) => (
                    <tr
                      key={subj.id.toString()}
                      data-ocid={`admin.subjects.item.${i + 1}`}
                      className="border-b border-[oklch(0.2_0.015_250)] last:border-0 table-row-hover"
                    >
                      <td className="px-4 py-3 text-xs font-mono text-[oklch(0.45_0.01_250)]">
                        {subj.id.toString()}
                      </td>
                      <td className="px-4 py-3 text-sm text-[oklch(0.92_0.01_250)]">
                        {editingId === subj.id ? (
                          <Input
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="bg-[oklch(0.22_0.02_250)] border-[oklch(0.28_0.02_250)] text-[oklch(0.92_0.01_250)] h-8 text-sm"
                            autoFocus
                          />
                        ) : (
                          subj.name
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          {editingId === subj.id ? (
                            <>
                              <Button
                                type="button"
                                size="sm"
                                onClick={() => handleUpdate(subj)}
                                disabled={updateSubject.isPending}
                                data-ocid={`admin.subjects.save_button.${i + 1}`}
                                className="bg-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.7_0.18_195)] text-[oklch(0.1_0.01_250)] h-7 text-xs"
                              >
                                Save
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => setEditingId(null)}
                                data-ocid={`admin.subjects.cancel_button.${i + 1}`}
                                className="h-7 text-xs text-[oklch(0.55_0.01_250)]"
                              >
                                Cancel
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                  setEditingId(subj.id);
                                  setEditName(subj.name);
                                }}
                                data-ocid={`admin.subjects.edit_button.${i + 1}`}
                                className="h-7 w-7 p-0 text-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.22_0.02_250)]"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDelete(subj.id)}
                                disabled={deleteSubject.isPending}
                                data-ocid={`admin.subjects.delete_button.${i + 1}`}
                                className="h-7 w-7 p-0 text-[oklch(0.65_0.19_22)] hover:bg-[oklch(0.22_0.02_250)]"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
              {!isLoading && (!subjects || subjects.length === 0) && (
                <tr>
                  <td
                    colSpan={3}
                    data-ocid="admin.subjects.empty_state"
                    className="px-4 py-10 text-center text-[oklch(0.45_0.01_250)] text-sm"
                  >
                    No subjects yet. Add your first subject above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
