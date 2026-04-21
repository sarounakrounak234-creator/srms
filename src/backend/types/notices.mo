import Common "common";

module {
  public type Notice = {
    id : Nat;
    title : Text;
    content : Text;
    createdAt : Common.Timestamp;
  };

  public type NoticeInput = {
    title : Text;
    content : Text;
  };
};
