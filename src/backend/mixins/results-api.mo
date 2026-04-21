import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ResultLib "../lib/results";
import ResultTypes "../types/results";
import SubjectTypes "../types/subjects";
import StudentTypes "../types/students";

mixin (
  accessControlState : AccessControl.AccessControlState,
  results : Map.Map<Nat, ResultTypes.Result>,
  students : Map.Map<Nat, StudentTypes.Student>,
  subjects : Map.Map<Nat, SubjectTypes.Subject>,
  nextResultId : { var val : Nat },
) {
  public query func getResults() : async [ResultTypes.Result] {
    ResultLib.getAll(results);
  };

  public query func getResult(id : Nat) : async ?ResultTypes.Result {
    ResultLib.getById(results, id);
  };

  public query func searchStudentResult(rollId : Text, classId : Nat) : async ?ResultTypes.StudentResultSummary {
    ResultLib.searchStudentResult(results, students, subjects, rollId, classId);
  };

  public shared ({ caller }) func addResult(input : ResultTypes.ResultInput) : async ResultTypes.Result {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    ResultLib.add(results, nextResultId, input);
  };

  public shared ({ caller }) func updateResult(id : Nat, input : ResultTypes.ResultInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    ResultLib.update(results, id, input);
  };

  public shared ({ caller }) func deleteResult(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    ResultLib.delete(results, id);
  };
};
