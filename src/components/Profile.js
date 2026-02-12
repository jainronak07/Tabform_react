export default Profile = ({ data, setData }) => {
  const { name, age, mail } = data;
  const handelChange = (e, item) => {
    setData((prev) => ({ ...prev, [item]: e.target.value }));
  };
  return (
    <div>
      <h3>My profile</h3>
      <div>
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => handelChange(e, "name")}
        ></input>
      </div>

      <div>
        <label>Age:</label>
        <input
          type="number"
          value={age}
          onChange={(e) => handelChange(e, "age")}
        ></input>
      </div>

      <div>
        <label>Email:</label>
        <input
          type="text"
          value={mail}
          onChange={(e) => handelChange(e, "mail")}
        ></input>
      </div>
    </div>
  );
};
