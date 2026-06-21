import React from "react";
import { Progress, Alert, Typography } from "antd";
import { useBundleStore, getTotalPrice } from "../store/bundleStore";
import { BUDGET_LIMIT } from "../data/mockData";

const { Text } = Typography;

const BudgetBar: React.FC = () => {
  const present = useBundleStore((s) => s.present);
  const totalPrice = getTotalPrice(present);
  const percent = Math.min((totalPrice / BUDGET_LIMIT) * 100, 100);
  const remaining = BUDGET_LIMIT - totalPrice;
  const isOverBudget = totalPrice > BUDGET_LIMIT;

  const strokeColor =
    percent >= 90 ? "#ff4d4f" : percent >= 70 ? "#fa8c16" : "#52c41a";

  return (
    <div className="budget-bar-wrap">
      {isOverBudget && (
        <Alert
          type="error"
          showIcon
          message="Budget exceeded! Remove a component to continue."
          className="budget-alert"
        />
      )}
      <div className="budget-labels">
        <Text strong className="budget-used">
          ${totalPrice.toLocaleString()} used
        </Text>
        <Text className="budget-remaining" type={remaining < 0 ? "danger" : "secondary"}>
          ${Math.abs(remaining).toLocaleString()} {remaining < 0 ? "over" : "remaining"}
        </Text>
      </div>
      <Progress
        percent={percent}
        showInfo={false}
        strokeColor={strokeColor}
        trailColor="#f0f0f0"
        size={["100%", 10] as any}
        aria-label={`Budget used: $${totalPrice} of $${BUDGET_LIMIT}`}
      />
      <div className="budget-limit-label">
        <Text type="secondary" style={{ fontSize: 12 }}>
          Budget limit: ${BUDGET_LIMIT.toLocaleString()}
        </Text>
      </div>
    </div>
  );
};

export default BudgetBar;
