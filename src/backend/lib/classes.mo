import Map "mo:core/Map";
import Iter "mo:core/Iter";
import ClassTypes "../types/classes";

module {
  public type Class = ClassTypes.Class;
  public type ClassInput = ClassTypes.ClassInput;

  public func getAll(classes : Map.Map<Nat, Class>) : [Class] {
    classes.values().toArray();
  };

  public func getById(classes : Map.Map<Nat, Class>, id : Nat) : ?Class {
    classes.get(id);
  };

  public func add(classes : Map.Map<Nat, Class>, nextId : { var val : Nat }, input : ClassInput) : Class {
    let id = nextId.val;
    nextId.val += 1;
    let newClass : Class = { id; name = input.name };
    classes.add(id, newClass);
    newClass;
  };

  public func update(classes : Map.Map<Nat, Class>, id : Nat, input : ClassInput) : Bool {
    switch (classes.get(id)) {
      case null false;
      case (?existing) {
        classes.add(id, { existing with name = input.name });
        true;
      };
    };
  };

  public func delete(classes : Map.Map<Nat, Class>, id : Nat) : Bool {
    switch (classes.get(id)) {
      case null false;
      case (?_) {
        classes.remove(id);
        true;
      };
    };
  };

  public func count(classes : Map.Map<Nat, Class>) : Nat {
    classes.size();
  };
};
