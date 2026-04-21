import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  ClassInput,
  NoticeInput,
  ResultInput,
  StudentInput,
  SubjectInput,
} from "../types";

// ── Query Hooks ─────────────────────────────────────────────────────────────

export function useClasses() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["classes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getClasses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubjects() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["subjects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSubjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStudents() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["students"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getStudents();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useResults() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["results"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getResults();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useNotices() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["notices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getNotices();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDashboardStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["dashboardStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDashboardStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSearchStudentResult(rollId: string, classId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["studentResult", rollId, classId?.toString()],
    queryFn: async () => {
      if (!actor || classId === null) return null;
      return actor.searchStudentResult(rollId, classId);
    },
    enabled: !!actor && !isFetching && !!rollId && classId !== null,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Class Mutations ──────────────────────────────────────────────────────────

export function useCreateClass() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: ClassInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addClass(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["classes"] }),
  });
}

export function useUpdateClass() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: bigint; input: ClassInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateClass(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["classes"] }),
  });
}

export function useDeleteClass() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteClass(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["classes"] }),
  });
}

// ── Subject Mutations ────────────────────────────────────────────────────────

export function useCreateSubject() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: SubjectInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addSubject(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["subjects"] }),
  });
}

export function useUpdateSubject() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: bigint; input: SubjectInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateSubject(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["subjects"] }),
  });
}

export function useDeleteSubject() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteSubject(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["subjects"] }),
  });
}

// ── Student Mutations ────────────────────────────────────────────────────────

export function useCreateStudent() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: StudentInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addStudent(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["students"] }),
  });
}

export function useUpdateStudent() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: bigint; input: StudentInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateStudent(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["students"] }),
  });
}

export function useDeleteStudent() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteStudent(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["students"] }),
  });
}

// ── Result Mutations ─────────────────────────────────────────────────────────

export function useCreateResult() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: ResultInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addResult(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["results"] }),
  });
}

export function useUpdateResult() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: bigint; input: ResultInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateResult(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["results"] }),
  });
}

export function useDeleteResult() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteResult(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["results"] }),
  });
}

// ── Notice Mutations ─────────────────────────────────────────────────────────

export function useCreateNotice() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: NoticeInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addNotice(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notices"] }),
  });
}

export function useUpdateNotice() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: bigint; input: NoticeInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateNotice(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notices"] }),
  });
}

export function useDeleteNotice() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteNotice(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notices"] }),
  });
}
