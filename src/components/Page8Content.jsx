import React, { useState } from "react";
import "../styles/ResourceDetails.css";
import "../styles/CommentSection.css";
import "../styles/Page8Content.css";
import ClearanceInformationTable from "./ClearanceInformationTable";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import approveIcon from "../assets/svg/approve.svg";
import transferIcon from "../assets/svg/transfer.svg";

const Page8Content = () => {
  const [comment, setComment] = useState("");

  const handleApprove = () => {
    console.log("Approve clicked");
  };

  const handleTransferWorkflow = () => {
    console.log("Transfer Workflow clicked");
  };

  const handleViewPolicies = () => {
    console.log("View Policies clicked");
  };

  return (
    <div className="page8-content-wrapper">
      <div className="page8-rate-section">
        <h3 className="page8-rate-title">
          Rate the Resource - <span className="page8-rate-subtitle">(* Based on your Experience of working with her/him )</span>
        </h3>

        {/* Attitude */}
        <div className="page8-rating-row">
          <label className="page8-rating-label">Attitude</label>
          <div className="page8-rating-options">
            <label className="radio-option">
              <input type="radio" name="attitude" value="Excellent" defaultChecked />
              <span className="radio-label">Excellent</span>
            </label>
            <label className="radio-option">
              <input type="radio" name="attitude" value="Above Average" />
              <span className="radio-label">Above Average</span>
            </label>
            <label className="radio-option">
              <input type="radio" name="attitude" value="Average" />
              <span className="radio-label">Average</span>
            </label>
            <label className="radio-option">
              <input type="radio" name="attitude" value="Poor" />
              <span className="radio-label">Poor</span>
            </label>
          </div>
        </div>

        {/* Performance */}
        <div className="page8-rating-row">
          <label className="page8-rating-label">Performance</label>
          <div className="page8-rating-options">
            <label className="radio-option">
              <input type="radio" name="performance" value="Excellent" />
              <span className="radio-label">Excellent</span>
            </label>
            <label className="radio-option">
              <input type="radio" name="performance" value="Above Average" defaultChecked />
              <span className="radio-label">Above Average</span>
            </label>
            <label className="radio-option">
              <input type="radio" name="performance" value="Average" />
              <span className="radio-label">Average</span>
            </label>
          </div>
        </div>

        {/* Technical / Functional Skills */}
        <div className="page8-rating-row">
          <label className="page8-rating-label">Technical / Functional Skills</label>
          <div className="page8-rating-options">
            <label className="radio-option">
              <input type="radio" name="technicalSkills" value="Excellent" />
              <span className="radio-label">Excellent</span>
            </label>
            <label className="radio-option">
              <input type="radio" name="technicalSkills" value="Above Average" />
              <span className="radio-label">Above Average</span>
            </label>
            <label className="radio-option">
              <input type="radio" name="technicalSkills" value="Average" defaultChecked />
              <span className="radio-label">Average</span>
            </label>
          </div>
        </div>

        {/* GHR Confirmation Checkbox */}
        <div className="page8-ghr-confirmation">
          <label className="page8-checkbox-container">
            <input type="checkbox" defaultChecked className="page8-checkbox-input" />
            <span className="page8-checkbox-checkmark"></span>
            <span className="page8-checkbox-label">
              I Confirm that the resource name has been removed from the GHR
            </span>
          </label>
        </div>
      </div>

      {/* Clearance Information Table */}
      <ClearanceInformationTable />

      {/* Comment Section */}
      <div className="page8-comment-section">
        <div className="page8-comment-field">
          <label className="page8-comment-label">
            Comment (Max 500 Chars)
          </label>
          <textarea
            className="page8-comment-textarea"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={500}
            placeholder="xxx-xxx-xx-xxx-x"
            rows="4"
          />
        </div>
      </div>

      {/* Action Button */}
      <div className="page8-action-buttons">
        <button 
          onClick={handleApprove}
          className="page8-approve-button"
        >
          <img src={approveIcon} alt="Approve" className="page8-button-icon" />
        </button>
      </div>

      {/* Transfer Workflow Section */}
      <div 
        onClick={handleTransferWorkflow}
        className="page8-transfer-workflow"
      >
        <div className="page8-transfer-workflow-left">
          <img src={transferIcon} alt="Transfer" className="page8-transfer-workflow-icon" />
          <span className="page8-transfer-workflow-text">
            Transfer Workflow
          </span>
        </div>
        <ArrowForwardIosIcon className="page8-transfer-workflow-arrow" />
      </div>

      {/* View Policies */}
      <div 
        onClick={handleViewPolicies}
        className="page8-view-policies"
      >
        <DescriptionOutlinedIcon className="page8-view-policies-icon" />
        <span className="page8-view-policies-text">
          View Policies
        </span>
      </div>
    </div>
  );
};

export default Page8Content;
