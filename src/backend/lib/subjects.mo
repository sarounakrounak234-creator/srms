import Map "mo:core/Map";
import Iter "mo:core/Iter";
import SubjectTypes "../types/subjects";

module {
  public type Subject = SubjectTypes.Subject;
  public type SubjectInput = SubjectTypes.SubjectInput;

  public func getAll(subjects : Map.Map<Nat, Subject>) : [Subject] {
    subjects.values().toArray();
  };

  public func getById(subjects : Map.Map<Nat, Subject>, id : Nat) : ?Subject {
    subjects.get(id);
  };

  public func add(subjects : Map.Map<Nat, Subject>, nextId : { var val : Nat }, input : SubjectInput) : Subject {
    let id = nextId.val;
    nextId.val += 1;
    let newSubject : Subject = { id; name = input.name };
    subjects.add(id, newSubject);
    newSubject;
  };

  public func update(subjects : Map.Map<Nat, Subject>, id : Nat, input : SubjectInput) : Bool {
    switch (subjects.get(id)) {
      case null false;
      case (?existing) {
        subjects.add(id, { existing with name = input.name });
        true;
      };
    };
  };

  public func delete(subjects : Map.Map<Nat, Subject>, id : Nat) : Bool {
    switch (subjects.get(id)) {
      case null false;
      case (?_) {
        subjects.remove(id);
        true;
      };
    };
  };

  public func count(subjects : Map.Map<Nat, Subject>) : Nat {
    subjects.size();
  };
};
