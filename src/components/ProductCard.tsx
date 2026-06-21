import React, { useCallback } from "react";
import { Card, Tag, Tooltip } from "antd";
import { CheckCircleFilled, LockFilled } from "@ant-design/icons";
import { Product } from './../data/mockData';
import { useBundleStore, isProductDisabled, getDisabledReason } from "../store/bundleStore";
interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const present = useBundleStore((s) => s.present);
  const selectProduct = useBundleStore((s) => s.selectProduct);

  const isSelected = present[product.category]?.id === product.id;
  const disabled = !isSelected && isProductDisabled(present, product);
  const reason = getDisabledReason(present, product);

  const handleSelect = useCallback(() => {
    if (disabled) return;
    selectProduct(product);
  }, [disabled, product, selectProduct]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!disabled) selectProduct(product);
      }
    },
    [disabled, product, selectProduct]
  );

  const card = (
    <Card
      className={`product-card ${isSelected ? "selected" : ""} ${disabled ? "disabled" : ""}`}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={`${product.name}, $${product.price}${isSelected ? ", selected" : ""}${disabled ? ", unavailable" : ""}`}
      aria-pressed={isSelected}
      aria-disabled={disabled}
      onClick={handleSelect}
      onKeyDown={handleKeyDown}
      styles={{ body: { padding: "16px" } }}
    >
      <div className="card-img">
      <img className="img-product" src={product.image} alt="productImage"/>

      </div>
      <div className="card-inner">
        <div className="card-header-row">
          <div className="card-name-wrap">
            {product.badge && (
              <Tag className="product-badge" color={isSelected ? "blue" : "default"}>
                {product.badge}
              </Tag>
            )}
            <span className="product-name">{product.name}</span>
          </div>
          <div className="card-right">
            <span className="product-price">${product.price}</span>
            {disabled ? (
              <LockFilled className="lock-icon" />
            ) : isSelected ? (
              <CheckCircleFilled className="check-icon" />
            ) : null}
            
          </div>
        </div>
      </div>
    </Card>
  );

  if (reason && disabled) {
    return (
      <Tooltip title={reason} placement="top">
        <div>{card}</div>
      </Tooltip>
    );
  }

  return card;
};

export default ProductCard;
