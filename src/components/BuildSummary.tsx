import React from "react";
import { Typography, Divider, Button, Empty, Tag } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { useBundleStore, getSelectedProducts, getTotalPrice } from "../store/bundleStore";
import BudgetBar from "./BudgetBar";
import UndoRedoControls from "./UndoRedoControls";
import { BsPcDisplay } from "react-icons/bs";


const { Title, Text } = Typography;

const BuildSummary: React.FC = () => {
  const present = useBundleStore((s) => s.present);
  const selectProduct = useBundleStore((s) => s.selectProduct);
  const PcIcon = BsPcDisplay as React.ElementType;

  const selectedProducts = getSelectedProducts(present);
  const totalPrice = getTotalPrice(present);

  return (
    <div className="build-summary" aria-label="Build Summary">
      <div className="summary-header">
        <Title level={4} className="summary-title">
          <PcIcon /> Your Build
        </Title>
        <UndoRedoControls />
      </div>
      <div>
        
      </div>
      <BudgetBar />

      <Divider style={{ margin: "16px 0" }} />

      {selectedProducts.length === 0 ? (
        <Empty
          description="No components selected"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          className="summary-empty"
        />
      ) : (
        <div className="summary-items">
          {selectedProducts.map((product) => (
            <div key={product.id} className="summary-item">
              <div className="summary-item-left">
                <span className="summary-item-icon">
                  <img className="img-item-s" src={product.image} alt="img-item" />
                </span>
                <div className="summary-item-info">
                  <Text strong className="summary-item-name">
                    {product.name}
                  </Text>
                  <Tag className="summary-cat-tag">
                    {product.category}
                  </Tag>
                </div>
              </div>
              <div className="summary-item-right">
                <Text strong className="summary-item-price">
                  ${product.price}
                </Text>
                <Button
                  type="text"
                  danger
                  size="small"
                  icon={<DeleteOutlined />}
                  onClick={() => selectProduct(product)}
                  aria-label={`Remove ${product.name}`}
                  className="remove-btn"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedProducts.length > 0 && (
        <>
          <Divider style={{ margin: "16px 0" }} />
          <div className="summary-b">
          <div className="summary-total">
            <Text className="total-label">Total</Text>
            <Text strong className="total-price">
              ${totalPrice.toLocaleString()}
            </Text>
          </div>
          <div className="summary-count">
            <Text type="secondary">
              {selectedProducts.length} of 4 components selected
            </Text>
          </div>
          </div>
        </>
      )}
    </div>
  );
};

export default BuildSummary;
