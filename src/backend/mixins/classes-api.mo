import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ClassLib "../lib/classes";
import ClassTypes "../types/classes";

mixin (
  accessControlState : AccessControl.AccessControlState,
  classes : Map.Map<Nat, ClassTypes.Class>,
  nextClassId : { var val : Nat },
) {
  public query func getClasses() : async [ClassTypes.Class] {
    ClassLib.getAll(classes);
  };

  public query func getClass(id : Nat) : async ?ClassTypes.Class {
    ClassLib.getById(classes, id);
  };

  public shared ({ caller }) func addClass(input : ClassTypes.ClassInput) : async ClassTypes.Class {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    ClassLib.add(classes, nextClassId, input);
  };

  public shared ({ caller }) func updateClass(id : Nat, input : ClassTypes.ClassInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    ClassLib.update(classes, id, input);
  };

  public shared ({ caller }) func deleteClass(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    ClassLib.delete(classes, id);
  };
};
