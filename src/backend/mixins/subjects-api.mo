import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import SubjectLib "../lib/subjects";
import SubjectTypes "../types/subjects";

mixin (
  accessControlState : AccessControl.AccessControlState,
  subjects : Map.Map<Nat, SubjectTypes.Subject>,
  nextSubjectId : { var val : Nat },
) {
  public query func getSubjects() : async [SubjectTypes.Subject] {
    SubjectLib.getAll(subjects);
  };

  public query func getSubject(id : Nat) : async ?SubjectTypes.Subject {
    SubjectLib.getById(subjects, id);
  };

  public shared ({ caller }) func addSubject(input : SubjectTypes.SubjectInput) : async SubjectTypes.Subject {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    SubjectLib.add(subjects, nextSubjectId, input);
  };

  public shared ({ caller }) func updateSubject(id : Nat, input : SubjectTypes.SubjectInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    SubjectLib.update(subjects, id, input);
  };

  public shared ({ caller }) func deleteSubject(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    SubjectLib.delete(subjects, id);
  };
};
