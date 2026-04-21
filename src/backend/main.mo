import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import ClassTypes "types/classes";
import SubjectTypes "types/subjects";
import StudentTypes "types/students";
import ResultTypes "types/results";
import NoticeTypes "types/notices";
import ClassLib "lib/classes";
import SubjectLib "lib/subjects";
import StudentLib "lib/students";
import ResultLib "lib/results";
import ClassesApi "mixins/classes-api";
import SubjectsApi "mixins/subjects-api";
import StudentsApi "mixins/students-api";
import ResultsApi "mixins/results-api";
import NoticesApi "mixins/notices-api";
import DashboardApi "mixins/dashboard-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let classes = Map.empty<Nat, ClassTypes.Class>();
  let nextClassId = { var val : Nat = 0 };

  let subjects = Map.empty<Nat, SubjectTypes.Subject>();
  let nextSubjectId = { var val : Nat = 0 };

  let students = Map.empty<Nat, StudentTypes.Student>();
  let nextStudentId = { var val : Nat = 0 };

  let results = Map.empty<Nat, ResultTypes.Result>();
  let nextResultId = { var val : Nat = 0 };

  let notices = Map.empty<Nat, NoticeTypes.Notice>();
  let nextNoticeId = { var val : Nat = 0 };

  // Seed sample data (only if empty — idempotent on upgrades)
  if (classes.isEmpty()) {
    ignore ClassLib.add(classes, nextClassId, { name = "Class IV - Section C" });
    ignore ClassLib.add(classes, nextClassId, { name = "Class V - Section A" });
    ignore ClassLib.add(classes, nextClassId, { name = "Class VI - Section B" });
  };

  if (subjects.isEmpty()) {
    ignore SubjectLib.add(subjects, nextSubjectId, { name = "Maths" });
    ignore SubjectLib.add(subjects, nextSubjectId, { name = "English" });
    ignore SubjectLib.add(subjects, nextSubjectId, { name = "Science" });
    ignore SubjectLib.add(subjects, nextSubjectId, { name = "Music" });
  };

  if (students.isEmpty()) {
    ignore StudentLib.add(students, nextStudentId, { name = "Aarav Sharma"; rollId = "R001"; classId = 0 });
    ignore StudentLib.add(students, nextStudentId, { name = "Priya Patel"; rollId = "R002"; classId = 1 });
  };

  if (results.isEmpty()) {
    // Results for Aarav (R001)
    ignore ResultLib.add(results, nextResultId, { studentRollId = "R001"; subjectId = 0; marks = 88 });
    ignore ResultLib.add(results, nextResultId, { studentRollId = "R001"; subjectId = 1; marks = 76 });
    ignore ResultLib.add(results, nextResultId, { studentRollId = "R001"; subjectId = 2; marks = 92 });
    ignore ResultLib.add(results, nextResultId, { studentRollId = "R001"; subjectId = 3; marks = 85 });
    // Results for Priya (R002)
    ignore ResultLib.add(results, nextResultId, { studentRollId = "R002"; subjectId = 0; marks = 95 });
    ignore ResultLib.add(results, nextResultId, { studentRollId = "R002"; subjectId = 1; marks = 89 });
    ignore ResultLib.add(results, nextResultId, { studentRollId = "R002"; subjectId = 2; marks = 78 });
    ignore ResultLib.add(results, nextResultId, { studentRollId = "R002"; subjectId = 3; marks = 91 });
  };

  include ClassesApi(accessControlState, classes, nextClassId);
  include SubjectsApi(accessControlState, subjects, nextSubjectId);
  include StudentsApi(accessControlState, students, nextStudentId);
  include ResultsApi(accessControlState, results, students, subjects, nextResultId);
  include NoticesApi(accessControlState, notices, nextNoticeId);
  include DashboardApi(classes, subjects, students, results);
};
