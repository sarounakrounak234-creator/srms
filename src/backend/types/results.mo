import SubjectTypes "subjects";
import StudentTypes "students";

module {
  public type Result = {
    id : Nat;
    studentRollId : Text;
    subjectId : Nat;
    marks : Nat;
  };

  public type ResultInput = {
    studentRollId : Text;
    subjectId : Nat;
    marks : Nat;
  };

  public type SubjectResult = {
    subject : SubjectTypes.Subject;
    marks : Nat;
  };

  public type StudentResultSummary = {
    student : StudentTypes.Student;
    results : [SubjectResult];
    total : Nat;
    percentage : Float;
  };
};
