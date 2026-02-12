// Give the function a name for better debugging
const Settings = ({ data, setData }) => {
  const { settings } = data;

  const handleChange = (e) => {
    const value = e.target.value;
    setData((prev) => ({
      ...prev,
      settings: value,
    }));
  };

  return (
    <div>
      <div>
        <label>
          <input
            type="radio"
            value="dark"
            name="theme"
            checked={settings === "dark"}
            onChange={handleChange}
          />
          Dark Mode
        </label>
      </div>

      <div>
        <label>
          <input
            type="radio"
            value="light"
            name="theme"
            checked={settings === "light"}
            onChange={handleChange}
          />
          Light Mode
        </label>
      </div>
    </div>
  );
};

export default Settings;
