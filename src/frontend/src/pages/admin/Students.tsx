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
import { Edit2, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import {
  useClasses,
  useCreateStudent,
  useDeleteStudent,
  useStudents,
  useUpdateStudent,
} from "../../hooks/useBackend";
import type { Student } from "../../types";

const EMPTY_FORM = { name: "", rollId: "", classId: "" };

export default function AdminStudentsPage() {
  const { data: students, isLoading } = useStudents();
  const { data: classes } = useClasses();
  const createStudent = useCreateStudent();
  const updateStudent = useUpdateStudent();
  const deleteStudent = useDeleteStudent();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setDialogOpen(true);
  };

  const openEdit = (s: Student) => {
    setEditing(s);
    setForm({ name: s.name, rollId: s.rollId, classId: s.classId.toString() });
    setDialogOpen(true);
  };

  const className = (classId: bigint) =>
    classes?.find((c) => c.id === classId)?.name ?? classId.toString();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.rollId.trim() || !form.classId) return;
    const input = {
      name: form.name.trim(),
      rollId: form.rollId.trim(),
      classId: BigInt(form.classId),
    };
    try {
      if (editing) {
        await updateStudent.mutateAsync({ id: editing.id, input });
        toast.success("Student updated");
      } else {
        await createStudent.mutateAsync(input);
        toast.success("Student added");
      }
      setDialogOpen(false);
    } catch {
      toast.error("Failed to save student");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteStudent.mutateAsync(id);
      toast.success("Student deleted");
    } catch {
      toast.error("Failed to delete student");
    }
  };

  return (
    <AdminLayout>
      <div data-ocid="admin.students.page">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-[oklch(0.92_0.01_250)]">
              Students
            </h1>
            <p className="text-[oklch(0.5_0.01_250)] text-sm mt-0.5">
              Manage enrolled students
            </p>
          </div>
          <Button
            type="button"
            onClick={openCreate}
            data-ocid="admin.students.add_button"
            className="bg-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.7_0.18_195)] text-[oklch(0.1_0.01_250)] font-semibold"
          >
            <Plus className="w-4 h-4 mr-1.5" /> Add Student
          </Button>
        </div>

        <div className="bg-[oklch(0.16_0.015_250)] rounded-xl border border-[oklch(0.28_0.02_250)] overflow-x-auto">
          <table
            className="w-full min-w-[500px]"
            data-ocid="admin.students.table"
          >
            <thead>
              <tr className="border-b border-[oklch(0.28_0.02_250)]">
                {["ID", "Roll ID", "Name", "Class", "Actions"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-semibold text-[oklch(0.45_0.01_250)] uppercase tracking-wider last:text-right"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? [1, 2, 3, 4].map((i) => (
                    <tr key={i}>
                      <td colSpan={5} className="px-4 py-3">
                        <Skeleton className="h-5 bg-[oklch(0.22_0.02_250)]" />
                      </td>
                    </tr>
                  ))
                : students?.map((s, i) => (
                    <tr
                      key={s.id.toString()}
                      data-ocid={`admin.students.item.${i + 1}`}
                      className="border-b border-[oklch(0.2_0.015_250)] last:border-0 table-row-hover"
                    >
                      <td className="px-4 py-3 text-xs font-mono text-[oklch(0.45_0.01_250)]">
                        {s.id.toString()}
                      </td>
                      <td className="px-4 py-3 text-sm font-mono text-[oklch(0.75_0.18_195)]">
                        {s.rollId}
                      </td>
                      <td className="px-4 py-3 text-sm text-[oklch(0.92_0.01_250)]">
                        {s.name}
                      </td>
                      <td className="px-4 py-3 text-sm text-[oklch(0.65_0.01_250)]">
                        {className(s.classId)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => openEdit(s)}
                            data-ocid={`admin.students.edit_button.${i + 1}`}
                            className="h-7 w-7 p-0 text-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.22_0.02_250)]"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDelete(s.id)}
                            data-ocid={`admin.students.delete_button.${i + 1}`}
                            className="h-7 w-7 p-0 text-[oklch(0.65_0.19_22)] hover:bg-[oklch(0.22_0.02_250)]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
              {!isLoading && (!students || students.length === 0) && (
                <tr>
                  <td
                    colSpan={5}
                    data-ocid="admin.students.empty_state"
                    className="px-4 py-10 text-center text-[oklch(0.45_0.01_250)] text-sm"
                  >
                    No students enrolled yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent
            data-ocid="admin.students.dialog"
            className="dark bg-[oklch(0.16_0.015_250)] border-[oklch(0.28_0.02_250)] text-[oklch(0.92_0.01_250)]"
          >
            <DialogHeader>
              <DialogTitle className="font-display">
                {editing ? "Edit Student" : "Add Student"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
              <div>
                <label
                  htmlFor="student-name"
                  className="text-xs font-medium text-[oklch(0.6_0.01_250)] mb-1.5 block"
                >
                  Full Name
                </label>
                <Input
                  id="student-name"
                  data-ocid="admin.students.name_input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Student full name"
                  className="bg-[oklch(0.22_0.02_250)] border-[oklch(0.28_0.02_250)] text-[oklch(0.92_0.01_250)]"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="student-rollid"
                  className="text-xs font-medium text-[oklch(0.6_0.01_250)] mb-1.5 block"
                >
                  Roll ID
                </label>
                <Input
                  id="student-rollid"
                  data-ocid="admin.students.rollid_input"
                  value={form.rollId}
                  onChange={(e) => setForm({ ...form, rollId: e.target.value })}
                  placeholder="e.g. 21B784"
                  className="bg-[oklch(0.22_0.02_250)] border-[oklch(0.28_0.02_250)] text-[oklch(0.92_0.01_250)]"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="student-class"
                  className="text-xs font-medium text-[oklch(0.6_0.01_250)] mb-1.5 block"
                >
                  Class
                </label>
                <select
                  id="student-class"
                  data-ocid="admin.students.class_select"
                  value={form.classId}
                  onChange={(e) =>
                    setForm({ ...form, classId: e.target.value })
                  }
                  required
                  className="w-full px-3 py-2 bg-[oklch(0.22_0.02_250)] border border-[oklch(0.28_0.02_250)] rounded-md text-[oklch(0.92_0.01_250)] text-sm focus:outline-none focus:ring-2 focus:ring-[oklch(0.75_0.18_195)]"
                >
                  <option value="">Select a class...</option>
                  {classes?.map((c) => (
                    <option key={c.id.toString()} value={c.id.toString()}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <DialogFooter className="mt-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setDialogOpen(false)}
                  data-ocid="admin.students.cancel_button"
                  className="text-[oklch(0.55_0.01_250)]"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createStudent.isPending || updateStudent.isPending}
                  data-ocid="admin.students.submit_button"
                  className="bg-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.7_0.18_195)] text-[oklch(0.1_0.01_250)] font-semibold"
                >
                  {editing ? "Update" : "Add Student"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
