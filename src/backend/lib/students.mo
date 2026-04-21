import Map "mo:core/Map";
import Iter "mo:core/Iter";
import StudentTypes "../types/students";

module {
  public type Student = StudentTypes.Student;
  public type StudentInput = StudentTypes.StudentInput;

  public func getAll(students : Map.Map<Nat, Student>) : [Student] {
    students.values().toArray();
  };

  public func getById(students : Map.Map<Nat, Student>, id : Nat) : ?Student {
    students.get(id);
  };

  public func getByRollId(students : Map.Map<Nat, Student>, rollId : Text) : ?Student {
    students.values().find(func(s : Student) : Bool { s.rollId == rollId });
  };

  public func add(students : Map.Map<Nat, Student>, nextId : { var val : Nat }, input : StudentInput) : Student {
    let id = nextId.val;
    nextId.val += 1;
    let newStudent : Student = { id; name = input.name; rollId = input.rollId; classId = input.classId };
    students.add(id, newStudent);
    newStudent;
  };

  public func update(students : Map.Map<Nat, Student>, id : Nat, input : StudentInput) : Bool {
    switch (students.get(id)) {
      case null false;
      case (?existing) {
        students.add(id, { existing with name = input.name; rollId = input.rollId; classId = input.classId });
        true;
      };
    };
  };

  public func delete(students : Map.Map<Nat, Student>, id : Nat) : Bool {
    switch (students.get(id)) {
      case null false;
      case (?_) {
        students.remove(id);
        true;
      };
    };
  };

  public func count(students : Map.Map<Nat, Student>) : Nat {
    students.size();
  };
};
