import { Profiler, useState } from "react";
import Interest from "./Interest";
import Profile from "./Profile";
import Settings from "./Settings";

export default tabForm = () => {
  const [data, setData] = useState({
    name: "Ronak",
    age: 25,
    mail: "ronak@gmail.com",
    interests: ["reading", "writing"],
    settings: "dark",
  });

  const [activeTab, setActiveTab] = useState(0);
  const Tabs = [
    {
      name: "profile",
      component: Profile,
    },
    {
      name: "interest",
      component: Interest,
    },
    {
      name: "Settings",
      component: Settings,
    },
  ];
  const ActiveComponent = Tabs[activeTab].component;

  return (
    <div>
      <div className="header-container">
        {Tabs.map((t, index) => (
          <div
            key="index"
            className="headers"
            onClick={() => {
              setActiveTab(index);
            }}
          >
            {t.name}
          </div>
        ))}
      </div>
      <div className="tab-body">
        <ActiveComponent data={data} />
      </div>
    </div>
  );
};
