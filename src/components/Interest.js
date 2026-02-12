export default Interest = ({ data, setData }) => {
  const { interests } = data;
  const handelChange = (e) => {
    setData((prev) => ({
      ...prev,
      interests: e.target.checked
        ? [...prev.interests, e.target.name]
        : prev.interests.filter((i) => i !== e.target.name),
    }));
  };

  return (
    <div>
      <div>
        <label>
          <input
            type="checkbox"
            name="reading"
            checked={interests.includes("reading")}
            onChange={handelChange}
          />
          reading
        </label>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            name="writing"
            checked={interests.includes("writing")}
            onChange={handelChange}
          />
          writing
        </label>
      </div>
    </div>
  );
};
