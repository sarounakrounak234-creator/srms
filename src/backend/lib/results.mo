import Map "mo:core/Map";
import Iter "mo:core/Iter";
import List "mo:core/List";
import Nat "mo:core/Nat";
import ResultTypes "../types/results";
import SubjectTypes "../types/subjects";
import StudentTypes "../types/students";

module {
  public type Result = ResultTypes.Result;
  public type ResultInput = ResultTypes.ResultInput;
  public type StudentResultSummary = ResultTypes.StudentResultSummary;

  public func getAll(results : Map.Map<Nat, Result>) : [Result] {
    results.values().toArray();
  };

  public func getById(results : Map.Map<Nat, Result>, id : Nat) : ?Result {
    results.get(id);
  };

  public func add(results : Map.Map<Nat, Result>, nextId : { var val : Nat }, input : ResultInput) : Result {
    let id = nextId.val;
    nextId.val += 1;
    let newResult : Result = { id; studentRollId = input.studentRollId; subjectId = input.subjectId; marks = input.marks };
    results.add(id, newResult);
    newResult;
  };

  public func update(results : Map.Map<Nat, Result>, id : Nat, input : ResultInput) : Bool {
    switch (results.get(id)) {
      case null false;
      case (?existing) {
        results.add(id, { existing with studentRollId = input.studentRollId; subjectId = input.subjectId; marks = input.marks });
        true;
      };
    };
  };

  public func delete(results : Map.Map<Nat, Result>, id : Nat) : Bool {
    switch (results.get(id)) {
      case null false;
      case (?_) {
        results.remove(id);
        true;
      };
    };
  };

  public func count(results : Map.Map<Nat, Result>) : Nat {
    results.size();
  };

  public func searchStudentResult(
    results : Map.Map<Nat, Result>,
    students : Map.Map<Nat, StudentTypes.Student>,
    subjects : Map.Map<Nat, SubjectTypes.Subject>,
    rollId : Text,
    classId : Nat,
  ) : ?StudentResultSummary {
    // Find student matching rollId and classId
    let studentOpt = students.values().find(
      func(s : StudentTypes.Student) : Bool {
        s.rollId == rollId and s.classId == classId;
      },
    );

    switch (studentOpt) {
      case null null;
      case (?student) {
        // Collect all results for this student's rollId
        let studentResults = List.empty<ResultTypes.SubjectResult>();
        results.forEach(func(_id : Nat, r : Result) {
          if (r.studentRollId == rollId) {
            switch (subjects.get(r.subjectId)) {
              case null {};
              case (?subject) {
                studentResults.add({ subject; marks = r.marks });
              };
            };
          };
        });

        let subjectResultsArr = studentResults.toArray();
        let totalSubjects = subjects.size();
        let totalOutOf = totalSubjects * 100;
        let total = subjectResultsArr.foldLeft(0, func(acc, sr) { acc + sr.marks });
        let percentage : Float = if (totalOutOf == 0) 0.0 else {
          total.toFloat() / totalOutOf.toFloat() * 100.0;
        };

        ?{
          student;
          results = subjectResultsArr;
          total;
          percentage;
        };
      };
    };
  };
};
