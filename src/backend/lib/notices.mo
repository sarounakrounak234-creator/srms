import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import NoticeTypes "../types/notices";

module {
  public type Notice = NoticeTypes.Notice;
  public type NoticeInput = NoticeTypes.NoticeInput;

  public func getAll(notices : Map.Map<Nat, Notice>) : [Notice] {
    notices.values().toArray();
  };

  public func getById(notices : Map.Map<Nat, Notice>, id : Nat) : ?Notice {
    notices.get(id);
  };

  public func add(notices : Map.Map<Nat, Notice>, nextId : { var val : Nat }, input : NoticeInput) : Notice {
    let id = nextId.val;
    nextId.val += 1;
    let newNotice : Notice = { id; title = input.title; content = input.content; createdAt = Time.now() };
    notices.add(id, newNotice);
    newNotice;
  };

  public func update(notices : Map.Map<Nat, Notice>, id : Nat, input : NoticeInput) : Bool {
    switch (notices.get(id)) {
      case null false;
      case (?existing) {
        notices.add(id, { existing with title = input.title; content = input.content });
        true;
      };
    };
  };

  public func delete(notices : Map.Map<Nat, Notice>, id : Nat) : Bool {
    switch (notices.get(id)) {
      case null false;
      case (?_) {
        notices.remove(id);
        true;
      };
    };
  };

  public func count(notices : Map.Map<Nat, Notice>) : Nat {
    notices.size();
  };
};
