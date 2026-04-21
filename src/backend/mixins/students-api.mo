import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import StudentLib "../lib/students";
import StudentTypes "../types/students";

mixin (
  accessControlState : AccessControl.AccessControlState,
  students : Map.Map<Nat, StudentTypes.Student>,
  nextStudentId : { var val : Nat },
) {
  public query func getStudents() : async [StudentTypes.Student] {
    StudentLib.getAll(students);
  };

  public query func getStudent(id : Nat) : async ?StudentTypes.Student {
    StudentLib.getById(students, id);
  };

  public shared ({ caller }) func addStudent(input : StudentTypes.StudentInput) : async StudentTypes.Student {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    StudentLib.add(students, nextStudentId, input);
  };

  public shared ({ caller }) func updateStudent(id : Nat, input : StudentTypes.StudentInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    StudentLib.update(students, id, input);
  };

  public shared ({ caller }) func deleteStudent(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    StudentLib.delete(students, id);
  };
};
