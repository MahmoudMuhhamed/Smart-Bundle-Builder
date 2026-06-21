import React from "react";
import { Typography } from "antd";
import ProductCard from "./ProductCard";
import { Product } from './../data/mockData';
const { Title } = Typography;

interface CategorySectionProps {
  category: string;
  products: Product[];
}

const CategorySection: React.FC<CategorySectionProps> = ({
  category,
  products,
}) => {


  return (
    <section className="category-section" aria-labelledby={`cat-${category}`}>
      <div className="category-header">
        <Title level={4} id={`cat-${category}`} className="category-title">
          {category}
        </Title>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
