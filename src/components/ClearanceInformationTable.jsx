import React from "react";
import "../styles/ClearanceInformationTable.css";
import dashIcon from "../assets/svg/dash.svg";

const ClearanceInformationTable = () => {
  const clearanceData = [
    {
      department: "Library",
      status: "Approved",
      comment: "xxx-xxx-xxxxx-xxx-xxx--xxxxxxxxxxxxxxxxxxxxxxxxx.",
      items: [
        { label: "Library Clearance", value: "No" }
      ]
    },
    {
      department: "GA",
      status: "Approved",
      comment: "xxx-xxx-xxxxx-xxx-xxx--xxxxxxxxxxxxxxxxxxxxxxxxxx.",
      items: [
        { label: "Keys", value: "Yes" },
        { label: "Gym", value: "Yes" },
        { label: "Spike Buster", value: "Yes" },
        { label: "Official Mobile SIM Card/s", value: "Yes" },
        { label: "Transport Clearance", value: "Yes" },
        { label: "Additional Information", value: "Test" }
      ]
    },
    {
      department: "Asset Team",
      status: "Approved",
      comment: "Asset Cleared",
      items: [
        { label: "Asset Team Clearance", value: "No" }
      ]
    },
    {
      department: "Corporate Security",
      status: "Approved",
      comment: "Asset Cleared",
      items: [
        { label: "ID Card Returned", value: "Yes" },
        { label: "Security Pledge doc Submitted", value: "Yes" },
        { label: "Vehicle Pass Returned", value: "Yes" }
      ]
    }
  ];

  return (
    <div className="clearance-table-wrapper">
      <h3 className="clearance-table-title">Clearance Information</h3>
      
      <div className="clearance-table-container">
        {/* Table Header */}
        <div className="clearance-table-header">
          <div className="clearance-header-cell clearance-col-icon"></div>
          <div className="clearance-header-cell clearance-col-spacer"></div>
          <div className="clearance-header-cell clearance-col-department">Department</div>
          <div className="clearance-header-cell clearance-col-item-display"></div>
          <div className="clearance-header-cell clearance-col-status">WF Status</div>
          <div className="clearance-header-cell clearance-col-value"></div>
          <div className="clearance-header-cell clearance-col-comment">WF Comment</div>
        </div>

        {/* Table Body */}
        {clearanceData.map((dept, index) => (
          <div key={index} className="clearance-department-section">
            {/* Department Row */}
            <div className="clearance-dept-row">
              <div className="clearance-dept-cell clearance-col-icon">
                <img src={dashIcon} alt="" className="clearance-expand-icon" />
              </div>
              <div className="clearance-dept-cell clearance-col-spacer"></div>
              <div className="clearance-dept-cell clearance-col-department">
                <span className="clearance-dept-name">{dept.department}</span>
              </div>
              <div className="clearance-dept-cell clearance-col-item-display"></div>
              <div className="clearance-dept-cell clearance-col-status">
                <span className="clearance-status">{dept.status}</span>
              </div>
              <div className="clearance-dept-cell clearance-col-value"></div>
              <div className="clearance-dept-cell clearance-col-comment">
                <span className="clearance-comment">{dept.comment}</span>
              </div>
            </div>

            {/* Items Header Row */}
            <div className="clearance-items-header">
              <div className="clearance-items-header-cell clearance-col-icon"></div>
              <div className="clearance-items-header-cell clearance-col-spacer"></div>
              <div className="clearance-items-header-cell clearance-col-department"></div>
              <div className="clearance-items-header-cell clearance-col-item-display">Item Display</div>
              <div className="clearance-items-header-cell clearance-col-status"></div>
              <div className="clearance-items-header-cell clearance-col-value">Value</div>
              <div className="clearance-items-header-cell clearance-col-comment"></div>
            </div>

            {/* Items Rows */}
            {dept.items.map((item, itemIndex) => (
              <div 
                key={itemIndex} 
                className={`clearance-item-row ${itemIndex === dept.items.length - 1 ? 'last-item' : ''}`}
              >
                <div className="clearance-item-cell clearance-col-icon"></div>
                <div className="clearance-item-cell clearance-col-spacer"></div>
                <div className="clearance-item-cell clearance-col-department"></div>
                <div className="clearance-item-cell clearance-col-item-display">
                  <span className="clearance-item-label">{item.label}</span>
                </div>
                <div className="clearance-item-cell clearance-col-status"></div>
                <div className="clearance-item-cell clearance-col-value">
                  <span className="clearance-item-value">{item.value}</span>
                </div>
                <div className="clearance-item-cell clearance-col-comment"></div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClearanceInformationTable;
