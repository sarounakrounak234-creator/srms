import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Edit2, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import {
  useClasses,
  useCreateClass,
  useDeleteClass,
  useUpdateClass,
} from "../../hooks/useBackend";
import type { Class } from "../../types";

export default function AdminClassesPage() {
  const { data: classes, isLoading } = useClasses();
  const createClass = useCreateClass();
  const updateClass = useUpdateClass();
  const deleteClass = useDeleteClass();

  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [editName, setEditName] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    try {
      await createClass.mutateAsync({ name: newName.trim() });
      setNewName("");
      toast.success("Class created");
    } catch {
      toast.error("Failed to create class");
    }
  };

  const handleUpdate = async (cls: Class) => {
    if (!editName.trim()) return;
    try {
      await updateClass.mutateAsync({
        id: cls.id,
        input: { name: editName.trim() },
      });
      setEditingId(null);
      toast.success("Class updated");
    } catch {
      toast.error("Failed to update class");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteClass.mutateAsync(id);
      toast.success("Class deleted");
    } catch {
      toast.error("Failed to delete class");
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl" data-ocid="admin.classes.page">
        <h1 className="font-display text-2xl font-bold text-[oklch(0.92_0.01_250)] mb-1">
          Student Classes
        </h1>
        <p className="text-[oklch(0.5_0.01_250)] text-sm mb-6">
          Manage academic classes
        </p>

        <form onSubmit={handleCreate} className="flex gap-2 mb-6">
          <Input
            data-ocid="admin.classes.name_input"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Class name (e.g. Grade 10 – A)"
            className="bg-[oklch(0.16_0.015_250)] border-[oklch(0.28_0.02_250)] text-[oklch(0.92_0.01_250)] placeholder:text-[oklch(0.4_0.01_250)]"
          />
          <Button
            type="submit"
            disabled={createClass.isPending}
            data-ocid="admin.classes.add_button"
            className="bg-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.7_0.18_195)] text-[oklch(0.1_0.01_250)] font-semibold shrink-0"
          >
            <Plus className="w-4 h-4 mr-1" /> Add
          </Button>
        </form>

        <div className="bg-[oklch(0.16_0.015_250)] rounded-xl border border-[oklch(0.28_0.02_250)] overflow-hidden">
          <table className="w-full" data-ocid="admin.classes.table">
            <thead>
              <tr className="border-b border-[oklch(0.28_0.02_250)]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[oklch(0.45_0.01_250)] uppercase tracking-wider">
                  ID
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[oklch(0.45_0.01_250)] uppercase tracking-wider">
                  Class Name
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
                : classes?.map((cls, i) => (
                    <tr
                      key={cls.id.toString()}
                      data-ocid={`admin.classes.item.${i + 1}`}
                      className="border-b border-[oklch(0.2_0.015_250)] last:border-0 table-row-hover"
                    >
                      <td className="px-4 py-3 text-xs font-mono text-[oklch(0.45_0.01_250)]">
                        {cls.id.toString()}
                      </td>
                      <td className="px-4 py-3 text-sm text-[oklch(0.92_0.01_250)]">
                        {editingId === cls.id ? (
                          <Input
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="bg-[oklch(0.22_0.02_250)] border-[oklch(0.28_0.02_250)] text-[oklch(0.92_0.01_250)] h-8 text-sm"
                            autoFocus
                          />
                        ) : (
                          cls.name
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          {editingId === cls.id ? (
                            <>
                              <Button
                                type="button"
                                size="sm"
                                onClick={() => handleUpdate(cls)}
                                disabled={updateClass.isPending}
                                data-ocid={`admin.classes.save_button.${i + 1}`}
                                className="bg-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.7_0.18_195)] text-[oklch(0.1_0.01_250)] h-7 text-xs"
                              >
                                Save
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => setEditingId(null)}
                                data-ocid={`admin.classes.cancel_button.${i + 1}`}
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
                                  setEditingId(cls.id);
                                  setEditName(cls.name);
                                }}
                                data-ocid={`admin.classes.edit_button.${i + 1}`}
                                className="h-7 w-7 p-0 text-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.22_0.02_250)]"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDelete(cls.id)}
                                disabled={deleteClass.isPending}
                                data-ocid={`admin.classes.delete_button.${i + 1}`}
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
              {!isLoading && (!classes || classes.length === 0) && (
                <tr>
                  <td
                    colSpan={3}
                    data-ocid="admin.classes.empty_state"
                    className="px-4 py-10 text-center text-[oklch(0.45_0.01_250)] text-sm"
                  >
                    No classes yet. Add your first class above.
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
