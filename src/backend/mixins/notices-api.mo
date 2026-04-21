import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import NoticeLib "../lib/notices";
import NoticeTypes "../types/notices";

mixin (
  accessControlState : AccessControl.AccessControlState,
  notices : Map.Map<Nat, NoticeTypes.Notice>,
  nextNoticeId : { var val : Nat },
) {
  public query func getNotices() : async [NoticeTypes.Notice] {
    NoticeLib.getAll(notices);
  };

  public query func getNotice(id : Nat) : async ?NoticeTypes.Notice {
    NoticeLib.getById(notices, id);
  };

  public shared ({ caller }) func addNotice(input : NoticeTypes.NoticeInput) : async NoticeTypes.Notice {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    NoticeLib.add(notices, nextNoticeId, input);
  };

  public shared ({ caller }) func updateNotice(id : Nat, input : NoticeTypes.NoticeInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    NoticeLib.update(notices, id, input);
  };

  public shared ({ caller }) func deleteNotice(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    NoticeLib.delete(notices, id);
  };
};
