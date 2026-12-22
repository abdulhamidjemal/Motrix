import { useState } from "react";

const Tabs = ({
  tabs = [],
  defaultTab,
  activeTab,
  onChange,
  className = "",
}) => {
  const [internalTab, setInternalTab] = useState(defaultTab || tabs[0]?.value);

  // Supports both controlled and uncontrolled usage
  const currentTab = activeTab ?? internalTab;

  const handleTabChange = (value) => {
    setInternalTab(value);
    onChange?.(value);
  };

  const selectedTab = tabs.find((tab) => tab.value === currentTab);

  return (
    <div className={`w-full ${className}`}>
      {/* Tab buttons */}
      <div
        className="flex items-center gap-1 border-b border-gray-200"
        role="tablist"
      >
        {tabs.map((tab) => {
          const isActive = currentTab === tab.value;

          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.value)}
              className={`
                px-4 py-3 text-sm font-medium
                transition-colors duration-200
                border-b-2
                ${
                  isActive
                    ? "border-orange-500 text-orange-500"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }
              `}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active tab content */}
      <div className="pt-4" role="tabpanel">
        {selectedTab?.content}
      </div>
    </div>
  );
};

export default Tabs;
