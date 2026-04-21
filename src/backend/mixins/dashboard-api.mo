import Map "mo:core/Map";
import ClassTypes "../types/classes";
import SubjectTypes "../types/subjects";
import StudentTypes "../types/students";
import ResultTypes "../types/results";

mixin (
  classes : Map.Map<Nat, ClassTypes.Class>,
  subjects : Map.Map<Nat, SubjectTypes.Subject>,
  students : Map.Map<Nat, StudentTypes.Student>,
  results : Map.Map<Nat, ResultTypes.Result>,
) {
  public query func getDashboardStats() : async {
    totalStudents : Nat;
    totalSubjects : Nat;
    totalClasses : Nat;
    totalResults : Nat;
  } {
    {
      totalStudents = students.size();
      totalSubjects = subjects.size();
      totalClasses = classes.size();
      totalResults = results.size();
    };
  };
};
