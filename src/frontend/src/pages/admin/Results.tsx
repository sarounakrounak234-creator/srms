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
  useCreateResult,
  useDeleteResult,
  useResults,
  useStudents,
  useSubjects,
  useUpdateResult,
} from "../../hooks/useBackend";
import type { Result } from "../../types";

const EMPTY = { marks: "", subjectId: "", studentRollId: "" };

export default function AdminResultsPage() {
  const { data: results, isLoading } = useResults();
  const { data: students } = useStudents();
  const { data: subjects } = useSubjects();
  const { data: classes } = useClasses();
  const createResult = useCreateResult();
  const updateResult = useUpdateResult();
  const deleteResult = useDeleteResult();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Result | null>(null);
  const [form, setForm] = useState(EMPTY);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY);
    setDialogOpen(true);
  };

  const openEdit = (r: Result) => {
    setEditing(r);
    setForm({
      marks: r.marks.toString(),
      subjectId: r.subjectId.toString(),
      studentRollId: r.studentRollId,
    });
    setDialogOpen(true);
  };

  const studentName = (rollId: string) =>
    students?.find((s) => s.rollId === rollId)?.name ?? rollId;
  const subjectName = (id: bigint) =>
    subjects?.find((s) => s.id === id)?.name ?? id.toString();
  const getStudentClass = (rollId: string) => {
    const student = students?.find((s) => s.rollId === rollId);
    return student
      ? (classes?.find((c) => c.id === student.classId)?.name ?? "—")
      : "—";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.marks || !form.subjectId || !form.studentRollId.trim()) return;
    const input = {
      marks: BigInt(form.marks),
      subjectId: BigInt(form.subjectId),
      studentRollId: form.studentRollId.trim(),
    };
    try {
      if (editing) {
        await updateResult.mutateAsync({ id: editing.id, input });
        toast.success("Result updated");
      } else {
        await createResult.mutateAsync(input);
        toast.success("Result added");
      }
      setDialogOpen(false);
    } catch {
      toast.error("Failed to save result");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteResult.mutateAsync(id);
      toast.success("Result deleted");
    } catch {
      toast.error("Failed to delete result");
    }
  };

  return (
    <AdminLayout>
      <div data-ocid="admin.results.page">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-[oklch(0.92_0.01_250)]">
              Results
            </h1>
            <p className="text-[oklch(0.5_0.01_250)] text-sm mt-0.5">
              Manage student results
            </p>
          </div>
          <Button
            type="button"
            onClick={openCreate}
            data-ocid="admin.results.add_button"
            className="bg-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.7_0.18_195)] text-[oklch(0.1_0.01_250)] font-semibold"
          >
            <Plus className="w-4 h-4 mr-1.5" /> Add Result
          </Button>
        </div>

        <div className="bg-[oklch(0.16_0.015_250)] rounded-xl border border-[oklch(0.28_0.02_250)] overflow-x-auto">
          <table
            className="w-full min-w-[600px]"
            data-ocid="admin.results.table"
          >
            <thead>
              <tr className="border-b border-[oklch(0.28_0.02_250)]">
                {[
                  "ID",
                  "Roll ID",
                  "Student",
                  "Subject",
                  "Class",
                  "Marks",
                  "Actions",
                ].map((h) => (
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
                ? [1, 2, 3, 4, 5].map((i) => (
                    <tr key={i}>
                      <td colSpan={7} className="px-4 py-3">
                        <Skeleton className="h-5 bg-[oklch(0.22_0.02_250)]" />
                      </td>
                    </tr>
                  ))
                : results?.map((r, i) => (
                    <tr
                      key={r.id.toString()}
                      data-ocid={`admin.results.item.${i + 1}`}
                      className="border-b border-[oklch(0.2_0.015_250)] last:border-0 table-row-hover"
                    >
                      <td className="px-4 py-3 text-xs font-mono text-[oklch(0.45_0.01_250)]">
                        {r.id.toString()}
                      </td>
                      <td className="px-4 py-3 text-xs font-mono text-[oklch(0.65_0.01_250)]">
                        {r.studentRollId}
                      </td>
                      <td className="px-4 py-3 text-sm text-[oklch(0.92_0.01_250)]">
                        {studentName(r.studentRollId)}
                      </td>
                      <td className="px-4 py-3 text-sm text-[oklch(0.65_0.01_250)]">
                        {subjectName(r.subjectId)}
                      </td>
                      <td className="px-4 py-3 text-sm text-[oklch(0.55_0.01_250)]">
                        {getStudentClass(r.studentRollId)}
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold text-[oklch(0.75_0.18_195)] text-right">
                        {r.marks.toString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => openEdit(r)}
                            data-ocid={`admin.results.edit_button.${i + 1}`}
                            className="h-7 w-7 p-0 text-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.22_0.02_250)]"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDelete(r.id)}
                            data-ocid={`admin.results.delete_button.${i + 1}`}
                            className="h-7 w-7 p-0 text-[oklch(0.65_0.19_22)] hover:bg-[oklch(0.22_0.02_250)]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
              {!isLoading && (!results || results.length === 0) && (
                <tr>
                  <td
                    colSpan={7}
                    data-ocid="admin.results.empty_state"
                    className="px-4 py-10 text-center text-[oklch(0.45_0.01_250)] text-sm"
                  >
                    No results published yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent
            data-ocid="admin.results.dialog"
            className="dark bg-[oklch(0.16_0.015_250)] border-[oklch(0.28_0.02_250)] text-[oklch(0.92_0.01_250)]"
          >
            <DialogHeader>
              <DialogTitle className="font-display">
                {editing ? "Edit Result" : "Add Result"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
              <div>
                <label
                  htmlFor="result-student"
                  className="text-xs font-medium text-[oklch(0.6_0.01_250)] mb-1.5 block"
                >
                  Student Roll ID
                </label>
                <select
                  id="result-student"
                  data-ocid="admin.results.student_select"
                  value={form.studentRollId}
                  onChange={(e) =>
                    setForm({ ...form, studentRollId: e.target.value })
                  }
                  required
                  className="w-full px-3 py-2 bg-[oklch(0.22_0.02_250)] border border-[oklch(0.28_0.02_250)] rounded-md text-[oklch(0.92_0.01_250)] text-sm focus:outline-none focus:ring-2 focus:ring-[oklch(0.75_0.18_195)]"
                >
                  <option value="">Select student...</option>
                  {students?.map((s) => (
                    <option key={s.rollId} value={s.rollId}>
                      {s.name} ({s.rollId})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="result-subject"
                  className="text-xs font-medium text-[oklch(0.6_0.01_250)] mb-1.5 block"
                >
                  Subject
                </label>
                <select
                  id="result-subject"
                  data-ocid="admin.results.subject_select"
                  value={form.subjectId}
                  onChange={(e) =>
                    setForm({ ...form, subjectId: e.target.value })
                  }
                  required
                  className="w-full px-3 py-2 bg-[oklch(0.22_0.02_250)] border border-[oklch(0.28_0.02_250)] rounded-md text-[oklch(0.92_0.01_250)] text-sm focus:outline-none focus:ring-2 focus:ring-[oklch(0.75_0.18_195)]"
                >
                  <option value="">Select subject...</option>
                  {subjects?.map((s) => (
                    <option key={s.id.toString()} value={s.id.toString()}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="result-marks"
                  className="text-xs font-medium text-[oklch(0.6_0.01_250)] mb-1.5 block"
                >
                  Marks (0–100)
                </label>
                <Input
                  id="result-marks"
                  data-ocid="admin.results.marks_input"
                  type="number"
                  min={0}
                  max={100}
                  value={form.marks}
                  onChange={(e) => setForm({ ...form, marks: e.target.value })}
                  placeholder="e.g. 85"
                  required
                  className="bg-[oklch(0.22_0.02_250)] border-[oklch(0.28_0.02_250)] text-[oklch(0.92_0.01_250)]"
                />
              </div>
              <DialogFooter className="mt-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setDialogOpen(false)}
                  data-ocid="admin.results.cancel_button"
                  className="text-[oklch(0.55_0.01_250)]"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createResult.isPending || updateResult.isPending}
                  data-ocid="admin.results.submit_button"
                  className="bg-[oklch(0.75_0.18_195)] hover:bg-[oklch(0.7_0.18_195)] text-[oklch(0.1_0.01_250)] font-semibold"
                >
                  {editing ? "Update" : "Add Result"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
